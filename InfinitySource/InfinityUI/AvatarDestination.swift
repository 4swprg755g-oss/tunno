import SwiftUI
import UniformTypeIdentifiers

@MainActor
final class AvatarDestination: ObservableObject {
    struct Generated {
        let name:String
        let bytes:Data
        let source:Data?
    }
    @Published private(set) var latest:Generated?
    @Published private(set) var target: AvatarVault.Target?
    @Published private(set) var automatic = false
    @Published private(set) var selection: AvatarVault.Selection?
    @Published private(set) var busy = false
    @Published private(set) var hasBackup = false
    @Published var status = ""
    private let configKey = "InfinityTab.avatar.destination.v1"
    private let autoKey = "InfinityTab.avatar.auto.v1"

    init() {
        let prefs = UserDefaults.standard
        if let data = prefs.data(forKey:configKey),
           let saved = try? JSONDecoder().decode(AvatarVault.Target.self,from:data),
           AvatarVault.allowed(saved.name), saved.identity.utf8.count == 64,
           saved.identity.allSatisfy({ $0.isHexDigit }) {
            target = saved
            automatic = prefs.bool(forKey:autoKey)
            updateBackup()
        }
    }
    func updateBackup() {
        guard let item = target, let dir = try? AvatarVault.vault() else { hasBackup = false; return }
        hasBackup = FileManager.default.fileExists(atPath:AvatarVault.originalURL(item,dir).path)
    }
    func setAuto(_ value: Bool) {
        automatic = value && target != nil
        UserDefaults.standard.set(automatic, forKey:autoKey)
    }
    func forget() {
        guard !busy else { return }
        setAuto(false)
        selection = nil
        target = nil
        status = "Đã ngắt liên kết. Bản dự phòng đã lưu vẫn được giữ trong app."
        hasBackup = false
        UserDefaults.standard.removeObject(forKey:configKey)
    }
    func choose(_ url:URL) {
        guard !busy else { return }
        setAuto(false)
        busy = true
        status = "Đang tìm tệp trong avatar…"
        selection = nil
        Task {
            defer { busy = false }
            do {
                selection = try await Task.detached(priority:.userInitiated) { try AvatarVault.select(url) }.value
                status = "Chạm tên tệp cần liên kết."
            } catch { status = error.localizedDescription }
        }
    }
    func link(_ name: String) {
        guard let folder = selection, folder.names.contains(name), !busy else { return }
        save(folder.target(name))
    }
    func prepareLocal(_ session:FormaSession) {
        guard !busy, let source = session.source, let name = session.state?.filename else { return }
        setAuto(false)
        busy = true
        status = "Đang chuẩn bị bản cục bộ…"
        Task {
            defer { busy = false }
            do {
                let item = try await Task.detached(priority:.userInitiated) {
                    try AvatarVault.prepareLocal(name,source:source)
                }.value
                save(item)
            } catch { status = error.localizedDescription }
        }
    }
    private func save(_ item:AvatarVault.Target) {
        do {
            let data = try JSONEncoder().encode(item)
            setAuto(false)
            UserDefaults.standard.set(data,forKey:configKey)
            selection = nil
            target = item
            updateBackup()
            status = item.isLocal ? "Đã liên kết bản trong Infinity. Bản có sẵn được giữ nguyên." : "Đã liên kết tệp trong thư mục được cấp quyền."
        } catch { status = error.localizedDescription }
    }
    func cancelSelection() { selection = nil; status = "Đã hủy chọn tệp mới." }
    func load(_ session: FormaSession) {
        guard let item = target, !busy else { return }
        busy = true
        status = "Đang đọc từ đích…"
        Task {
            defer { busy = false }
            do {
                let data = try await Task.detached(priority:.userInitiated) {
                    try AvatarVault.readTarget(item)
                }.value
                status = "Đã đọc \(data.count) byte từ đích."
                session.open(data,name:item.name)
            } catch { status = error.localizedDescription }
        }
    }
    func exported(name:String, data:Data, source:Data?) {
        guard data.starts(with:Data("UnityFS\0".utf8)), data.count <= AvatarVault.sizeLimit else {
            latest = nil
            status = "Chỉ dán tệp UnityFS tương thích. Bạn vẫn có thể lưu bản sao trong Tệp."
            return
        }
        latest = Generated(name:name,bytes:data,source:source)
        guard automatic else {
            status = target == nil ? "Đã tạo tệp. Hãy liên kết thư mục avatar để dán." : "Đã tạo bản mới, chưa dán vào đích."
            return
        }
        write(name:name, data:data, source:source)
    }
    func write(name:String, data:Data, source:Data?) {
        guard let item = target else { return }
        guard item.name == name else {
            status = "Bỏ qua ghi vì tên nguồn khác tệp đích. Hãy dùng Nạp từ đích."
            return
        }
        perform(item,replacement:data,source:source)
    }
    func restore() {
        guard let item = target, hasBackup, !busy else { return }
        setAuto(false)
        perform(item,replacement:nil,source:nil)
    }
    private func perform(_ item:AvatarVault.Target,replacement:Data?,source:Data?) {
        guard !busy else { status = "Đang xử lý một tệp. Lần ghi mới đã được bỏ qua."; return }
        busy = true
        status = replacement == nil ? "Đang khôi phục…" : "Đang kiểm tra nguồn và bản sao…"
        Task {
            defer { updateBackup(); busy = false }
            do {
                let outcome = try await Task.detached(priority:.userInitiated) {
                    try AvatarVault.apply(item,data:replacement,source:source)
                }.value
                if replacement == nil { latest = nil }
                status = outcome + (replacement == nil ? " Đã tắt tự ghi. Nạp lại từ đích để sửa tiếp." : "")
            } catch {
                setAuto(false)
                status = "Đã dừng tự ghi. " + error.localizedDescription
            }
        }
    }
}

@MainActor
struct DestinationCard: View {
    var fromExport = false
    @EnvironmentObject private var dest: AvatarDestination
    @EnvironmentObject private var session: FormaSession
    @State private var picking = false
    @State private var confirmAuto = false
    @State private var confirmRestore = false
    @State private var sharing: URL?
    var body: some View {
        VStack(alignment:.leading,spacing:13) {
            SectionLabel(name:"Thư mục Avatar",trailing:dest.automatic ? "TỰ GHI" : "THỦ CÔNG")
            Text("avatar").font(.system(.caption,design:.monospaced))
                .foregroundColor(Ink.muted).fixedSize(horizontal:false,vertical:true).textSelection(.enabled)
            Text("Chọn trực tiếp thư mục avatar của bản sao trong Tệp. Infinity chỉ liên kết thư mục bạn chọn.").hint()
            Button { picking = true } label: {
                Label(dest.target == nil ? "Chọn thư mục" : "Chọn lại thư mục",systemImage:"folder.badge.plus")
            }.buttonStyle(AccentButton(filled:false))
            Button { dest.prepareLocal(session) } label: {
                Label("Dùng bản cục bộ trong Infinity",systemImage:"iphone")
            }.font(.subheadline.bold()).disabled(session.source == nil)
            Text("Tùy chọn cục bộ dùng thư mục Infinity/avatar. Chỉ chép nguồn khi thiếu tệp cùng tên. Thư mục này không thay đổi dữ liệu trong game.").hint()
            if let folder = dest.selection {
                ForEach(folder.names,id:\.self) { name in
                    Button { dest.link(name) } label: {
                        HStack {
                            Image(systemName:"doc")
                            Text(name).multilineTextAlignment(.leading)
                            Spacer()
                            Image(systemName:"chevron.right")
                        }.padding(.vertical,9)
                    }.font(.subheadline)
                }
                Button("Hủy chọn") { dest.cancelSelection() }
            } else if let item = dest.target {
                linked(item)
            }
            if dest.busy { ProgressView() }
            if !dest.status.isEmpty { Text(dest.status).font(.footnote).fixedSize(horizontal:false,vertical:true) }
        }.surface().disabled(dest.busy)
        .fileImporter(isPresented:$picking,allowedContentTypes:[.folder]) { result in
            switch result {
            case .success(let url): dest.choose(url)
            case .failure(let error): dest.status = error.localizedDescription
            }
        }
        .sheet(isPresented:Binding(get:{sharing != nil},set:{if !$0 { sharing = nil }})) {
            if let url = sharing { ActivityShareSheet(items:[url]) }
        }
    }
    @ViewBuilder private func linked(_ item:AvatarVault.Target) -> some View {
        Divider()
        Label(item.isLocal ? "Infinity/avatar · Bản cục bộ" : "Thư mục do bạn chọn",systemImage:item.isLocal ? "iphone" : "folder.fill")
            .font(.footnote.bold()).foregroundColor(.accentColor)
        Label(item.name,systemImage:"doc.fill").font(.subheadline.bold()).textSelection(.enabled)
        if !fromExport {
            Button { dest.load(session) } label: {
                Label("Nạp từ đích",systemImage:"square.and.arrow.down")
            }.buttonStyle(AccentButton(filled:true))
        } else {
            Text("Quay lại bảng xuất và chọn Dán vào avatar cho lần này. Tự ghi áp dụng từ lần xuất kế tiếp.").hint()
        }
        Toggle("Tự ghi khi xuất",isOn:Binding(get:{dest.automatic},set:{ on in
            if on { confirmAuto = true } else { dest.setAuto(false) }
        })).font(.headline)
        .confirmationDialog("Cho phép ghi tự động?",isPresented:$confirmAuto,titleVisibility:.visible) {
            Button("Bật tự ghi",role:.destructive) { dest.setAuto(true) }
            Button("Hủy",role:.cancel) {}
        } message: {
            Text("Khi tạo bản xuất cùng tên, Infinity sẽ ghi vào \(item.name) ngay cả khi bạn đóng bảng xuất. App giữ bản trước lần ghi đầu tiên.")
        }
        Text(dest.hasBackup ? "Đã giữ bản trước lần ghi đầu. Nên lưu thêm một bản qua Tệp trước khi gỡ app." : "Bản dự phòng được tạo trước lần ghi đầu tiên. Nếu tệp đã sửa từ trước, bản sao sẽ giữ các thay đổi đó.").hint()
        if dest.hasBackup {
            Button { do { sharing = try AvatarVault.accessibleBackup(item) } catch { dest.status = error.localizedDescription } } label: {
                Label("Lưu bản trước khi ghi ra Tệp",systemImage:"square.and.arrow.up")
            }
            Button(role:.destructive) { confirmRestore = true } label: {
                Label("Khôi phục bản trước khi ghi",systemImage:"arrow.counterclockwise")
            }.confirmationDialog("Thay tệp đích bằng bản trước khi ghi đã giữ?",isPresented:$confirmRestore,titleVisibility:.visible) {
                Button("Khôi phục và tắt tự ghi",role:.destructive) { dest.restore() }
                Button("Hủy",role:.cancel) {}
            } message: { Text(item.name) }
        }
        Button("Ngắt liên kết thư mục") { dest.forget() }.font(.footnote)
    }
}

@MainActor
struct DestinationExport: View {
    @EnvironmentObject private var dest: AvatarDestination
    @EnvironmentObject private var session: FormaSession
    let file: FormaOutput
    var body: some View {
        Section(header:Text("Thư mục Avatar")) {
            if let item = dest.target {
                Label(item.isLocal ? "Infinity/avatar · Bản cục bộ" : "Thư mục do bạn chọn",systemImage:item.isLocal ? "iphone" : "folder.fill")
                    .font(.footnote.bold()).foregroundColor(.accentColor)
                Text(item.name).font(.caption.monospaced())
                LinkedAvatarFolder(item:item)
                if dest.busy { ProgressView() }
                if !dest.status.isEmpty { Text(dest.status).font(.footnote) }
                AvatarPasteButton(item:item,output:AvatarDestination.Generated(name:file.name,bytes:file.bytes,source:session.source))
                if dest.hasBackup { AvatarRestoreButton(item:item) }
            }
            NavigationLink {
                ScrollView { DestinationCard(fromExport:true).padding(16) }.navigationTitle("Nơi ghi Avatar")
            } label: {
                Label(dest.target == nil ? "Chọn thư mục avatar" : "Thiết lập và khôi phục",systemImage:"folder.badge.gearshape")
            }
        }
    }
}

@MainActor
struct AvatarPasteButton: View {
    @EnvironmentObject private var destination:AvatarDestination
    let item:AvatarVault.Target
    let output:AvatarDestination.Generated
    @State private var confirm = false
    var body: some View {
        Button { confirm = true } label: {
            Label(item.isLocal ? "Dán vào bản cục bộ" : "Dán vào avatar",systemImage:"doc.on.clipboard")
        }
        .disabled(destination.busy || item.name != output.name || output.source == nil)
        .confirmationDialog("Sao lưu rồi thay tệp đã chọn?",isPresented:$confirm,titleVisibility:.visible) {
            Button("Sao lưu và dán",role:.destructive) {
                guard destination.target == item else { return }
                destination.write(name:output.name,data:output.bytes,source:output.source)
            }
            Button("Hủy",role:.cancel) {}
        } message: {
            Text((item.isLocal ? "Bản cục bộ trong Infinity" : "Thư mục avatar đã cấp quyền") + "\n" + item.name + "\n\(output.bytes.count) byte")
        }
        if output.name != item.name { Text("Khác tên nguồn. Nạp từ đích rồi tạo lại bản xuất.").hint() }
    }
}

@MainActor
struct AvatarRestoreButton: View {
    @EnvironmentObject private var destination:AvatarDestination
    let item:AvatarVault.Target
    @State private var confirm = false
    var body:some View {
        Button(role:.destructive) { confirm = true } label: {
            Label("Khôi phục bản trước khi ghi",systemImage:"arrow.counterclockwise")
        }.disabled(destination.busy)
        .confirmationDialog("Trở về bản trước lần dán đầu tiên?",isPresented:$confirm,titleVisibility:.visible) {
            Button("Khôi phục và tắt tự ghi",role:.destructive) {
                guard destination.target == item else { return }
                destination.restore()
            }
            Button("Hủy",role:.cancel) {}
        } message: { Text(item.name) }
    }
}

// Open only the linked security-scoped URL. The snapshot contains no open handles.
@MainActor
struct LinkedAvatarFolder: View {
    struct Snapshot {
        let selected:String
        let files:[String]
        let displayPath:String
        let bytes:Int
        let digest:String
    }
    @EnvironmentObject private var destination:AvatarDestination
    let item:AvatarVault.Target
    @State private var content:Snapshot?
    @State private var problem = ""
    @State private var loading = false
    @State private var request = UUID()
    var body:some View {
        VStack(alignment:.leading,spacing:9) {
            if let value = content {
                DisclosureGroup {
                    Text(value.displayPath).font(.caption.monospaced()).textSelection(.enabled)
                    ForEach(value.files,id:\.self) { name in
                        Label(name,systemImage:name == value.selected ? "checkmark.circle.fill" : "doc")
                            .font(.caption).foregroundColor(name == value.selected ? Color.accentColor : Color.secondary)
                    }
                    Text("SHA-256 · " + value.digest).font(.caption2.monospaced()).textSelection(.enabled)
                } label: {
                    Label("avatar · \(value.bytes) byte",systemImage:"folder.fill")
                }
            } else if !problem.isEmpty {
                Text(problem).font(.footnote).foregroundColor(.orange)
                Button("Thử mở lại") { refresh() }
            } else if loading || destination.busy {
                ProgressView("Đang mở thư mục avatar…")
            }
            if !loading && content == nil && problem.isEmpty { Text("Đang kiểm tra đích…").hint() }
        }
        .onAppear { refresh() }
        .onChange(of:item) { _ in refresh() }
        .onChange(of:destination.busy) { _ in refresh() }
    }
    private func refresh() {
        let token = UUID()
        request = token
        problem = ""
        content = nil
        guard !destination.busy else { return }
        let selected = item
        loading = true
        Task {
            defer { if request == token { loading = false } }
            do {
                let value = try await Task.detached(priority:.userInitiated) {
                    try AvatarVault.withTarget(selected) { url in
                        let parent = url.deletingLastPathComponent()
                        let bytes = try AvatarVault.read(url)
                        let files = try FileManager.default.contentsOfDirectory(atPath:parent.path)
                            .filter { AvatarVault.allowed($0) }.sorted()
                        return Snapshot(selected:selected.name,files:files,displayPath:parent.path,bytes:bytes.count,digest:AvatarVault.hash(bytes))
                    }
                }.value
                if request == token { content = value }
            } catch {
                if request == token { problem = "Không mở được đích. " + error.localizedDescription }
            }
        }
    }
}
