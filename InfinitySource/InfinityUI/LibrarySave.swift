import SwiftUI
import UniformTypeIdentifiers

@MainActor
struct LibrarySave:View {
    let label:String
    let bytes:Data
    let name:String
    let source:Data?
    let originalName:String
    var original = false
    @State private var saving = false
    @State private var result = ""
    @State private var ok = false
    var body: some View {
        VStack(alignment:.leading,spacing:6) {
            Button {
                let item = name, data = bytes, basis = source, sourceName = originalName, input = original
                saving = true
                result = ""
                Task {
                    defer { saving = false }
                    do {
                        let saved = try await Task.detached(priority:.userInitiated) {
                            try DeviceSpace.current.save(name:item,bytes:data,source:basis,originalName:sourceName,original:input)
                        }.value
                        let path = saved.isOriginal ? "Gốc" : "AIM"
                        result = "Đã lưu và kiểm tra • Thư viện / " + path + " / " + saved.id
                        ok = true
                    } catch { result = error.localizedDescription; ok = false }
                }
            } label: {
                Label(saving ? "Đang lưu…" : label,systemImage:original ? "archivebox.fill" : "tray.and.arrow.down.fill")
            }.buttonStyle(.borderless).disabled(saving)
            if !result.isEmpty {
                Text(result).font(.footnote).foregroundColor(ok ? .mint : .orange)
                    .fixedSize(horizontal:false,vertical:true).textSelection(.enabled)
            }
        }.onChange(of:name) { _ in result = "" }
    }
}

@MainActor
struct OriginalSave:View {
    let size:Int
    private var name:String { BundledInfo.fileName(size) }
    @State private var exporting = false
    @State private var message = ""
    var body:some View {
        if let source = BundledInfo.reference(size:size) {
            DisclosureGroup {
                VStack(alignment:.leading,spacing:12) {
                    Text(size == 46096 ? "Mẫu Infinity • 46.096 byte" : "Mẫu Infinity • 46.192 byte").font(.caption).foregroundColor(.secondary)
                    Text(name).font(.caption.monospaced()).textSelection(.enabled)
                    LibrarySave(label:"Lưu tệp gốc",bytes:source,name:name,source:nil,originalName:name,original:true)
                    Button { exporting = true } label: { Label("Xuất bản gốc ra Tệp",systemImage:"square.and.arrow.up") }
                        .buttonStyle(.borderless)
                    if !message.isEmpty { Text(message).font(.caption).foregroundColor(.secondary) }
                }.frame(maxWidth:.infinity,alignment:.leading).padding(.vertical,8)
            } label: {
                Label("Bản gốc đã khóa",systemImage:"lock.shield.fill").font(.subheadline.bold())
            }
            .fileExporter(isPresented:$exporting,document:BinaryExportDocument(data:source),contentType:.data,defaultFilename:name) { answer in
                do { message = "Đã xuất " + (try answer.get().lastPathComponent) }
                catch { message = error.localizedDescription }
            }
        } else {
            Label("Không có bản gốc phù hợp. Vào Nạp tệp để chọn mẫu đã xác minh.",systemImage:"exclamationmark.triangle").foregroundColor(.orange)
        }
    }
}
