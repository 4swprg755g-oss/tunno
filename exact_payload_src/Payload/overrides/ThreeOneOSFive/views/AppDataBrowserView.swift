import SwiftUI
import UIKit
import UniformTypeIdentifiers

struct AppDataBrowserView: View {
    @Environment(\.appLanguage) private var language
    @Environment(\.dynamicTypeSize) private var dynamicTypeSize
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @Environment(\.horizontalSizeClass) private var horizontalSizeClass
    @EnvironmentObject private var patchDraftCoordinator: PatchDraftCoordinator
    @EnvironmentObject private var patchStore: PatchProjectStore
    @State private var show3105PatchImporter = false
    @State private var showGamePatchChooser = false
    @State private var gamePatchTarget: GameDataShortcut?
    @State private var apps: [InstalledApp] = []
    @State private var isLoading = false
    @State private var isResolving = false
    @State private var searchText = ""
    @State private var errorMessage: String?
    @State private var hasLoaded = false
    @State private var workspaceURL: URL?
    @State private var gamePathEditor: GameDataShortcut?
    @State private var isEditingGamePath = false
    @State private var gamePathDraft = ""
    @State private var gameErrorMessage: String?
    @State private var isShowingGameError = false
    @AppStorage("3105.midnight.freefire.path") private var freeFirePath = ""
    @AppStorage("3105.midnight.lienquan.path") private var lienQuanPath = ""
    @Binding private var tabSession: FilesTabSession
    let onOpenSettings: () -> Void
    let onOpenLogs: () -> Void
    let onOpenFilza: () -> Void

    init(
        tabSession: Binding<FilesTabSession>,
        onOpenFilza: @escaping () -> Void = {},
        onOpenSettings: @escaping () -> Void = {},
        onOpenLogs: @escaping () -> Void = {}
    ) {
        _tabSession = tabSession
        self.onOpenFilza = onOpenFilza
        self.onOpenSettings = onOpenSettings
        self.onOpenLogs = onOpenLogs
    }

    private var filteredApps: [InstalledApp] {
        guard !searchText.isEmpty else { return apps }
        let q = searchText.lowercased()
        return apps.filter {
            $0.name.lowercased().contains(q) || $0.bundleID.lowercased().contains(q)
        }
    }

    private var overlayState: AppBrowserOverlayState {
        if (isLoading || isResolving) && apps.isEmpty { return .loading }
        if apps.isEmpty { return .empty }
        if filteredApps.isEmpty { return .noResults }
        return .none
    }

    private var interfaceAnimation: Animation? {
        reduceMotion ? nil : .easeOut(duration: 0.20)
    }

    var body: some View {
        navigationContent(tabID: tabSession.selectedTabID)
            .id(tabSession.selectedTabID)
            .confirmationDialog(
                "Nhập và áp dụng Patch cho game nào?",
                isPresented: $showGamePatchChooser,
                titleVisibility: .visible
            ) {
                Button("Free Fire") { gamePatchTarget = .freeFire }
                Button("Liên Quân Mobile") { gamePatchTarget = .lienQuan }
                Button("Chỉ nhập vào thư viện") {
                    show3105PatchImporter = true
                }
                Button("Hủy", role: .cancel) {}
            } message: {
                Text("Mỗi Patch chỉ được ghi vào game đã chọn, sau khi xác minh nội dung và xác nhận.")
            }
            .sheet(item: $gamePatchTarget) { game in
                GamePatchQuickApplyView(
                    game: game,
                    installedApp: game.installedApp(in: apps),
                    patchStore: patchStore
                )
            }
            .sheet(isPresented: $show3105PatchImporter) {
                // Reuse the same document picker and import coordinator that
                // the existing PatchProjects screen uses; do not bypass package
                // validation, optional password handling, or device permissions.
                FileDocumentPicker(
                    allowedContentTypes: [
                        UTType(filenameExtension: "3105") ?? .data,
                        .data
                    ],
                    copiesSelectedDocument: true,
                    allowsMultipleSelection: false,
                    onSelection: { result in
                        show3105PatchImporter = false
                        if case .success(let urls) = result, let selected = urls.first {
                            // The coordinator accepts only .3105 local files and
                            // sends them to PatchProjectsView for normal import.
                            patchDraftCoordinator.presentImport(selected)
                        }
                    },
                    onCancel: {
                        show3105PatchImporter = false
                    }
                )
                .ignoresSafeArea()
            }
            .alert("Đường dẫn dữ liệu game", isPresented: $isEditingGamePath) {
                TextField("/var/mobile/Containers/Data/Application/<UUID>/Documents",
                          text: $gamePathDraft)
                    .textInputAutocapitalization(.never)
                    .autocorrectionDisabled()
                Button("Hủy", role: .cancel) { gamePathEditor = nil }
                Button("Lưu và mở") { saveGamePath() }
            } message: {
                Text("Dán đường dẫn thư mục dữ liệu thực tế của game trên thiết bị. UUID thay đổi theo lần cài; không dùng đường dẫn của game khác.")
            }
            .alert("Không mở được thư mục", isPresented: $isShowingGameError) {
                Button("OK", role: .cancel) { gameErrorMessage = nil }
            } message: {
                Text(gameErrorMessage ?? "Không có quyền truy cập.")
            }
    }

    private func navigationContent(tabID: UUID) -> some View {
        NavigationStack(path: navigationPath(for: tabID)) {
            appList
            .navigationTitle(language.text("browser.title"))
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .navigationBarTrailing) {
                    Button(action: onOpenFilza) { Label("Filza", systemImage: "folder.badge.gearshape") }
                }
                ToolbarItem(placement: .navigationBarTrailing) {
                    FilesTabToolbarButton(session: $tabSession)
                }
                ToolbarItem(placement: .navigationBarTrailing) {
                    Button { reload() } label: {
                        if isResolving {
                            ProgressView()
                        } else {
                            Image(systemName: "arrow.clockwise")
                        }
                    }
                    .disabled(isResolving)
                    .accessibilityLabel(language.text("browser.retry"))
                }
                AppUtilityToolbar(
                    language: language,
                    onOpenSettings: onOpenSettings,
                    onOpenLogs: onOpenLogs
                )
            }
            .onAppear {
                if workspaceURL == nil {
                    workspaceURL = try? PatchWorkspaceService.documentsRootURL()
                    _ = try? PatchWorkspaceService.patchesRootURL()
                }
                if !hasLoaded {
                    hasLoaded = true
                    reload()
                }
            }
            .navigationDestination(for: FileBrowserDestination.self) { destination in
                if destination.startPath == destination.containerPath {
                    FileBrowserView(
                        containerPath: destination.containerPath,
                        title: destination.title,
                        bundleID: destination.bundleID,
                        filesTabSession: $tabSession
                    )
                } else {
                    FileBrowserView(
                        containerPath: destination.containerPath,
                        startPath: destination.startPath,
                        title: destination.title,
                        bundleID: destination.bundleID,
                        filesTabSession: $tabSession
                    )
                }
            }
        }
    }

    private func navigationPath(for tabID: UUID) -> Binding<[FileBrowserDestination]> {
        Binding(
            get: { tabSession.navigationPath(for: tabID) },
            set: { tabSession.setNavigationPath($0, for: tabID) }
        )
    }

    private var appList: some View {
        VStack(spacing: 0) {
            if horizontalSizeClass == .regular {
                FilesTabStrip(session: $tabSession)
            }
            AppSearchField(
                text: $searchText,
                prompt: language.text("browser.search"),
                clearLabel: language.text("common.clear")
            )
            Divider()
            appRows
        }
    }

    private var appRows: some View {
        List {
            import3105PatchShortcut
            gameBookmarks
            if let workspaceURL {
                Section(language.text("browser.workspace")) {
                    let workspaceDestination = FileBrowserDestination(
                        containerPath: workspaceURL.path,
                        startPath: workspaceURL.path,
                        title: "3105",
                        bundleID: nil
                    )
                    NavigationLink(value: workspaceDestination) {
                        HStack(spacing: 10) {
                            AppRowIcon(systemName: "folder.fill")
                            VStack(alignment: .leading, spacing: 2) {
                                Text("3105")
                                    .font(.subheadline.weight(.semibold))
                                Text(language.text("browser.workspace_subtitle"))
                                    .font(.caption)
                                    .foregroundStyle(.secondary)
                            }
                        }
                        .padding(.vertical, 2)
                    }
                    .contextMenu {
                        openInNewTabButton(workspaceDestination)
                    }
                }
            }
            Section {
                ForEach(filteredApps) { app in
                    if app.containerPath.isEmpty {
                        appRow(app)
                    } else {
                        let appDestination = FileBrowserDestination(
                            containerPath: app.containerPath,
                            startPath: app.containerPath,
                            title: app.displayName,
                            bundleID: app.bundleID
                        )
                        NavigationLink(value: appDestination) {
                            appRow(app)
                        }
                        .contextMenu {
                            openInNewTabButton(appDestination)
                        }
                    }
                }
            } header: {
                HStack(spacing: 8) {
                    Text(language.text("browser.apps_count", Int64(filteredApps.count)))
                    Spacer()
                    if isResolving {
                        ProgressView()
                            .controlSize(.mini)
                        Text(language.text("browser.mha_scanning"))
                    }
                }
                .font(.caption)
                .foregroundStyle(.secondary)
                .textCase(nil)
            }
        }
        .listStyle(.insetGrouped)
        .environment(\.defaultMinListRowHeight, 48)
        .scrollDismissesKeyboard(.interactively)
        .overlay(alignment: .bottom) {
            if (isLoading || isResolving) && apps.isEmpty {
                ProgressView(language.text("browser.loading"))
                    .padding(12)
                    .background(.regularMaterial, in: Capsule())
                    .padding(.bottom, 12)
            }
        }
    }

    // Quick apply asks for a game, verifies bundle IDs, previews targets,
    // and confirms before changing files. The original import-only route
    // is still available in the chooser for ordinary .3105 packages.
    private var import3105PatchShortcut: some View {
        Section {
            Button {
                showGamePatchChooser = true
            } label: {
                HStack(spacing: 14) {
                    Image(systemName: "square.and.arrow.down.on.square.fill")
                        .font(.system(size: 21, weight: .semibold))
                        .foregroundStyle(Color(red: 0.39, green: 0.94, blue: 0.86))
                        .frame(width: 48, height: 48)
                        .background(AppTheme.accent.opacity(0.15),
                                    in: RoundedRectangle(cornerRadius: 14))
                    VStack(alignment: .leading, spacing: 4) {
                        Text("Nhập & áp dụng Patch .3105")
                            .font(.subheadline.weight(.bold))
                            .foregroundStyle(.primary)
                        Text("Chọn game → kiểm tra → sao lưu → áp dụng")
                            .font(.caption)
                            .foregroundStyle(.secondary)
                    }
                    Spacer(minLength: 0)
                    Image(systemName: "chevron.right")
                        .font(.caption.weight(.semibold))
                        .foregroundStyle(AppTheme.accent)
                }
                .padding(.vertical, 8)
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .accessibilityLabel("Nhập và áp dụng Patch 3105")
            .accessibilityHint("Chọn game đích, chọn tệp .3105 và xác nhận trước khi áp dụng")
        } header: {
            Label("NHẬP PATCH 3105", systemImage: "shippingbox.fill")
                .foregroundStyle(AppTheme.accent)
        } footer: {
            Text("Nhập Patch đúng Free Fire hoặc Liên Quân, xem số file và xác nhận trước khi áp dụng. Tệp gốc được sao lưu để có thể khôi phục.")
        }
    }

    // These two shortcuts stay visible even if the games are not installed,
    // their app records have not loaded yet, or MHA cannot grant access.
    // Resolution is by the game's actual bundle ID and discovered container UUID.
    // File editing delegates to the existing FileBrowserView implementation.
    private var gameBookmarks: some View {
        Section {
            ForEach(GameDataShortcut.allCases) { game in
                let match = game.installedApp(in: apps)
                let savedPath = savedGamePath(for: game)
                HStack(spacing: 12) {
                    Image(systemName: game.systemImage)
                        .font(.system(size: 20, weight: .bold))
                        .foregroundStyle(game.tint)
                        .frame(width: 48, height: 48)
                        .background(game.tint.opacity(0.14),
                                    in: RoundedRectangle(cornerRadius: 14))
                    VStack(alignment: .leading, spacing: 4) {
                        Text(game.title)
                            .font(.subheadline.weight(.bold))
                            .foregroundStyle(.primary)
                        Text(match != nil ? "Đã tìm thấy dữ liệu ứng dụng"
                             : savedPath.isEmpty ? "Chưa tìm thấy · có thể nhập đường dẫn"
                             : "Đường dẫn tùy chỉnh đã lưu")
                            .font(.caption2)
                            .foregroundStyle(match != nil ? AppTheme.accent : .secondary)
                        if let match {
                            Text(match.bundleID)
                                .font(.system(size: 10, design: .monospaced))
                                .foregroundStyle(.secondary)
                                .lineLimit(1)
                        }
                    }
                    Spacer(minLength: 0)
                    Button {
                        openGame(game, subfolder: nil)
                    } label: {
                        Image(systemName: "folder.fill")
                            .font(.system(size: 18))
                            .frame(width: 40, height: 40)
                            .background(AppTheme.accent.opacity(0.14),
                                        in: RoundedRectangle(cornerRadius: 12))
                    }
                    .accessibilityLabel("Mở dữ liệu " + game.title)
                    Menu {
                        Button {
                            openGame(game, subfolder: nil)
                        } label: {
                            Label("Mở thư mục gốc", systemImage: "folder")
                        }
                        Button {
                            openGame(game, subfolder: "Documents")
                        } label: {
                            Label("Documents", systemImage: "doc")
                        }
                        Button {
                            openGame(game, subfolder: "Library")
                        } label: {
                            Label("Library", systemImage: "books.vertical")
                        }
                        Button {
                            openGame(game, subfolder: "Library/Caches")
                        } label: {
                            Label("Library/Caches", systemImage: "archivebox")
                        }
                        Divider()
                        Button {
                            gamePatchTarget = game
                        } label: {
                            Label("Nhập & áp dụng Patch .3105", systemImage: "square.and.arrow.down")
                        }
                        Button {
                            gamePathEditor = game
                            gamePathDraft = savedPath.isEmpty
                                ? (match?.containerPath ?? "")
                                : savedPath
                            isEditingGamePath = true
                        } label: {
                            Label("Nhập đường dẫn…", systemImage: "pencil")
                        }
                    } label: {
                        Image(systemName: "ellipsis.circle")
                            .font(.system(size: 19))
                            .frame(width: 28, height: 40)
                    }
                    .accessibilityLabel("Tùy chọn " + game.title)
                }
                .padding(.vertical, 6)
            }
        } header: {
            Label("TRUY CẬP NHANH GAME", systemImage: "gamecontroller.fill")
                .foregroundStyle(AppTheme.accent)
        } footer: {
            Text("Tự tìm thư mục dữ liệu thực tế. Chọn ··· để mở Documents, Library, Caches hoặc nhập đường dẫn. Chỉ thay file khi bạn có quyền; iOS có thể từ chối truy cập.")
        }
    }

    private func savedGamePath(for game: GameDataShortcut) -> String {
        switch game {
        case .freeFire: return freeFirePath
        case .lienQuan: return lienQuanPath
        }
    }

    private func showGameError(_ message: String) {
        gameErrorMessage = message
        isShowingGameError = true
    }

    private func saveGamePath() {
        guard let game = gamePathEditor else { return }
        let value = gamePathDraft.trimmingCharacters(in: .whitespacesAndNewlines)
        // An empty value clears the custom path and restores automatic discovery.
        if value.isEmpty {
            switch game {
            case .freeFire: freeFirePath = ""
            case .lienQuan: lienQuanPath = ""
            }
            gamePathEditor = nil
            return
        }
        guard let resolved = resolveDataContainerPath(value) else {
            showGameError("Đường dẫn phải nằm trong /var/mobile/Containers/Data/Application/<UUID>/ và không được đi ra ngoài thư mục dữ liệu ứng dụng.")
            return
        }
        if let detected = game.installedApp(in: apps) {
            let detectedRoot = ContainerDiscoveryMerger.canonicalPath(detected.containerPath)
            guard resolved.root == detectedRoot else {
                showGameError("Đường dẫn không thuộc container đã phát hiện của " + game.title + ". Hãy chọn đúng ứng dụng và UUID.")
                return
            }
        }
        switch game {
        case .freeFire: freeFirePath = resolved.start
        case .lienQuan: lienQuanPath = resolved.start
        }
        gamePathEditor = nil
        openGame(game, subfolder: nil)
    }

    private func openGame(_ game: GameDataShortcut, subfolder: String?) {
        let discovered = game.installedApp(in: apps)
        let manual = savedGamePath(for: game)
        let selectedPath = manual.isEmpty ? (discovered?.containerPath ?? "") : manual
        guard !selectedPath.isEmpty,
              let resolved = resolveDataContainerPath(selectedPath) else {
            showGameError("Không xác định được thư mục của " + game.title
                + ". Nhấn ··· → Nhập đường dẫn hoặc thử quét lại danh sách ứng dụng. Đường dẫn phụ thuộc UUID trên máy.")
            return
        }
        // Do not follow stale custom paths into unrelated discovered apps.
        if let discovered {
            let knownRoot = ContainerDiscoveryMerger.canonicalPath(discovered.containerPath)
            guard resolved.root == knownRoot else {
                showGameError("Đường dẫn tùy chỉnh cũ không còn khớp với "
                    + game.title + ". Vui lòng sửa lại đường dẫn.")
                return
            }
        }
        let start = subfolder.map {
            (resolved.root as NSString).appendingPathComponent($0)
        } ?? resolved.start
        let destination = FileBrowserDestination(
            containerPath: resolved.root,
            startPath: start,
            title: game.title,
            bundleID: discovered?.bundleID ?? game.defaultBundleID
        )
        tabSession.setActiveNavigationPath([destination])
    }

    private func resolveDataContainerPath(_ input: String)
        -> (root: String, start: String)? {
        // UUID-based container paths; never assume games have a fixed UUID.
        let path = ContainerDiscoveryMerger.canonicalPath(input)
        let prefix = "/private/var/mobile/Containers/Data/Application/"
        guard path.hasPrefix(prefix) else { return nil }
        let suffix = String(path.dropFirst(prefix.count))
        let parts = suffix.split(separator: "/", omittingEmptySubsequences: true)
        guard let first = parts.first,
              UUID(uuidString: String(first)) != nil else { return nil }
        let root = prefix + String(first)
        guard path == root || path.hasPrefix(root + "/") else { return nil }
        return (root: root, start: path)
    }

    private func appRow(_ app: InstalledApp) -> some View {
        HStack(spacing: 10) {
            BrowserAppIcon(app: app)

            VStack(alignment: .leading, spacing: 2) {
                Text(app.displayName)
                    .font(.subheadline.weight(.semibold))
                    .lineLimit(dynamicTypeSize.isAccessibilitySize ? 2 : 1)
                Text(app.bundleID)
                    .font(.caption2.monospaced())
                    .foregroundStyle(.secondary)
                    .lineLimit(1)
                    .truncationMode(.middle)
            }

            Spacer()

            if !app.version.isEmpty {
                Text(app.version)
                    .font(.caption2)
                    .foregroundStyle(.secondary)
            }
        }
        .padding(.vertical, 2)
        .listRowInsets(EdgeInsets(top: 4, leading: 16, bottom: 4, trailing: 12))
    }

    private func openInNewTabButton(_ destination: FileBrowserDestination) -> some View {
        Button {
            tabSession.openTab(navigationPath: [destination])
        } label: {
            Label(language.text("browser.open_new_tab"), systemImage: "square.on.square")
        }
    }

    private var emptyView: some View {
        VStack(spacing: 16) {
            Image(systemName: "folder.badge.questionmark")
                .font(.system(size: AppTheme.emptyIconSize, weight: .light))
                .foregroundStyle(.secondary)
            Text(errorMessage ?? language.text("browser.empty"))
                .font(.subheadline)
                .foregroundStyle(.secondary)
                .multilineTextAlignment(.center)
                .padding()
            Button(language.text("browser.retry")) { reload() }
                .buttonStyle(.borderedProminent)
        }
        .padding()
    }

    private var searchEmptyView: some View {
        VStack(spacing: 10) {
            Image(systemName: "magnifyingglass")
                .font(.system(size: AppTheme.emptyIconSize, weight: .light))
                .foregroundStyle(.secondary)
            Text(language.text("browser.search_empty"))
                .font(.subheadline.weight(.medium))
            Text(language.text("browser.search_apps_empty_message"))
                .font(.caption)
                .foregroundStyle(.secondary)
                .multilineTextAlignment(.center)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .padding()
    }

    private func reload() {
        isLoading = true
        isResolving = true
        errorMessage = nil
        let emptyMessage = language.text("browser.empty")
        DispatchQueue.global(qos: .userInitiated).async {
            let bundleMetadata = ContainerStore.applicationBundleMetadataCatalog()
            let apiApps = ContainerStore.applyingBundleMetadata(
                to: ContainerStore.installedAppsFromAPI(),
                catalog: bundleMetadata
            )
            if apiApps.isEmpty {
                log("browser: installed-app API unavailable; trying MCM class-2 enumeration...")
            }
            let dynamicIdentifiers = ContainerStore.dynamicAppIdentifiers()
            let mcmApps = ContainerStore.installedAppsFromMCM(
                identifiers: dynamicIdentifiers,
                bundleMetadata: bundleMetadata
            )
            let filesystemApps = ContainerStore.containersFromFilesystem()
            let baseIdentifiedApps = mcmApps + apiApps
            var result = ContainerDiscoveryMerger.merge(
                enumerated: filesystemApps,
                identified: baseIdentifiedApps,
                path: { $0.containerPath }
            )
            log("browser: merged api=\(apiApps.count), MCM=\(mcmApps.count), filesystem=\(filesystemApps.count) -> \(result.count)")
            result.sort { $0.displayName.localizedCaseInsensitiveCompare($1.displayName) == .orderedAscending }

            let preliminary = result.filter {
                ContainerPresentationPolicy.shouldShow(bundleID: $0.bundleID)
            }
            DispatchQueue.main.async {
                apps = preliminary
                isLoading = false
            }

            let launchServicesIdentifiers = ContainerStore.launchServicesStoreIdentifiers()
            let mhaIdentifiers = MHAIdentifierCatalog.identifiers(
                dynamic: dynamicIdentifiers,
                installed: apiApps.map(\.bundleID),
                research: ContainerStore.researchAppIdentifiers,
                custom: bundleMetadata.keys.sorted(),
                launchServices: launchServicesIdentifiers
            )
            log(
                "browser: MHA catalog dynamic=\(dynamicIdentifiers.count), " +
                "installed=\(apiApps.count), research=\(ContainerStore.researchAppIdentifiers.count), " +
                "LaunchServices=\(launchServicesIdentifiers.count) -> \(mhaIdentifiers.count) candidates"
            )
            let mhaApps = ContainerStore.installedAppsFromMHACandidates(
                identifiers: mhaIdentifiers,
                bundleMetadata: bundleMetadata
            ) { discoveredApps in
                var progressiveResult = AppDataCatalogMerger.merge(
                    identified: discoveredApps + baseIdentifiedApps,
                    fallback: [],
                    identifier: { $0.bundleID },
                    path: { $0.containerPath }
                )
                progressiveResult = progressiveResult.filter {
                    ContainerPresentationPolicy.shouldShow(bundleID: $0.bundleID)
                }
                progressiveResult.sort {
                    $0.displayName.localizedCaseInsensitiveCompare($1.displayName) == .orderedAscending
                }
                DispatchQueue.main.async {
                    apps = progressiveResult
                }
            }

            let allKnownApps = mhaApps + baseIdentifiedApps
            let identifiedPaths = Set(allKnownApps.map {
                ContainerDiscoveryMerger.canonicalPath($0.containerPath)
            })
            let unmatchedFilesystemApps = filesystemApps.filter {
                !identifiedPaths.contains(
                    ContainerDiscoveryMerger.canonicalPath($0.containerPath)
                )
            }
            let inferredFilesystemApps = ContainerStore.inferUnidentifiedApps(
                in: unmatchedFilesystemApps,
                knownApps: allKnownApps,
                launchServicesIdentifiers: Set(launchServicesIdentifiers)
            ).filter {
                ContainerPresentationPolicy.shouldShow(bundleID: $0.bundleID)
            }
            result = AppDataCatalogMerger.merge(
                identified: allKnownApps,
                fallback: inferredFilesystemApps,
                identifier: { $0.bundleID },
                path: { $0.containerPath }
            )
            result = result.filter {
                ContainerPresentationPolicy.shouldShow(bundleID: $0.bundleID)
            }
            result.sort {
                $0.displayName.localizedCaseInsensitiveCompare($1.displayName) == .orderedAscending
            }

            DispatchQueue.main.async {
                apps = result
                isLoading = false
                isResolving = false
                if result.isEmpty {
                    errorMessage = emptyMessage
                }
            }
        }
    }
}

private enum AppBrowserOverlayState: Equatable {
    case loading
    case empty
    case noResults
    case none
}

struct BrowserAppIcon: View {
    let app: InstalledApp
    @State private var resolvedIcon: UIImage?
    @State private var didRequestIcon = false

    init(app: InstalledApp) {
        self.app = app
        _resolvedIcon = State(initialValue: app.icon)
    }

    var body: some View {
        Group {
            if let resolvedIcon {
                Image(uiImage: resolvedIcon)
                    .resizable()
                    .scaledToFill()
            } else {
                Image(systemName: "app")
                    .font(.system(size: AppTheme.rowIconSize, weight: .medium))
                    .foregroundStyle(.secondary)
            }
        }
        .frame(width: AppTheme.appIconSize, height: AppTheme.appIconSize)
        .clipShape(RoundedRectangle(cornerRadius: 7, style: .continuous))
        .accessibilityHidden(true)
        .onAppear {
            guard resolvedIcon == nil, !didRequestIcon else { return }
            didRequestIcon = true
            let bundleID = app.bundleID
            DispatchQueue.global(qos: .utility).async {
                let icon = iconForBundleID(bundleID)
                DispatchQueue.main.async {
                    resolvedIcon = icon
                }
            }
        }
    }
}

private enum GameDataShortcut: String, CaseIterable, Identifiable {
    case freeFire
    case lienQuan

    var id: String { rawValue }

    var title: String {
        switch self {
        case .freeFire: return "Free Fire"
        case .lienQuan: return "Liên Quân Mobile"
        }
    }

    var systemImage: String {
        switch self {
        case .freeFire: return "flame.fill"
        case .lienQuan: return "shield.lefthalf.filled"
        }
    }

    var tint: Color {
        switch self {
        case .freeFire: return Color(red: 1.0, green: 0.65, blue: 0.32)
        case .lienQuan: return Color(red: 0.62, green: 0.51, blue: 1.0)
        }
    }

    var defaultBundleID: String {
        switch self {
        case .freeFire: return "com.dts.freefireth"
        case .lienQuan: return "com.garena.game.kgvn"
        }
    }

    var recognizedBundleIDs: [String] {
        switch self {
        case .freeFire: return ["com.dts.freefireth", "com.dts.freefiremax"]
        case .lienQuan: return ["com.garena.game.kgvn"]
        }
    }

    func installedApp(in apps: [InstalledApp]) -> InstalledApp? {
        // Prefer exact identifiers. A re-signed variant may change the
        // identifier, so fall back to recognizable name/identifier families.
        for known in recognizedBundleIDs {
            if let match = apps.first(where: {
                $0.bundleID.caseInsensitiveCompare(known) == .orderedSame
            }) { return match }
        }
        return apps.first {
            let identifier = $0.bundleID.lowercased()
            let name = $0.displayName.lowercased()
            switch self {
            case .freeFire:
                return identifier.hasPrefix("com.dts.freefire") ||
                    name.contains("free fire")
            case .lienQuan:
                return identifier.hasPrefix("com.garena.game.kgvn") ||
                    name.contains("liên quân") ||
                    name.contains("lien quan")
            }
        }
    }
}


private struct GamePatchQuickApplyView: View {
    @Environment(\.dismiss) private var dismiss
    let game: GameDataShortcut
    let installedApp: InstalledApp?
    @ObservedObject var patchStore: PatchProjectStore

    @State private var showFilePicker = false
    @State private var showConfirmation = false
    @State private var sourceURL: URL?
    @State private var packageData: Data?
    @State private var packageSummary: PatchPackageSummary?
    @State private var preparedPatch: DecodedPatchPackage?
    @State private var passwordNeeded = false
    @State private var password = ""
    @State private var isWorking = false
    @State private var progress = ""
    @State private var resultMessage: String?
    @State private var resultSucceeded = false

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 20) {
                    Label(game.title, systemImage: game.systemImage)
                        .font(.title2.bold())
                        .foregroundStyle(game.tint)
                    Text("Nhập file .3105 và áp dụng đúng vào dữ liệu " + game.title)
                        .font(.subheadline)
                        .foregroundStyle(.secondary)

                    if let app = installedApp {
                        VStack(alignment: .leading, spacing: 6) {
                            Text("GAME ĐÃ NHẬN DIỆN").font(.caption.bold())
                            Text(app.bundleID)
                                .font(.caption.monospaced())
                                .textSelection(.enabled)
                            Text("Chỉ cho phép Patch khai báo chính xác Bundle ID này.")
                                .font(.caption2)
                                .foregroundStyle(.secondary)
                        }
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .padding(16)
                        .background(AppTheme.elevatedSurface,
                                    in: RoundedRectangle(cornerRadius: 18))
                    } else {
                        Label("Chưa tìm thấy dữ liệu game trên thiết bị. Hãy quét lại danh sách ứng dụng.", systemImage: "exclamationmark.triangle.fill")
                            .font(.subheadline)
                            .foregroundStyle(.orange)
                    }

                    if let patch = preparedPatch {
                        VStack(alignment: .leading, spacing: 10) {
                            Text("PATCH ĐÃ KIỂM TRA").font(.caption.bold())
                                .foregroundStyle(AppTheme.accent)
                            Text(patch.project.name).font(.headline)
                            Text("Số file thay thế: \(patch.project.rules.count)")
                            Text("Thư mục khai báo: \(patch.project.directories.count)")
                            Text("Game đích: \(installedApp?.bundleID ?? "")")
                                .font(.caption.monospaced())
                            Label("Hệ thống sẽ sao lưu file cũ trước khi ghi, hỗ trợ khôi phục trong mục Đã cài.", systemImage: "checkmark.shield.fill")
                                .font(.caption)
                                .foregroundStyle(.secondary)
                        }
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .padding(16)
                        .background(AppTheme.elevatedSurface,
                                    in: RoundedRectangle(cornerRadius: 18))
                        Button {
                            showConfirmation = true
                        } label: {
                            Label("Sao lưu và áp dụng vào " + game.title, systemImage: "checkmark.shield.fill")
                                .frame(maxWidth: .infinity)
                        }
                        .buttonStyle(.borderedProminent)
                        .disabled(isWorking)
                    } else if passwordNeeded {
                        VStack(alignment: .leading, spacing: 12) {
                            Text("Patch này được bảo vệ bằng mật khẩu.")
                                .font(.headline)
                            SecureField("Nhập mật khẩu Patch", text: $password)
                                .textContentType(.password)
                                .textFieldStyle(.roundedBorder)
                            Button("Mở và kiểm tra Patch") {
                                guard let url = sourceURL else { return }
                                inspectPatch(url: url, password: password)
                            }
                            .buttonStyle(.borderedProminent)
                            .disabled(isWorking || password.isEmpty)
                        }
                    }

                    Button {
                        showFilePicker = true
                    } label: {
                        Label(preparedPatch == nil ? "Chọn file Patch .3105" : "Chọn file khác",
                              systemImage: "doc.badge.plus")
                            .frame(maxWidth: .infinity)
                    }
                    .buttonStyle(.bordered)
                    .disabled(installedApp == nil || isWorking)

                    if isWorking {
                        HStack(spacing: 12) {
                            ProgressView()
                            Text(progress).font(.subheadline)
                        }
                        .padding(14)
                        .frame(maxWidth: .infinity, alignment: .leading)
                    }

                    if let resultMessage {
                        VStack(alignment: .leading, spacing: 12) {
                            Label(resultSucceeded ? "Áp dụng thành công" : "Không thể áp dụng",
                                  systemImage: resultSucceeded ? "checkmark.circle.fill" : "xmark.octagon.fill")
                                .font(.headline)
                                .foregroundStyle(resultSucceeded ? .green : .orange)
                            Text(resultMessage).font(.subheadline)
                            if resultSucceeded {
                                Button("Hoàn tất") { dismiss() }
                                    .buttonStyle(.borderedProminent)
                            }
                        }
                        .padding(16)
                        .background(AppTheme.elevatedSurface,
                                    in: RoundedRectangle(cornerRadius: 18))
                    }
                }
                .frame(maxWidth: 650)
                .padding(20)
            }
            .background(AppTheme.pageBackground)
            .navigationTitle("Áp dụng Patch .3105")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .navigationBarTrailing) {
                    Button("Đóng") { dismiss() }
                        .disabled(isWorking)
                }
            }
            .sheet(isPresented: $showFilePicker) {
                FileDocumentPicker(
                    allowedContentTypes: [
                        UTType(filenameExtension: "3105") ?? .data,
                        .data
                    ],
                    copiesSelectedDocument: true,
                    allowsMultipleSelection: false,
                    onSelection: { result in
                        showFilePicker = false
                        switch result {
                        case .success(let urls):
                            guard let url = urls.first else { return }
                            inspectPatch(url: url)
                        case .failure(let error):
                            showFailure("Không thể chọn file: " + error.localizedDescription)
                        }
                    },
                    onCancel: { showFilePicker = false }
                )
                .ignoresSafeArea()
            }
            .confirmationDialog(
                "Áp dụng Patch vào " + game.title + "?",
                isPresented: $showConfirmation,
                titleVisibility: .visible
            ) {
                Button("Xác nhận sao lưu và áp dụng") {
                    applyConfirmedPatch()
                }
                Button("Hủy", role: .cancel) {}
            } message: {
                Text("Chỉ ghi \(preparedPatch?.project.rules.count ?? 0) file cho \(installedApp?.bundleID ?? ""). 3105 sẽ sao lưu dữ liệu gốc. Vui lòng đóng game trước khi áp dụng.")
            }
        }
    }

    private func showFailure(_ message: String) {
        isWorking = false
        progress = ""
        resultSucceeded = false
        resultMessage = message
    }

    private func inspectPatch(url: URL, password providedPassword: String? = nil) {
        guard !isWorking else { return }
        guard let app = installedApp else {
            showFailure("Chưa tìm thấy ứng dụng " + game.title + ". Hãy quay lại và làm mới danh sách.")
            return
        }
        guard game.recognizedBundleIDs.contains(where: {
            $0.caseInsensitiveCompare(app.bundleID) == .orderedSame
        }) else {
            showFailure("Không xác minh được Bundle ID của " + game.title + ". Không tự động ghi dữ liệu.")
            return
        }
        guard url.pathExtension.lowercased() == "3105" else {
            showFailure("Vui lòng chọn file có đuôi .3105.")
            return
        }
        sourceURL = url
        resultMessage = nil
        preparedPatch = nil
        passwordNeeded = false
        isWorking = true
        progress = "Đang kiểm tra gói Patch…"
        let selectedBundleID = app.bundleID

        DispatchQueue.global(qos: .userInitiated).async {
            let scope = url.startAccessingSecurityScopedResource()
            defer { if scope { url.stopAccessingSecurityScopedResource() } }
            do {
                let data = try PatchProjectLibrary.readPackage(at: url)
                let summary = try PatchPackageCodec.inspect(data)
                let cachedKey = try PatchKeyStore.load(for: summary)
                if summary.isPasswordProtected &&
                    cachedKey == nil && (providedPassword == nil || providedPassword!.isEmpty) {
                    DispatchQueue.main.async {
                        packageData = nil
                        packageSummary = nil
                        isWorking = false
                        passwordNeeded = true
                        progress = ""
                    }
                    return
                }
                let decoded: DecodedPatchPackage
                if let providedPassword, !providedPassword.isEmpty {
                    decoded = try PatchPackageCodec.decode(data, password: providedPassword)
                } else if let cachedKey {
                    decoded = try PatchPackageCodec.decode(data, contentKey: cachedKey)
                } else {
                    decoded = try PatchPackageCodec.decode(data, password: nil)
                }
                // Reject multi-game files and wrong-game files before offering
                // any write action, even if their display names look legitimate.
                let ids = Set(decoded.project.allBundleIdentifiers)
                guard ids == Set([selectedBundleID]),
                      !decoded.project.rules.isEmpty,
                      decoded.project.rules.allSatisfy({ $0.bundleID == selectedBundleID })
                else {
                    throw GamePatchImportError(
                        message: "Patch không dành riêng cho " + game.title +
                            " (" + selectedBundleID + "), hoặc chứa đích của game khác."
                    )
                }
                guard let path = ContainerStore.resolveAppContainerPath(bundleID: selectedBundleID),
                      ContainerStore.isApplicationContainerPath(path) else {
                    throw GamePatchImportError(
                        message: "Không truy cập được dữ liệu " + game.title +
                            " trên iPhone. Kiểm tra quyền truy cập và chứng chỉ ứng dụng."
                    )
                }
                DispatchQueue.main.async {
                    packageData = data
                    packageSummary = summary
                    preparedPatch = decoded
                    passwordNeeded = false
                    password = ""
                    isWorking = false
                    progress = ""
                }
            } catch {
                DispatchQueue.main.async {
                    if providedPassword != nil { passwordNeeded = true }
                    showFailure("Không thể kiểm tra Patch: " + error.localizedDescription)
                }
            }
        }
    }

    private func applyConfirmedPatch() {
        guard !isWorking,
              let decoded = preparedPatch,
              let data = packageData,
              let summary = packageSummary,
              let app = installedApp else { return }
        isWorking = true
        resultMessage = nil
        progress = "Đang sao lưu file gốc và áp dụng Patch…"
        let selectedBundleID = app.bundleID

        DispatchQueue.global(qos: .userInitiated).async {
            do {
                // Recheck target identity immediately before writing.
                guard Set(decoded.project.allBundleIdentifiers) == Set([selectedBundleID]),
                      decoded.project.rules.allSatisfy({ $0.bundleID == selectedBundleID })
                else {
                    throw GamePatchImportError(message: "Patch không đúng game đích.")
                }
                if DevicePatchService.latestReceipt(projectID: decoded.project.id) != nil {
                    throw PatchPackageError.projectAlreadyApplied
                }
                let existing = PatchProjectLibrary.load()
                    .first(where: { $0.id == summary.packageID })?.packageURL
                let keyAlreadySaved = try PatchKeyStore.load(for: summary) != nil
                if summary.isPasswordProtected && !keyAlreadySaved {
                    try PatchKeyStore.store(decoded.contentKey, for: summary)
                }
                do {
                    try PatchProjectLibrary.installImportedPackage(
                        data: data,
                        decoded: decoded,
                        summary: summary,
                        existingURL: existing
                    )
                } catch {
                    if summary.isPasswordProtected && !keyAlreadySaved {
                        try? PatchKeyStore.delete(for: summary)
                    }
                    throw error
                }
                _ = try DevicePatchService.apply(project: decoded.project)
                let finishedAt = Date().formatted(date: .omitted, time: .shortened)
                DispatchQueue.main.async {
                    patchStore.reload()
                    isWorking = false
                    progress = ""
                    resultSucceeded = true
                    resultMessage = "Đã áp dụng \(decoded.project.rules.count) file vào " +
                        game.title + ". Hoàn tất lúc " + finishedAt +
                        ". Backup và thao tác khôi phục nằm trong mục Đã cài."
                }
            } catch {
                DispatchQueue.main.async {
                    patchStore.reload()
                    showFailure("Chưa áp dụng thành công vào " + game.title +
                        ": " + error.localizedDescription +
                        ". Kiểm tra quyền truy cập hoặc vào Đã cài để xem Patch.")
                }
            }
        }
    }
}

private struct GamePatchImportError: LocalizedError {
    let message: String
    var errorDescription: String? { message }
}
