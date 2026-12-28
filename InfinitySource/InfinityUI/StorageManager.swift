import Foundation
import SwiftUI
import UniformTypeIdentifiers

struct StoredFileItem: Identifiable, Hashable {
    let id = UUID()
    let url: URL
    let name: String
    let size: Int
    let modifiedDate: Date
    let isBackup: Bool
}

struct BinaryExportDocument: FileDocument {
    static var readableContentTypes: [UTType] { [.data, .item] }
    var data: Data

    init(data: Data) { self.data = data }
    init(configuration: ReadConfiguration) throws {
        self.data = configuration.file.regularFileContents ?? Data()
    }
    func fileWrapper(configuration: WriteConfiguration) throws -> FileWrapper {
        FileWrapper(regularFileWithContents: data)
    }
}

struct ActivityShareSheet: UIViewControllerRepresentable {
    let items: [Any]
    func makeUIViewController(context: Context) -> UIActivityViewController {
        UIActivityViewController(activityItems: items, applicationActivities: nil)
    }
    func updateUIViewController(_ uiViewController: UIActivityViewController, context: Context) {}
}

final class StorageManager: ObservableObject {
    @Published var savedFiles: [StoredFileItem] = []
    @Published var backupFiles: [StoredFileItem] = []
    @Published var customProfiles: [CustomAvatarProfile] = []

    private let profilesKey = "InfinityTab.CustomAvatarProfiles.v6"

    var documentsDir: URL {
        InfinityWorkspaceFiles.documents
    }

    var backupsDir: URL {
        let dir = documentsDir.appendingPathComponent("Backups", isDirectory: true)
        if !FileManager.default.fileExists(atPath: dir.path) {
            try? FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
        }
        return dir
    }

    init() {
        refreshFiles()
        loadProfiles()
    }

    func refreshFiles() {
        let fm = FileManager.default
        if let urls = try? fm.contentsOfDirectory(
            at: documentsDir,
            includingPropertiesForKeys: [.fileSizeKey, .contentModificationDateKey, .isDirectoryKey],
            options: [.skipsHiddenFiles]
        ) {
            savedFiles = urls.compactMap { url in
                let res = try? url.resourceValues(forKeys: [.fileSizeKey, .contentModificationDateKey, .isDirectoryKey])
                if res?.isDirectory == true { return nil }
                return StoredFileItem(
                    url: url,
                    name: url.lastPathComponent,
                    size: res?.fileSize ?? 0,
                    modifiedDate: res?.contentModificationDate ?? Date(),
                    isBackup: false
                )
            }.sorted { $0.modifiedDate > $1.modifiedDate }
        }

        if let bUrls = try? fm.contentsOfDirectory(
            at: backupsDir,
            includingPropertiesForKeys: [.fileSizeKey, .contentModificationDateKey],
            options: [.skipsHiddenFiles]
        ) {
            backupFiles = bUrls.compactMap { url in
                let res = try? url.resourceValues(forKeys: [.fileSizeKey, .contentModificationDateKey])
                return StoredFileItem(
                    url: url,
                    name: url.lastPathComponent,
                    size: res?.fileSize ?? 0,
                    modifiedDate: res?.contentModificationDate ?? Date(),
                    isBackup: true
                )
            }.sorted { $0.modifiedDate > $1.modifiedDate }
        }
    }

    func saveToFiles(data: Data, fileName: String) throws -> URL {
        try InfintyFiles.leaf(fileName)
        let targetURL = documentsDir.appendingPathComponent(fileName)
        if FileManager.default.fileExists(atPath:targetURL.path) {
            try ToolboxIO.ensureSafeFile(targetURL,root:documentsDir.standardizedFileURL.path)
        }
        if FileManager.default.fileExists(atPath: targetURL.path) {
            _ = try? createBackup(of: targetURL)
        }
        try data.write(to: targetURL, options: .atomic)
        refreshFiles()
        return targetURL
    }

    func createBackup(of sourceURL: URL) throws -> URL {
        let df = DateFormatter()
        df.dateFormat = "yyyyMMdd_HHmmss"
        let bName = "\(sourceURL.lastPathComponent).bak_\(df.string(from: Date()))"
        let dest = backupsDir.appendingPathComponent(bName)
        let raw = try Data(contentsOf: sourceURL)
        try raw.write(to: dest, options: .atomic)
        refreshFiles()
        return dest
    }


    private var shareFolder: URL {
        FileManager.default.temporaryDirectory.appendingPathComponent("InfinityTabExports", isDirectory: true)
    }

    func saveNewCopy(data: Data, fileName: String) throws -> URL {
        let leaf = (fileName as NSString).lastPathComponent
        guard !leaf.isEmpty, leaf != ".", leaf != ".." else { throw CocoaError(.fileWriteInvalidFileName) }
        var dest = documentsDir.appendingPathComponent(leaf)
        let ext = dest.pathExtension
        let stem = dest.deletingPathExtension().lastPathComponent
        var n = 1
        while FileManager.default.fileExists(atPath: dest.path) {
            n += 1
            let clean = String(stem.prefix(100)) + " (\(n))"
            dest = documentsDir.appendingPathComponent(clean + (ext.isEmpty ? "" : "." + ext))
        }
        try data.write(to: dest, options: .withoutOverwriting)
        refreshFiles()
        return dest
    }

    func clearTempFiles() -> Int {
        let fm = FileManager.default
        let urls = (try? fm.contentsOfDirectory(at: shareFolder, includingPropertiesForKeys: nil)) ?? []
        return urls.reduce(0) { n, url in
            do { try fm.removeItem(at: url); return n + 1 } catch { return n }
        }
    }

    func createTempShareURL(data: Data, fileName: String) throws -> URL {
        let folder = shareFolder.appendingPathComponent(UUID().uuidString, isDirectory: true)
        try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        let url = folder.appendingPathComponent((fileName as NSString).lastPathComponent)
        try data.write(to: url, options: .atomic)
        return url
    }

    func deleteStoredItem(_ item: StoredFileItem) {
        try? FileManager.default.removeItem(at: item.url)
        refreshFiles()
    }

    func clearCopies() throws {
        refreshFiles()
        defer { refreshFiles() }
        for item in savedFiles + backupFiles {
            let parent = item.url.deletingLastPathComponent().standardizedFileURL.path
            guard parent == documentsDir.standardizedFileURL.path || parent == backupsDir.standardizedFileURL.path else { continue }
            if try item.url.resourceValues(forKeys: [.isRegularFileKey]).isRegularFile == true {
                try FileManager.default.removeItem(at: item.url)
            }
        }
        _ = clearTempFiles()
    }

    func loadProfiles() {
        if let raw = UserDefaults.standard.data(forKey: profilesKey) ?? UserDefaults.standard.data(forKey: "InfinityTab.CustomAvatarProfiles.v5"),
           let decoded = try? JSONDecoder().decode([CustomAvatarProfile].self, from: raw) {
            customProfiles = decoded.filter { $0.safeToImport }.map { $0.synchronizedProfile }
        }
    }

    func saveProfile(_ profile: CustomAvatarProfile) {
        customProfiles.insert(profile.synchronizedProfile, at: 0)
        if let encoded = try? JSONEncoder().encode(customProfiles) {
            UserDefaults.standard.set(encoded, forKey: profilesKey)
        }
    }

    func deleteProfile(at offsets: IndexSet) {
        customProfiles.remove(atOffsets: offsets)
        if let encoded = try? JSONEncoder().encode(customProfiles) {
            UserDefaults.standard.set(encoded, forKey: profilesKey)
        }
    }

}
