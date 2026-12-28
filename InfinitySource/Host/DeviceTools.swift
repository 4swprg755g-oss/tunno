import SwiftUI
import UniformTypeIdentifiers

@MainActor
struct DeviceTools: View {
    @EnvironmentObject private var host: PatchDraftCoordinator
    @EnvironmentObject private var catalog: SharedAppSource
    @State private var picker = false
    @State private var showData = false
    @State private var viewer: OpenSharedDirectory?
    @State private var history = false
    @State private var toLoad: DeviceSpace.File?
    @State private var problem = ""
    @State private var source: FolderGrant?
    let openAvatar: () -> Void
    let load: () -> Void
    private let columns = [GridItem(.adaptive(minimum:132),spacing:10)]
    private func open(_ choose: Bool) {
        do {
            let grant:FolderGrant
            if let picked = source { grant = picked }
            else { grant = FolderGrant(try DeviceSpace.current.device()) }
            if choose {
                catalog.scan(grant)
                showData = true
            } else {
                viewer = OpenSharedDirectory(space:grant,url:grant.url,title:grant.url.lastPathComponent)
            }
            problem = ""
        } catch { problem = error.localizedDescription }
    }
    private func command(_ label:String,_ icon:String, _ action:@escaping ()->Void) -> some View {
        Button(action:action) {
            HStack(spacing:8) {
                Image(systemName:icon).foregroundColor(.accentColor).frame(width:21)
                Text(label).font(.subheadline.weight(.semibold)).foregroundColor(.primary)
                    .multilineTextAlignment(.leading).fixedSize(horizontal:false,vertical:true)
            }.frame(maxWidth:.infinity,minHeight:48,alignment:.leading)
                .padding(.horizontal,10).background(Color.white.opacity(0.06),in:RoundedRectangle(cornerRadius:13))
        }.buttonStyle(.plain)
    }
    var body: some View {
        VStack(alignment:.leading,spacing:13) {
            HStack(spacing:10) {
                Image(systemName:"externaldrive.fill").foregroundColor(.accentColor)
                Text("Device Storage").font(.headline)
                Spacer()
                Menu {
                    Button("Chọn thư mục trong Tệp") { picker = true }
                    Button("Dùng Device Storage của Infinity") { source = nil; open(true) }
                } label: {
                    Image(systemName:"folder.badge.plus").frame(width:42,height:36)
                }.accessibilityLabel("Đổi thư mục nguồn")
            }
            Button { open(true) } label: {
                HStack(spacing:12) {
                    Image(systemName:"square.stack.3d.up.fill").font(.title3)
                    VStack(alignment:.leading,spacing:4) {
                        Text("Quét dữ liệu ứng dụng").font(.headline).fixedSize(horizontal:false,vertical:true)
                        Text(source?.url.lastPathComponent ?? "Trên iPhone • Device Storage")
                            .font(.caption).foregroundColor(.secondary).lineLimit(1)
                    }
                    Spacer()
                    Image(systemName:"chevron.right").font(.footnote.bold())
                }.multilineTextAlignment(.leading)
                    .padding(14).background(Color.accentColor.opacity(0.13),in:RoundedRectangle(cornerRadius:15))
            }
            LazyVGrid(columns:columns,spacing:10) {
                command("Duyệt tệp","folder.fill") { open(false) }
                command("Nạp từ Tệp","doc.badge.plus",load)
                command("Avatar 3D","person.crop.circle",openAvatar)
                command("Thư viện","tray.full.fill") { history = true }
            }
            if !problem.isEmpty { Text(problem).font(.footnote).foregroundColor(.orange) }
        }.padding(15).background(Color(red:0.082,green:0.11,blue:0.17),in:RoundedRectangle(cornerRadius:22))
        .fileImporter(isPresented:$picker,allowedContentTypes:[.folder]) { result in
            do {
                let chosen = FolderGrant(try result.get())
                source = chosen
                catalog.scan(chosen)
                showData = true
                problem = ""
            } catch { problem = error.localizedDescription }
        }
        .sheet(isPresented:$showData) {
            SharedAppBrowser(model:catalog)
                .safeAreaInset(edge:.bottom) {
                    Button("Đóng") { showData = false }.buttonStyle(.bordered).padding(8)
                        .frame(maxWidth:.infinity).background(.regularMaterial)
                }
        }
        .sheet(item:$viewer) { SharedDirectoryViewer(location:$0) }
        .sheet(isPresented:$history,onDismiss:{
            if let snapshot = toLoad {
                toLoad = nil
                host.edit(.load(snapshot.bytes,snapshot.name))
            }
        }) {
            FileHistory { snapshot in
                toLoad = snapshot
                history = false
            }
        }
    }
}

@MainActor
struct FileHistory: View {
    @Environment(\.dismiss) private var dismiss
    let open: (DeviceSpace.File) -> Void
    @State private var rows: [DeviceSpace.Item] = []
    @State private var filter = 0
    @State private var restoring: DeviceSpace.Item?
    @State private var sharing: URL?
    @State private var folder: OpenSharedDirectory?
    @State private var message = ""
    @State private var busy = false

    private func refresh() {
        do { rows = try DeviceSpace.current.history() }
        catch { message = error.localizedDescription }
    }
    private func restore(_ item: DeviceSpace.Item) {
        busy = true
        Task {
            defer { busy = false }
            do {
                let result = try await Task.detached(priority:.userInitiated) {
                    try DeviceSpace.current.restore(item)
                }.value
                refresh()
                message = "Đã khôi phục bản sao riêng trong " + result.id + "."
            } catch { message = error.localizedDescription }
        }
    }
    private func label(_ item:DeviceSpace.Item) -> String {
        if item.restored { return "Bản khôi phục" }
        if item.category == "original" { return "Tệp gốc" }
        if item.category == "glb" { return "Mô hình 3D" }
        return "Tệp đã tạo"
    }
    private func row(_ item: DeviceSpace.Item) -> some View {
        VStack(alignment:.leading,spacing:9) {
            Label(label(item),systemImage:item.restored ? "clock.arrow.circlepath" : "checkmark.circle.fill")
                .font(.caption.bold()).foregroundColor(.accentColor)
            Text(item.name).font(.headline).lineLimit(2).textSelection(.enabled)
            Text(item.date.formatted(date:.abbreviated,time:.shortened)).font(.caption.monospaced()).foregroundColor(.secondary).textSelection(.enabled)
            HStack {
                Button("Nạp sửa") {
                    do { open(try DeviceSpace.current.read(item)) }
                    catch { message = error.localizedDescription }
                }
                Spacer()
                Button("Chia sẻ") {
                    do { sharing = try DeviceSpace.current.checkedURL(item) }
                    catch { message = error.localizedDescription }
                }
                if item.hasBackup {
                    Spacer()
                    Button("Khôi phục") { restoring = item }
                }
            }.buttonStyle(.borderless).font(.subheadline.weight(.semibold)).frame(minHeight:40)
        }.padding(.vertical,4)
    }
    var body: some View {
        NavigationStack {
            List {
                Section {
                    Button {
                        do {
                            let url = try DeviceSpace.current.results()
                            folder = OpenSharedDirectory(space:FolderGrant(url),url:url,title:"AIM")
                        } catch { message = error.localizedDescription }
                    } label: { Label("Mở Device Storage / AIM",systemImage:"folder.fill") }
                    Button {
                        do {
                            let url = try DeviceSpace.current.originals()
                            folder = OpenSharedDirectory(space:FolderGrant(url),url:url,title:"Gốc")
                        } catch { message = error.localizedDescription }
                    } label: { Label("Mở thư mục chứa bản gốc",systemImage:"archivebox.fill") }
                    if !message.isEmpty { Text(message).font(.footnote) }
                    if busy { ProgressView("Đang khôi phục…") }
                } footer: { Text("Mỗi lần lưu tạo một bản độc lập. Khôi phục lấy lại nguồn lúc mở tệp và giữ nguyên các bản đã tạo.") }
                Picker("Loại tệp",selection:$filter) {
                    Text("Tất cả").tag(0)
                    Text("Gốc").tag(1)
                    Text("Đã tạo").tag(2)
                }.pickerStyle(.segmented)
                let visible = rows.filter { filter == 0 || ($0.isOriginal ? filter == 1 : filter == 2) }
                Section("Lịch sử · \(visible.count)") {
                    if visible.isEmpty { Text("Chưa có tệp đã lưu.").foregroundColor(.secondary) }
                    ForEach(visible) { item in row(item) }
                }
            }.disabled(busy)
            .navigationTitle("Thư viện").navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement:.confirmationAction) { Button("Đóng") { dismiss() }.disabled(busy) }
            }
            .onAppear { refresh() }
            .sheet(item:$folder) { SharedDirectoryViewer(location:$0) }
            .sheet(isPresented:Binding(get:{sharing != nil},set:{ if !$0 { sharing = nil } })) {
                if let url = sharing { ActivityShareSheet(items:[url]) }
            }
            .confirmationDialog("Tạo lại bản gốc trong thư mục mới?",isPresented:Binding(get:{restoring != nil},set:{if !$0 {restoring = nil}}),presenting:restoring) { item in
                Button("Khôi phục bản sao") { restore(item) }
                Button("Hủy",role:.cancel) {}
            } message: { item in Text(item.name) }
        }.interactiveDismissDisabled(busy)
    }
}
