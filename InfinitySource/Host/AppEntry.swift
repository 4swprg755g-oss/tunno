import SwiftUI

@main
@MainActor
struct MidnightInfinityApp: App {
    @StateObject private var host = PatchDraftCoordinator()
    @StateObject private var files = StorageManager()
    @StateObject private var catalog = SharedAppSource()
    @StateObject private var target = AvatarDestination()

    var body: some Scene {
        WindowGroup {
            InfinitySwitcher { ContentView() }
                .environmentObject(host)
                .environmentObject(files)
                .environmentObject(catalog)
                .environmentObject(target)
                .preferredColorScheme(.dark)
                .tint(AppTheme.accent)
                .onOpenURL { url in
                    if url.isFileURL { host.edit(.open(url)) }
                }
        }
    }
}

// These are the local stores used by the two workspaces.
typealias PatchProjectStore = StorageManager
typealias PackageRepositoryStore = SharedAppSource

enum AppSection:Int, Identifiable, CaseIterable {
    case home, new, sources, installed, files, search
    var id:Int { rawValue }
}

struct FilesTabSession {
    var showingSummary = false
}

struct FeatureVisibility {
    static let developerModeStorageKey = "Midnight.showDetails"
    var developerModeEnabled:Bool
    func isVisible(_ section:AppSection) -> Bool {
        section != .new || developerModeEnabled
    }
}

struct AppTabNavigationState {
    var selectedTab = 0
    var filesTabs = FilesTabSession()
    mutating func select(_ id:Int) {
        guard AppSection(rawValue:id) != nil else { return }
        selectedTab = id
    }
    mutating func setFilesTabs(_ value:FilesTabSession) { filesTabs = value }
    mutating func reconcileSelection(with feature:FeatureVisibility) {
        guard let current = AppSection(rawValue:selectedTab), feature.isVisible(current) else {
            selectedTab = AppSection.home.rawValue
            return
        }
    }
}

struct MidnightLanguage {
    private let names = ["tab.home":"Trang chủ","tab.new":"Mới","tab.sources":"Nguồn",
                         "tab.installed":"Đã lưu","tab.files":"Dữ liệu","tab.search":"Tìm kiếm"]
    func text(_ key:String)->String { names[key] ?? key }
}
extension EnvironmentValues {
    var appLanguage:MidnightLanguage { MidnightLanguage() }
}

@MainActor
final class PatchDraftCoordinator: ObservableObject {
    struct Focus:Identifiable { let id = UUID() }
    enum Action {
        case show(Destination)
        case avatarImport
        case load(Data,String)
        case open(URL)
        case importAction(ImportAction)
    }
    struct Ticket:Identifiable {
        let id = UUID()
        let action:Action
    }
    @Published private(set) var selection = WorkspaceSelection()
    @Published var openEditor:Ticket?
    @Published private(set) var request:Focus?
    @Published private(set) var importRequest:Focus?
    @Published private(set) var showingBackups = false
    func select(_ page:WorkspaceSelection.Page) { selection.select(page) }
    func library(backups:Bool) {
        showingBackups = backups
        if backups { importRequest = Focus() } else { request = Focus() }
    }
    func edit(_ action:Action) {
        openEditor = Ticket(action:action)
        select(.editor)
    }
}

extension View {
    @MainActor func patchStorePresentation(_ store:PatchProjectStore) -> some View {
        onAppear { store.refreshFiles() }
    }
    @MainActor func repositoryStorePresentation(_ repo:PackageRepositoryStore,patchStore:PatchProjectStore) -> some View {
        onChange(of:repo.checked) { _ in patchStore.refreshFiles() }
    }
}
