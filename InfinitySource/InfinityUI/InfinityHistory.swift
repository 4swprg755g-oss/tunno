import SwiftUI

@MainActor
struct FileHistory: View {
    @Environment(\.dismiss) private var dismiss
    let open: (DeviceSpace.File) -> Void
    @State private var rows: [DeviceSpace.Item] = []
    @State private var filter = 0
    @State private var restoring: DeviceSpace.Item?
    @State private var sharing: URL?
    @State private var message = ""
    @State private var busy = false

    private var visible: [DeviceSpace.Item] {
        switch filter {
        case 1: return rows.filter { $0.isOriginal }
        case 2: return rows.filter { !$0.isOriginal && !$0.isInput }
        case 3: return rows.filter { $0.isInput && !$0.isOriginal }
        default: return rows
        }
    }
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
        if item.isInput { return item.restored ? "Nguồn đã khôi phục" : "Bản nhập" }
        if item.restored { return "Bản gốc đã khôi phục" }
        if item.isOriginal { return "Tệp gốc" }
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
                    Button("Lấy lại nguồn") { restoring = item }
                }
            }.buttonStyle(.borderless).font(.subheadline.weight(.semibold)).frame(minHeight:40)
        }.padding(.vertical,4)
    }
    private var historyList: some View {
        List {
            Section {
                Label("Bản gốc đã khóa",systemImage:"lock.shield.fill").foregroundColor(.mint)
                if !message.isEmpty { Text(message).font(.footnote) }
                if busy { ProgressView("Đang khôi phục…") }
            } footer: { Text("Gốc là mẫu đã xác minh của Infinity. Lấy lại nguồn khôi phục đúng bản trước khi chỉnh, kể cả khi bạn nhập một tệp đã sửa.") }
            Picker("Loại tệp",selection:$filter) {
                Text("Tất cả").tag(0)
                Text("Gốc").tag(1)
                Text("Đã tạo").tag(2)
                Text("Bản nhập").tag(3)
            }.pickerStyle(.segmented)
            Section("Lịch sử · \(visible.count)") {
                if visible.isEmpty { Text("Chưa có tệp đã lưu.").foregroundColor(.secondary) }
                ForEach(visible) { item in row(item) }
            }
        }.disabled(busy)
    }
    var body: some View {
        NavigationStack {
            historyList
            .navigationTitle("Thư viện").navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement:.confirmationAction) { Button("Đóng") { dismiss() }.disabled(busy) }
            }
            .onAppear { refresh() }
            .sheet(isPresented:Binding(get:{sharing != nil},set:{ if !$0 { sharing = nil } })) {
                if let url = sharing { ActivityShareSheet(items:[url]) }
            }
            .confirmationDialog("Lấy lại nguồn trước khi chỉnh vào thư mục mới?",isPresented:Binding(get:{restoring != nil},set:{if !$0 {restoring = nil}}),presenting:restoring) { item in
                Button("Khôi phục bản sao") { restore(item) }
                Button("Hủy",role:.cancel) {}
            } message: { item in Text(item.name) }
        }.interactiveDismissDisabled(busy)
    }
}
