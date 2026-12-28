import SwiftUI

@MainActor
struct AppDataBrowserView:View {
    @Binding var tabSession:FilesTabSession
    let onOpenFilza:()->Void
    let onOpenSettings:()->Void
    let onOpenLogs:()->Void
    @EnvironmentObject private var catalog:PackageRepositoryStore
    var body:some View {
        SharedAppBrowser(model:catalog)
            .safeAreaInset(edge:.bottom,spacing:0) {
                VStack(spacing:6) {
                    if tabSession.showingSummary {
                        Text("Chỉ đọc dữ liệu của Infinity và thư mục đã chọn trong Tệp.")
                            .font(.caption).foregroundStyle(.secondary)
                    }
                    HStack {
                        Button(action:onOpenFilza) { Label("Filza",systemImage:"folder.fill") }
                        Spacer()
                        Button { tabSession.showingSummary.toggle() } label: {
                            Label("Quyền đọc",systemImage:"hand.raised.fill")
                        }
                        Spacer()
                        Button(action:onOpenLogs) { Image(systemName:"list.bullet.rectangle") }.accessibilityLabel("Thông tin quét")
                        Button(action:onOpenSettings) { Image(systemName:"gearshape") }.accessibilityLabel("Cài đặt")
                    }.font(.subheadline).frame(minHeight:39)
                }.padding(.horizontal,20).background(.regularMaterial)
            }
    }
}

@MainActor
struct FilzaTabView:View {
    @EnvironmentObject private var host:PatchDraftCoordinator
    var body:some View {
        InfintyBrowser(embedded:true) { bytes,name in host.edit(.load(bytes,name)) }
    }
}

@MainActor
struct FilzaHubView:View {
    @EnvironmentObject private var host:PatchDraftCoordinator
    @Environment(\.dismiss) private var dismiss
    var body:some View {
        InfintyBrowser { bytes,name in
            dismiss()
            host.edit(.load(bytes,name))
        }
    }
}

@MainActor
struct RepositorySearchView:View {
    let onOpenSettings:()->Void
    let onOpenLogs:()->Void
    var body:some View { FilzaTabView() }
}
typealias RepositoryNewView = RepositorySourcesView

@MainActor
struct RepositorySourcesView:View {
    let onOpenSettings:()->Void
    let onOpenLogs:()->Void
    @EnvironmentObject private var host:PatchDraftCoordinator
    var body:some View {
        NavigationStack {
            List {
                Section("Nạp vào Infinity") {
                    row("Chọn tệp trên iPhone","doc.badge.plus",.choose)
                    row("Mở mẫu tích hợp","cube.transparent",.sample)
                    row("Mở nguồn đã ghim","pin.fill",.original)
                    row("Duyệt thư mục","folder.fill",.tools)
                }
                Section("Thư viện cục bộ") {
                    Button { host.library(backups:false) } label: { Label("Bản đã xuất",systemImage:"tray.full") }
                    Button { host.library(backups:true) } label: { Label("Bản sao lưu",systemImage:"clock.arrow.circlepath") }
                }
                Section {
                    Text("Nạp assetindexer, GLB của Infinity hoặc ZIP chứa một tệp hỗ trợ. Sau khi nạp, chuyển về 3105 để tiếp tục duyệt thư mục.")
                        .font(.footnote).foregroundStyle(.secondary)
                }
            }.navigationTitle("Nguồn").navigationBarTitleDisplayMode(.inline)
                .toolbar {
                    ToolbarItem(placement:.navigationBarTrailing) {
                        Button(action:onOpenSettings) { Image(systemName:"gearshape") }.accessibilityLabel("Cài đặt")
                    }
                }
        }
    }
    private func row(_ name:String,_ image:String,_ action:ImportAction) -> some View {
        Button { host.edit(.importAction(action)) } label: { Label(name,systemImage:image) }
    }
}

@MainActor
struct PatchProjectsView:View {
    let onOpenSettings:()->Void
    let onOpenLogs:()->Void
    @EnvironmentObject private var host:PatchDraftCoordinator
    @EnvironmentObject private var store:StorageManager
    @State private var backups = false
    @State private var query = ""
    var body:some View {
        NavigationStack {
            List {
                Picker("Thư viện",selection:$backups) {
                    Text("Đã xuất").tag(false)
                    Text("Sao lưu").tag(true)
                }.pickerStyle(.segmented)
                let items = (backups ? store.backupFiles : store.savedFiles).filter {
                    query.isEmpty || $0.name.localizedStandardContains(query)
                }
                if items.isEmpty {
                    Label(query.isEmpty ? "Chưa có tệp trong mục này." : "Không có kết quả.",systemImage:"tray")
                        .font(.subheadline).foregroundColor(.secondary)
                }
                ForEach(items) { item in
                    VStack(alignment:.leading,spacing:9) {
                        Text(item.name).font(.headline).lineLimit(2).truncationMode(.middle)
                        Text(ToolboxIO.formatBytes(Int64(item.size)) + " · " + item.modifiedDate.formatted(date:.numeric,time:.shortened))
                            .font(.caption).foregroundColor(.secondary)
                        HStack {
                            Button { host.edit(.open(item.url)) } label: { Label("Mở",systemImage:"infinity") }
                            Spacer()
                            ShareLink(item:item.url) { Label("Chia sẻ",systemImage:"square.and.arrow.up") }
                        }.buttonStyle(.borderless).font(.subheadline)
                    }.padding(.vertical,6)
                }
            }.navigationTitle("Đã lưu").navigationBarTitleDisplayMode(.inline)
                .searchable(text:$query,prompt:"Tìm tệp")
                .onAppear { store.refreshFiles(); backups = host.showingBackups }
                .onChange(of:host.showingBackups) { backups = $0 }
                .refreshable { store.refreshFiles() }
        }
    }
}

@MainActor
struct SettingsView:View {
    @Environment(\.dismiss) private var dismiss
    @EnvironmentObject private var host:PatchDraftCoordinator
    @AppStorage("InfinityTab.showFPS") private var showFPS = true
    @AppStorage("InfinityTab.showWeather") private var weather = false
    var body:some View {
        NavigationStack {
            Form {
                Section("Infinity") {
                    Toggle("Đo FPS giao diện",isOn:$showFPS)
                    Toggle("Hiện thời tiết",isOn:$weather)
                    Button {
                        dismiss()
                        host.edit(.show(.settings))
                    } label: { Label("Mở cài đặt Infinity",systemImage:"slider.horizontal.3") }
                }
                Section("Phiên bản") { Text("Infinity · 10.0") }
            }.navigationTitle("Cài đặt").navigationBarTitleDisplayMode(.inline)
                .toolbar { ToolbarItem(placement:.confirmationAction) { Button("Xong") { dismiss() } } }
        }
    }
}

@MainActor
struct LogView:View {
    @Environment(\.dismiss) private var dismiss
    @EnvironmentObject private var catalog:PackageRepositoryStore
    var body:some View {
        NavigationStack {
            List {
                Section("Thư mục") { Text(catalog.label) }
                if let index = catalog.index {
                    LabeledContent("Thư mục ứng dụng",value:String(index.folders.count))
                    LabeledContent("Chỉ có tên",value:String(index.namesOnly.count))
                    LabeledContent("Thư mục khác",value:String(index.other.count))
                    LabeledContent("Bỏ qua",value:String(index.skipped))
                } else if catalog.loading { ProgressView("Đang quét…") }
                else { Text(catalog.problem ?? "Mở Dữ liệu và chọn thư mục để quét.") }
            }.navigationTitle("Thông tin quét").navigationBarTitleDisplayMode(.inline)
                .toolbar { ToolbarItem(placement:.confirmationAction) { Button("Xong") { dismiss() } } }
        }
    }
}
