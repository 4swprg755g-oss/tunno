import SwiftUI
import UniformTypeIdentifiers

private enum FormaPanel: String, Identifiable {
    case sync, floatReport, help
    var id: String { rawValue }
    var title: String {
        switch self {
        case .sync: return "Đồng bộ Nam và Nữ"
        case .floatReport: return "Đối chiếu Float32"
        case .help: return "Hướng dẫn Cơ thể"
        }
    }
}

@MainActor
struct FormaBodyTab: View {
    @ObservedObject var session: FormaSession
    let openFile: () -> Void
    let more: () -> Void
    let compare: () -> Void
    @State private var panel: FormaPanel?
    @State private var options = StageSettings()
    @State private var scope = "changed"
    @State private var scaleAll = false
    @State private var scale = 1.0
    @State private var expanded = false

    var body: some View {
        VStack(spacing: 0) {
            header
            if let state = session.state, let frame = session.frame {
                GeometryReader { bounds in
                    VStack(spacing: 0) {
                        viewport(state, frame)
                            .frame(height: expanded ? bounds.size.height : max(226, bounds.size.height * 0.43))
                        if !expanded {
                            FormaControls(session: session, s: state,
                                sync: { scaleAll = false; panel = .sync },
                                floatReport: { scope = state.dirty > 0 ? "changed" : "current"; panel = .floatReport })
                        }
                    }
                }
            } else {
                Spacer()
                ProgressView("Đang chuẩn bị mô hình")
                Spacer()
            }
        }
        .sheet(item: $panel) { value in sheet(value) }
    }
    private var header: some View {
        HStack(spacing: 10) {
            PageTitle("Cơ thể", "cube")
            Spacer(minLength: 4)
            Button { panel = .help } label: { Image(systemName: "questionmark.circle").frame(width: 30, height: 40) }.accessibilityLabel("Hướng dẫn")
            Button(action: openFile) {
                Label("Nạp",systemImage:"doc.badge.plus").font(.subheadline.bold()).frame(minHeight:40)
            }.accessibilityLabel("Nạp tệp từ iPhone hoặc iCloud")
            Menu {
                Button("Xuất assetindexer · Giữ thông số xương") { session.exportFile(model:false) }.disabled(session.source == nil)
                Button("Xuất bản lưới · Chuyển sang ma trận") { session.exportSurface(allowUnchanged:true) }.disabled(session.source == nil)
                Button("Xuất mẫu GLB") { session.exportFile(model: true) }
                Button("So sánh với bản xuất", action: compare).disabled(session.source == nil)
            } label: {
                Label("Xuất", systemImage: "square.and.arrow.up").font(.subheadline.bold())
                    .padding(.horizontal, 12).frame(height: 38).background(Color.accentColor.opacity(0.14)).cornerRadius(13)
            }
        }.padding(.horizontal, 15).frame(height: 54)
    }
    private func icon(_ symbol: String, _ label: String, active: Bool = false,
                      action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Image(systemName: symbol).frame(width: 34, height: 34)
                .foregroundColor(active ? .accentColor : .white)
        }.accessibilityLabel(label)
    }
    private func viewport(_ s: FormaValues, _ f: FormaFrame) -> some View {
        ZStack {
            RadialGradient(colors: [Color.accentColor.opacity(0.18), Color(red: 0.048, green: 0.067, blue: 0.093)],
                           center: .center, startRadius: 10, endRadius: 235)
            FormaStage(gender: s.g, frame: f, options: options) { part, side in
                session.send("tab", part, 0, side)
                expanded = false
            }.id(session.opened)
            VStack {
                HStack {
                    Picker("Mẫu", selection: Binding(get: { s.g }, set: { session.send("sex", $0) })) {
                        Text("Nam").tag("M")
                        Text("Nữ").tag("F")
                    }.pickerStyle(.segmented).frame(width: 123)
                    Spacer()
                    HStack(spacing: 0) {
                        icon("arrow.uturn.backward", "Hoàn tác") { session.send("undo") }
                            .opacity(s.undo ? 1 : 0.3).disabled(!s.undo)
                        icon("arrow.uturn.forward", "Làm lại") { session.send("redo") }
                            .opacity(s.redo ? 1 : 0.3).disabled(!s.redo)
                        icon(expanded ? "arrow.down.right.and.arrow.up.left" : "arrow.up.left.and.arrow.down.right", "Toàn màn hình") {
                            expanded.toggle()
                        }
                    }.background(Color.black.opacity(0.32)).cornerRadius(12)
                }
                Spacer(minLength: 2)
                HStack {
                    VStack(spacing: 0) {
                        icon("rotate.3d", "Tự xoay", active: options.rotate) { options.rotate.toggle() }
                        angle("Trước", "front")
                        angle("Bên", "side")
                        angle("Sau", "back")
                    }.background(Color.black.opacity(0.32)).cornerRadius(11)
                    Spacer()
                    VStack(spacing: 0) {
                        icon("plus", "Phóng to") { options.issue("plus") }
                        icon("minus", "Thu nhỏ") { options.issue("minus") }
                        icon("viewfinder", "Vừa khung") { options.issue("fit") }
                        icon("grid", "Lưới", active: options.grid) { options.grid.toggle() }
                    }.background(Color.black.opacity(0.32)).cornerRadius(11)
                }
                Spacer(minLength: 1)
                HStack {
                    Button(action:more) {
                        Label("Nguồn",systemImage:"tray.full").font(.caption.bold()).padding(9)
                            .background(Color.black.opacity(0.45)).cornerRadius(12)
                    }
                    Spacer()
                    Text(session.modelName.isEmpty ? (s.filename.isEmpty ? "Mẫu 3D" : s.filename) : "GLB · " + session.modelName)
                        .font(.caption2).foregroundColor(.secondary).lineLimit(1).truncationMode(.middle)
                }
            }.padding(.horizontal, 12).padding(.vertical, 7)
        }.clipped()
        .onChange(of: s.tab + s.side) { _ in
            if s.tab == "gun" { options.issue(s.side.hasPrefix("B") ? "back" : "front") }
        }
    }
    private func angle(_ title: String, _ command: String) -> some View {
        Button(title) { options.issue(command) }.font(.caption.weight(.medium))
            .frame(width: 46, height: 31).foregroundColor(.white)
    }
    private func sheet(_ value: FormaPanel) -> some View {
        NavigationView {
            Group {
                switch value {
                case .sync: syncSheet
                case .floatReport: floatReportSheet
                case .help: helpSheet
                }
            }
            .navigationTitle(value.title).navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) { Button("Đóng") { panel = nil } }
            }
        }.navigationViewStyle(.stack).tint(.accentColor)
    }
    private var helpSheet: some View {
        List {
            Section(header: Text("Mở và lưu")) {
                Text("Nạp assetindexer UMA gốc hoặc bản đã chỉnh. Dùng Xuất để lưu bản mới hoặc chuyển sang Avatar.")
                Text("Lưới tự động chuyển phần đầu, cổ và thân đã chỉnh sang ma trận lưới. Nếu không có thay đổi tương ứng thì xuất trực tiếp. Bản Xương giữ các thông số để mở lại.")
                Text("GLB lưu mẫu 3D và thông số của một giới tính. Giữ bản assetindexer để mở lại cả hai giới tính, vị trí điểm gắn tay và dữ liệu phụ.")
            }
            Section(header: Text("Cơ thể")) {
                Text("Chạm lên mô hình để chọn một phần. Nhấn vào số để nhập trực tiếp. Bấm Nạp để mở tệp từ iPhone hoặc iCloud.")
                Text("Chọn Trên cổ hoặc Gắn vào thân trước khi chỉnh vị trí đầu. Hai công tắc cột trái và phải hoạt động riêng.")
                Text("Trong Súng, chọn tay hoặc lưng rồi thay đổi kích thước. Công tắc hiện súng chỉ ảnh hưởng bản xem trước.")
            }
            Section(header: Text("Kiểm tra tệp")) {
                Text("Float32 hiển thị số thập phân trước và sau khi ghi. Chọn Xuất rồi So sánh với bản xuất để kiểm tra tệp đã lưu.")
                Text("Mô hình minh họa các thông số trên thiết bị. Cách trò chơi dùng dữ liệu có thể khác.")
            }
        }
    }
    private var floatReportSheet: some View {
        let result = session.floatReport(scope)
        return VStack {
            Picker("Phạm vi", selection: $scope) {
                Text("Đang chọn").tag("current")
                Text("Đã đổi").tag("changed")
            }.pickerStyle(.segmented)
            ScrollView {
                Text(result).font(.system(.caption, design: .monospaced))
                    .textSelection(.enabled).frame(maxWidth: .infinity, alignment: .leading)
            }
            Button("Sao chép") { UIPasteboard.general.string = result }
        }.padding()
    }
    private func sync(_ key: String) {
        session.send("sync", key, scaleAll && key != "off" ? scale : 0)
        panel = nil
    }
    private var syncSheet: some View {
        Form {
            Section(header: Text("Thông số dùng chung")) {
                Toggle("Đặt cùng cỡ cho tất cả súng", isOn: $scaleAll)
                if scaleAll {
                    Text(String(format: "Tỉ lệ %.2f×", scale))
                    Slider(value: $scale, in: 0.1...10, step: 0.05)
                }
            }
            Section(header: Text("Chọn cách đồng bộ")) {
                Button("Đồng bộ từ lần chỉnh tiếp theo") { sync("next") }
                Button("Chép Nam sang Nữ và đồng bộ") { sync("M") }
                Button("Chép Nữ sang Nam và đồng bộ") { sync("F") }
                Button("Tắt đồng bộ", role: .destructive) { sync("off") }
            }
            Text("Tệp mới tự đồng bộ các lần chỉnh Nam và Nữ. Dữ liệu có sẵn của từng bên được giữ cho tới khi bạn chỉnh. Chỉ dùng nút chép nếu muốn thay cả giá trị cũ.")
                .font(.footnote).foregroundColor(.secondary)
        }
    }
}
