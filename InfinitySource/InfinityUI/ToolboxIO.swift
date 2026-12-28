import Foundation
import CryptoKit

// 3105 Advanced File Toolbox. Independent implementation based entirely on
// FileManager and existing 3105 file services; no Filza binaries or APIs.
// Never expands iOS permissions: callers provide an already-accessible root.
struct ToolboxFileTarget: Identifiable {
    let id = UUID()
    let url: URL
    let rootPath: String
}

enum ToolboxMode: String, CaseIterable, Identifiable {
    case information = "Thông tin"
    case text = "Văn bản"
    case plist = "Plist"
    var id: String { rawValue }
}

enum ToolboxError: LocalizedError {
    case outsideRoot, symlink, directory, tooLarge, invalidText
    case emptyFile, backupFailure, changed, corrupt, unsupported

    var errorDescription: String? {
        switch self {
        case .changed: return "Tệp đã thay đổi sau khi mở. Hãy nạp lại trước khi ghi."
        case .corrupt: return "Bản sao bị thiếu hoặc sai SHA-256. Đã hủy khôi phục."
        case .unsupported: return "Loại tệp hoặc thao tác này không được hỗ trợ."
        case .outsideRoot: return "Tệp nằm ngoài thư mục có quyền truy cập."
        case .symlink: return "Không sửa qua đường dẫn liên kết (symlink)."
        case .directory: return "Công cụ này chỉ sửa tệp, không sửa thư mục."
        case .tooLarge: return "Tệp quá lớn cho trình chỉnh sửa. Vẫn có thể xem thông tin."
        case .invalidText: return "Nội dung không phải văn bản UTF-8 hợp lệ."
        case .emptyFile: return "Tệp không còn tồn tại hoặc không thể đọc."
        case .backupFailure: return "Không sao lưu được tệp gốc. Đã hủy thao tác ghi."
        }
    }
}

struct ToolboxBackup: Codable, Identifiable {
    let id: String
    let originalPath: String
    let filename: String
    let createdAt: Date
    let digest: String
    let byteCount: Int64
}

struct ToolboxSearchHit: Identifiable {
    let path: String
    let isDirectory: Bool
    var id: String { path }
}

enum ToolboxIO {
    static let textLimit: Int64 = 2 * 1_024 * 1_024
    static let searchLimit = 12_000
    static let searchResultLimit = 250

    private static let fm = FileManager.default
    static func safe(_ url:URL, root:String, allowRoot:Bool = false) throws {
        guard url.isFileURL else { throw ToolboxError.outsideRoot }
        if (try? fm.attributesOfItem(atPath:url.path)[.type] as? FileAttributeType) == .typeSymbolicLink {
            throw ToolboxError.symlink
        }
        let top = URL(fileURLWithPath:root,isDirectory:true).standardizedFileURL
        let item = url.standardizedFileURL
        guard url.isFileURL, top.path != "/", item.path.hasPrefix(top.path + "/") || (allowRoot && item.path == top.path) else { throw ToolboxError.outsideRoot }
        var current = top
        let relative = item.pathComponents.dropFirst(top.pathComponents.count)
        for part in [""] + Array(relative) {
            if !part.isEmpty { current.appendPathComponent(part) }
            let attrs = try fm.attributesOfItem(atPath:current.path)
            let kind = attrs[.type] as? FileAttributeType
            guard kind == .typeRegular || kind == .typeDirectory else { throw ToolboxError.symlink }
            if current.path != item.path && kind != .typeDirectory { throw ToolboxError.outsideRoot }
        }
        let canonical = item.resolvingSymlinksInPath().path
        let allowed = top.resolvingSymlinksInPath().path
        guard (allowRoot && canonical == allowed) || canonical.hasPrefix(allowed + "/") else { throw ToolboxError.outsideRoot }
    }

    static func ensureSafeFile(_ url: URL, root: String) throws {
        try safe(url,root:root)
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

    static func float32(_ data:Data, at index:Int) -> Float? {
        guard index >= 0, index <= data.count - 4 else { return nil }
        return UnityFSEngine.readFloat32(data,at:index)
    }
    static func plistXML(from data: Data) throws -> String {
        let value = try PropertyListSerialization.propertyList(
            from: data, options: [], format: nil
        )
        let xml = try PropertyListSerialization.data(
            fromPropertyList: value, format: .xml, options: 0
        )
        guard xml.count <= Int(textLimit), let result = String(data: xml, encoding: .utf8) else {
            throw ToolboxError.invalidText
        }
        return result
    }

    static func plistData(from xml: String, original: Data) throws -> Data {
        guard let bytes = xml.data(using: .utf8), bytes.count <= Int(textLimit) else { throw ToolboxError.invalidText }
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
        #if TUN_TEST
        let docs = URL(fileURLWithPath:"Samples",isDirectory:true)
        #else
        let docs = try fm.url(for:.applicationSupportDirectory,in:.userDomainMask,appropriateFor:nil,create:true)
        #endif
        let folder = docs.appendingPathComponent("InfintyToolboxHistory", isDirectory: true)
        try FileManager.default.createDirectory(
            at: folder, withIntermediateDirectories: true
        )
        return folder
    }

    static func stableKey(_ path:String) -> String {
        if let docs = fm.urls(for:.documentDirectory,in:.userDomainMask).first?.path, path.hasPrefix(docs + "/") {
            return "Infinty:" + String(path.dropFirst(docs.count))
        }
        return path
    }

    static func backups(for path: String) -> [ToolboxBackup] {
        guard let directory = try? backupDirectory(),
              let urls = try? FileManager.default.contentsOfDirectory(
                at: directory, includingPropertiesForKeys: nil
              ) else { return [] }
        return urls.filter { $0.pathExtension == "json" }.compactMap {
            guard let contents = try? Data(contentsOf: $0),
                  let record = try? JSONDecoder().decode(ToolboxBackup.self, from: contents),
                  record.originalPath == stableKey(path), UUID(uuidString:record.id) != nil else { return nil }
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
                id: id, originalPath: stableKey(url.path),
                filename: url.lastPathComponent,
                createdAt: Date(),
                digest:try sha256(for:destination,root:folder.path),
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

    private static func coordinated(_ url:URL, body:(URL)throws -> Void) throws {
        var error:NSError?
        var result: Result<Void, Error>?
        let coordinator = NSFileCoordinator(filePresenter:nil)
        coordinator.coordinate(writingItemAt:url,options:.forReplacing,error:&error) { actual in
            result = Result { try body(actual) }
        }
        if let error = error { throw error }
        guard let response = result else { throw ToolboxError.emptyFile }
        try response.get()
    }
    static func save(_ content: Data, target: URL, root: String, expected:Data) throws {
        guard Int64(content.count) <= textLimit else { throw ToolboxError.tooLarge }
        try coordinated(target) { actual in
            try ensureSafeFile(actual,root:root)
            guard actual.standardizedFileURL.path == target.standardizedFileURL.path,
                  try sha256(for:actual,root:root) == AvatarVault.hash(expected) else { throw ToolboxError.changed }
            if content == expected { return }
            let prior = try backup(actual,root:root)
            guard prior.digest == AvatarVault.hash(expected), try sha256(for:actual,root:root) == prior.digest else { throw ToolboxError.changed }
            try content.write(to:actual,options:.atomic)
            guard try sha256(for:actual,root:root) == AvatarVault.hash(content) else { throw ToolboxError.corrupt }
        }
    }

    static func restore(_ record: ToolboxBackup, target: URL, root: String) throws {
        guard record.originalPath == stableKey(target.path),UUID(uuidString:record.id) != nil else { throw ToolboxError.outsideRoot }
        let folder = try backupDirectory()
        let source = folder.appendingPathComponent(record.id + ".bak")
        guard try sha256(for:source,root:folder.path) == record.digest else { throw ToolboxError.corrupt }
        try coordinated(target) { actual in
            try ensureSafeFile(actual,root:root)
            guard actual.standardizedFileURL.path == target.standardizedFileURL.path else { throw ToolboxError.outsideRoot }
            let prior = try backup(actual,root:root)
            let stage = actual.deletingLastPathComponent().appendingPathComponent(".infinty-" + UUID().uuidString)
            try fm.copyItem(at:source,to:stage)
            defer { if fm.fileExists(atPath:stage.path) { try? fm.removeItem(at:stage) } }
            guard try sha256(for:stage,root:root) == record.digest, try sha256(for:actual,root:root) == prior.digest else { throw ToolboxError.changed }
            _ = try fm.replaceItemAt(actual,withItemAt:stage)
            guard try sha256(for:actual,root:root) == record.digest else { throw ToolboxError.corrupt }
        }
    }

    static func findFiles(in directory: URL, root: String, keyword: String) throws
        -> [ToolboxSearchHit] {
        try safe(directory,root:root,allowRoot:true)
        guard let walker = FileManager.default.enumerator(
            at: directory,
            includingPropertiesForKeys: [.isDirectoryKey, .isSymbolicLinkKey],
            options: [.skipsPackageDescendants,.skipsHiddenFiles],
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
            guard let values = try? child.resourceValues(forKeys: [
                .isDirectoryKey, .isSymbolicLinkKey
            ]) else { continue }
            if values.isSymbolicLink == true {
                walker.skipDescendants()
                continue
            }
            guard child.lastPathComponent.localizedCaseInsensitiveContains(needle),
                  (try? safe(child,root:root)) != nil else { continue }
            found.append(ToolboxSearchHit(path: child.path, isDirectory: values.isDirectory == true))
        }
        return found
    }
}

