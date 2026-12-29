import SwiftUI
import UniformTypeIdentifiers

private enum Overlay: String, Identifiable {
    case sources, peers
    var id: String { rawValue }
}

@MainActor
struct InfinityWorkspace: View {
    let visible: Bool
    @StateObject private var music = InfintyMusic()
    @EnvironmentObject private var destination: AvatarDestination
    @EnvironmentObject private var store: StorageManager
    @StateObject private var session = FormaSession()
    @StateObject private var meter = FrameMeter()
    @StateObject private var weather = WeatherFeed()
    @State private var selected = Destination.home
    @State private var draft = CustomAvatarProfile.start
    @State private var page: Overlay?
    @State private var batch:ImportBatch?
    @State private var choice:ImportCandidate?
    @State private var preserveInput = false
    @State private var keepEdits = false
    @State private var deferredURL:URL?
    @State private var request: ImportAction?
    @State private var picking = false
    @State private var pickedURLs:[URL] = []
    @AppStorage("Infinity.saveIncoming") private var saveIncoming = true
    @State private var comparing = false
    @State private var importToBody = false
    @State private var busy = false
    @State private var transfer: FormaOutput?
    @State private var queuedProfile: CustomAvatarProfile?
    @State private var toast = ""
    @State private var ticket = UUID()
    @Environment(\.scenePhase) private var phase
    @AppStorage("InfinityTab.showFPS") private var showFPS = true
    @AppStorage("InfinityTab.showWeather") private var showWeather = false
    @AppStorage("InfinityTab.weatherCity") private var city = "Hà Nội"
    @AppStorage("InfinityTab.color") private var tone = Ink.tones[0]

    var body: some View {
        workspace.environmentObject(session).environmentObject(destination).environmentObject(music).environmentObject(store)
            .onChange(of:session.output?.id) { _ in
                guard let file = session.output, !file.isModel, !file.localOnly else { return }
                destination.exported(name:file.name,data:file.bytes,source:session.source)
            }
    }
    private var canvas: some View {
        ZStack(alignment:.top) {
            Ink.canvas.ignoresSafeArea()
            LinearGradient(colors:[Ink.rgb(tone).opacity(0.055),Color.clear],startPoint:.topLeading,endPoint:.bottom)
                .ignoresSafeArea().allowsHitTesting(false)
            infinityWorkspace
                .frame(maxWidth:.infinity,maxHeight:.infinity)
            if busy {
                Color.black.opacity(0.52).ignoresSafeArea()
                ProgressView("Đang đọc tệp…").padding(24).background(.ultraThinMaterial,in:RoundedRectangle(cornerRadius:20))
                    .frame(maxWidth:.infinity,maxHeight:.infinity)
            }
            if !toast.isEmpty {
                Label(toast,systemImage:"checkmark.circle.fill").font(.subheadline.bold())
                    .padding(13).background(.regularMaterial,in:Capsule()).padding(.top,8).allowsHitTesting(false)
            }
        }.accentColor(Ink.rgb(tone)).tint(Ink.rgb(tone))
    }
    private var observingScene: some View {
        canvas
        .onAppear { start() }
        .onOpenURL(perform:receive)
        .onChange(of:visible) { _ in sensors() }
        .onDisappear { music.scene(false); meter.enable(false); weather.stop() }
        .onChange(of:phase) { _ in sensors() }
        .onChange(of:showFPS) { _ in sensors() }
        .onChange(of:showWeather) { _ in sensors() }
    }
    private var observingSession: some View {
        observingScene
        .onChange(of:session.opened) { number in
            if number > 1 { confirm("Đã nạp \(session.source?.count ?? 0) byte") }
        }
        .onChange(of:session.openModel) { _ in openInfinity(.bodyTab); confirm("Đã nạp mẫu 3D") }
    }
    private var presentingPanels: some View {
        observingSession
        .sheet(item:$page,onDismiss:afterPanel) { item in panel(item).accentColor(Ink.rgb(tone)).tint(Ink.rgb(tone)) }
        .sheet(item:$session.output,onDismiss:adoptOutput) { file in
            FormaExportSheet(file:file,store:store,source:session.importedOriginal ?? session.source,sourceName:session.state?.filename ?? "assetindexer") { transfer = file }.accentColor(Ink.rgb(tone))
        }
    }
    private var presentingImports: some View {
        presentingPanels
        .sheet(isPresented:$picking,onDismiss:finishPicking) {
            InfinityPicker(audio:false) { urls in
                pickedURLs = urls
                picking = false
            }.ignoresSafeArea()
        }
        .sheet(item:$batch,onDismiss:commitSelection) { review in
            ImportReview(batch:review,compare:comparing,hasEdits:hasEdits,activeDigest:session.sourceDigest) { item,keep,save in
                choice = item
                keepEdits = keep
                preserveInput = save
                batch = nil
            }.tint(Ink.rgb(tone))
        }
    }
    private var workspace: some View {
        presentingImports
        .alert("Infinity",isPresented:Binding(get:{session.notice != nil},set:{ if !$0 {session.notice = nil} })) {
            Button("Đóng",role:.cancel) {}
        } message: { Text(session.notice ?? "") }
        .confirmationDialog("Bạn muốn nạp tệp mới thế nào?",isPresented:Binding(
            get:{session.pending != nil},set:{ if !$0 {session.pending = nil} }),titleVisibility:.visible,presenting:session.pending) { file in
            Button("Dùng thông số trong tệp mới"){ session.resolve(file,keep:false) }
            Button("Áp dụng thêm các thay đổi hiện tại"){ session.resolve(file,keep:true) }
            Button("Hủy",role:.cancel){ session.pending = nil }
        } message: { file in Text(file.name) }
    }
    private var hasEdits:Bool {
        var reference: CustomAvatarProfile = .start
        reference.id = draft.id
        return (session.state?.dirty ?? 0) > 0 || draft.fingerprint != reference.fingerprint
    }
    private func receive(_ url:URL) {
        guard url.isFileURL else { return }
        if let kind = UTType(filenameExtension:url.pathExtension),kind.conforms(to:.audio) {
            switchTo(.settings)
            music.choose(url)
            return
        }
        if page != nil { deferredURL = url; page = nil; return }
        if session.output != nil { deferredURL = url; session.output = nil; return }
        read([url],compare:false,body:selected == .bodyTab)
    }
    private func openInfinity(_ next:Destination) {
        switchTo(next)
    }
    private var infinityWorkspace: some View {
        VStack(spacing:0) {
            screen.frame(maxWidth:.infinity,maxHeight:.infinity)
                .overlay {
                    if let video = music.videoID { VideoWindow(videoID:video).id(video) }
                }
            Dock(active:selected,select:switchTo)
        }.frame(maxWidth:780)
    }
    @ViewBuilder private var screen: some View {
        switch selected {
        case .home:
            InfintyHome(session:session,weather:weather,meter:meter,load:sources,historyLoad:reviewHistory,navigate:switchTo,link:peers)
        case .avatar:
            AvatarPage(session:session,store:store,draft:$draft,load:sources,importAvatar:importAvatar,link:peers,
                       goBody:{switchTo(.bodyTab)})
        case .bodyTab:
            FormaBodyTab(session:session,openFile:bodyImport,more:sources,
                         compare:{chooseExternal(true,false)})
        case .settings:
            PreferencesPage(meter:meter,weather:weather,store:store,connect:peers,copies:sources,importFile:bodyImport,
                            notify:{session.notice = $0})
        }
    }
    @ViewBuilder private func panel(_ item:Overlay) -> some View {
        switch item {
        case .sources: ImportPanel(store:store,hasSource:session.source != nil) { action in request = action; page = nil }
        case .peers: ConnectionPage(draft:draft) { queuedProfile = $0 }
        }
    }
    private func sources() { page = .sources }
    private func peers() {
        let info = Bundle.main.infoDictionary
        guard let usage = info?["NSLocalNetworkUsageDescription"] as? String, !usage.isEmpty,
              let types = info?["NSBonjourServices"] as? [String], types.contains("_infinty-share._tcp") else {
            session.notice = "Bản ứng dụng này chưa khai báo quyền kết nối mạng cục bộ cho Infinity."
            return
        }
        page = .peers
    }
    private func importAvatar() {
        switchTo(.avatar)
        DispatchQueue.main.async { chooseExternal(false,false) }
    }
    private func confirm(_ text:String) {
        let id = UUID()
        ticket = id
        toast = text
        DispatchQueue.main.asyncAfter(deadline:.now()+1.8) {
            if ticket == id { toast = "" }
        }
    }
    private func switchTo(_ next:Destination) {
        if next == .bodyTab && (session.state?.tab == "aim" || session.state?.tab == "float") {
            session.send("tab","head")
        }
        selected = next
    }
    private func sensors() {
        music.scene(visible && phase == .active)
        meter.enable(showFPS && visible && phase == .active)
        if showWeather && visible && phase == .active { weather.refresh(city) } else { weather.stop() }
    }
    private func start() {
        if Province.resolve(city) == nil { city = "Hà Nội" }
        sensors()
        if session.state == nil {
            let sample = UnityFSEngine.loadBundledAvatarDefault()
            session.start(sample?.data,name:sample?.name ?? BundledInfo.defaultAvatarFileName)
            if sample == nil { session.notice = "Không xác minh được bản gốc tích hợp. Bạn vẫn có thể nhập tệp từ ngoài." }
        }
    }
    private func adoptOutput() {
        if let incoming = deferredURL { deferredURL = nil; transfer = nil; receive(incoming); return }
        if let next = transfer {
            transfer = nil
            let revision = session.opened
            session.adopt(next.editable ?? next.bytes,name:next.name)
            if revision != session.opened { draft = .start }
        }
    }
    private func afterPanel() {
        store.refreshFiles()
        if let incoming = deferredURL { deferredURL = nil; request = nil; queuedProfile = nil; receive(incoming); return }
        if let profile = queuedProfile {
            queuedProfile = nil
            draft = profile
            openInfinity(.avatar)
            confirm("Đã nhận cấu hình")
        }
        guard let action = request else { return }
        request = nil
        switch action {
        case .choose: DispatchQueue.main.async { chooseExternal(false,selected == .bodyTab) }
        case .compare: DispatchQueue.main.async { chooseExternal(true,false) }
        case .original(let size):
            guard let sample = BundledInfo.reference(size:size) else {
                session.notice = "Không xác minh được mẫu gốc. Đã giữ nguyên phiên đang mở."
                return
            }
            let previous = session.opened
            session.adopt(sample,name:BundledInfo.fileName(size))
            if session.opened != previous { draft = .start }
        case .stored(let item): read([item.url],compare:false,body:selected == .bodyTab)
        case .previousPin:
            guard let url = BundledInfo.previousPin else { session.notice = "Không tìm thấy bản ghim cũ."; return }
            read([url],compare:false,body:selected == .bodyTab)
        }
    }
    private func finishPicking() {
        let urls = pickedURLs
        pickedURLs = []
        guard !urls.isEmpty else { return }
        if urls.count == 1, let url = urls.first, let kind = UTType(filenameExtension:url.pathExtension), kind.conforms(to:.audio) {
            switchTo(.settings)
            music.choose(url)
        } else {
            read(urls,compare:comparing,body:importToBody)
        }
    }
    private func chooseExternal(_ compare: Bool, _ body: Bool) {
        guard !busy && !picking && batch == nil else { return }
        pickedURLs = []
        comparing = compare
        importToBody = body
        picking = true
    }
    private func bodyImport() { chooseExternal(false,true) }
    private func reviewHistory(_ file:DeviceSpace.File) {
        stage(compare:false,body:true) {
            var result = ImportBatch()
            result.include(file.bytes,name:file.name)
            return result
        }
    }
    private func read(_ urls:[URL],compare:Bool,body:Bool) {
        stage(compare:compare,body:body) { ImportBatch.read(urls) }
    }
    private func stage(compare:Bool,body:Bool,scan:@escaping @Sendable () -> ImportBatch) {
        guard !busy, !picking, batch == nil else {
            session.notice = "Hãy hoàn tất lượt nhập đang mở trước khi chọn thêm tệp."
            return
        }
        busy = true
        choice = nil
        comparing = compare
        importToBody = body
        Task { @MainActor in
            let worker: Task<ImportBatch, Never> = Task.detached(priority:.userInitiated) { scan() }
            let result = await worker.value
            busy = false
            if result.items.isEmpty {
                session.notice = result.problems.prefix(4).joined(separator:"\n")
                return
            }
            if let only = result.items.first, result.items.count == 1, result.problems.isEmpty,
               !hasEdits, !compare, !only.isModel {
                choice = only
                keepEdits = false
                preserveInput = saveIncoming && only.headRows == nil
                commitSelection()
            } else { batch = result }
        }
    }
    private func commitSelection() {
        guard let chosen = choice else { return }
        choice = nil
        if comparing { session.compare(chosen.bytes); return }
        if let rows = chosen.headRows {
            guard session.r8Pair != nil else {
                session.notice = "Cần mở assetindexer có đủ khung nam và nữ trước khi nạp CSV."
                return
            }
            draft = .start
            draft.choose(.aimHead)
            draft.headRows = rows
            switchTo(.avatar)
            confirm("AIMHEAD · Đã nạp 20 Float32")
            return
        }
        guard session.importReviewed(chosen,keep:keepEdits) else { return }
        if !keepEdits { draft = .start }
        if chosen.bytes != chosen.working { confirm("Đang chỉnh trên bản giải nén") }
        else { confirm("Đã mở " + chosen.name) }
        switchTo(importToBody || chosen.isModel ? .bodyTab : .avatar)
        if preserveInput {
            Task {
                do {
                    _ = try await Task.detached(priority:.utility) {
                        try DeviceSpace.current.saveInput(chosen.bytes,name:chosen.name)
                    }.value
                    confirm("Đã lưu bản nhập vào Thư viện")
                } catch { session.notice = "Đã mở tệp nhưng chưa lưu được bản nhập. " + error.localizedDescription }
            }
        }
    }
}
