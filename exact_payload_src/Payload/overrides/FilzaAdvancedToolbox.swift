import SwiftUI
import Foundation
import CryptoKit
import UIKit

// 3105 Advanced File Toolbox. Independent implementation based entirely on
// FileManager and existing 3105 file services; no Filza binaries or APIs.
// Never expands iOS permissions: callers provide an already-accessible root.
struct ToolboxFileTarget: Identifiable {
    let id = UUID()
    let url: URL
    let rootPath: String
}

private enum ToolboxMode: String, CaseIterable, Identifiable {
    case information = "Thông tin"
    case text = "Văn bản"
    case plist = "Plist"
    case hex = "Hex"
    var id: String { rawValue }
}

private enum ToolboxError: LocalizedError {
    case outsideRoot, symlink, directory, tooLarge, invalidText, invalidHex
    case emptyFile, backupFailure

    var errorDescription: String? {
        switch self {
        case .outsideRoot: return "Tệp nằm ngoài thư mục có quyền truy cập."
        case .symlink: return "Không sửa qua đường dẫn liên kết (symlink)."
        case .directory: return "Công cụ này chỉ sửa tệp, không sửa thư mục."
        case .tooLarge: return "Tệp quá lớn cho trình chỉnh sửa; vẫn có thể xem thông tin."
        case .invalidText: return "Nội dung không phải văn bản UTF-8 hợp lệ."
        case .invalidHex: return "Mã Hex phải là từng cặp 00–FF, phân tách bằng dấu cách."
        case .emptyFile: return "Tệp không còn tồn tại hoặc không thể đọc."
        case .backupFailure: return "Không sao lưu được tệp gốc; đã hủy thao tác ghi."
        }
    }
}

private struct ToolboxBackup: Codable, Identifiable {
    let id: String
    let originalPath: String
    let filename: String
    let createdAt: Date
    let byteCount: Int64
}

private struct ToolboxSearchHit: Identifiable {
    let path: String
    let isDirectory: Bool
    var id: String { path }
}

private enum ToolboxIO {
    static let textLimit: Int64 = 2 * 1_024 * 1_024
    static let hexLimit: Int64 = 128 * 1_024
    static let searchLimit = 12_000
    static let searchResultLimit = 250

    static func ensureSafeFile(_ url: URL, root: String) throws {
        let rootPath = ContainerDiscoveryMerger.canonicalPath(root)
        let filePath = ContainerDiscoveryMerger.canonicalPath(url.path)
        guard filePath.hasPrefix(rootPath + "/") else { throw ToolboxError.outsideRoot }
        let attrs = try url.resourceValues(forKeys: [
            .isRegularFileKey, .isSymbolicLinkKey, .isDirectoryKey
        ])
        guard attrs.isSymbolicLink != true else { throw ToolboxError.symlink }
        guard attrs.isDirectory != true, attrs.isRegularFile == true else {
            throw ToolboxError.directory
        }
    }

    static func formatBytes(_ number: Int64) -> String {
        ByteCountFormatter.string(fromByteCount: number, countStyle: .file)
    }

    static func hexString(_ data: Data) -> String {
        let bytes = [UInt8](data)
        return stride(from: 0, to: bytes.count, by: 16).map { offset in
            bytes[offset..<min(offset + 16, bytes.count)].map {
                String(format: "%02X", $0)
            }.joined(separator: " ")
        }.joined(separator: "\n")
    }

    static func decodeHex(_ string: String) throws -> Data {
        let tokens = string.split(whereSeparator: { $0.isWhitespace })
        var bytes = [UInt8]()
        bytes.reserveCapacity(tokens.count)
        for token in tokens {
            guard token.count == 2, let byte = UInt8(token, radix: 16) else {
                throw ToolboxError.invalidHex
            }
            bytes.append(byte)
        }
        guard bytes.count <= Int(hexLimit) else { throw ToolboxError.tooLarge }
        return Data(bytes)
    }

    static func plistXML(from data: Data) throws -> String {
        let value = try PropertyListSerialization.propertyList(
            from: data, options: [], format: nil
        )
        let xml = try PropertyListSerialization.data(
            fromPropertyList: value, format: .xml, options: 0
        )
        guard let result = String(data: xml, encoding: .utf8) else {
            throw ToolboxError.invalidText
        }
        return result
    }

    static func plistData(from xml: String, original: Data) throws -> Data {
        guard let bytes = xml.data(using: .utf8) else { throw ToolboxError.invalidText }
        let value = try PropertyListSerialization.propertyList(
            from: bytes, options: [], format: nil
        )
        var originalFormat = PropertyListSerialization.PropertyListFormat.xml
        _ = try PropertyListSerialization.propertyList(
            from: original, options: [], format: &originalFormat
        )
        return try PropertyListSerialization.data(
            fromPropertyList: value, format: originalFormat, options: 0
        )
    }

    static func sha256(for url: URL, root: String) throws -> String {
        try ensureSafeFile(url, root: root)
        let handle = try FileHandle(forReadingFrom: url)
        defer { try? handle.close() }
        var digest = SHA256()
        while let chunk = try handle.read(upToCount: 1_048_576), !chunk.isEmpty {
            digest.update(data: chunk)
        }
        return digest.finalize().map { String(format: "%02x", $0) }.joined()
    }

    private static func backupDirectory() throws -> URL {
        let docs = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]
        let folder = docs.appendingPathComponent("3105-Advanced-Backups", isDirectory: true)
        try FileManager.default.createDirectory(
            at: folder, withIntermediateDirectories: true
        )
        return folder
    }

    static func backups(for path: String) -> [ToolboxBackup] {
        guard let directory = try? backupDirectory(),
              let urls = try? FileManager.default.contentsOfDirectory(
                at: directory, includingPropertiesForKeys: nil
              ) else { return [] }
        return urls.filter { $0.pathExtension == "json" }.compactMap {
            guard let contents = try? Data(contentsOf: $0),
                  let record = try? JSONDecoder().decode(ToolboxBackup.self, from: contents),
                  record.originalPath == path else { return nil }
            return record
        }.sorted { $0.createdAt > $1.createdAt }
    }

    static func backup(_ url: URL, root: String) throws -> ToolboxBackup {
        try ensureSafeFile(url, root: root)
        let folder = try backupDirectory()
        let id = UUID().uuidString
        let destination = folder.appendingPathComponent(id + ".bak")
        try FileManager.default.copyItem(at: url, to: destination)
        do {
            let attrs = try FileManager.default.attributesOfItem(atPath: destination.path)
            let record = ToolboxBackup(
                id: id, originalPath: url.path,
                filename: url.lastPathComponent,
                createdAt: Date(),
                byteCount: (attrs[.size] as? NSNumber)?.int64Value ?? 0
            )
            let meta = folder.appendingPathComponent(id + ".json")
            try JSONEncoder().encode(record).write(to: meta, options: .atomic)
            return record
        } catch {
            try? FileManager.default.removeItem(at: destination)
            throw ToolboxError.backupFailure
        }
    }

    static func save(_ content: Data, target: URL, root: String) throws -> ToolboxBackup {
        try ensureSafeFile(target, root: root)
        guard Int64(content.count) <= textLimit else { throw ToolboxError.tooLarge }
        let backup = try self.backup(target, root: root)
        let temp = FileManager.default.temporaryDirectory
            .appendingPathComponent("3105-toolbox-" + UUID().uuidString)
        defer { try? FileManager.default.removeItem(at: temp) }
        try content.write(to: temp, options: .atomic)
        _ = try FileReplacementService.replace(target: target, with: temp)
        return backup
    }

    static func restore(_ record: ToolboxBackup, target: URL, root: String) throws {
        guard record.originalPath == target.path else { throw ToolboxError.outsideRoot }
        try ensureSafeFile(target, root: root)
        let folder = try backupDirectory()
        let source = folder.appendingPathComponent(record.id + ".bak")
        guard FileManager.default.fileExists(atPath: source.path) else {
            throw ToolboxError.emptyFile
        }
        _ = try self.backup(target, root: root) // reversible restore
        _ = try FileReplacementService.replace(target: target, with: source)
    }

    static func findFiles(in directory: URL, root: String, keyword: String) throws
        -> [ToolboxSearchHit] {
        let rootPath = ContainerDiscoveryMerger.canonicalPath(root)
        let searchPath = ContainerDiscoveryMerger.canonicalPath(directory.path)
        guard searchPath == rootPath || searchPath.hasPrefix(rootPath + "/") else {
            throw ToolboxError.outsideRoot
        }
        guard let walker = FileManager.default.enumerator(
            at: directory,
            includingPropertiesForKeys: [.isDirectoryKey, .isSymbolicLinkKey],
            options: [.skipsPackageDescendants],
            errorHandler: { _, _ in true }
        ) else { throw ToolboxError.emptyFile }
        var found: [ToolboxSearchHit] = []
        var scanned = 0
        let needle = keyword.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !needle.isEmpty else { return found }
        for case let child as URL in walker {
            scanned += 1
            if scanned > searchLimit || found.count >= searchResultLimit { break }
            // URL enumeration does not descend into symbolic links.
            guard child.lastPathComponent.localizedCaseInsensitiveContains(needle) else { continue }
            guard let values = try? child.resourceValues(forKeys: [
                .isDirectoryKey, .isSymbolicLinkKey
            ]) else { continue }
            if values.isSymbolicLink == true {
                walker.skipDescendants()
                continue
            }
            found.append(ToolboxSearchHit(path: child.path, isDirectory: values.isDirectory == true))
        }
        return found
    }
}

struct FileOperationClock {
    private var start: TimeInterval?
    private var duration: TimeInterval?
    mutating func begin() {
        start = ProcessInfo.processInfo.systemUptime
        duration = nil
    }
    mutating func finish() {
        guard let start else { return }
        duration = ProcessInfo.processInfo.systemUptime - start
        self.start = nil
    }
    var elapsed: String {
        let now = ProcessInfo.processInfo.systemUptime
        let seconds = duration ?? (now - (start ?? now))
        return String(format: "%.2f giây", max(0, seconds))
    }
    @ViewBuilder func row(_ title: String) -> some View {
        if start != nil || duration != nil {
            HStack(spacing: 8) {
                if start != nil {
                    ProgressView().controlSize(.small)
                    Text("Đang " + title + "…")
                    TimelineView(.periodic(from: .now, by: 0.1)) { _ in
                        Text(elapsed).monospacedDigit()
                    }
                } else {
                    Image(systemName: "stopwatch")
                    Text("Thời gian " + title + " · " + elapsed).monospacedDigit()
                }
            }
            .font(.caption.weight(.medium))
            .padding(8)
            .frame(maxWidth: .infinity)
            .background(.thinMaterial)
        }
    }
}

struct FilzaAdvancedInspector: View {
    let target: ToolboxFileTarget
    @Environment(\.dismiss) private var dismiss
    @State private var mode: ToolboxMode = .information
    @State private var original: Data?
    @State private var textBuffer = ""
    @State private var validUTF8 = false
    @State private var plistBuffer = ""
    @State private var hexBuffer = ""
    @State private var hexPreviewOnly = false
    @State private var hexPreviewError: String?
    @State private var addressQuery = ""
    @State private var currentHexOffset: Int64 = 0
    @State private var addressStatus = ""
    @State private var hexPage = Data()
    @State private var pendingHexData: Data?
    @State private var selectedHexIndex: Int?
    @State private var byteEdit = ""
    @State private var showByteEditor = false
    @State private var bytes: Int64 = 0
    @State private var modified = ""
    @State private var permissions = ""
    @State private var hashValue = ""
    @State private var message: String?
    @State private var showSaveConfirm = false
    @State private var restoreChoice: ToolboxBackup?
    @State private var showRestoreConfirm = false
    @State private var savedCopies: [ToolboxBackup] = []
    @State private var restoreClock = FileOperationClock()
    @State private var busy = false

    private var isEditable: Bool {
        switch mode {
        case .information: return false
        case .text: return validUTF8 && original != nil && bytes <= ToolboxIO.textLimit
        case .plist: return !plistBuffer.isEmpty
        case .hex: return original != nil && bytes <= ToolboxIO.textLimit
        }
    }

    var body: some View {
        NavigationStack {
            VStack(spacing: 12) {
                restoreClock.row("khôi phục tệp")
                Picker("Chế độ", selection: $mode) {
                    ForEach(ToolboxMode.allCases) { item in
                        Text(item.rawValue).tag(item)
                    }
                }
                .pickerStyle(.segmented)
                .padding(.horizontal)
                Group {
                    switch mode {
                    case .information: informationView
                    case .text: editorView(text: $textBuffer, hint: "UTF-8 · tối đa 2 MB")
                    case .plist: editorView(text: $plistBuffer, hint: "XML Plist · kiểm tra cấu trúc trước khi lưu")
                    case .hex: hexGridEditor
                    }
                }
                .frame(maxWidth: .infinity, maxHeight: .infinity)
            }
            .disabled(busy)
            .interactiveDismissDisabled(busy)
            .background(AppTheme.pageBackground)
            .navigationTitle(target.url.lastPathComponent)
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .navigationBarLeading) {
                    Button("Đóng") { dismiss() }.disabled(busy)
                }
                ToolbarItem(placement: .navigationBarTrailing) {
                    if isEditable {
                        Button("Lưu") { showSaveConfirm = true }
                            .fontWeight(.semibold)
                            .disabled(busy)
                    }
                }
            }
            .confirmationDialog(
                "Sao lưu tệp gốc và ghi thay đổi?",
                isPresented: $showSaveConfirm,
                titleVisibility: .visible
            ) {
                Button("Sao lưu và lưu tệp") { saveChanges() }
                Button("Hủy", role: .cancel) {}
            } message: {
                Text("3105 lưu một bản sao dự phòng trong Documents trước khi thay thế.")
            }
            .confirmationDialog(
                "Khôi phục bản sao lưu?",
                isPresented: $showRestoreConfirm,
                titleVisibility: .visible
            ) {
                Button("Sao lưu hiện tại rồi khôi phục") { restoreBackup() }
                Button("Hủy", role: .cancel) {}
            }
            .alert("3105 File Tools", isPresented: Binding(
                get: { message != nil },
                set: { if !$0 { message = nil } }
            )) {
                Button("OK") { message = nil }
            } message: { Text(message ?? "") }
            .onAppear { reload() }
        }
    }

    private func editorView(text: Binding<String>, hint: String) -> some View {
        VStack(alignment: .leading, spacing: 8) {
            Text(hint)
                .font(.caption)
                .foregroundStyle(.secondary)
            if isEditable || (mode == .hex && !text.wrappedValue.isEmpty) {
                TextEditor(text: text)
                    .font(.system(size: 13, design: .monospaced))
                    .autocorrectionDisabled()
                    .textInputAutocapitalization(.never)
                    .disabled(!isEditable)
                    .scrollContentBackground(.hidden)
                    .padding(5)
                    .background(AppTheme.elevatedSurface,
                                in: RoundedRectangle(cornerRadius: 16))
            } else {
                VStack(spacing: 12) {
                    Image(systemName: "doc.badge.ellipsis")
                        .font(.system(size: 32))
                        .foregroundStyle(.secondary)
                    Text("Không hỗ trợ chỉnh sửa")
                        .font(.headline)
                    Text("Kiểm tra định dạng hoặc kích thước tệp.")
                        .font(.caption)
                        .foregroundStyle(.secondary)
                }
                .frame(maxWidth: .infinity, maxHeight: .infinity)
            }
        }
        .padding(.horizontal, 16)
        .padding(.bottom, 12)
    }

    private var hexGridEditor: some View {
        VStack(spacing: 7) {
            HStack(spacing: 8) {
                TextField("Offset: 0x1000 hoặc 4096", text: $addressQuery)
                    .textFieldStyle(.roundedBorder)
                    .textInputAutocapitalization(.never)
                    .keyboardType(.asciiCapable)
                Button("Đi đến") { jumpToHexAddress() }
                    .buttonStyle(.borderedProminent)
            }
            .padding(.horizontal, 10)
            Text(addressStatus.isEmpty
                 ? "0x" + String(currentHexOffset, radix: 16).uppercased() + " · " + String(bytes) + " byte"
                 : addressStatus)
                .font(.system(size: 11, design: .monospaced))
                .foregroundStyle(.secondary)
            GeometryReader { geometry in
                let rowWidth = max(geometry.size.width - 12, 250)
                let byteWidth = (rowWidth - 84 - 68) / 8
                ScrollView([.vertical, .horizontal]) {
                    LazyVStack(alignment: .leading, spacing: 5) {
                        ForEach(0..<((hexPage.count + 7) / 8), id: \.self) { rowIndex in
                            HStack(spacing: 0) {
                                Text(String(format: "%08llX", currentHexOffset + Int64(rowIndex * 8)))
                                    .foregroundStyle(.cyan)
                                    .frame(width: 84, alignment: .leading)
                                ForEach(0..<8, id: \.self) { column in
                                    let index = rowIndex * 8 + column
                                    if index < hexPage.count {
                                        Button {
                                            selectedHexIndex = index
                                            byteEdit = String(format: "%02X", hexPage[index])
                                            showByteEditor = true
                                        } label: {
                                            Text(String(format: "%02X", hexPage[index]))
                                                .foregroundStyle(.white)
                                                .frame(width: byteWidth)
                                        }
                                        .buttonStyle(.plain)
                                    } else {
                                        Text("  ").frame(width: byteWidth)
                                    }
                                }
                                Text(String((rowIndex * 8..<min((rowIndex + 1) * 8, hexPage.count)).map { i in
                                    let b = hexPage[i]
                                    return b >= 32 && b <= 126 ? Character(UnicodeScalar(Int(b))!) : "."
                                }))
                                .foregroundStyle(.cyan.opacity(0.8))
                                .frame(width: 68, alignment: .leading)
                            }
                            .font(.system(size: 11, design: .monospaced))
                            .frame(height: 20)
                        }
                    }
                    .padding(6)
                    .frame(minWidth: rowWidth, alignment: .leading)
                }
                .background(Color(red: 0.08, green: 0.09, blue: 0.12))
            }
            HStack {
                Text("8 byte / dòng · Chạm byte để sửa")
                Spacer()
                Text(isEditable ? "Chạm byte để sửa" : "Chỉ xem")
            }
            .font(.caption2)
            .foregroundStyle(.secondary)
            .padding(.horizontal, 10)
        }
        .alert("Sửa byte Hex", isPresented: $showByteEditor) {
            TextField("00–FF", text: $byteEdit)
                .textInputAutocapitalization(.characters)
            Button("Hủy", role: .cancel) {}
            Button("Áp dụng") { applyHexByte() }
                .disabled(!isEditable)
        } message: {
            Text(!isEditable ? "Đang xem vùng dữ liệu không thể chỉnh sửa." : "Nhập hai ký tự Hex (00–FF). Sau đó chọn Lưu để sao lưu và ghi tệp.")
        }
    }

    private func applyHexByte() {
        guard isEditable, let index = selectedHexIndex,
              index < hexPage.count, byteEdit.count == 2,
              let value = UInt8(byteEdit, radix: 16),
              var data = pendingHexData ?? original else {
            message = "Byte không hợp lệ hoặc không có quyền ghi."
            return
        }
        let absolute = Int(currentHexOffset) + index
        guard absolute < data.count else { return }
        data[absolute] = value
        pendingHexData = data
        hexPage[index] = value
        addressStatus = "Đã thay byte tại 0x" + String(absolute, radix: 16).uppercased() + " · Nhấn Lưu để ghi tệp"
    }

    private func loadHexPage(_ offset: Int64) throws {
        let handle = try FileHandle(forReadingFrom: target.url)
        defer { try? handle.close() }
        try handle.seek(toOffset: UInt64(offset))
        hexPage = try handle.read(upToCount: 4096) ?? Data()
    }

    private var hexAddressEditor: some View {
        VStack(alignment: .leading, spacing: 8) {
            HStack(spacing: 8) {
                TextField("Địa chỉ 0x1000 hoặc 4096", text: $addressQuery)
                    .textInputAutocapitalization(.never)
                    .autocorrectionDisabled()
                    .keyboardType(.asciiCapable)
                    .textFieldStyle(.roundedBorder)
                Button("Đi đến") { jumpToHexAddress() }
                    .buttonStyle(.borderedProminent)
            }
            Text(addressStatus.isEmpty
                 ? "Offset 0x" + String(currentHexOffset, radix: 16).uppercased() + " · " + String(bytes) + " byte"
                 : addressStatus)
                .font(.caption.monospaced())
                .foregroundStyle(.secondary)
            editorView(text: $hexBuffer, hint: hexPreviewOnly
                       ? "Đang xem 128 KB từ offset đã chọn · chỉ đọc"
                       : "Hex · có thể chỉnh sửa tệp nhỏ · tự động sao lưu")
        }
        .padding(.horizontal, 12)
    }

    private func jumpToHexAddress() {
        let raw = addressQuery.trimmingCharacters(in: .whitespacesAndNewlines)
        let isHex = raw.lowercased().hasPrefix("0x")
        let numeric = isHex ? String(raw.dropFirst(2)) : raw
        guard !numeric.isEmpty,
              let offset = Int64(numeric, radix: isHex ? 16 : 10),
              offset >= 0, offset < bytes else {
            addressStatus = "Địa chỉ không hợp lệ hoặc vượt kích thước tệp."
            return
        }
        do {
            try ToolboxIO.ensureSafeFile(target.url, root: target.rootPath)
            let handle = try FileHandle(forReadingFrom: target.url)
            defer { try? handle.close() }
            try handle.seek(toOffset: UInt64(offset))
            let data = try handle.read(upToCount: Int(ToolboxIO.hexLimit)) ?? Data()
            guard !data.isEmpty else {
                addressStatus = "Không đọc được dữ liệu tại offset này."
                return
            }
            hexBuffer = ToolboxIO.hexString(data)
            currentHexOffset = offset
            try loadHexPage(offset)
            hexPreviewOnly = bytes > ToolboxIO.textLimit
            addressStatus = "Offset 0x" + String(offset, radix: 16).uppercased()
                + " · " + String(data.count) + " byte"
        } catch {
            addressStatus = "Lỗi đọc địa chỉ: " + error.localizedDescription
        }
    }

    private var informationView: some View {
        List {
            Section("Chi tiết tệp") {
                LabeledContent("Tên", value: target.url.lastPathComponent)
                LabeledContent("Kích thước", value: ToolboxIO.formatBytes(bytes))
                LabeledContent("Sửa lần cuối", value: modified)
                LabeledContent("Quyền POSIX", value: permissions)
                Text(target.url.path)
                    .font(.system(size: 11, design: .monospaced))
                    .textSelection(.enabled)
            }
            Section("SHA-256") {
                if hashValue.isEmpty {
                    HStack { ProgressView(); Text("Đang tính mã băm…") }
                } else {
                    Text(hashValue)
                        .font(.system(size: 11, design: .monospaced))
                        .textSelection(.enabled)
                    Button("Sao chép SHA-256") {
                        UIPasteboard.general.string = hashValue
                    }
                }
            }
            Section("Sao lưu / khôi phục") {
                Button("Tạo bản sao lưu ngay") { makeBackupOnly() }.disabled(busy)
                if savedCopies.isEmpty {
                    Text("Chưa có bản sao lưu")
                        .foregroundStyle(.secondary)
                }
                ForEach(savedCopies.prefix(10)) { record in
                    Button {
                        restoreChoice = record
                        showRestoreConfirm = true
                    } label: {
                        VStack(alignment: .leading, spacing: 3) {
                            Text(record.createdAt.formatted(
                                date: .numeric, time: .shortened
                            ))
                            Text(ToolboxIO.formatBytes(record.byteCount) + " · Khôi phục")
                                .font(.caption)
                                .foregroundStyle(.secondary)
                        }
                    }
                }
            }
        }
        .scrollContentBackground(.hidden)
    }

    private func reload() {
        do {
            try ToolboxIO.ensureSafeFile(target.url, root: target.rootPath)
            let attrs = try FileManager.default.attributesOfItem(
                atPath: target.url.path
            )
            bytes = (attrs[.size] as? NSNumber)?.int64Value ?? 0
            modified = (attrs[.modificationDate] as? Date)?
                .formatted(date: .abbreviated, time: .shortened) ?? "—"
            let perm = (attrs[.posixPermissions] as? NSNumber)?.uint16Value ?? 0
            permissions = String(format: "%04o", perm)
            savedCopies = ToolboxIO.backups(for: target.url.path)
            original = nil
            textBuffer = ""
            validUTF8 = false
            plistBuffer = ""
            hexBuffer = ""
            hexPreviewOnly = false
            hexPreviewError = nil
            hexPage = Data()
            pendingHexData = nil
            currentHexOffset = 0
            addressStatus = ""
            if bytes > ToolboxIO.hexLimit {
                let handle = try FileHandle(forReadingFrom: target.url)
                defer { try? handle.close() }
                let prefix = try handle.read(upToCount: Int(ToolboxIO.hexLimit)) ?? Data()
                hexBuffer = ToolboxIO.hexString(prefix)
                hexPreviewOnly = true
            }
            if bytes <= ToolboxIO.textLimit {
                let contents = try Data(contentsOf: target.url)
                original = contents
                if let text = String(data: contents, encoding: .utf8) {
                    textBuffer = text
                    validUTF8 = true
                }
                if target.url.pathExtension.lowercased() == "plist" {
                    plistBuffer = (try? ToolboxIO.plistXML(from: contents)) ?? ""
                }
                if bytes <= ToolboxIO.hexLimit {
                    hexBuffer = ToolboxIO.hexString(contents)
                }
            }
            try loadHexPage(0)
            hashValue = ""
            let url = target.url, root = target.rootPath
            DispatchQueue.global(qos: .utility).async {
                let digest = (try? ToolboxIO.sha256(for: url, root: root)) ?? ""
                DispatchQueue.main.async { hashValue = digest }
            }
        } catch {
            message = "Không mở được tệp: " + error.localizedDescription
        }
    }

    private func changedData() throws -> Data {
        switch mode {
        case .information: throw ToolboxError.invalidText
        case .text:
            guard original != nil, let data = textBuffer.data(using: .utf8),
                  Int64(data.count) <= ToolboxIO.textLimit else {
                throw ToolboxError.tooLarge
            }
            return data
        case .plist:
            guard let original else { throw ToolboxError.emptyFile }
            return try ToolboxIO.plistData(from: plistBuffer, original: original)
        case .hex:
            if let pendingHexData { return pendingHexData }
            return try ToolboxIO.decodeHex(hexBuffer)
        }
    }

    private func saveChanges() {
        guard !busy else { return }
        busy = true
        do {
            let data = try changedData()
            let backup = try ToolboxIO.save(
                data, target: target.url, root: target.rootPath
            )
            busy = false
            reload()
            message = "Đã lưu thành công. Đã sao lưu tệp gốc: " + backup.id
        } catch {
            busy = false
            message = "Không lưu được: " + error.localizedDescription
        }
    }

    private func makeBackupOnly() {
        do {
            let record = try ToolboxIO.backup(target.url, root: target.rootPath)
            savedCopies = ToolboxIO.backups(for: target.url.path)
            message = "Đã sao lưu: " + record.filename
        } catch {
            message = "Không sao lưu được: " + error.localizedDescription
        }
    }

    private func restoreBackup() {
        guard !busy, let record = restoreChoice else { return }
        restoreChoice = nil
        busy = true
        restoreClock.begin()
        let file = target
        DispatchQueue.global(qos: .userInitiated).async {
            let result = Result {
                try ToolboxIO.restore(record, target: file.url, root: file.rootPath)
            }
            DispatchQueue.main.async {
                restoreClock.finish()
                busy = false
                switch result {
                case .success:
                    reload()
                    if message == nil {
                        message = "Đã khôi phục tệp trong " + restoreClock.elapsed + ". Đã sao lưu tệp trước khi khôi phục."
                    }
                case .failure(let error):
                    message = "Không khôi phục được sau " + restoreClock.elapsed + ". " + error.localizedDescription
                }
            }
        }
    }
}

struct FilzaDeepSearch: View {
    let rootPath: String
    let startingPath: String
    @Environment(\.dismiss) private var dismiss
    @State private var query = ""
    @State private var found: [ToolboxSearchHit] = []
    @State private var scanClock = FileOperationClock()
    @State private var scanning = false
    @State private var notice: String?
    @State private var target: ToolboxFileTarget?

    var body: some View {
        NavigationStack {
            VStack(spacing: 12) {
                HStack {
                    TextField("Tên tệp hoặc thư mục", text: $query)
                        .textFieldStyle(.roundedBorder)
                        .textInputAutocapitalization(.never)
                        .autocorrectionDisabled()
                        .onSubmit(startSearch)
                    Button("Tìm") { startSearch() }
                        .buttonStyle(.borderedProminent)
                        .disabled(query.isEmpty || scanning)
                }
                .padding(.horizontal)
                Text("Tìm trong " + startingPath)
                    .font(.caption2.monospaced())
                    .foregroundStyle(.secondary)
                    .lineLimit(2)
                    .padding(.horizontal)
                scanClock.row("quét tệp")
                if let notice {
                    Text(notice).font(.caption).foregroundStyle(.secondary)
                }
                List {
                    ForEach(found) { item in
                        Button {
                            if item.isDirectory {
                                UIPasteboard.general.string = item.path
                                notice = "Đã sao chép đường dẫn thư mục."
                            } else {
                                target = ToolboxFileTarget(
                                    url: URL(fileURLWithPath: item.path),
                                    rootPath: rootPath
                                )
                            }
                        } label: {
                            Label {
                                VStack(alignment: .leading) {
                                    Text((item.path as NSString).lastPathComponent)
                                    Text(item.path)
                                        .font(.caption2.monospaced())
                                        .foregroundStyle(.secondary)
                                        .lineLimit(2)
                                }
                            } icon: {
                                Image(systemName: item.isDirectory ? "folder" : "doc")
                            }
                        }
                    }
                }
                .scrollContentBackground(.hidden)
            }
            .background(AppTheme.pageBackground)
            .navigationTitle("Tìm kiếm sâu")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .navigationBarTrailing) {
                    Button("Đóng") { dismiss() }
                }
            }
            .sheet(item: $target) { item in
                FilzaAdvancedInspector(target: item)
            }
        }
    }

    private func startSearch() {
        guard !scanning else { return }
        let term = query.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !term.isEmpty else { return }
        scanClock.begin()
        found.removeAll()
        scanning = true
        notice = nil
        let root = rootPath
        let current = startingPath
        DispatchQueue.global(qos: .userInitiated).async {
            do {
                let matched = try ToolboxIO.findFiles(
                    in: URL(fileURLWithPath: current),
                    root: root, keyword: term
                )
                DispatchQueue.main.async {
                    found = matched
                    scanClock.finish()
                    scanning = false
                    notice = "\(matched.count) kết quả (giới hạn 250 kết quả / 12.000 mục)"
                }
            } catch {
                DispatchQueue.main.async {
                    scanClock.finish()
                    scanning = false
                    notice = "Không tìm được: " + error.localizedDescription
                }
            }
        }
    }
}

// Favorite file and directory shortcuts remain scoped to the same container.
// They are ordinary app preferences, not a way around iOS sandbox permissions.
enum ToolboxBookmarks {
    private static let key = "3105.advanced.bookmarks"

    static func all(in root: String) -> [String] {
        let rootCanonical = ContainerDiscoveryMerger.canonicalPath(root)
        let saved = UserDefaults.standard.stringArray(forKey: key) ?? []
        return saved.filter {
            let path = ContainerDiscoveryMerger.canonicalPath($0)
            return (path == rootCanonical || path.hasPrefix(rootCanonical + "/")) &&
                FileManager.default.fileExists(atPath: $0)
        }
    }

    static func contains(_ path: String) -> Bool {
        (UserDefaults.standard.stringArray(forKey: key) ?? []).contains(path)
    }

    static func toggle(_ path: String) -> Bool {
        var saved = UserDefaults.standard.stringArray(forKey: key) ?? []
        if let index = saved.firstIndex(of: path) {
            saved.remove(at: index)
        } else {
            saved.append(path)
        }
        UserDefaults.standard.set(saved, forKey: key)
        return saved.contains(path)
    }

    static func remove(_ path: String) {
        let saved = (UserDefaults.standard.stringArray(forKey: key) ?? [])
            .filter { $0 != path }
        UserDefaults.standard.set(saved, forKey: key)
    }
}

struct FilzaFavoritesView: View {
    let rootPath: String
    @Environment(\.dismiss) private var dismiss
    @State private var favorites: [String] = []
    @State private var selectedFile: ToolboxFileTarget?

    var body: some View {
        NavigationStack {
            List {
                Section {
                    if favorites.isEmpty {
                        Label(
                            "Chưa có thư mục yêu thích. Chạm giữ file/thư mục để đánh dấu.",
                            systemImage: "star"
                        )
                        .foregroundStyle(.secondary)
                    }
                    ForEach(favorites, id: \.self) { path in
                        let isDirectory = (try? URL(fileURLWithPath: path)
                            .resourceValues(forKeys: [.isDirectoryKey]))?
                            .isDirectory == true
                        if isDirectory {
                            NavigationLink {
                                FileBrowserView(
                                    containerPath: rootPath,
                                    startPath: path,
                                    title: (path as NSString).lastPathComponent,
                                    bundleID: nil
                                )
                            } label: {
                                favoriteLabel(path: path, symbol: "folder.fill")
                            }
                        } else {
                            Button {
                                selectedFile = ToolboxFileTarget(
                                    url: URL(fileURLWithPath: path),
                                    rootPath: rootPath
                                )
                            } label: {
                                favoriteLabel(path: path, symbol: "doc.fill")
                            }
                        }
                    }
                    .onDelete { offsets in
                        for index in offsets {
                            ToolboxBookmarks.remove(favorites[index])
                        }
                        refresh()
                    }
                } header: {
                    Text("Lối tắt trong vùng dữ liệu đang được phép")
                }
            }
            .navigationTitle("Yêu thích")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .navigationBarTrailing) {
                    Button("Đóng") { dismiss() }
                }
            }
            .onAppear(perform: refresh)
            .sheet(item: $selectedFile) { target in
                FilzaAdvancedInspector(target: target)
            }
        }
    }

    private func favoriteLabel(path: String, symbol: String) -> some View {
        HStack(spacing: 11) {
            Image(systemName: symbol)
                .foregroundStyle(AppTheme.accent)
            VStack(alignment: .leading, spacing: 3) {
                Text((path as NSString).lastPathComponent)
                    .font(.subheadline.weight(.medium))
                    .foregroundStyle(.primary)
                Text(path)
                    .font(.caption2.monospaced())
                    .lineLimit(2)
                    .foregroundStyle(.secondary)
            }
        }
    }

    private func refresh() {
        favorites = ToolboxBookmarks.all(in: rootPath)
    }
}
