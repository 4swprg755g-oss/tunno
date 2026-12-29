import SwiftUI
import AVFoundation
import WebKit
import UniformTypeIdentifiers

struct InfinityTrack:Identifiable {
    let id:String
    let title:String
    static let list = [
        InfinityTrack(id:"TelegramTrack",title:"Nhạc Telegram"),
        InfinityTrack(id:"KhongBangLuaDoi",title:"Không bằng lừa dối"),
        InfinityTrack(id:"DauDauCungLaEm",title:"Đâu đâu cũng là em · Ver 3"),
        InfinityTrack(id:"TheSpectre",title:"The Spectre")
    ]
}

@MainActor
final class InfintyMusic: NSObject, ObservableObject, AVAudioPlayerDelegate {
    @Published private(set) var enabled = true
    @Published private(set) var title = ""
    @Published private(set) var current = ""
    @Published private(set) var playingLocal = false
    @Published private(set) var importing = false
    @Published private(set) var hasLocalTrack = false
    @Published private(set) var duration: TimeInterval = 0
    @Published var message = ""
    @Published var volume: Double = 0.28 {
        didSet {
            player?.volume = Float(volume)
            defaults.set(volume,forKey:"InfinityTab.music.level")
        }
    }
    @Published private(set) var recentVideo: String?
    @Published var videoID: String? = nil {
        didSet {
            if let current = videoID { recentVideo = current }
            update()
        }
    }
    @Published var quietVideo = true {
        didSet {
            defaults.set(quietVideo,forKey:"InfinityTab.video.pauseMusic")
            update()
        }
    }
    private let defaults = UserDefaults.standard
    private var player:AVAudioPlayer?
    private var active = false
    private var ownsSession = false
    private var interrupted = false
    private var customTitle: String { defaults.string(forKey:"InfinityTab.music.title") ?? "Nhạc đã nhập" }
    var tracks:[InfinityTrack] {
        var list = InfinityTrack.list
        if hasLocalTrack { list.append(InfinityTrack(id:"local",title:customTitle)) }
        return list
    }
    var timeLabel:String { String(format:"%d:%02d",Int(duration)/60,Int(duration)%60) }
    private static func location() throws -> URL {
        let folder = try FileManager.default.url(for:.applicationSupportDirectory,in:.userDomainMask,appropriateFor:nil,create:true)
        return folder.appendingPathComponent("InfintyTrack.bin")
    }
    override init() {
        super.init()
        quietVideo = defaults.object(forKey:"InfinityTab.video.pauseMusic") as? Bool ?? true
        if let v = defaults.object(forKey:"InfinityTab.music.level") as? Double { volume = max(0,min(1,v)) }
        if let url = try? Self.location() { hasLocalTrack = FileManager.default.fileExists(atPath:url.path) }
        enabled = defaults.object(forKey:"InfinityTab.music.enabled") as? Bool ?? true
        let saved = defaults.string(forKey:"Infinity.music.selection") ?? (defaults.bool(forKey:"Infinity.music.preferLocal") ? "local" : "")
        current = tracks.first(where: { $0.id == saved })?.id ?? InfinityTrack.list[0].id
        title = tracks.first(where: { $0.id == current })?.title ?? ""
        let center = NotificationCenter.default
        center.addObserver(self,selector:#selector(interruption(_:)),name:AVAudioSession.interruptionNotification,object:nil)
        center.addObserver(self,selector:#selector(mediaReset(_:)),name:AVAudioSession.mediaServicesWereResetNotification,object:nil)
    }
    @objc private nonisolated func interruption(_ note:Notification) {
        guard let type = (note.userInfo?[AVAudioSessionInterruptionTypeKey] as? NSNumber)?.uintValue else { return }
        let options = (note.userInfo?[AVAudioSessionInterruptionOptionKey] as? NSNumber)?.uintValue ?? 0
        Task { @MainActor [weak self] in
            guard let self else { return }
            if type == AVAudioSession.InterruptionType.began.rawValue {
                self.interrupted = true
                self.player?.pause()
                self.ownsSession = false
                self.playingLocal = false
            } else {
                self.interrupted = false
                if AVAudioSession.InterruptionOptions(rawValue:options).contains(.shouldResume) { self.update() }
            }
        }
    }
    @objc private nonisolated func mediaReset(_ note:Notification) {
        Task { @MainActor [weak self] in
            guard let self else { return }
            self.ownsSession = false
            self.interrupted = false
            self.player = nil
            self.update()
        }
    }
    private func prepare(_ id:String) throws -> AVAudioPlayer {
        let audio:AVAudioPlayer
        if id == "local" {
            let url = try Self.location()
            let bytes = try Data(contentsOf:url,options:.mappedIfSafe)
            audio = try AVAudioPlayer(data:bytes)
        } else {
            guard let url = Bundle.main.url(forResource:id,withExtension:"mp3") else {
                throw AvatarVault.Failure("Thiếu tệp nhạc trong bản cài.")
            }
            audio = try AVAudioPlayer(contentsOf:url)
        }
        guard audio.duration.isFinite,audio.duration > 0 else { throw AvatarVault.Failure("Âm thanh không đọc được.") }
        audio.delegate = self
        audio.numberOfLoops = 0
        audio.volume = Float(volume)
        return audio
    }
    func setEnabled(_ on:Bool) {
        defaults.set(on,forKey:"InfinityTab.music.enabled")
        enabled = on
        if on {
            if volume == 0 { volume = 0.28 }
            interrupted = false
            if videoID != nil { videoID = nil; return }
        }
        update()
    }
    func scene(_ inForeground:Bool) {
        active = inForeground
        update()
    }
    private func pause() {
        player?.pause()
        playingLocal = false
        if ownsSession {
            try? AVAudioSession.sharedInstance().setActive(false,options:.notifyOthersOnDeactivation)
            ownsSession = false
        }
    }
    func select(_ id:String) {
        guard let song = tracks.first(where: { $0.id == id }) else { return }
        player?.stop()
        player = nil
        duration = 0
        title = song.title
        current = id
        defaults.set(id,forKey:"Infinity.music.selection")
        setEnabled(true)
    }
    func step(_ amount:Int) {
        let list = tracks
        let i = list.firstIndex(where: { $0.id == current }) ?? 0
        select(list[(i+amount+list.count)%list.count].id)
    }
    private func update() {
        guard active,enabled,!interrupted,videoID == nil || !quietVideo else { pause();return }
        if player?.isPlaying == true { playingLocal = true;return }
        do {
            let session = AVAudioSession.sharedInstance()
            try session.setCategory(.playback,mode:.default,options:[.mixWithOthers])
            try session.setActive(true)
            ownsSession = true
            if player == nil {
                do { player = try prepare(current) }
                catch {
                    guard current == "local" else { throw error }
                    let fallback = InfinityTrack.list[0]
                    player = try prepare(fallback.id)
                    current = fallback.id
                    title = fallback.title
                    defaults.set(current,forKey:"Infinity.music.selection")
                }
            }
            guard let audio = player else { throw AvatarVault.Failure("Chọn lại tệp âm thanh.") }
            audio.volume = Float(volume)
            duration = audio.duration
            if audio.currentTime >= audio.duration { audio.currentTime = 0 }
            guard audio.prepareToPlay(),audio.play() else { throw AvatarVault.Failure("Chưa phát được. Hãy thử lại hoặc chọn bài khác.") }
            playingLocal = true
            message = ""
        } catch {
            pause()
            player = nil
            message = error.localizedDescription
        }
    }
    nonisolated func audioPlayerDidFinishPlaying(_ player:AVAudioPlayer,successfully flag:Bool) {
        let key = ObjectIdentifier(player)
        Task { @MainActor [weak self] in
            guard let self, let current = self.player,ObjectIdentifier(current) == key else { return }
            self.playingLocal = false
            guard flag else { self.pause(); self.message = "Không đọc được phần còn lại của bài. Chọn bài khác.";return }
            guard self.active,self.enabled,!self.interrupted,self.videoID == nil || !self.quietVideo else { return }
            self.step(1)
        }
    }
    nonisolated func audioPlayerDecodeErrorDidOccur(_ player:AVAudioPlayer,error:Error?) {
        let key = ObjectIdentifier(player)
        Task { @MainActor [weak self] in
            guard let self,let current = self.player,ObjectIdentifier(current) == key else { return }
            self.pause()
            self.player = nil
            self.message = "Không giải mã được nhạc. Chọn bài khác hoặc nhập lại MP3, M4A hay WAV."
        }
    }
    func choose(_ url:URL) {
        guard !importing else { return }
        importing = true
        message = ""
        Task {
            defer { importing = false }
            do {
                let bytes = try await Task.detached(priority:.userInitiated) {
                    try AssetRead.read(url,limit:64*1024*1024)
                }.value
                let test = try AVAudioPlayer(data:bytes)
                guard test.duration.isFinite,test.duration > 0 else { throw AvatarVault.Failure("Bản nhạc không có âm thanh đọc được.") }
                let file = try Self.location()
                try await Task.detached(priority:.userInitiated) { try bytes.write(to:file,options:.atomic) }.value
                defaults.set(url.lastPathComponent,forKey:"InfinityTab.music.title")
                hasLocalTrack = true
                select("local")
            } catch { message = error.localizedDescription }
        }
    }
}

@MainActor
struct MusicCard:View {
    @EnvironmentObject private var music:InfintyMusic
    @State private var picker = false
    @State private var selected:URL?
    private var player:some View {
        HStack(spacing:12) {
            Button { music.step(-1) } label: { Image(systemName:"backward.fill").frame(width:34,height:44) }.accessibilityLabel("Bài trước")
            Button { music.setEnabled(!music.playingLocal) } label: {
                Image(systemName:music.playingLocal ? "pause.circle.fill" : "play.circle.fill").font(.system(size:37))
            }.accessibilityLabel(music.playingLocal ? "Tạm dừng" : "Phát")
            Button { music.step(1) } label: { Image(systemName:"forward.fill").frame(width:34,height:44) }.accessibilityLabel("Bài tiếp")
            Spacer()
            Text(music.timeLabel).font(.caption.monospacedDigit()).foregroundColor(.secondary)
        }.buttonStyle(.borderless)
    }
    private var songList: some View {
        VStack(spacing:2) {
            ForEach(music.tracks) { song in
                Button { music.select(song.id) } label: {
                    HStack(spacing:12) {
                        Image(systemName:song.id == music.current ? "waveform" : "music.note").frame(width:20)
                        Text(song.title).font(.subheadline.weight(.medium)).lineLimit(2).multilineTextAlignment(.leading)
                        Spacer()
                        if song.id == music.current { Image(systemName:"checkmark.circle.fill") }
                    }.padding(.horizontal,10).frame(minHeight:44).contentShape(Rectangle())
                }.buttonStyle(.plain)
                .foregroundColor(song.id == music.current ? Color.accentColor : Color.primary)
                .background(song.id == music.current ? Color.accentColor.opacity(0.12) : Color.clear,in:RoundedRectangle(cornerRadius:11))
            }
        }
    }
    var body:some View {
        VStack(alignment:.leading,spacing:12) {
            Toggle(isOn:Binding(get:{music.enabled},set:{music.setEnabled($0)})) {
                Label("Nhạc khi mở ứng dụng",systemImage:"music.note").font(.headline)
            }
            songList
            player
            HStack {
                Image(systemName:"speaker.wave.1")
                Slider(value:$music.volume,in:0...1).accessibilityLabel("Âm lượng")
                Text("\(Int((music.volume*100).rounded()))%").font(.footnote.monospacedDigit())
            }
            if music.importing { ProgressView() }
            Button { picker = true } label: {
                Label(music.hasLocalTrack ? "Đổi tệp nhạc riêng" : "Nhập nhạc từ Tệp",systemImage:"plus.circle")
            }.buttonStyle(AccentButton(filled:false)).disabled(music.importing)
            Text("Phát lần lượt và lặp danh sách. Ghi nhớ bài và trạng thái bật, tắt. Nhạc tạm dừng khi ra ngoài ứng dụng.").hint()
            if music.videoID != nil && music.quietVideo { Text("Nhạc tạm dừng khi xem video. Nhấn Phát để quay lại nghe nhạc.").hint() }
            if !music.message.isEmpty { Text(music.message).font(.footnote).foregroundColor(.orange) }
        }.surface()
        .sheet(isPresented:$picker,onDismiss:{
            if let url = selected { selected = nil; music.choose(url) }
        }) {
            InfinityPicker(audio:true) { urls in selected = urls.first; picker = false }.ignoresSafeArea()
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
