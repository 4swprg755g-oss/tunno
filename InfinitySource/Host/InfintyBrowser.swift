import SwiftUI
import UniformTypeIdentifiers
import QuickLook

private enum FilePrompt: Identifiable {
    case folder, file, rename(URL), pack([URL]), unpack(URL)
    var id:String { title }
    var title:String {
        switch self {
        case .folder: return "Thư mục mới"
        case .file: return "Tệp mới"
        case .rename: return "Đổi tên"
        case .pack: return "Nén thành ZIP"
        case .unpack: return "Giải nén vào thư mục mới"
        }
    }
    var initial:String {
        switch self {
        case .folder: return "Thư mục mới"
        case .file: return "Ghi chú.txt"
        case .rename(let url): return url.lastPathComponent
        case .pack(let files): return files.count == 1 ? files[0].lastPathComponent + ".zip" : "InfinityTab.zip"
        case .unpack(let url): return url.deletingPathExtension().lastPathComponent
        }
    }
    func execute(_ name:String,at dir:URL,root:String) throws {
        switch self {
        case .file: try InfintyFiles.create(name,folder:false,in:dir,root:root)
        case .folder: try InfintyFiles.create(name,folder:true,in:dir,root:root)
        case .rename(let url): try InfintyFiles.rename(url,to:name,root:root)
        case .pack(let urls): try InfintyFiles.pack(urls,name:name,in:dir,root:root)
        case .unpack(let url): try InfintyFiles.unpack(url,name:name,in:dir,root:root)
        }
    }
}
private struct FileNaming: View {
    let prompt:FilePrompt
    let submit:(String) -> Void
    @Environment(\.dismiss) private var dismiss
    @State private var value = ""
    var body: some View {
        NavigationView {
            Form {
                TextField("Tên",text:$value).textInputAutocapitalization(.never).disableAutocorrection(true)
                Text("Infinty giữ nguyên mục đã có khi trùng tên.").hint()
            }
            .navigationTitle(prompt.title).navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement:.cancellationAction) { Button("Hủy") { dismiss() } }
                ToolbarItem(placement:.confirmationAction) {
                    Button("Xong") { dismiss(); submit(value.trimmingCharacters(in:.whitespacesAndNewlines)) }
                        .disabled(value.trimmingCharacters(in:.whitespacesAndNewlines).isEmpty)
                }
            }.onAppear { value = prompt.initial }
        }.navigationViewStyle(.stack)
    }
}

@MainActor
private final class FileShelf: ObservableObject {
    @Published var grant = FolderGrant()
    @Published var dir = FolderGrant.docs
    @Published var rows: [InfintyItem] = []
    @Published var favorites = Set<String>()
    @Published var selection = Set<String>()
    @Published var choosing = false
    @Published var clipboard: [URL] = []
    @Published var move = false
    @Published var starred = false
    @Published var search = ""
    @Published var term = ""
    @Published var busy = false
    @Published var problem:String?
    @Published var info = ""
    @Published var clock = FileOperationClock()
    var root:String { grant.root }
    var here:String { dir.standardizedFileURL.path }
    var picked:[URL] { rows.filter { selection.contains($0.id) }.map(\.url) }
    var shortName:String { grant.local ? "Infinty" : grant.url.lastPathComponent }
    var path:String { here == root ? shortName : shortName + " / " + grant.relative(dir).replacingOccurrences(of:"/",with:" / ") }
    func use(_ next:FolderGrant, start: URL? = nil,remember:Bool = false) {
        do {
            let folder = start ?? next.url
            try ToolboxIO.safe(folder,root:next.root,allowRoot:true)
            grant = next
            clipboard = []
            if remember {
                do { try next.remember() }
                catch { problem = "Chỉ mở được trong phiên này. " + error.localizedDescription }
            }
            navigate(folder)
        } catch { problem = error.localizedDescription }
    }
    func returnToPrevious() {
        do { use(try FolderGrant.resolve(UserDefaults.standard.data(forKey:FolderGrant.last))) }
        catch { problem = error.localizedDescription }
    }
    func linked(_ item:AvatarVault.Target) {
        do {
            let next:FolderGrant
            if item.isLocal { next = FolderGrant() } else { next = try FolderGrant.resolve(item.bookmark) }
            let folder:URL
            if item.isLocal { folder = next.url.appendingPathComponent("avatar",isDirectory:true) } else { folder = try AvatarVault.locate(next.url) }
            guard AvatarVault.identity(folder,item.name) == item.identity else { throw ToolboxError.changed }
            use(next,start:folder)
        } catch { problem = error.localizedDescription }
    }
    func clearSelection() { selection.removeAll(); choosing = false }
    func navigate(_ url: URL) {
        starred = false
        term = ""
        search = ""
        dir = url
        refresh()
    }
    func refresh(_ outcome:String = "") {
        guard !busy else { return }
        clearSelection()
        busy = true
        clock.begin()
        let space = grant, folder = dir, query = term, stars = starred
        favorites = Set(space.favorites())
        rows = []
        info = outcome
        Task {
            defer { clock.finish(); busy = false }
            do {
                let result = try await Task.detached(priority:.userInitiated) {
                    try InfintyFiles.items(in:folder,grant:space,query:query,starred:stars)
                }.value
                rows = result
            } catch { problem = error.localizedDescription }
        }
    }
    func star(_ item:InfintyItem) {
        grant.toggle(item.url)
        favorites = Set(grant.favorites())
        if starred { refresh() }
    }
    func keep(_ urls:[URL],moving:Bool) {
        move = moving
        clipboard = urls
        clearSelection()
        if starred || !term.isEmpty { navigate(dir) }
    }
    func work(_ done:String, clearClipboard:Bool = false,action:@escaping (URL,FolderGrant)throws -> Void) {
        guard !busy else { return }
        let folder = dir, space = grant
        busy = true
        Task {
            var message = done
            do {
                try await Task.detached(priority:.userInitiated) { try action(folder,space) }.value
                if clearClipboard { clipboard = [] }
            } catch {
                problem = error.localizedDescription
                message = ""
            }
            busy = false
            refresh(message)
        }
    }
    func paste() {
        let urls = clipboard, moving = move
        work(moving ? "Đã di chuyển." : "Đã sao chép.",clearClipboard:true) { folder,space in
            try InfintyFiles.transfer(urls,to:folder,root:space.root,moving:moving)
        }
    }
    func open(_ url:URL,completion:@escaping (Data,String) -> Void) {
        guard !busy else { return }
        let space = grant
        busy = true
        Task {
            defer { busy = false }
            do {
                let data = try await Task.detached(priority:.userInitiated) {
                    try ToolboxIO.ensureSafeFile(url,root:space.root)
                    return try AssetRead.read(url)
                }.value
                completion(data,url.lastPathComponent)
            } catch { problem = error.localizedDescription }
        }
    }
}

private struct FileShare:Identifiable {
    let id = UUID()
    let urls:[URL]
}
@MainActor
struct InfintyBrowser: View {
    var embedded = false
    var startAtAvatar = false
    @State private var didStart = false
    let load:(Data,String)->Void
    @Environment(\.dismiss) private var dismiss
    @EnvironmentObject private var destination:AvatarDestination
    @StateObject private var shelf = FileShelf()
    @State private var openingFolder = false
    @State private var picking = false
    @State private var preview:URL?
    @State private var editor:ToolboxFileTarget?
    @State private var prompt:FilePrompt?
    @State private var share:FileShare?
    @State private var trash:[URL] = []
    @FocusState private var typing:Bool

    var body: some View {
        NavigationView {
            contents.navigationTitle("Quản lý tệp").navigationBarTitleDisplayMode(.inline)
            .toolbar {
                if !embedded { ToolbarItem(placement:.cancellationAction) { Button("Đóng") { dismiss() }.disabled(shelf.busy) } }
                ToolbarItem(placement:.primaryAction) {
                    HStack(spacing:16) {
                        Button {
                            shelf.starred.toggle()
                            shelf.search = ""
                            shelf.term = ""
                            shelf.refresh()
                        } label: {
                            Image(systemName:shelf.starred ? "star.fill" : "star")
                        }.accessibilityLabel("Yêu thích")
                        actions
                    }.disabled(shelf.busy)
                }
            }
        }.navigationViewStyle(.stack)
        .interactiveDismissDisabled(shelf.busy)
        .onAppear {
            if !didStart, startAtAvatar, let item = destination.target { shelf.linked(item) }
            else { shelf.refresh() }
            didStart = true
        }
        .sheet(item:$editor,onDismiss:{shelf.refresh()}) { file in InfintyInspector(target:file) }
        .sheet(item:$prompt) { request in
            FileNaming(prompt:request) { name in
                shelf.work("Đã hoàn tất.") { folder,space in
                    try request.execute(name,at:folder,root:space.root)
                }
            }
        }
        .sheet(item:$share) { payload in ActivityShareSheet(items:payload.urls.map { $0 as Any }) }
        .quickLookPreview($preview)
        .fileImporter(isPresented:$picking,allowedContentTypes:openingFolder ? [.folder] : [.item],allowsMultipleSelection:!openingFolder) { result in
            do {
                let urls = try result.get()
                guard let first = urls.first else { return }
                if openingFolder { shelf.use(FolderGrant(first),remember:true) }
                else { shelf.work("Đã nhập \(urls.count) tệp.") { folder,space in try InfintyFiles.bring(urls,to:folder,root:space.root) } }
            } catch { shelf.problem = error.localizedDescription }
        }
        .confirmationDialog("Chuyển \(trash.count) mục vào Thùng rác Infinty?",isPresented:Binding(get:{!trash.isEmpty},set:{if !$0 {trash = []}}),titleVisibility:.visible,presenting:trash) { files in
            Button("Chuyển vào thùng rác",role:.destructive) {
                shelf.work("Đã chuyển vào Thùng rác Infinty.",clearClipboard:true) { _,space in try InfintyFiles.trash(files,grant:space) }
            }
            Button("Hủy",role:.cancel) {}
        } message: { _ in Text("Có thể đưa tệp ra bằng Di chuyển. Các mục được giữ trong thư mục gốc đang mở.") }
        .alert("Quản lý tệp",isPresented:Binding(get:{shelf.problem != nil},set:{if !$0 {shelf.problem = nil}})) {
            Button("Đóng") { shelf.problem = nil }
        } message: { Text(shelf.problem ?? "") }
    }
    private var contents: some View {
        VStack(spacing:0) {
            VStack(alignment:.leading,spacing:11) {
                locations
                directoryBar
                searchField
                if shelf.choosing { chooseBar }
                else if !shelf.clipboard.isEmpty { pasteBar }
                if !shelf.info.isEmpty { Text(shelf.info).font(.caption).foregroundColor(.accentColor) }
                if !shelf.term.isEmpty {
                    Text("Tìm “\(shelf.term)” · Tối đa 250 kết quả trong 12.000 mục").hint()
                    shelf.clock.row("tìm kiếm")
                }
            }.padding(15).background(Ink.panel)
            if shelf.busy {
                Spacer()
                ProgressView("Đang xử lý…")
                Spacer()
            } else if shelf.rows.isEmpty {
                Spacer()
                VStack(spacing:11) {
                    RoundIcon(name:shelf.starred ? "star" : "folder",size:54)
                    Text(shelf.starred ? "Chưa có mục yêu thích" : !shelf.term.isEmpty ? "Không có kết quả" : "Thư mục trống").font(.headline)
                    Text(shelf.starred ? "Chạm giữ một mục để đánh dấu." : "Chọn thư mục trong Tệp hoặc nhập tệp từ iPhone.").hint().multilineTextAlignment(.center)
                    if !shelf.starred && shelf.term.isEmpty {
                        Button("Nhập tệp") { pick(false) }.buttonStyle(.borderedProminent)
                    }
                }.padding()
                Spacer()
            } else {
                List {
                    ForEach(shelf.rows) { item in
                        row(item).listRowBackground(Ink.canvas)
                    }
                }.listStyle(.plain)
            }
        }.background(Ink.canvas.ignoresSafeArea()).disabled(shelf.busy)
    }
    private var locations:some View {
        ScrollView(.horizontal,showsIndicators:false) {
            HStack(spacing:9) {
                Button { shelf.use(FolderGrant()) } label: { Label("Infinty",systemImage:"iphone") }
                Button { pick(true) } label: { Label("Chọn thư mục",systemImage:"folder.badge.plus") }
                if let item = destination.target {
                    Button { shelf.linked(item) } label: { Label("Avatar",systemImage:"person.crop.square") }
                }
                if UserDefaults.standard.data(forKey:FolderGrant.last) != nil {
                    Button { shelf.returnToPrevious() } label: { Label("Gần đây",systemImage:"clock") }
                }
            }.buttonStyle(.bordered).font(.subheadline.bold())
        }
    }
    private var directoryBar:some View {
        HStack(spacing:9) {
            Button {
                if shelf.starred || !shelf.term.isEmpty { shelf.navigate(shelf.dir) }
                else { shelf.navigate(shelf.dir.deletingLastPathComponent()) }
            } label: { RoundIcon(name:"chevron.left",size:34) }
                .disabled(shelf.here == shelf.root && !shelf.starred && shelf.term.isEmpty)
                .accessibilityLabel("Quay lại")
            VStack(alignment:.leading,spacing:2) {
                Text(shelf.starred ? "Yêu thích" : shelf.path).font(.subheadline.bold()).lineLimit(2).truncationMode(.middle)
                Text("\(shelf.rows.count) mục").font(.caption).foregroundColor(Ink.muted)
            }
            Spacer()
            Button(shelf.choosing ? "Hủy" : "Chọn") {
                if shelf.choosing { shelf.clearSelection() } else { shelf.choosing = true }
            }.font(.subheadline.bold()).disabled(shelf.rows.isEmpty)
        }
    }
    private var searchField: some View {
        HStack(spacing:9) {
            Image(systemName:"magnifyingglass").foregroundColor(Ink.muted)
            TextField("Tìm cả thư mục con",text:$shelf.search)
                .focused($typing).disableAutocorrection(true).textInputAutocapitalization(.never)
                .submitLabel(.search).onSubmit { runSearch() }
            if !shelf.search.isEmpty || !shelf.term.isEmpty {
                Button { typing = false; shelf.navigate(shelf.dir) } label: { Image(systemName:"xmark.circle.fill") }
                Button("Tìm") { runSearch() }
            }
        }.font(.subheadline).padding(11).background(Ink.canvas).cornerRadius(13)
    }
    private func runSearch() {
        typing = false
        shelf.starred = false
        shelf.term = shelf.search.trimmingCharacters(in:.whitespacesAndNewlines)
        shelf.refresh()
    }
    private var chooseBar: some View {
        HStack {
            Button(shelf.selection.count == shelf.rows.count ? "Bỏ chọn" : "Chọn hết") {
                shelf.selection = shelf.selection.count == shelf.rows.count ? [] : Set(shelf.rows.map(\.id))
            }
            Spacer()
            Text("\(shelf.selection.count) mục").font(.caption)
            Menu { operations(shelf.picked) } label: { Label("Thao tác",systemImage:"ellipsis.circle") }
                .disabled(shelf.selection.isEmpty)
        }.font(.subheadline.weight(.medium))
    }
    private var pasteBar:some View {
        HStack {
            Text("\(shelf.clipboard.count) mục").font(.footnote)
            Spacer()
            Button(shelf.move ? "Di chuyển đến đây" : "Dán vào đây") { shelf.paste() }.disabled(shelf.starred || !shelf.term.isEmpty)
            Button("Hủy") { shelf.clipboard = [] }.foregroundColor(Ink.muted)
        }.font(.subheadline.bold())
    }
    private func pick(_ folder:Bool) {
        openingFolder = folder
        picking = true
    }
    private var actions:some View {
        Menu {
            Button { pick(false) } label: { Label("Nhập tệp",systemImage:"square.and.arrow.down") }
            Button { prompt = .folder } label: { Label("Tạo thư mục",systemImage:"folder.badge.plus") }
            Button { prompt = .file } label: { Label("Tạo tệp",systemImage:"doc.badge.plus") }
            Button { shelf.refresh() } label: { Label("Làm mới",systemImage:"arrow.clockwise") }
            Button { shelf.navigate(shelf.grant.url) } label: { Label("Về thư mục gốc",systemImage:"house") }
            if UserDefaults.standard.data(forKey:FolderGrant.last) != nil {
                Button { UserDefaults.standard.removeObject(forKey:FolderGrant.last);shelf.use(FolderGrant()) } label: { Label("Quên thư mục gần đây",systemImage:"folder.badge.minus") }
            }
        } label: { Image(systemName:"ellipsis.circle") }.accessibilityLabel("Quản lý thư mục")
    }
    private func activate(_ item:InfintyItem) {
        if shelf.choosing {
            if shelf.selection.contains(item.id) { shelf.selection.remove(item.id) } else { shelf.selection.insert(item.id) }
        } else if item.folder { shelf.navigate(item.url) }
        else { inspect(item) }
    }
    private func inspect(_ item:InfintyItem) {
        editor = ToolboxFileTarget(url:item.url,rootPath:shelf.root)
    }
    private func row(_ item:InfintyItem) -> some View {
        let localPath = shelf.grant.relative(item.url)
        let marked = shelf.favorites.contains(localPath)
        return HStack(spacing:10) {
            Button { activate(item) } label: {
                HStack(spacing:11) {
                    if shelf.choosing {
                        Image(systemName:shelf.selection.contains(item.id) ? "checkmark.circle.fill" : "circle").foregroundColor(.accentColor)
                    }
                    RoundIcon(name:item.symbol,size:38)
                    VStack(alignment:.leading,spacing:4) {
                        Text(item.name).font(.subheadline.weight(.medium)).lineLimit(2).truncationMode(.middle).foregroundColor(.primary)
                        if shelf.starred || !shelf.term.isEmpty {
                            Text(localPath).font(.caption2).foregroundColor(Ink.muted).lineLimit(2)
                        } else {
                            Text((item.folder ? "Thư mục" : ToolboxIO.formatBytes(item.size)) + " · " + item.date.formatted(date:.numeric,time:.shortened))
                                .font(.caption2).foregroundColor(Ink.muted)
                        }
                    }
                    Spacer(minLength:0)
                    if marked { Image(systemName:"star.fill").font(.caption).foregroundColor(.yellow) }
                }.contentShape(Rectangle()).multilineTextAlignment(.leading)
            }.buttonStyle(.plain)
            if !shelf.choosing {
                Menu { options(item,marked:marked) } label: {
                    Image(systemName:"ellipsis").frame(width:36,height:44)
                }.buttonStyle(.borderless).accessibilityLabel("Thao tác với " + item.name)
            }
        }.padding(.vertical,4).contextMenu { options(item,marked:marked) }
    }
    @ViewBuilder private func options(_ item:InfintyItem,marked:Bool) -> some View {
        if !item.folder {
            if AvatarVault.allowed(item.name) || item.ext == "glb" {
                Button { shelf.open(item.url,completion:load) } label: { Label("Nạp vào Infinty",systemImage:"person.crop.square") }
            }
            Button { inspect(item) } label: { Label("Công cụ nâng cao",systemImage:"slider.horizontal.3") }
            Button { preview = item.url } label: { Label("Xem nhanh",systemImage:"eye") }
            if item.ext == "zip" {
                Button { prompt = .unpack(item.url) } label: { Label("Giải nén",systemImage:"archivebox") }
            }
        }
        Button { shelf.star(item) } label: { Label(marked ? "Bỏ yêu thích" : "Yêu thích",systemImage:marked ? "star.slash" : "star") }
        Button { prompt = .rename(item.url) } label: { Label("Đổi tên",systemImage:"pencil") }
        operations([item.url])
    }
    @ViewBuilder private func operations(_ list:[URL]) -> some View {
        Button { shelf.keep(list,moving:false) } label: { Label("Sao chép",systemImage:"doc.on.doc") }
        Button { shelf.keep(list,moving:true) } label: { Label("Di chuyển",systemImage:"folder") }
        Button { prompt = .pack(list) } label: { Label("Nén ZIP",systemImage:"doc.zipper") }
        Button { share = FileShare(urls:list) } label: { Label("Chia sẻ hoặc xuất",systemImage:"square.and.arrow.up") }
        Button(role:.destructive) { trash = list } label: { Label("Chuyển vào thùng rác",systemImage:"trash") }
    }
}
