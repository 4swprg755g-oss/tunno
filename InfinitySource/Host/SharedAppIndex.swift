import Foundation

// Indexes shallow, user-selected exports only. No identifier is used as a path.
struct SharedAppRecord: Identifiable, Sendable {
    let folder: URL?
    let name: String
    let identifier: String?
    let version: String?
    let evidence: String
    var id: String { folder?.standardizedFileURL.path ?? "info:" + (identifier ?? name) }
    func matches(_ text: String) -> Bool {
        let q = text.trimmingCharacters(in: .whitespacesAndNewlines)
        return q.isEmpty || [name, identifier ?? "", folder?.lastPathComponent ?? ""].contains {
            $0.range(of: q, options: [.caseInsensitive, .diacriticInsensitive]) != nil
        }
    }
}

struct SharedAppIndex: Sendable {
    var folders: [SharedAppRecord] = []
    var namesOnly: [SharedAppRecord] = []
    var other: [SharedAppRecord] = []
    var skipped = 0
    var limited = false
    private static let maxFolders = 2048
    private static let maxNames = 5000
    private static let fm = FileManager.default

    private static func clean(_ value: Any?) -> String? {
        guard let raw = value as? String else { return nil }
        let s = raw.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !s.isEmpty, s.utf8.count <= 255, s.rangeOfCharacter(from:.controlCharacters) == nil else { return nil }
        return s
    }

    private static func identifier(_ value: Any?) -> String? {
        guard let s = clean(value),
              s.range(of: #"^[A-Za-z0-9][A-Za-z0-9-]*(\.[A-Za-z0-9][A-Za-z0-9-]*)+$"#,
                      options: .regularExpression) != nil else { return nil }
        return s
    }

    private static func info(_ folder: URL, root: String, limit: Int) throws -> [String: Any] {
        for name in ["Info.plist", "AppDataInfo.plist"] {
            let file = folder.appendingPathComponent(name)
            guard fm.fileExists(atPath: file.path) else { continue }
            try ToolboxIO.ensureSafeFile(file,root:root)
            guard let size = try file.resourceValues(forKeys: [.fileSizeKey]).fileSize, size <= limit else {
                throw ToolboxError.tooLarge
            }
            let stream = try FileHandle(forReadingFrom:file)
            defer { try? stream.close() }
            let bytes = try stream.read(upToCount:limit + 1) ?? Data()
            guard bytes.count == size, bytes.count <= limit,
                  let dict = try PropertyListSerialization.propertyList(from:bytes,options:[],format:nil) as? [String:Any]
            else { throw ToolboxError.corrupt }
            return dict
        }
        return [:]
    }

    private static func record(_ folder: URL, _ info: [String:Any]) -> SharedAppRecord {
        let leaf = folder.lastPathComponent
        let package = folder.pathExtension.lowercased() == "xcappdata"
        let base = package ? folder.deletingPathExtension().lastPathComponent : leaf
        let explicitID = identifier(info["CFBundleIdentifier"]) ?? identifier(info["ApplicationIdentifier"])
        let candidate = base.hasPrefix("AppDomain-") ? String(base.dropFirst(10)) : base
        let hint = identifier(candidate)
        let inferred = (candidate.split(separator:".").count >= 3 || base.hasPrefix("AppDomain-") || package) ? hint : nil
        let name = clean(info["CFBundleDisplayName"]) ?? clean(info["CFBundleName"]) ?? base
        let version = clean(info["CFBundleShortVersionString"]) ?? clean(info["CFBundleVersion"])
        let source = explicitID != nil ? "Thông tin từ plist" : inferred != nil ? "Theo tên thư mục" : "Thư mục"
        return SharedAppRecord(folder:folder,name:name,identifier:explicitID ?? inferred,version:version,evidence:source)
    }

    static func build(at url:URL, local:Bool = false) throws -> SharedAppIndex {
        let root = url.standardizedFileURL.path
        try ToolboxIO.safe(url,root:root,allowRoot:true)
        guard try url.resourceValues(forKeys:[.isDirectoryKey]).isDirectory == true else { throw ToolboxError.outsideRoot }
        var answer = SharedAppIndex()
        var data: [String:Any] = [:]
        do { data = try info(url,root:root,limit:8*1024*1024) }
        catch { answer.skipped += 1 }
        let top = record(url,data)
        var installed = data["Installed Applications"] as? [String] ?? []
        var apps = data["Applications"] as? [String:Any] ?? [:]
        let catalog = !apps.isEmpty || !installed.isEmpty
        if !local && !catalog && (top.identifier != nil || url.pathExtension.lowercased() == "xcappdata") {
            answer.folders = [top]
            return answer
        }
        // Only descend one additional level into clearly labelled export groups.
        var queue = [url]
        var total = 0
        var cursor = 0
        while cursor < queue.count && !answer.limited {
          try Task.checkCancellation()
          let folder = queue[cursor]
          cursor += 1
          let children: [URL]
          do {
            try ToolboxIO.safe(folder,root:root,allowRoot:true)
            children = try fm.contentsOfDirectory(at:folder,includingPropertiesForKeys:[.isDirectoryKey,.isSymbolicLinkKey],options:.skipsHiddenFiles)
          } catch {
            if cursor == 1 { throw error }
            answer.skipped += 1
            continue
          }
          for file in children.sorted(by:{ $0.lastPathComponent.localizedStandardCompare($1.lastPathComponent) == .orderedAscending }) {
            try Task.checkCancellation()
            do {
                let flags = try file.resourceValues(forKeys:[.isDirectoryKey,.isSymbolicLinkKey])
                guard flags.isSymbolicLink != true else { answer.skipped += 1; continue }
                guard flags.isDirectory == true else { continue }
                guard total < maxFolders else { answer.limited = true; break }
                total += 1
                try ToolboxIO.safe(file,root:root)
                var plist: [String:Any] = [:]
                do { plist = try info(file,root:root,limit:512*1024) }
                catch { answer.skipped += 1 }
                let label = file.lastPathComponent.lowercased()
                let exportGroup = ["app data","applications","appdata","apps","application data","dữ liệu ứng dụng"].contains(label) || label.hasSuffix("] app data")
                if cursor == 1 && exportGroup && plist["CFBundleIdentifier"] == nil {
                    queue.append(file)
                    if let list = plist["Installed Applications"] as? [String] { installed.append(contentsOf:list.prefix(maxNames)) }
                    if let extra = plist["Applications"] as? [String:Any] { apps.merge(extra) { current,_ in current } }
                }
                let row = record(file,plist)
                if row.identifier != nil || file.pathExtension.lowercased() == "xcappdata" {
                    answer.folders.append(row)
                } else { answer.other.append(row) }
            } catch { answer.skipped += 1 }
          }
        }
        answer.folders.sort { $0.name.localizedStandardCompare($1.name) == .orderedAscending }
        let known = Set(answer.folders.compactMap { $0.identifier?.lowercased() })
        var seen = known
        for raw in (installed + Array(apps.keys)).sorted() {
            try Task.checkCancellation()
            guard let key = identifier(raw), seen.insert(key.lowercased()).inserted else { continue }
            if answer.namesOnly.count >= maxNames { answer.limited = true; break }
            let properties = apps[key] as? [String:Any]
            let title = clean(properties?["CFBundleDisplayName"]) ?? clean(properties?["CFBundleName"]) ?? key
            let version = clean(properties?["CFBundleShortVersionString"])
            answer.namesOnly.append(SharedAppRecord(folder:nil,name:title,identifier:key,version:version,evidence:"Chỉ có tên trong bản sao lưu"))
        }
        return answer
    }
}
