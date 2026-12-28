import SwiftUI
import UIKit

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

@MainActor
struct InfintyInspector: View {
    let target: ToolboxFileTarget
    @EnvironmentObject private var destination: AvatarDestination
    private var sameTarget:Bool {
        guard let item = destination.target, item.name == target.url.lastPathComponent else { return false }
        return item.identity == AvatarVault.identity(target.url.deletingLastPathComponent(),item.name)
    }
    private var writeNotice:String {
        if sameTarget {
            return "Đây là đích Avatar. Sửa trực tiếp sẽ tắt tự ghi. Muốn dùng lại tự ghi, hãy khôi phục đúng phiên bản trước đó trong Thông tin."
        }
        return "Infinty giữ bản hiện tại riêng trong lịch sử của tệp."
    }
    @Environment(\.dismiss) private var dismiss
    @State private var mode: ToolboxMode = .information
    @State private var original: Data?
    @State private var textBuffer = ""
    @State private var validUTF8 = false
    @State private var plistBuffer = ""
    @State private var initialText = ""
    @State private var initialPlist = ""
    @State private var hashTicket = UUID()
    @State private var discard = false
    @State private var floatEdit = ""
    @State private var hashesPending = false
    @State private var addressQuery = ""
    @State private var currentHexOffset: Int64 = 0
    @State private var addressStatus = ""
    @State private var hexPage = Data()
    @State private var pendingHexData: Data?
    @State private var selectedHexIndex: Int?
    @State private var byteEdit = ""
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

    private var dirty: Bool {
        pendingHexData != nil || initialText != textBuffer || initialPlist != plistBuffer
    }
    private var isEditable: Bool {
        switch mode {
        case .information: return false
        case .text: return validUTF8 && original != nil && bytes <= ToolboxIO.textLimit
        case .plist: return !initialPlist.isEmpty
        case .hex: return original != nil && bytes <= ToolboxIO.hexLimit
        }
    }

    var body: some View {
        NavigationView {
            VStack(spacing: 12) {
                restoreClock.row("khôi phục tệp")
                Picker("Chế độ", selection: $mode) {
                    ForEach(ToolboxMode.allCases) { item in
                        Text(item.rawValue).tag(item)
                    }
                }
                .pickerStyle(.segmented).disabled(dirty)
                .padding(.horizontal)
                if dirty {
                    HStack {
                        Text("Chưa lưu").font(.caption.bold()).foregroundColor(.orange)
                        Spacer()
                        Button("Bỏ thay đổi") { reload() }.font(.caption.bold())
                    }.padding(.horizontal)
                }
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
            .interactiveDismissDisabled(busy || dirty)
            .background(Ink.canvas)
            .navigationTitle(target.url.lastPathComponent)
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .navigationBarLeading) {
                    Button("Đóng") { if dirty { discard = true } else { dismiss() } }.disabled(busy)
                }
                ToolbarItem(placement: .navigationBarTrailing) {
                    if isEditable {
                        Button("Lưu") { showSaveConfirm = true }
                            .font(.body.weight(.semibold))
                            .disabled(busy || !dirty)
                    }
                }
            }
            .confirmationDialog("Bỏ thay đổi chưa lưu?",isPresented:$discard,titleVisibility:.visible) {
                Button("Bỏ và đóng",role:.destructive) { dismiss() }
                Button("Tiếp tục chỉnh",role:.cancel) {}
            }
            .confirmationDialog(
                "Sao lưu tệp gốc và ghi thay đổi?",
                isPresented: $showSaveConfirm,
                titleVisibility: .visible
            ) {
                Button("Sao lưu và lưu tệp") { saveChanges() }
                Button("Hủy", role: .cancel) {}
            } message: {
                Text(writeNotice)
            }
            .confirmationDialog(
                "Khôi phục bản sao lưu?",
                isPresented: $showRestoreConfirm,
                titleVisibility: .visible
            ) {
                Button("Sao lưu hiện tại rồi khôi phục") { restoreBackup() }
                Button("Hủy", role: .cancel) {}
            }
            .alert("Infinty · Tệp", isPresented: Binding(
                get: { message != nil },
                set: { if !$0 { message = nil } }
            )) {
                Button("OK") { message = nil }
            } message: { Text(message ?? "") }
            .onAppear { reload() }
        }.navigationViewStyle(.stack)
    }

    private func editorView(text: Binding<String>, hint: String) -> some View {
        VStack(alignment: .leading, spacing: 8) {
            Text(hint)
                .font(.caption)
                .foregroundStyle(.secondary)
            if isEditable {
                TextEditor(text: text)
                    .font(.system(size: 13, design: .monospaced))
                    .disableAutocorrection(true)
                    .textInputAutocapitalization(.never)
                    .disabled(!isEditable)

                    .padding(5)
                    .background(Ink.panel,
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

    private static let pageSize: Int64 = 1024
    private var hexGridEditor: some View {
        VStack(spacing:9) {
            HStack(spacing:7) {
                TextField("0xA282 hoặc 41602",text:$addressQuery)
                    .textFieldStyle(.roundedBorder).keyboardType(.asciiCapable)
                    .disableAutocorrection(true).textInputAutocapitalization(.never)
                    .onSubmit { jumpToHexAddress() }
                Button("Đi đến") { jumpToHexAddress() }.buttonStyle(.borderedProminent)
            }.padding(.horizontal,12)
            if !addressStatus.isEmpty {
                Text(addressStatus).font(.caption.monospaced()).foregroundColor(.secondary)
            }
            if let index = selectedHexIndex, index < hexPage.count { byteControls(index) }
            ScrollView([.vertical,.horizontal]) {
                LazyVStack(alignment:.leading,spacing:3) {
                    ForEach(0..<((hexPage.count + 7) / 8),id:\.self) { rowIndex in
                        byteRow(rowIndex)
                    }
                }.padding(6)
            }.id(currentHexOffset).background(Ink.canvas)
            HStack {
                Button { go(max(0,currentHexOffset - Self.pageSize)) } label: {
                    Image(systemName:"chevron.left").frame(width:40,height:36)
                }.disabled(currentHexOffset == 0).accessibilityLabel("Trang trước")
                Spacer()
                VStack(spacing:3) {
                    Text("\(currentHexOffset) – \(currentHexOffset + Int64(hexPage.count)) / \(bytes) B").font(.caption.monospacedDigit())
                    Text(isEditable ? "Chạm byte để chỉnh" : "Chỉ xem · Sửa HEX tối đa 128 KiB").font(.caption2).foregroundColor(.secondary)
                }
                Spacer()
                Button { go(currentHexOffset + Self.pageSize) } label: {
                    Image(systemName:"chevron.right").frame(width:40,height:36)
                }.disabled(currentHexOffset+Int64(hexPage.count) >= bytes).accessibilityLabel("Trang sau")
            }.padding(.horizontal,12)
        }
    }
    private func ascii(_ row:Int) -> String {
        let start = row*8
        return String(decoding:hexPage[start..<min(start+8,hexPage.count)].map { ($0 >= 32 && $0 <= 126) ? $0 : UInt8(46) },as:UTF8.self)
    }
    private func byteRow(_ row:Int) -> some View {
        HStack(spacing:1) {
            Text(String(format:"%08llX",currentHexOffset + Int64(row*8)))
                .foregroundColor(.accentColor).frame(width:71,alignment:.leading)
            ForEach(0..<8,id:\.self) { col in
                let i = row*8 + col
                if i < hexPage.count {
                    Button { selectByte(i) } label: {
                        Text(String(format:"%02X",hexPage[i])).foregroundColor(changed(i) ? .orange : .white)
                            .frame(width:26,height:30)
                            .background(selectedHexIndex == i ? Color.accentColor.opacity(0.38) : Color.clear)
                            .cornerRadius(6)
                    }.buttonStyle(.plain)
                } else { Color.clear.frame(width:26,height:30) }
            }
            Text(ascii(row)).foregroundColor(Ink.muted).frame(width:65,alignment:.leading)
        }.font(.system(size:12,design:.monospaced))
    }
    private func changed(_ index:Int) -> Bool {
        let absolute = Int(currentHexOffset)+index
        guard let data = original, absolute < data.count else { return false }
        return hexPage[index] != data[absolute]
    }
    private func byteControls(_ index:Int) -> some View {
        VStack(alignment:.leading,spacing:7) {
            HStack {
                Text(String(format:"0x%08llX",currentHexOffset + Int64(index))).font(.caption.monospaced())
                TextField("00–FF",text:$byteEdit).frame(width:70).keyboardType(.asciiCapable)
                    .textInputAutocapitalization(.characters).disableAutocorrection(true)
                Button("Đổi byte") { editByte(index,asFloat:false) }.disabled(!isEditable)
                Spacer()
                Button { selectedHexIndex = nil } label: { Image(systemName:"xmark.circle.fill") }.accessibilityLabel("Đóng ô sửa")
            }
            if Int64(index)+currentHexOffset+4 <= bytes && (!floatEdit.isEmpty || isEditable) {
                HStack {
                    Text("Float32 LE").font(.caption.bold())
                    TextField("Giá trị",text:$floatEdit).keyboardType(.asciiCapable)
                        .disableAutocorrection(true).textInputAutocapitalization(.never)
                    Button("Đổi số") { editByte(index,asFloat:true) }.disabled(!isEditable)
                }
            }
        }.textFieldStyle(.roundedBorder).font(.subheadline).padding(.horizontal,12)
    }
    private func selectByte(_ index:Int) {
        guard hexPage.indices.contains(index) else { return }
        selectedHexIndex = index
        byteEdit = String(format:"%02X",hexPage[index])
        let at = Int(currentHexOffset) + index
        let data = pendingHexData ?? original
        if let value = ToolboxIO.float32(data ?? hexPage,at:data == nil ? index : at) {
            floatEdit = BodyLayout.display(value)
        } else { floatEdit = "" }
    }
    private func editByte(_ index:Int,asFloat:Bool) {
        let absolute = Int(currentHexOffset)+index
        guard isEditable, var data = pendingHexData ?? original,data.indices.contains(absolute) else { return }
        if asFloat {
            guard let value = BodyLayout.number(floatEdit),absolute+4 <= data.count else {
                message = "Nhập số Float32 hữu hạn và chọn vị trí còn đủ bốn byte."; return
            }
            UnityFSEngine.writeFloat32(value,into:&data,at:absolute)
        } else {
            guard let parsed = try? ToolboxIO.decodeHex(byteEdit), parsed.count == 1, let value = parsed.first else {
                message = "Nhập đúng hai chữ số HEX từ 00 đến FF."; return
            }
            data[absolute] = value
        }
        pendingHexData = data == original ? nil : data
        go(currentHexOffset)
        selectByte(index)
    }
    private func loadHexPage(_ offset:Int64) throws {
        let start = Int(offset)
        let count = Int(Self.pageSize)
        let page: Data
        if let data = pendingHexData ?? original {
            page = data.subdata(in:start..<min(start+count,data.count))
        } else {
            try ToolboxIO.ensureSafeFile(target.url,root:target.rootPath)
            let handle = try FileHandle(forReadingFrom:target.url)
            defer { try? handle.close() }
            try handle.seek(toOffset:UInt64(offset))
            page = try handle.read(upToCount:count) ?? Data()
        }
        currentHexOffset = offset
        selectedHexIndex = nil
        hexPage = page
        addressStatus = ""
    }
    private func go(_ offset:Int64) {
        guard offset >= 0,offset < bytes else { return }
        do { try loadHexPage(offset) } catch { message = error.localizedDescription }
    }
    private func jumpToHexAddress() {
        let raw = addressQuery.trimmingCharacters(in:.whitespacesAndNewlines)
        let hex = raw.lowercased().hasPrefix("0x")
        guard let offset = Int64(hex ? String(raw.dropFirst(2)) : raw,radix:hex ? 16 : 10),
              offset >= 0,offset < bytes else { addressStatus = "Địa chỉ nằm ngoài tệp."; return }
        let base = offset - offset % 8
        go(base)
        selectByte(Int(offset-base))
    }
    private func infoLine(_ label:String,value:String) -> some View {
        HStack { Text(label); Spacer(); Text(value).foregroundColor(.secondary).multilineTextAlignment(.trailing) }
    }
    private var informationView: some View {
        List {
            if sameTarget { Text(writeNotice).hint() }
            Section(header:Text("Chi tiết tệp")) {
                infoLine("Tên", value: target.url.lastPathComponent)
                infoLine("Kích thước", value: ToolboxIO.formatBytes(bytes))
                infoLine("Sửa lần cuối", value: modified)
                infoLine("Quyền POSIX", value: permissions)
                Text(target.url.path)
                    .font(.system(size: 11, design: .monospaced))
                    .textSelection(.enabled)
            }
            Section(header:Text("SHA-256")) {
                if hashesPending {
                    HStack { ProgressView(); Text("Đang tính mã băm…") }
                } else if hashValue.isEmpty { Text("Không đọc được mã băm.") } else {
                    Text(hashValue)
                        .font(.system(size: 11, design: .monospaced))
                        .textSelection(.enabled)
                    Button("Sao chép SHA-256") {
                        UIPasteboard.general.string = hashValue
                    }
                }
            }
            Section(header:Text("Sao lưu và khôi phục")) {
                Button("Tạo bản sao lưu ngay") { makeBackupOnly() }.disabled(busy)
                if savedCopies.isEmpty {
                    Text("Chưa có bản sao lưu")
                        .foregroundStyle(.secondary)
                }
                ForEach(savedCopies) { record in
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
            hexPage = Data()
            pendingHexData = nil
            selectedHexIndex = nil
            currentHexOffset = 0
            addressStatus = ""
            if bytes <= ToolboxIO.textLimit {
                let contents = try Data(contentsOf:target.url)
                guard contents.count == bytes else { throw ToolboxError.changed }
                original = contents
                if !contents.contains(0), let text = String(data:contents,encoding:.utf8) {
                    validUTF8 = true
                    textBuffer = text
                }
                if target.url.pathExtension.lowercased() == "plist" || contents.starts(with:Data("bplist".utf8)) {
                    plistBuffer = (try? ToolboxIO.plistXML(from:contents)) ?? ""
                }
            }
            initialText = textBuffer
            initialPlist = plistBuffer
            try loadHexPage(0)
            hashValue = ""
            let url = target.url, root = target.rootPath
            let token = UUID()
            hashTicket = token
            hashesPending = true
            Task {
                let digest = await Task.detached(priority:.utility) {
                    (try? ToolboxIO.sha256(for:url,root:root)) ?? ""
                }.value
                if token == hashTicket { hashValue = digest; hashesPending = false }
            }
        } catch {
            message = "Không mở được tệp: " + error.localizedDescription
        }
    }

    private func changedData() throws -> Data {
        let data = try editedBytes()
        if !initialPlist.isEmpty || target.url.pathExtension.lowercased() == "plist" {
            _ = try PropertyListSerialization.propertyList(from:data,options:[],format:nil)
        }
        return data
    }
    private func editedBytes() throws -> Data {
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
            throw ToolboxError.invalidHex
        }
    }

    private func saveChanges() {
        guard !busy, dirty, let snapshot = original else { return }
        let file = target
        busy = true
        Task {
            defer { busy = false }
            do {
                let updated = try changedData()
                try await Task.detached(priority:.userInitiated) {
                    try ToolboxIO.save(updated,target:file.url,root:file.rootPath,expected:snapshot)
                }.value
                if sameTarget { destination.setAuto(false) }
                reload()
                if message == nil { message = "Đã lưu và giữ phiên bản trước trong Thông tin." }
            } catch { message = error.localizedDescription }
        }
    }
    private func makeBackupOnly() {
        guard !busy else { return }
        let file = target
        busy = true
        Task {
            defer { busy = false }
            do {
                _ = try await Task.detached(priority:.userInitiated) {
                    try ToolboxIO.backup(file.url,root:file.rootPath)
                }.value
                savedCopies = ToolboxIO.backups(for:file.url.path)
                message = "Đã lưu thêm một phiên bản."
            } catch { message = error.localizedDescription }
        }
    }
    private func restoreBackup() {
        guard !busy,let record = restoreChoice else { return }
        restoreChoice = nil
        busy = true
        restoreClock.begin()
        let file = target
        Task {
            defer { busy = false; restoreClock.finish() }
            do {
                try await Task.detached(priority:.userInitiated) {
                    try ToolboxIO.restore(record,target:file.url,root:file.rootPath)
                }.value
                if sameTarget { destination.setAuto(false) }
                reload()
                if message == nil { message = "Đã khôi phục. Phiên bản trước khi khôi phục cũng đã được giữ lại." }
            } catch { message = error.localizedDescription }
        }
    }
}
