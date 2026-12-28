import SwiftUI
import QuickLook
import UniformTypeIdentifiers

@MainActor
final class SharedAppSource: ObservableObject {
    @Published private(set) var grant = FolderGrant()
    @Published private(set) var index: SharedAppIndex?
    @Published private(set) var loading = false
    @Published var problem: String?
    @Published var query = ""
    @Published var checked: Date?
    @Published var showOther = false
    var label: String { grant.local ? "Infinity" : grant.url.lastPathComponent }
    private var job: Task<SharedAppIndex,Error>?
    private var token = UUID()

    func scan(_ source: FolderGrant? = nil) {
        job?.cancel()
        if let source {
            grant = source
            query = ""
            showOther = false
        }
        index = nil
        problem = nil
        loading = true
        checked = nil
        let request = UUID()
        token = request
        let space = grant
        let operation = Task.detached(priority:.userInitiated) {
            try SharedAppIndex.build(at:space.url,local:space.local)
        }
        job = operation
        Task { [weak self] in
            let result = await operation.result
            guard let self, self.token == request else { return }
            self.job = nil
            self.loading = false
            switch result {
            case .success(let snapshot):
                self.checked = Date()
                self.index = snapshot
                if snapshot.folders.isEmpty && snapshot.namesOnly.isEmpty { self.showOther = true }
            case .failure(let error):
                self.problem = "Không đọc được thư mục. Hãy chọn lại trong Tệp. " + error.localizedDescription
            }
        }
    }
    func cancel() {
        token = UUID()
        job?.cancel()
        job = nil
        loading = false
        problem = "Đã dừng quét. Chạm làm mới để thử lại."
    }
}

struct OpenSharedDirectory: Identifiable {
    let id = UUID()
    let space: FolderGrant
    let url: URL
    let title: String
}

@MainActor
struct SharedAppBrowser: View {
    @ObservedObject var model: SharedAppSource
    @State private var picking = false
    @State private var opened: OpenSharedDirectory?

    var body: some View {
        NavigationStack {
            VStack(spacing:0) {
                AppSearchField(text:$model.query,prompt:"Tìm tên hoặc mã ứng dụng",clearLabel:"Xóa tìm kiếm")
                List {
                    controls
                    if let error = model.problem {
                        Section { Label(error,systemImage:"exclamationmark.triangle").font(.footnote).foregroundColor(.orange) }
                    }
                    if model.loading {
                        Section {
                            HStack {
                                ProgressView()
                                Text("Đang quét…")
                                Spacer()
                                Button("Dừng") { model.cancel() }
                            }
                        }
                    }
                    if let result = model.index { results(result) }
                }.listStyle(.insetGrouped)
                    .scrollContentBackground(.hidden)
                    .scrollDismissesKeyboard(.interactively)
                    .background(Color.black)
            }
            .navigationTitle("Dữ liệu ứng dụng")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement:.navigationBarLeading) {
                    Button { picking = true } label: { Image(systemName:"folder.badge.plus") }
                        .accessibilityLabel("Chọn thư mục")
                }
                ToolbarItem(placement:.navigationBarTrailing) {
                    Button { model.scan() } label: { Image(systemName:"arrow.clockwise") }
                        .disabled(model.loading).accessibilityLabel("Quét lại")
                }
            }
        }
        .tint(AppTheme.accent)
        .onAppear {
            if model.index == nil && !model.loading && model.problem == nil { model.scan() }
        }
        .fileImporter(isPresented:$picking,allowedContentTypes:[.folder],allowsMultipleSelection:false) { response in
            do {
                if let chosen = try response.get().first { model.scan(FolderGrant(chosen)) }
            } catch { model.problem = error.localizedDescription }
        }
        .sheet(item:$opened) { folder in
            SharedDirectoryViewer(location:folder)
        }
    }

    private var controls: some View {
        Section {
            Button { picking = true } label: {
                HStack(spacing:12) {
                    AppRowIcon(systemName:"folder.badge.plus",frameSize:42)
                    VStack(alignment:.leading,spacing:4) {
                        Text("Chọn thư mục").font(.headline).foregroundColor(.primary)
                        Text(model.label).lineLimit(1).truncationMode(.middle).font(.subheadline).foregroundColor(.secondary)
                    }
                    Spacer()
                    Image(systemName:"chevron.right").font(.footnote.bold())
                }.padding(.vertical,4)
            }
            if let snapshot = model.index {
                Button { open(model.grant.url,model.label) } label: {
                    Label("Duyệt thư mục hiện tại",systemImage:"folder.fill").font(.subheadline)
                }
                if snapshot.skipped > 0 || snapshot.limited {
                    Label("Bỏ qua \(snapshot.skipped) mục không đọc được hoặc là liên kết." +
                          (snapshot.limited ? " Đã đạt giới hạn quét." : ""),systemImage:"exclamationmark.triangle")
                        .font(.caption).foregroundColor(.orange)
                }
            }
            if !model.grant.local {
                Button { model.scan(FolderGrant()) } label: {
                    Label("Ngắt kết nối thư mục",systemImage:"eject").font(.subheadline)
                }
            }
        } header: {
            HStack {
                Text("Nguồn dữ liệu")
                Spacer()
                if let time = model.checked { Text(time,style:.time).monospacedDigit() }
            }
        } footer: {
            Text("Chọn thư mục chứa các bản xuất ứng dụng hoặc Info.plist của bản sao lưu. Đọc các thư mục con và thêm một cấp trong nhóm App Data. Chỉ hiển thị dữ liệu được cấp quyền.")
        }
    }

    @ViewBuilder private func results(_ snapshot:SharedAppIndex) -> some View {
        let folders = snapshot.folders.filter { $0.matches(model.query) }
        let labels = snapshot.namesOnly.filter { $0.matches(model.query) }
        let other = snapshot.other.filter { $0.matches(model.query) }
        if folders.isEmpty && labels.isEmpty && (other.isEmpty || model.query.isEmpty) {
            Section {
                Label(model.query.isEmpty ? "Chưa nhận diện được ứng dụng trong nguồn này." : "Không có kết quả phù hợp.",
                      systemImage:"magnifyingglass").font(.subheadline).foregroundColor(.secondary)
            }
        }
        if !folders.isEmpty {
            Section("Thư mục ứng dụng · \(folders.count)") {
                ForEach(folders) { record in row(record) }
            }
        }
        if !labels.isEmpty {
            Section {
                ForEach(labels) { record in row(record) }
            } header: { Text("Chỉ có tên · \(labels.count)") } footer: { Text("Các mục này có trong danh sách sao lưu nhưng chưa có thư mục tương ứng.") }
        }
        if !other.isEmpty {
            Section {
                DisclosureGroup("Thư mục khác · \(other.count)",isExpanded:Binding(
                    get:{ model.showOther || !model.query.isEmpty },
                    set:{ model.showOther = $0 }
                )) {
                    ForEach(other) { record in row(record) }
                }
            }
        }
    }

    @ViewBuilder private func row(_ record:SharedAppRecord) -> some View {
        if let folder = record.folder {
            Button { open(folder,record.name) } label: { content(record) }
        } else {
            content(record).textSelection(.enabled)
        }
    }

    private func content(_ record:SharedAppRecord) -> some View {
        HStack(spacing:12) {
            AppRowIcon(systemName:record.folder == nil ? "list.bullet.rectangle" : "folder.fill",
                       tint:record.folder == nil ? AppTheme.violet : AppTheme.accent,frameSize:34)
            VStack(alignment:.leading,spacing:4) {
                Text(record.name).font(.subheadline.weight(.semibold)).foregroundColor(.primary)
                if let key = record.identifier, key != record.name {
                    Text(key).font(.caption.monospaced()).foregroundColor(.secondary)
                }
                if let folder = record.folder {
                    Text(record.evidence + (record.name != folder.lastPathComponent ? " · " + folder.lastPathComponent : ""))
                        .font(.caption2).foregroundColor(.secondary)
                }
            }.lineLimit(1).truncationMode(.middle)
            Spacer(minLength:3)
            if let v = record.version { Text(v).font(.caption).foregroundColor(.secondary).lineLimit(1) }
            if record.folder != nil { Image(systemName:"chevron.right").font(.caption).foregroundColor(.secondary) }
        }.padding(.vertical,4)
    }
    private func open(_ url:URL,_ title:String) {
        opened = OpenSharedDirectory(space:model.grant,url:url,title:title)
    }
}

@MainActor
struct SharedDirectoryViewer: View {
    let location:OpenSharedDirectory
    @Environment(\.dismiss) private var dismiss
    @State private var dir:URL?
    @State private var rows:[InfintyItem] = []
    @State private var search = ""
    @State private var error:String?
    @State private var preview:URL?
    @State private var loading = true
    private var current:URL { dir ?? location.url }
    private var atTop:Bool { current.standardizedFileURL.path == location.url.standardizedFileURL.path }

    var body:some View {
        NavigationStack {
            List {
                if loading { ProgressView("Đang mở…") }
                else if let error { Text(error).foregroundColor(.orange) }
                else if rows.isEmpty { Text("Thư mục trống hoặc chỉ có mục bị ẩn.") }
                else {
                    let matches = rows.filter { search.isEmpty || $0.name.localizedStandardContains(search) }
                    if matches.isEmpty { Text("Không tìm thấy mục phù hợp.") }
                    ForEach(matches) { item in
                        Button { select(item) } label: {
                            HStack(spacing:10) {
                                AppRowIcon(systemName:item.symbol)
                                Text(item.name).lineLimit(2).truncationMode(.middle).foregroundColor(.primary)
                                Spacer()
                                if item.folder { Image(systemName:"chevron.right") }
                                else { Text(ToolboxIO.formatBytes(item.size)).font(.caption).foregroundColor(.secondary) }
                            }.padding(.vertical,4)
                        }
                    }
                }
            }.searchable(text:$search,prompt:"Tìm trong thư mục")
            .navigationTitle(atTop ? location.title : current.lastPathComponent)
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement:.navigationBarLeading) {
                    if !atTop {
                        Button { go(current.deletingLastPathComponent()) } label: { Image(systemName:"chevron.left") }
                            .accessibilityLabel("Thư mục cha")
                    }
                }
                ToolbarItem(placement:.confirmationAction) { Button("Đóng") { dismiss() } }
            }
        }.tint(AppTheme.accent)
        .task(id:current.standardizedFileURL.path) { await list(current) }
        .quickLookPreview($preview)
    }

    private func go(_ folder:URL) {
        search = ""
        error = nil
        rows = []
        loading = true
        dir = folder
    }
    private func list(_ folder:URL) async {
        let space = location.space
        do {
            let result = try await Task.detached(priority:.userInitiated) {
                try InfintyFiles.items(in:folder,grant:space)
            }.value
            guard !Task.isCancelled else { return }
            rows = result
        } catch {
            guard !Task.isCancelled else { return }
            self.error = error.localizedDescription
        }
        loading = false
    }
    private func select(_ item:InfintyItem) {
        do {
            try ToolboxIO.safe(item.url,root:location.url.standardizedFileURL.path)
            if item.folder { go(item.url) }
            else {
                try ToolboxIO.ensureSafeFile(item.url,root:location.space.root)
                preview = item.url
            }
        } catch { self.error = error.localizedDescription }
    }
}
