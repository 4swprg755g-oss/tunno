import SwiftUI
import AVFoundation
import WebKit
import UniformTypeIdentifiers

@MainActor
final class InfintyMusic: ObservableObject {
    @Published private(set) var enabled = false
    @Published private(set) var title = ""
    @Published private(set) var importing = false
    @Published var message = ""
    @Published var volume: Double = 0.28 {
        didSet {
            player?.volume = Float(volume)
            defaults.set(volume,forKey:"InfinityTab.music.level")
        }
    }
    private let defaults = UserDefaults.standard
    @Published private(set) var custom = false
    @Published private(set) var hasLocalTrack = false
    @Published private(set) var duration: TimeInterval = 0
    private var player: AVAudioPlayer?
    @Published private(set) var recentVideo: String?
    @Published var videoID: String? = nil {
        didSet {
            if let current = videoID { recentVideo = current }
            update()
        }
    }
    var playingLocal: Bool { enabled && !(videoID != nil && quietVideo) }

    @Published var quietVideo = true {
        didSet {
            defaults.set(quietVideo, forKey:"InfinityTab.video.pauseMusic")
            update()
        }
    }
    private var active = false
    private var ownsSession = false
    private static func location() throws -> URL {
        let folder = try FileManager.default.url(for:.applicationSupportDirectory,in:.userDomainMask,appropriateFor:nil,create:true)
        return folder.appendingPathComponent("InfintyTrack.bin")
    }
    init() {
        quietVideo = defaults.object(forKey:"InfinityTab.video.pauseMusic") as? Bool ?? true
        if let v = defaults.object(forKey:"InfinityTab.music.level") as? Double { volume = max(0,min(1,v)) }
        if let url = try? Self.location() { hasLocalTrack = FileManager.default.fileExists(atPath:url.path) }
        custom = hasLocalTrack && defaults.bool(forKey:"Infinity.music.preferLocal")
        selectTrack()
        enabled = !title.isEmpty && defaults.bool(forKey:"InfinityTab.music.enabled")
    }
    private var bundled:URL? { Bundle.main.url(forResource:"TheSpectre",withExtension:"mp3") }
    private func selectTrack() {
        pause()
        player = nil
        duration = 0
        message = ""
        do {
            let url:URL
            if custom {
                url = try Self.location()
                title = defaults.string(forKey:"InfinityTab.music.title") ?? "Nhạc đã nhập"
            } else {
                guard let song = bundled else { throw AvatarVault.Failure("Thiếu nhạc tích hợp.") }
                url = song
                title = "The Spectre"
            }
            let audio = try AVAudioPlayer(contentsOf:url)
            guard audio.duration > 0 else { throw AvatarVault.Failure("Không đọc được bản nhạc.") }
            player = audio
            duration = audio.duration
            defaults.set(custom,forKey:"Infinity.music.preferLocal")
            update()
        } catch {
            title = ""
            enabled = false
            message = error.localizedDescription
        }
    }
    func changeTrack() {
        guard !importing, hasLocalTrack else { return }
        custom.toggle()
        selectTrack()
    }
    var timeLabel:String { String(format:"%d:%02d",Int(duration)/60,Int(duration)%60) }
    func setEnabled(_ on: Bool) {
        enabled = on && !title.isEmpty
        defaults.set(enabled,forKey:"InfinityTab.music.enabled")
        if enabled && videoID != nil {
            videoID = nil
        } else { update() }
    }
    func scene(_ inForeground: Bool) {
        active = inForeground
        update()
    }
    private func pause() {
        player?.pause()
        if ownsSession {
            try? AVAudioSession.sharedInstance().setActive(false, options:.notifyOthersOnDeactivation)
            ownsSession = false
        }
    }
    private func update() {
        guard active, enabled, videoID == nil || !quietVideo else { pause(); return }
        if player?.isPlaying == true { return }
        do {
            guard let music = player, music.duration > 0 else { throw AvatarVault.Failure("Chọn lại một tệp âm thanh hợp lệ.") }
            let session = AVAudioSession.sharedInstance()
            try session.setCategory(.ambient,mode:.default,options:[])
            try session.setActive(true)
            ownsSession = true
            music.numberOfLoops = -1
            music.volume = Float(volume)
            guard music.play() else { throw AvatarVault.Failure("Không phát được bản nhạc. Hãy thử tệp khác.") }
            message = ""
        } catch {
            pause()
            player = nil
            enabled = false
            defaults.set(false,forKey:"InfinityTab.music.enabled")
            message = error.localizedDescription
        }
    }
    func choose(_ url:URL) {
        guard !importing else { return }
        importing = true
        message = ""
        Task {
            defer { importing = false }
            do {
                let data = try await Task.detached(priority:.userInitiated) {
                    let scoped = url.startAccessingSecurityScopedResource()
                    defer { if scoped { url.stopAccessingSecurityScopedResource() } }
                    let info = try url.resourceValues(forKeys:[.isRegularFileKey,.isSymbolicLinkKey,.fileSizeKey])
                    guard info.isRegularFile == true, info.isSymbolicLink != true,
                          let size = info.fileSize, size > 0, size <= 64 * 1024 * 1024 else {
                        throw AvatarVault.Failure("Chọn tệp âm thanh từ 1 byte đến 64 MB.")
                    }
                    let bytes = try Data(contentsOf:url)
                    guard bytes.count == size else { throw AvatarVault.Failure("Không đọc đủ dữ liệu âm thanh.") }
                    return bytes
                }.value
                let next = try AVAudioPlayer(data:data)
                guard next.duration > 0 else { throw AvatarVault.Failure("Bản nhạc không có âm thanh đọc được.") }
                let file = try Self.location()
                try await Task.detached(priority:.userInitiated) { try data.write(to:file,options:.atomic) }.value
                pause()
                player = next
                duration = next.duration
                hasLocalTrack = true
                custom = true
                defaults.set(true,forKey:"Infinity.music.preferLocal")
                title = url.lastPathComponent
                defaults.set(title,forKey:"InfinityTab.music.title")
                update()
            } catch { message = error.localizedDescription }
        }
    }
}

@MainActor
struct MusicCard: View {
    @EnvironmentObject private var music: InfintyMusic
    @State private var picker = false
    var body: some View {
        VStack(alignment:.leading,spacing:12) {
            Toggle(isOn:Binding(get:{music.playingLocal},set:{music.setEnabled($0)})) {
                Label("Nhạc nền",systemImage:"music.note").font(.headline)
            }.disabled(music.title.isEmpty || music.importing)
            if music.videoID != nil && music.quietVideo && music.enabled {
                Text("Bật nhạc nền để đóng video và phát nhạc trên máy.").hint()
            }
            if music.importing { ProgressView() }
            else if !music.title.isEmpty {
                HStack(spacing:10) {
                    Image(systemName:"waveform").foregroundColor(.accentColor).font(.title2)
                    VStack(alignment:.leading,spacing:3) {
                        Text(music.title).font(.subheadline.bold()).lineLimit(2)
                        Text(music.custom ? "Tệp của bạn" : "Nhạc đi kèm").font(.caption).foregroundColor(.secondary)
                    }
                    Spacer()
                    Text(music.timeLabel).font(.caption.monospacedDigit()).foregroundColor(.secondary)
                }
                HStack {
                    Image(systemName:"speaker.wave.1")
                    Slider(value:$music.volume,in:0...1).accessibilityLabel("Âm lượng nhạc nền")
                    Text("\(Int((music.volume*100).rounded()))%").font(.footnote.monospacedDigit())
                }
            }
            if music.hasLocalTrack {
                Button { music.changeTrack() } label: {
                    Label(music.custom ? "Dùng The Spectre" : "Dùng nhạc đã nhập",systemImage:"arrow.triangle.2.circlepath")
                }.disabled(music.importing)
            }
            Button { picker = true } label: {
                Label(music.title.isEmpty ? "Chọn nhạc từ Tệp" : "Đổi bản nhạc",systemImage:"music.note.list")
            }.buttonStyle(AccentButton(filled:false)).disabled(music.importing)
            Text("MP3, M4A hoặc WAV tối đa 64 MB. Nhạc lặp khi mở app và tạm dừng khi ra ngoài. Tắt chế độ im lặng để nghe.").hint()
            if !music.message.isEmpty { Text(music.message).font(.footnote).foregroundColor(.orange) }
        }.surface().fileImporter(isPresented:$picker,allowedContentTypes:[.audio]) { result in
            switch result {
            case .success(let url): music.choose(url)
            case .failure(let error): music.message = error.localizedDescription
            }
        }
    }
}

enum VideoLink {
    static func identifier(_ input: String) -> String? {
        let text = input.trimmingCharacters(in: .whitespacesAndNewlines)
        func checked(_ value: String?) -> String? {
            guard let id = value, id.utf8.count == 11,
                  id.utf8.allSatisfy({ (65...90).contains($0) || (97...122).contains($0) ||
                                     (48...57).contains($0) || $0 == 45 || $0 == 95 }) else { return nil }
            return id
        }
        if let id = checked(text) { return id }
        guard !text.isEmpty, text.utf8.count < 2048 else { return nil }
        let link = text.contains("://") ? text : "https://" + text
        guard let parts = URLComponents(string:link), let host = parts.host?.lowercased(),
              parts.user == nil, parts.password == nil, parts.port == nil,
              ["http","https"].contains(parts.scheme?.lowercased() ?? "") else { return nil }
        let path = parts.path.split(separator:"/").map(String.init)
        if host == "youtu.be" && path.count == 1 { return checked(path.first) }
        let hosts = ["youtube.com","www.youtube.com","m.youtube.com","music.youtube.com","www.youtube-nocookie.com","youtube-nocookie.com"]
        guard hosts.contains(host) else { return nil }
        if path == ["watch"] { return checked(parts.queryItems?.first(where: { $0.name == "v" })?.value) }
        if path.count == 2 && ["shorts","live","embed"].contains(path[0]) { return checked(path[1]) }
        return nil
    }
}

@MainActor
struct VideoSettings: View {
    @EnvironmentObject private var music: InfintyMusic
    @AppStorage("Infinity.video.compactWhenPlaying") private var compactWhenPlaying = true
    @State private var link = ""
    @State private var error = ""
    @FocusState private var focused: Bool

    private func show() {
        guard let id = VideoLink.identifier(link) else {
            error = "Dán liên kết YouTube của một video hoặc mã gồm 11 ký tự."
            return
        }
        error = ""
        focused = false
        music.videoID = id
    }
    var body: some View {
        VStack(alignment:.leading,spacing:12) {
            HStack(spacing:10) {
                Image(systemName:"play.rectangle.fill").foregroundColor(.red).font(.title2)
                Text("YouTube").font(.headline)
                Spacer()
                Text("Cửa sổ nhỏ").font(.caption.bold()).foregroundColor(.accentColor)
            }
            TextField("Dán liên kết video YouTube",text:$link)
                .keyboardType(.URL).autocorrectionDisabled().textInputAutocapitalization(.never)
                .textFieldStyle(.roundedBorder).focused($focused).onSubmit { show() }
            if !error.isEmpty { Text(error).font(.footnote).foregroundColor(.orange) }
            Button(action:show) {
                Label(music.videoID == nil ? "Mở video" : "Đổi video",systemImage:"pip.enter")
            }.buttonStyle(AccentButton()).disabled(link.trimmingCharacters(in:.whitespacesAndNewlines).isEmpty)
            if music.videoID != nil {
                Button("Đóng video") { music.videoID = nil }.buttonStyle(.borderless)
            } else if let previous = music.recentVideo {
                Button("Mở lại video gần nhất") { music.videoID = previous }.buttonStyle(.borderless)
            }
            Toggle("Tự thu gọn YouTube khi phát",isOn:$compactWhenPlaying).font(.subheadline)
            Toggle("Tạm dừng nhạc nền khi mở video",isOn:$music.quietVideo)
                .font(.subheadline)
            Text("Chạm nút YouTube để mở lại cửa sổ. Bật nhạc nền sẽ đóng video. iOS hoặc YouTube có thể tạm dừng khi thu gọn.").hint()
        }.surface()
    }
}

@MainActor
private struct VideoWebView: UIViewRepresentable {
    let videoID: String
    let active: Bool
    let onPlaying: () -> Void
    @MainActor final class Coordinator: NSObject, WKScriptMessageHandler {
        let onPlaying: () -> Void
        init(_ callback:@escaping () -> Void) { onPlaying = callback }
        func userContentController(_ userContentController:WKUserContentController, didReceive message:WKScriptMessage) {
            guard message.name == "infinityPlayback", message.frameInfo.isMainFrame,
                  message.frameInfo.securityOrigin.host == "www.youtube-nocookie.com",
                  (message.body as? String) == "playing" else { return }
            onPlaying()
        }
    }
    func makeCoordinator() -> Coordinator { Coordinator(onPlaying) }
    func makeUIView(context:Context) -> WKWebView {
        let configuration = WKWebViewConfiguration()
        configuration.websiteDataStore = .nonPersistent()
        let controller = configuration.userContentController
        controller.add(context.coordinator,contentWorld:.defaultClient,name:"infinityPlayback")
        let listen = """
        document.addEventListener('playing', function(event) {
            if (event.target instanceof HTMLMediaElement) {
                window.webkit.messageHandlers.infinityPlayback.postMessage('playing');
            }
        }, true);
        """
        controller.addUserScript(WKUserScript(source:listen,injectionTime:.atDocumentStart,forMainFrameOnly:true,in:.defaultClient))
        configuration.allowsInlineMediaPlayback = true
        configuration.mediaTypesRequiringUserActionForPlayback = .all
        let view = WKWebView(frame:.zero,configuration:configuration)
        view.scrollView.isScrollEnabled = false
        view.isOpaque = false
        view.backgroundColor = .black
        guard let id = VideoLink.identifier(videoID),
              let url = URL(string:"https://www.youtube-nocookie.com/embed/\(id)?playsinline=1&controls=1&autoplay=0") else { return view }
        var request = URLRequest(url:url)
        if let bundle = Bundle.main.bundleIdentifier {
            request.setValue("https://\(bundle.lowercased())/",forHTTPHeaderField:"Referer")
        }
        view.load(request)
        return view
    }
    func updateUIView(_ view: WKWebView, context:Context) {
        if !active { view.pauseAllMediaPlayback(completionHandler:nil) }
    }
    static func dismantleUIView(_ view:WKWebView,coordinator:Coordinator) {
        let controller = view.configuration.userContentController
        controller.removeScriptMessageHandler(forName:"infinityPlayback",contentWorld:.defaultClient)
        controller.removeAllUserScripts()
        view.pauseAllMediaPlayback(completionHandler:nil)
        view.stopLoading()
        view.loadHTMLString("",baseURL:nil)
    }
}

@MainActor
struct VideoWindow: View {
    @EnvironmentObject private var music: InfintyMusic
    @Environment(\.scenePhase) private var phase
    @AppStorage("Infinity.video.compactWhenPlaying") private var compactWhenPlaying = true
    @State private var bottom = true
    @State private var compact = false
    @State private var receivedPlay = false
    @State private var restored = false
    let videoID: String
    var body: some View {
        GeometryReader { geometry in
            let width = min(356, max(200, geometry.size.width-24))
            VStack(spacing:0) {
                HStack(spacing:10) {
                    Button {
                        if compact { restored = true }
                        compact.toggle()
                    } label: {
                        HStack(spacing:5) {
                            Image(systemName:"play.rectangle.fill").foregroundColor(.red)
                            if !compact { Text("YouTube").font(.caption.bold()) }
                            Image(systemName:compact ? "arrow.up.left.and.arrow.down.right" : "arrow.down.right.and.arrow.up.left")
                                .font(.caption)
                        }.frame(height:42)
                    }.accessibilityLabel(compact ? "Hiện YouTube" : "Thu gọn YouTube")
                    if !compact { Spacer(minLength:0) }
                    if !compact, let url = URL(string:"https://www.youtube.com/watch?v="+videoID) {
                        Link(destination:url) { Image(systemName:"arrow.up.right.square").frame(width:35,height:40) }
                            .accessibilityLabel("Mở trên YouTube")
                    }
                    Button { bottom.toggle() } label: {
                        Image(systemName:bottom ? "arrow.up.to.line" : "arrow.down.to.line").frame(width:35,height:40)
                    }.accessibilityLabel("Chuyển vị trí video")
                    Button { music.videoID = nil } label: {
                        Image(systemName:"xmark.circle.fill").frame(width:35,height:40)
                    }.accessibilityLabel("Đóng video")
                }.padding(.horizontal,10).foregroundColor(.white)
                VideoWebView(videoID:videoID, active:phase == .active) {
                    receivedPlay = true
                }
                .id(videoID).frame(width:width,height:max(200,width*9/16))
                .frame(width:compact ? 0 : width,height:compact ? 0 : max(200,width*9/16))
                .clipped().allowsHitTesting(!compact).accessibilityHidden(compact)
            }
            .task(id:receivedPlay && compactWhenPlaying && !restored) {
                guard receivedPlay && compactWhenPlaying && !restored else { return }
                try? await Task.sleep(nanoseconds:1_600_000_000)
                guard !Task.isCancelled, !restored else { return }
                withAnimation(.easeInOut(duration:0.22)) { compact = true }
            }
            .onChange(of:compactWhenPlaying) { on in
                if !on { compact = false; restored = false }
            }
            .frame(width:compact ? 164 : width)
            .background(Ink.panel)
            .clipShape(RoundedRectangle(cornerRadius:14,style:.continuous))
            .overlay(RoundedRectangle(cornerRadius:14).stroke(Ink.stroke))
            .shadow(color:.black.opacity(0.45),radius:12,y:5)
            .padding(.horizontal,12).padding(.vertical,8)
            .frame(maxWidth:.infinity,maxHeight:.infinity,alignment:bottom ? .bottomTrailing : .topTrailing)
        }
    }
}
