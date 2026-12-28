import Foundation
import CryptoKit

// The only writable destination is an existing file in the folder explicitly
// granted by the user. This layer never discovers or opens app containers.
enum AvatarVault {
    static let sizeLimit = 32 * 1024 * 1024
    struct Failure: LocalizedError {
        let detail: String
        init(_ detail: String) { self.detail = detail }
        var errorDescription: String? { detail }
    }
    struct Target: Codable, Equatable {
        let bookmark: Data
        let name: String
        let identity: String
        var isLocal: Bool = false
    }
    struct Backup: Codable {
        let name: String
        let identity: String
        let date: Date
        let digest: String
        let content: Data
    }
    struct Receipt: Codable {
        var current: String
        var pending: String?
    }
    struct Selection {
        let token: Data
        let names: [String]
        let folder: URL
        func target(_ name: String) -> Target {
            Target(bookmark:token, name:name, identity:AvatarVault.identity(folder,name), isLocal:AvatarVault.local(folder))
        }
    }
    static func hash(_ d: Data) -> String {
        SHA256.hash(data:d).map { String(format:"%02x",$0) }.joined()
    }
    static func localFolder() -> URL? {
        InfinityWorkspaceFiles.documents.appendingPathComponent("avatar",isDirectory:true)
    }
    static func local(_ folder:URL) -> Bool {
        guard let here = localFolder() else { return false }
        return here.standardizedFileURL.path == folder.standardizedFileURL.path
    }
    static func identity(_ folder:URL, _ name:String) -> String {
        let path = local(folder) ? "Infinty-Documents/avatar/" + name : folder.appendingPathComponent(name).standardizedFileURL.path
        return hash(Data(path.utf8))
    }
    static func allowed(_ name:String) -> Bool {
        name == (name as NSString).lastPathComponent && name.lowercased().hasPrefix("assetindexer") &&
        !name.hasPrefix(".") && !name.contains("/") && !name.contains("\\") && !name.lowercased().contains(".bak")
    }
    private static func folderOK(_ url:URL) throws {
        let info = try url.resourceValues(forKeys:[.isDirectoryKey,.isSymbolicLinkKey])
        guard info.isDirectory == true, info.isSymbolicLink != true else { throw Failure("Thư mục không hợp lệ hoặc là liên kết.") }
    }
    static func locate(_ root:URL) throws -> URL {
        guard root.isFileURL else { throw Failure("Chọn thư mục trong Tệp của iOS.") }
        let current = root.standardizedFileURL
        try folderOK(current)
        guard current.lastPathComponent.lowercased() == "avatar" else { throw Failure("Cần chọn thư mục avatar.") }
        return current
    }
    static func select(_ root: URL) throws -> Selection {
        let access = root.startAccessingSecurityScopedResource()
        defer { if access { root.stopAccessingSecurityScopedResource() } }
        let folder = try locate(root)
        let files = try FileManager.default.contentsOfDirectory(at:folder,includingPropertiesForKeys:[.isRegularFileKey,.isSymbolicLinkKey],options:.skipsHiddenFiles)
        let names = files.filter { file in
            guard allowed(file.lastPathComponent),
                  let info = try? file.resourceValues(forKeys:[.isRegularFileKey,.isSymbolicLinkKey]) else { return false }
            return info.isRegularFile == true && info.isSymbolicLink != true
        }.map { $0.lastPathComponent }.sorted()
        guard !names.isEmpty else { throw Failure("Thư mục avatar chưa có tệp assetindexer. Không tạo hoặc đoán tên tệp đích.") }
        let bookmark = try root.bookmarkData(options:.minimalBookmark,includingResourceValuesForKeys:nil,relativeTo:nil)
        return Selection(token:bookmark,names:names,folder:folder)
    }
    static func prepareLocal(_ name:String,source:Data) throws -> Target {
        guard allowed(name),let folder = localFolder(),source.count <= sizeLimit,compatible(source,source) else {
            throw Failure("Nạp tệp UnityFS hợp lệ có tên bắt đầu bằng assetindexer.")
        }
        let fm = FileManager.default
        if !fm.fileExists(atPath:folder.path) {
            try fm.createDirectory(at:folder,withIntermediateDirectories:false)
        }
        try folderOK(folder)
        let file = folder.appendingPathComponent(name)
        if !fm.fileExists(atPath:file.path) { try source.write(to:file,options:.withoutOverwriting) }
        _ = try read(file)
        return Target(bookmark:Data(),name:name,identity:identity(folder,name),isLocal:true)
    }
    static func withTarget<T>(_ target:Target, _ body:(URL) throws -> T) throws -> T {
        if target.isLocal {
            guard let folder = localFolder(),allowed(target.name),identity(folder,target.name) == target.identity else {
                throw Failure("Không đọc được liên kết cục bộ.")
            }
            try folderOK(folder)
            return try body(folder.appendingPathComponent(target.name))
        }
        var stale = false
        let root = try URL(resolvingBookmarkData:target.bookmark,options:[],relativeTo:nil,bookmarkDataIsStale:&stale)
        let access = root.startAccessingSecurityScopedResource()
        defer { if access { root.stopAccessingSecurityScopedResource() } }
        guard !stale else { throw Failure("Quyền thư mục đã cũ. Chọn lại thư mục avatar.") }
        let folder = try locate(root)
        guard allowed(target.name), identity(folder,target.name) == target.identity else {
            throw Failure("Đường dẫn đã đổi. Hãy chọn lại đúng tệp đích.")
        }
        return try body(folder.appendingPathComponent(target.name))
    }
    static func readTarget(_ target:Target) throws -> Data {
        try withTarget(target) { url in
            var problem: NSError?
            var outcome: Result<Data,Error>?
            let coordinator = NSFileCoordinator(filePresenter:nil)
            coordinator.coordinate(readingItemAt:url,options:[],error:&problem) { file in
                outcome = Result { try read(file) }
            }
            if let failure = problem { throw failure }
            guard let result = outcome else { throw Failure("iOS chưa cấp quyền đọc tệp đích.") }
            return try result.get()
        }
    }
    static func read(_ url:URL) throws -> Data {
        let v = try url.resourceValues(forKeys:[.isSymbolicLinkKey,.isRegularFileKey,.fileSizeKey])
        guard v.isSymbolicLink != true,v.isRegularFile == true,let n = v.fileSize,n >= 256,n <= sizeLimit else {
            throw Failure("Tệp đích không hợp lệ. Cần một tệp thông thường, tối đa 32 MB.")
        }
        let data = try Data(contentsOf:url,options:.uncached)
        guard data.count == n, data.starts(with:Data("UnityFS\0".utf8)) else {
            throw Failure("Tệp đích không phải UnityFS hoặc kích thước đã đổi.")
        }
        return data
    }
    static func vault() throws -> URL {
        let dir = try FileManager.default.url(for:.applicationSupportDirectory,in:.userDomainMask,appropriateFor:nil,create:true)
            .appendingPathComponent("InfintyOriginals",isDirectory:true)
        try FileManager.default.createDirectory(at:dir,withIntermediateDirectories:true)
        return dir
    }
    static func originalURL(_ target:Target, _ folder:URL) -> URL {
        folder.appendingPathComponent(target.identity+".original.json")
    }
    static func original(_ target: Target, in folder:URL) throws -> Backup {
        let copy = try JSONDecoder().decode(Backup.self,from:Data(contentsOf:originalURL(target,folder)))
        guard copy.name == target.name, copy.identity == target.identity, hash(copy.content) == copy.digest else {
            throw Failure("Bản trước khi ghi không qua kiểm tra. Đã dừng trước khi ghi.")
        }
        return copy
    }
    static func accessibleBackup(_ target:Target) throws -> URL {
        let item = try original(target,in:vault())
        let folder = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString,isDirectory:true)
        try FileManager.default.createDirectory(at:folder,withIntermediateDirectories:true)
        let url = folder.appendingPathComponent(item.name)
        try item.content.write(to:url,options:.withoutOverwriting)
        return url
    }
    static func compatible(_ a: Data, _ b: Data) -> Bool {
        guard a.count == b.count, let first = BodyLayout.match(a),let next = BodyLayout.match(b),
              first.bones.count == next.bones.count,
              Set(first.bones.map { $0.rig }).count == 2,
              first.bones.filter({ $0.key == 0x8221786e }).count == 2 else { return false }
        return zip(first.bones,next.bones).allSatisfy { pair in
            pair.0.rig == pair.1.rig && pair.0.key == pair.1.key && pair.0.offset == pair.1.offset
        }
    }

    // Called only under a coordinated write lock, or with a private test file.
    // A nil replacement explicitly requests restoration.
    static func replace(_ url:URL, target:Target, replacement:Data?, source:Data?, store:URL) throws -> String {
        guard allowed(target.name),url.lastPathComponent == target.name,
              identity(url.deletingLastPathComponent(),target.name) == target.identity else {
            throw Failure("Tệp đích đã thay đổi.")
        }
        let prior = try read(url)
        let before = hash(prior)
        let saved = originalURL(target,store)
        let journal = store.appendingPathComponent(target.identity+".state.json")
        let fm = FileManager.default
        if let new = replacement {
            guard compatible(prior,new) else { throw Failure("Khác cấu trúc hoặc kích thước. Đã giữ nguyên đích. Hãy nạp từ đích rồi chỉnh lại.") }
            guard prior != new else { return "Tệp đích đã khớp bản xuất." }
        }
        if !fm.fileExists(atPath:saved.path) {
            guard replacement != nil, !fm.fileExists(atPath:journal.path) else {
                throw Failure("Không tìm thấy bản dự phòng. Không ghi đè.")
            }
            guard source == prior else { throw Failure("Nguồn không khớp với đích. Hãy dùng Nạp từ đích trước lần ghi đầu.") }
            let copy = Backup(name:target.name,identity:target.identity,date:Date(),digest:before,content:prior)
            try JSONEncoder().encode(copy).write(to:saved,options:.withoutOverwriting)
        }
        let originalCopy = try original(target,in:store)
        let initial = originalCopy.digest
        var receipt = Receipt(current:initial,pending:nil)
        if fm.fileExists(atPath:journal.path) {
            receipt = try JSONDecoder().decode(Receipt.self,from:Data(contentsOf:journal))
        }
        guard before == receipt.current || before == receipt.pending || before == initial else {
            throw Failure("Tệp đích đã đổi ngoài Infinity. Dừng để tránh ghi đè bản mới. Có thể chia sẻ bản trước khi ghi đã lưu.")
        }
        if replacement != nil {
            guard let source = source, source == prior || source == originalCopy.content else {
                throw Failure("Nguồn không trùng bản trước khi ghi hoặc bản đang dùng. Hãy nạp lại từ đích.")
            }
        }
        let next = replacement ?? originalCopy.content
        if next == prior { return "Tệp đang là bản trước khi ghi." }
        let desired = hash(next)
        receipt.current = before
        receipt.pending = desired
        try JSONEncoder().encode(receipt).write(to:journal,options:.atomic)
        guard try read(url) == prior else { throw Failure("Tệp đã thay đổi ngay trước lúc ghi. Đã hủy.") }
        try next.write(to:url,options:.atomic)
        guard try read(url) == next else { throw Failure("Không xác minh được bản vừa ghi. Bản trước khi ghi vẫn được giữ riêng.") }
        receipt.current = desired
        receipt.pending = nil
        try JSONEncoder().encode(receipt).write(to:journal,options:.atomic)
        return replacement == nil ? "Đã khôi phục và kiểm tra bản trước khi ghi." : "Đã ghi và kiểm tra \(next.count) byte. Bản trước khi ghi đã được giữ riêng."
    }
    static func apply(_ target:Target, data:Data?, source:Data?) throws -> String {
        try withTarget(target) { url in
            var problem: NSError?
            var outcome: Result<String,Error>?
            let coordinator = NSFileCoordinator(filePresenter:nil)
            coordinator.coordinate(writingItemAt:url,options:.forReplacing,error:&problem) { file in
                outcome = Result { try replace(file,target:target,replacement:data,source:source,store:try vault()) }
            }
            if let failure = problem { throw failure }
            guard let result = outcome else { throw Failure("iOS chưa cấp quyền ghi vào vị trí đã chọn.") }
            return try result.get()
        }
    }
}
