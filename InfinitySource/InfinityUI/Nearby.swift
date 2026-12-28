import SwiftUI
import MultipeerConnectivity

// No discovery until a user chooses to host or join. All messages use an encrypted MCSession.
final class Nearby: NSObject, ObservableObject, MCNearbyServiceAdvertiserDelegate, MCNearbyServiceBrowserDelegate, MCSessionDelegate {
    private let service = "infinty-share"
    @Published private(set) var active = false
    @Published private(set) var paired = false
    @Published private(set) var status = ""
    @Published private(set) var room = ""
    @Published private(set) var alias = ""
    @Published private(set) var incoming: CustomAvatarProfile?
    @Published private(set) var invitation = ""
    private var clientCode = ""
    private var advertiser: MCNearbyServiceAdvertiser?
    private var scanner: MCNearbyServiceBrowser?
    private var session: MCSession?
    private var remote: MCPeerID?
    private var timeout: DispatchWorkItem?
    private var accept: ((Bool, MCSession?) -> Void)?

    func close(_ note:String = "") {
        timeout?.cancel()
        timeout = nil
        accept?(false,nil)
        accept = nil
        advertiser?.stopAdvertisingPeer()
        scanner?.stopBrowsingForPeers()
        advertiser?.delegate = nil
        scanner?.delegate = nil
        advertiser = nil
        scanner = nil
        session?.delegate = nil
        session?.disconnect()
        session = nil
        active = false; paired = false
        remote = nil; room = ""; clientCode = ""; invitation = ""; alias = ""
        status = note
    }
    private func prepare() -> MCPeerID {
        close()
        incoming = nil
        active = true
        alias = "Infinity " + String(Int.random(in:1000...9999))
        let me = MCPeerID(displayName:alias)
        let channel = MCSession(peer:me,securityIdentity:nil,encryptionPreference:.required)
        session = channel
        channel.delegate = self
        let deadline = DispatchWorkItem { [weak self,weak channel] in
            guard let self = self, let channel = channel, self.session === channel, !self.paired else { return }
            self.close("Mã hết hạn. Hãy tạo mã mới.")
        }
        timeout = deadline
        DispatchQueue.main.asyncAfter(deadline:.now() + 120,execute:deadline)
        return me
    }
    func host() {
        let me = prepare()
        room = String(Int.random(in:100000...999999))
        let beacon = MCNearbyServiceAdvertiser(peer:me,discoveryInfo:["room": String(room.prefix(2))],serviceType:service)
        advertiser = beacon
        beacon.delegate = self
        beacon.startAdvertisingPeer()
        status = "Đưa mã cho máy kia. Mã có hiệu lực trong 2 phút."
    }
    func join(_ pin:String) {
        guard pin.count == 6 && pin.allSatisfy({ $0.isASCII && $0.isNumber }) else {
            status = "Nhập đủ 6 chữ số."; return
        }
        let me = prepare()
        clientCode = pin
        let search = MCNearbyServiceBrowser(peer:me,serviceType:service)
        scanner = search
        search.delegate = self
        search.startBrowsingForPeers()
        status = "Đang tìm thiết bị ở gần…"
    }
    func approve(_ yes:Bool) {
        let handler = accept
        accept = nil
        invitation = ""
        handler?(yes,yes ? session : nil)
        if !yes { remote = nil; status = "Đã từ chối. Đang chờ thiết bị khác." }
        else { status = "Đang kiểm tra mã…" }
    }
    private func transmit(_ message: String) {
        guard let peer = remote, let channel = session, channel.connectedPeers.contains(peer) else {
            close("Không có kết nối.");return
        }
        do { try channel.send(Data(message.utf8),toPeers:[peer],with:.reliable) }
        catch { close("Không gửi được. Hãy kết nối lại.") }
    }
    func send(_ profile:CustomAvatarProfile) {
        guard paired,profile.safeToImport else { return }
        status = "Đang gửi cấu hình…"
        transmit("profile|" + profile.exportShareCode())
    }
    func drop() { incoming = nil }
    private func received(_ text:String) {
        if !paired {
            if !room.isEmpty && text == "join|" + room {
                transmit("accepted")
                guard active else { return }
            } else if !clientCode.isEmpty && text == "accepted" {
                clientCode = ""
            } else { close("Mã không khớp. Hãy tạo lại mã."); return }
            paired = true
            timeout?.cancel()
            room = ""
            status = "Đã kết nối với " + (remote?.displayName ?? "thiết bị gần đây")
            advertiser?.stopAdvertisingPeer()
            scanner?.stopBrowsingForPeers()
            return
        }
        if text == "received" { status = "Máy kia đã nhận cấu hình."; return }
        guard text.hasPrefix("profile|"),
              let profile = CustomAvatarProfile.importShareCode(String(text.dropFirst(8))),
              profile.safeToImport else { status = "Cấu hình không hợp lệ."; return }
        incoming = profile
        status = "Đã nhận một cấu hình. Kiểm tra trước khi áp dụng."
        transmit("received")
    }
    func advertiser(_ advertiser: MCNearbyServiceAdvertiser, didNotStartAdvertisingPeer error: Error) {
        DispatchQueue.main.async { [weak self] in
            if self?.advertiser === advertiser { self?.close("Không thể tạo phòng. Kiểm tra quyền Mạng cục bộ.") }
        }
    }
    func advertiser(_ advertiser: MCNearbyServiceAdvertiser, didReceiveInvitationFromPeer peerID: MCPeerID, withContext context: Data?, invitationHandler: @escaping (Bool, MCSession?) -> Void) {
        DispatchQueue.main.async { [weak self] in
            guard let self = self, self.advertiser === advertiser, self.remote == nil, self.active else {
                invitationHandler(false,nil); return
            }
            self.remote = peerID
            self.invitation = peerID.displayName
            self.accept = invitationHandler
        }
    }
    func browser(_ browser: MCNearbyServiceBrowser, didNotStartBrowsingForPeers error: Error) {
        DispatchQueue.main.async { [weak self] in
            if self?.scanner === browser { self?.close("Không thể tìm máy. Kiểm tra quyền Mạng cục bộ.") }
        }
    }
    func browser(_ browser: MCNearbyServiceBrowser, foundPeer peerID: MCPeerID, withDiscoveryInfo info: [String:String]?) {
        DispatchQueue.main.async { [weak self] in
            guard let self = self, self.scanner === browser, let channel = self.session,
                  self.remote == nil, info?["room"] == String(self.clientCode.prefix(2)) else { return }
            self.remote = peerID
            self.status = "Chờ " + peerID.displayName + " chấp nhận."
            browser.invitePeer(peerID,to:channel,withContext:nil,timeout:45)
        }
    }
    func browser(_ browser: MCNearbyServiceBrowser, lostPeer peerID: MCPeerID) {}
    func session(_ session: MCSession, peer peerID: MCPeerID, didChange state: MCSessionState) {
        DispatchQueue.main.async { [weak self] in
            guard let self = self, self.session === session, self.remote == peerID else { return }
            if state == .notConnected { self.close("Kết nối đã đóng hoặc mã không khớp.") }
            if state == .connected && !self.clientCode.isEmpty { self.transmit("join|" + self.clientCode) }
        }
    }
    func session(_ session: MCSession, didReceive data: Data, fromPeer peerID: MCPeerID) {
        guard data.count <= 16384, let text = String(data:data,encoding:.utf8) else { return }
        DispatchQueue.main.async { [weak self] in
            guard let self = self, self.session === session, self.remote == peerID else { return }
            self.received(text)
        }
    }
    func session(_ session: MCSession, didReceive stream: InputStream, withName streamName: String, fromPeer peerID: MCPeerID) { stream.close() }
    func session(_ session: MCSession, didStartReceivingResourceWithName resourceName: String, fromPeer peerID: MCPeerID, with progress: Progress) { progress.cancel() }
    func session(_ session: MCSession, didFinishReceivingResourceWithName resourceName: String, fromPeer peerID: MCPeerID, at localURL: URL?, withError error: Error?) {}
}

struct ConnectionPage: View {
    let draft: CustomAvatarProfile
    let apply: (CustomAvatarProfile) -> Void
    @StateObject private var nearby = Nearby()
    @Environment(\.dismiss) private var dismiss
    @State private var pin = ""
    @State private var code = ""
    @State private var hint = ""
    @State private var imported: CustomAvatarProfile?
    @FocusState private var focus: Bool
    var body: some View {
        NavigationView {
            ScrollView {
                VStack(alignment:.leading,spacing:15) {
                    channel
                    if let item = nearby.incoming { preview(item) }
                    manual
                    if let item = imported { preview(item) }
                    Text("Chỉ chia sẻ cấu hình Avatar. Mã thiết bị, assetindexer và mô hình không được gửi.").hint()
                }.padding(16)
            }.background(Ink.canvas.ignoresSafeArea())
                .navigationTitle("Kết nối bằng mã").navigationBarTitleDisplayMode(.inline)
                .toolbar { ToolbarItem(placement:.cancellationAction){ Button("Đóng"){ dismiss() } } }
        }.navigationViewStyle(.stack).onDisappear { nearby.close() }
    }
    private var channel: some View {
        VStack(alignment:.leading,spacing:13) {
            PageTitle("Thiết bị gần đây","antenna.radiowaves.left.and.right")
            if !nearby.active {
                Text("Mở Infinity trên hai máy, bật Wi-Fi và cho phép Mạng cục bộ. Một máy tạo mã, máy kia nhập mã.").hint()
                Button("Tạo mã kết nối") { focus = false; nearby.host() }.buttonStyle(AccentButton())
                HStack {
                    TextField("6 chữ số",text:$pin).keyboardType(.numberPad).focused($focus)
                        .font(.title3.monospacedDigit()).padding(12).background(Ink.canvas).cornerRadius(12)
                    Button("Kết nối") { focus = false; nearby.join(pin); pin = "" }.font(.subheadline.bold())
                }
            } else {
                Text("Máy này · " + nearby.alias).font(.caption.monospaced())
                if !nearby.room.isEmpty {
                    Text(nearby.room).font(.system(size:35,weight:.bold,design:.monospaced)).tracking(6)
                        .foregroundColor(.accentColor).frame(maxWidth:.infinity).privacySensitive()
                }
                if !nearby.invitation.isEmpty {
                    Text(nearby.invitation + " muốn kết nối. Kiểm tra tên trên máy kia.").font(.subheadline)
                    HStack {
                        Button("Từ chối") { nearby.approve(false) }.buttonStyle(AccentButton(filled:false))
                        Button("Chấp nhận") { nearby.approve(true) }.buttonStyle(AccentButton())
                    }
                }
                if nearby.paired {
                    Text(draft.name).font(.subheadline.bold())
                    Button("Gửi cấu hình hiện tại") { nearby.send(draft) }.buttonStyle(AccentButton())
                }
                Button("Ngắt kết nối",role:.destructive) { nearby.close() }
            }
            if !nearby.status.isEmpty { Text(nearby.status).hint() }
        }.surface()
    }
    private var manual: some View {
        VStack(alignment:.leading,spacing:12) {
            SectionLabel(name:"Mã cấu hình")
            TextField("TUN-AV-…",text:$code).focused($focus).textInputAutocapitalization(.never)
                .disableAutocorrection(true).padding(12).background(Ink.canvas).cornerRadius(13)
            HStack {
                Button("Sao chép mã") { UIPasteboard.general.string = draft.exportShareCode(); hint = "Đã sao chép mã cấu hình." }
                    .buttonStyle(AccentButton(filled:false))
                Button("Đọc mã") {
                    focus = false
                    imported = nil
                    if code.utf8.count <= 16384, let model = CustomAvatarProfile.importShareCode(code), model.safeToImport {
                        imported = model
                        hint = "Đã đọc cấu hình."
                    } else { hint = "Mã không hợp lệ." }
                }.buttonStyle(AccentButton())
            }
            if !hint.isEmpty { Text(hint).hint() }
        }.surface()
    }
    private func preview(_ profile:CustomAvatarProfile) -> some View {
        VStack(alignment:.leading,spacing:9) {
            Text(profile.name).font(.headline).lineLimit(2)
            Text(String(format:"X %.5g  ·  Y %.5g  ·  Z %.5g",profile.posX,profile.posY,profile.posZ)).hint()
            HStack {
                Button("Bỏ qua") { imported = nil; nearby.drop() }.buttonStyle(AccentButton(filled:false))
                Button("Áp dụng") { apply(profile); dismiss() }.buttonStyle(AccentButton())
            }
        }.surface()
    }
}
