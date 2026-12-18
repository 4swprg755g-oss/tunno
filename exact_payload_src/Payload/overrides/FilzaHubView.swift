import SwiftUI

/// A separate, permission-scoped home for file-management utilities.
struct FilzaHubView: View {
    @Environment(\.dismiss) private var dismiss
    @State private var browseFiles = false
    @State private var showDeepSearch = false
    @State private var showFavorites = false

    private var documentsPath: String {
        FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0].path
    }

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 17) {
                    VStack(alignment: .leading, spacing: 8) {
                        Label("FILZA / 3105", systemImage: "folder.badge.gearshape")
                            .font(.caption.weight(.bold))
                            .foregroundStyle(AppTheme.accent)
                        Text("Quản lý tệp")
                            .font(.system(size: 30, weight: .bold, design: .rounded))
                        Text("Trình duyệt, chỉnh sửa và sao lưu trong vùng dữ liệu iOS được phép truy cập.")
                            .font(.subheadline)
                            .foregroundStyle(.secondary)
                    }
                    .padding(20)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .background(AppTheme.elevatedSurface, in: RoundedRectangle(cornerRadius: 20))

                    Button { browseFiles = true } label: {
                        hubRow("Trình quản lý tệp", "Sao chép · Di chuyển · Đổi tên · Xóa · ZIP", "folder.fill")
                    }
                    Button { showDeepSearch = true } label: {
                        hubRow("Tìm kiếm tệp và thư mục", "Tìm kiếm sâu trong Documents", "magnifyingglass")
                    }
                    Button { showFavorites = true } label: {
                        hubRow("Yêu thích", "Mở các tệp và thư mục đã đánh dấu", "star.fill")
                    }

                    Text("CÔNG CỤ CHỈNH SỬA")
                        .font(.caption.weight(.bold))
                        .foregroundStyle(AppTheme.accent)
                    Text("Mở Trình quản lý tệp, chạm giữ một tệp rồi chọn Công cụ nâng cao để dùng:")
                        .font(.subheadline)
                        .foregroundStyle(.secondary)
                    VStack(alignment: .leading, spacing: 14) {
                        feature("Text Editor", "UTF-8, TXT, JSON, XML", "doc.text")
                        feature("Plist Editor", "Đọc, kiểm tra và chỉnh sửa plist", "list.bullet.rectangle")
                        feature("Hex Editor", "Xem và chỉnh sửa dữ liệu dạng byte", "number.square")
                        feature("Thông tin và SHA-256", "Kiểm tra kích thước, đường dẫn, mã băm", "checkmark.shield")
                        feature("Sao lưu và khôi phục", "Tạo bản sao trước khi thay thế tệp", "arrow.counterclockwise")
                        feature("Xem IPA và ZIP", "Duyệt hoặc giải nén tệp được hỗ trợ", "archivebox")
                    }
                    .padding(18)
                    .background(AppTheme.elevatedSurface, in: RoundedRectangle(cornerRadius: 18))

                    Label("Không tự cấp quyền root hoặc truy cập dữ liệu ứng dụng khác. RAR và 7z chưa được hỗ trợ.", systemImage: "lock.shield")
                        .font(.caption)
                        .foregroundStyle(.secondary)
                }
                .frame(maxWidth: 720)
                .frame(maxWidth: .infinity)
                .padding(16)
            }
            .background(AppTheme.pageBackground)
            .navigationTitle("Filza")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .navigationBarTrailing) {
                    Button("Đóng") { dismiss() }
                }
            }
            .sheet(isPresented: $browseFiles) {
                NavigationStack {
                    FileBrowserView(containerPath: documentsPath, title: "Filza · Documents")
                }
            }
            .sheet(isPresented: $showDeepSearch) {
                FilzaDeepSearch(rootPath: documentsPath, startingPath: documentsPath)
            }
            .sheet(isPresented: $showFavorites) {
                FilzaFavoritesView(rootPath: documentsPath)
            }
        }
        .preferredColorScheme(.dark)
    }

    private func hubRow(_ title: String, _ subtitle: String, _ symbol: String) -> some View {
        HStack(spacing: 15) {
            Image(systemName: symbol)
                .font(.title3)
                .foregroundStyle(AppTheme.accent)
                .frame(width: 36)
            VStack(alignment: .leading, spacing: 4) {
                Text(title).font(.body.weight(.semibold))
                Text(subtitle).font(.caption).foregroundStyle(.secondary)
            }
            Spacer(minLength: 0)
            Image(systemName: "chevron.right")
                .font(.caption)
                .foregroundStyle(.secondary)
        }
        .foregroundStyle(.primary)
        .padding(17)
        .background(AppTheme.elevatedSurface, in: RoundedRectangle(cornerRadius: 16))
    }

    private func feature(_ title: String, _ subtitle: String, _ symbol: String) -> some View {
        HStack(spacing: 12) {
            Image(systemName: symbol)
                .foregroundStyle(AppTheme.accent)
                .frame(width: 25)
            VStack(alignment: .leading, spacing: 3) {
                Text(title).font(.subheadline.weight(.semibold))
                Text(subtitle).font(.caption).foregroundStyle(.secondary)
            }
        }
    }
}



@_silgen_name("FilzaSlopBootstrap") private func filzaBootstrap()
@_silgen_name("FilzaSlopCopyRoot") private func filzaCopyRoot() -> UnsafeMutablePointer<CChar>?
@_silgen_name("FilzaSlopFreeRoot") private func filzaFreeRoot(_ ptr: UnsafeMutablePointer<CChar>)

struct FilzaTabView: View {
    @State private var root: String?
    @State private var loading = true
    @State private var message: String?
    @State private var showTools = false

    var body: some View {
        NavigationStack {
            Group {
                if loading {
                    ProgressView("Đang khởi tạo FilzaSlop…")
                } else if let root {
                    FileBrowserView(containerPath: root, title: "Device Storage")
                        .id(root)
                } else {
                    VStack(spacing: 12) {
                        Image(systemName: "lock.shield").font(.largeTitle)
                        Text("FilzaSlop chưa cấp được quyền truy cập").font(.headline)
                        Text(message ?? "Không xác định được thư mục Device Storage.")
                            .font(.caption).multilineTextAlignment(.center)
                        Button("Thử lại") { initialize() }
                    }.padding()
                }
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .navigationTitle("Filza")
            .toolbar {
                ToolbarItem(placement: .navigationBarTrailing) {
                    Button("Công cụ") { showTools = true }
                }
            }
            .sheet(isPresented: $showTools) { FilzaHubView() }
            .task { initialize() }
        }
        .preferredColorScheme(.dark)
    }

    private func initialize() {
        loading = true
        DispatchQueue.global(qos: .userInitiated).async {
            filzaBootstrap()
            let value = filzaCopyRoot()
            let path = value.map { String(cString: $0) }
            if let value { filzaFreeRoot(value) }
            let exists = path.map { FileManager.default.fileExists(atPath: $0) } ?? false
            DispatchQueue.main.async {
                root = exists ? path : nil
                message = exists ? nil : "Chưa tìm thấy Device Storage. Kiểm tra CodeDirectory và quyền của IPA đã ký."
                loading = false
            }
        }
    }
}
