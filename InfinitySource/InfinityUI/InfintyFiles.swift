import Foundation
import JavaScriptCore

// Retain the folder grant while a sheet or an asynchronous file operation uses it.
final class FolderGrant {
    let url:URL
    let root:String
    let local:Bool
    private let scoped:Bool
    static let last = "InfinityTab.Files.lastRoot"
    static var docs:URL { InfinityWorkspaceFiles.documents }
    init(_ url:URL = FolderGrant.docs) {
        self.url = url
        root = url.standardizedFileURL.path
        local = root == Self.docs.standardizedFileURL.path
        scoped = !local && url.startAccessingSecurityScopedResource()
    }
    deinit { if scoped { url.stopAccessingSecurityScopedResource() } }
    func remember() throws {
        guard !local else { return }
        let token = try url.bookmarkData(options:.minimalBookmark,includingResourceValuesForKeys:nil,relativeTo:nil)
        UserDefaults.standard.set(token,forKey:Self.last)
    }
    static func resolve(_ token:Data?) throws -> FolderGrant {
        guard let input = token else { throw AvatarVault.Failure("Chọn một thư mục trong Tệp trước.") }
        var stale = false
        let url = try URL(resolvingBookmarkData:input,options:[],relativeTo:nil,bookmarkDataIsStale:&stale)
        guard !stale else { throw AvatarVault.Failure("Quyền đã hết hạn. Chọn lại thư mục trong Tệp.") }
        return FolderGrant(url)
    }
    var key:String { "InfinityTab.FileStars." + AvatarVault.hash(Data((local ? "local" : root).utf8)) }
    func relative(_ file:URL) -> String {
        String(file.standardizedFileURL.path.dropFirst(root.count+1))
    }
    func favorites() -> [String] { UserDefaults.standard.stringArray(forKey:key) ?? [] }
    func toggle(_ file:URL) {
        let entry = relative(file)
        var paths = favorites()
        if paths.contains(entry) { paths.removeAll { $0 == entry } } else { paths.append(entry) }
        UserDefaults.standard.set(paths,forKey:key)
    }
}

struct InfintyItem: Identifiable {
    let url: URL
    let folder: Bool
    let size: Int64
    let date: Date
    var id: String { url.standardizedFileURL.path }
    var name: String { url.lastPathComponent }
    var ext: String { url.pathExtension.lowercased() }
    var symbol: String {
        if folder { return "folder.fill" }
        switch ext {
        case "zip": return "doc.zipper"
        case "plist","json","xml","yml": return "chevron.left.forwardslash.chevron.right"
        case "mp3","wav","m4a": return "music.note"
        case "glb": return "cube"
        case "png","jpg","jpeg","heic": return "photo"
        default: return AvatarVault.allowed(name) ? "person.crop.square" : "doc.text"
        }
    }
    init(_ file:URL,root:String) throws {
        try ToolboxIO.safe(file,root:root)
        let v = try file.resourceValues(forKeys:[.isDirectoryKey,.fileSizeKey,.contentModificationDateKey])
        url=file
        folder=v.isDirectory == true
        size=Int64(v.fileSize ?? 0)
        date=v.contentModificationDate ?? .distantPast
    }
}

enum InfintyFiles {
    static let fm = FileManager.default
    static let recycle = "Thùng rác Infinty"
    static let limit = 12 * 1024 * 1024
    static func items(in dir: URL, grant:FolderGrant, query:String = "", starred:Bool = false) throws -> [InfintyItem] {
        try ToolboxIO.safe(dir,root:grant.root,allowRoot:true)
        let names:[URL]
        if starred {
            names = grant.favorites().map { grant.url.appendingPathComponent($0) }
        } else if !query.isEmpty {
            names = try ToolboxIO.findFiles(in:dir,root:grant.root,keyword:query).map { URL(fileURLWithPath:$0.path) }
        } else {
            names = try fm.contentsOfDirectory(at:dir,includingPropertiesForKeys:[.isDirectoryKey,.fileSizeKey,.contentModificationDateKey],options:.skipsHiddenFiles)
        }
        return names.compactMap { try? InfintyItem($0,root:grant.root) }.sorted {
            if $0.folder != $1.folder { return $0.folder }
            return $0.name.localizedStandardCompare($1.name) == .orderedAscending
        }
    }
    static func leaf(_ name:String) throws {
        guard !name.isEmpty, name.utf8.count <= 255, name != ".", name != "..",
              !name.contains("/"), !name.contains("\\"), !name.contains(":"),
              name.rangeOfCharacter(from:.controlCharacters) == nil else {
            throw AvatarVault.Failure("Tên tệp trống hoặc chứa ký tự không hợp lệ.")
        }
    }
    static func fresh(_ name:String,in dir:URL,root:String) throws -> URL {
        try ToolboxIO.safe(dir,root:root,allowRoot:true)
        try leaf(name)
        guard !name.hasPrefix(".") else { throw AvatarVault.Failure("Chọn tên không bắt đầu bằng dấu chấm.") }
        let result = dir.appendingPathComponent(name)
        guard (try? fm.attributesOfItem(atPath:result.path)) == nil else {
            throw AvatarVault.Failure("Đã có mục \(name). Chọn tên khác để tránh ghi đè.")
        }
        return result
    }
    static func create(_ name:String,folder:Bool,in dir:URL,root:String) throws {
        let target = try fresh(name,in:dir,root:root)
        if folder { try fm.createDirectory(at:target,withIntermediateDirectories:false) }
        else if target.pathExtension.lowercased() == "plist" {
            let empty = try PropertyListSerialization.data(fromPropertyList:[String:String](),format:.xml,options:0)
            try empty.write(to:target,options:.withoutOverwriting)
        } else { try Data().write(to:target,options:.withoutOverwriting) }
    }
    static func rename(_ item:URL,to name:String,root:String) throws {
        try ToolboxIO.safe(item,root:root)
        let dest = try fresh(name,in:item.deletingLastPathComponent(),root:root)
        try fm.moveItem(at:item,to:dest)
    }
    private static func walk(_ item:URL,root:String,depth:Int = 0,remaining:inout Int,visit:(URL,Bool)throws -> Void) throws {
        try ToolboxIO.safe(item,root:root)
        remaining -= 1
        guard remaining >= 0, depth < 32 else { throw AvatarVault.Failure("Thư mục quá lớn hoặc lồng quá sâu.") }
        let folder = try item.resourceValues(forKeys:[.isDirectoryKey]).isDirectory == true
        try visit(item,folder)
        if folder {
            let files = try fm.contentsOfDirectory(at:item,includingPropertiesForKeys:[.isDirectoryKey])
            for entry in files {
                try walk(entry,root:root,depth:depth+1,remaining:&remaining,visit:visit)
            }
        }
    }
    static func transfer(_ sources:[URL],to folder:URL,root:String,moving:Bool) throws {
        var remaining = 12000
        var destinations = Set<String>()
        let selected = Set(sources.map { $0.standardizedFileURL.path })
        guard selected.count == sources.count else { throw ToolboxError.unsupported }
        let plan = try sources.map { item -> (URL,URL) in
            var parent = item.deletingLastPathComponent().standardizedFileURL
            while parent.path != "/" && parent.path.count >= root.count {
                guard !selected.contains(parent.path) else { throw AvatarVault.Failure("Chọn thư mục cha hoặc các mục bên trong riêng từng lần.") }
                let next = parent.deletingLastPathComponent()
                if next.path == parent.path { break }
                parent = next
            }
            let out = try fresh(item.lastPathComponent,in:folder,root:root)
            guard !out.path.hasPrefix(item.standardizedFileURL.path + "/"),
                  destinations.insert(out.path.lowercased()).inserted else { throw ToolboxError.outsideRoot }
            try walk(item,root:root,remaining:&remaining) { _,_ in }
            return (item,out)
        }
        var done = 0
        for (item,out) in plan {
            do {
                try ToolboxIO.safe(item,root:root)
                try ToolboxIO.safe(folder,root:root,allowRoot:true)
                if moving { try fm.moveItem(at:item,to:out) }
                else { try fm.copyItem(at:item,to:out) }
                done += 1
            } catch { throw AvatarVault.Failure("Đã xử lý \(done)/\(plan.count) mục. " + error.localizedDescription) }
        }
    }
    static func trash(_ list:[URL],grant:FolderGrant) throws {
        let dest = grant.url.appendingPathComponent(recycle,isDirectory:true)
        guard !list.contains(where:{ $0.path == dest.path || $0.path.hasPrefix(dest.path + "/") }) else {
            throw AvatarVault.Failure("Dùng Di chuyển để đưa tệp ra khỏi Thùng rác Infinty.")
        }
        if !fm.fileExists(atPath:dest.path) { try create(recycle,folder:true,in:grant.url,root:grant.root) }
        try transfer(list,to:dest,root:grant.root,moving:true)
    }
    static func bring(_ list:[URL],to folder:URL,root:String) throws {
        var done = 0
        for file in list {
            let access = file.startAccessingSecurityScopedResource()
            defer { if access { file.stopAccessingSecurityScopedResource() } }
            do {
                let flags = try file.resourceValues(forKeys:[.isRegularFileKey,.isSymbolicLinkKey])
                guard flags.isRegularFile == true,flags.isSymbolicLink != true else { throw ToolboxError.unsupported }
                let out = try fresh(file.lastPathComponent,in:folder,root:root)
                try fm.copyItem(at:file,to:out)
                done += 1
            } catch { throw AvatarVault.Failure("Đã nhập \(done)/\(list.count) tệp. " + error.localizedDescription) }
        }
    }
    struct Entry: Codable { let path:String; let content:Data }
    struct Archive: Codable {
        var entries:[Entry]?
        var archive:Data?
        var failure:String?
    }
    private static func codec(_ request:Archive) throws -> Archive {
        guard let js = JSContext(), let url = Bundle.main.url(forResource:"FormaCore",withExtension:"js") else { throw ToolboxError.unsupported }
        js.evaluateScript(try String(contentsOf:url,encoding:.utf8))
        let input = String(decoding:try JSONEncoder().encode(request),as:UTF8.self)
        guard let api = js.objectForKeyedSubscript("FormaNative"),
              let value = api.invokeMethod("archive",withArguments:[input]), !value.isUndefined,
              let json = value.toString() else { throw ToolboxError.unsupported }
        let output = try JSONDecoder().decode(Archive.self,from:Data(json.utf8))
        if let problem = output.failure { throw AvatarVault.Failure(problem) }
        return output
    }
    static func pack(_ list:[URL],name:String,in dir:URL,root:String) throws {
        let file = try fresh(name.lowercased().hasSuffix(".zip") ? name : name+".zip",in:dir,root:root)
        var remaining = 512
        var total = 0
        var entries:[Entry] = []
        for item in list {
            let base = item.deletingLastPathComponent().standardizedFileURL.path
            try walk(item,root:root,remaining:&remaining) { url,folder in
                let path = String(url.standardizedFileURL.path.dropFirst(base.count+1))
                if folder { entries.append(Entry(path:path+"/",content:Data())); return }
                let info = try url.resourceValues(forKeys:[.fileSizeKey])
                guard let size = info.fileSize,size >= 0,size <= limit-total else { throw AvatarVault.Failure("ZIP hỗ trợ tối đa 12 MiB dữ liệu.") }
                let content = try Data(contentsOf:url)
                guard content.count == size else { throw ToolboxError.changed }
                total += size
                entries.append(Entry(path:path,content:content))
            }
        }
        guard let data = try codec(Archive(entries:entries)).archive else { throw ToolboxError.unsupported }
        try data.write(to:file,options:.withoutOverwriting)
    }
    static func unpack(_ file:URL,name:String,in dir:URL,root:String) throws {
        try ToolboxIO.ensureSafeFile(file,root:root)
        let target = try fresh(name,in:dir,root:root)
        guard let size = try file.resourceValues(forKeys:[.fileSizeKey]).fileSize,size <= 16*1024*1024 else {
            throw AvatarVault.Failure("Tệp ZIP vượt 16 MiB.")
        }
        let archive = try Data(contentsOf:file)
        guard archive.count == size,let entries = try codec(Archive(archive:archive)).entries else { throw ToolboxError.unsupported }
        try materialize(entries,in:target,root:root)
    }
    static func materialize(_ entries:[Entry],in target:URL,root:String) throws {
        let parent = target.deletingLastPathComponent()
        try ToolboxIO.safe(parent,root:root,allowRoot:true)
        guard entries.count <= 512 else { throw ToolboxError.tooLarge }
        let temp = parent.appendingPathComponent(".infinty-" + UUID().uuidString,isDirectory:true)
        try fm.createDirectory(at:temp,withIntermediateDirectories:false)
        defer { if fm.fileExists(atPath:temp.path) { try? fm.removeItem(at:temp) } }
        var remaining = limit
        for entry in entries {
            var parts = entry.path.components(separatedBy:"/")
            let directory = parts.last == ""
            if directory { parts.removeLast() }
            guard !parts.isEmpty, parts.count <= 32,entry.content.count <= remaining else { throw ToolboxError.unsupported }
            remaining -= entry.content.count
            var here = temp
            for (index,part) in parts.enumerated() {
                try leaf(part)
                here.appendPathComponent(part)
                if index == parts.count - 1 && !directory {
                    try entry.content.write(to:here,options:.withoutOverwriting)
                } else {
                    if !fm.fileExists(atPath:here.path) { try fm.createDirectory(at:here,withIntermediateDirectories:false) }
                    try ToolboxIO.safe(here,root:temp.path)
                }
            }
        }
        try fm.moveItem(at:temp,to:target)
    }
}
