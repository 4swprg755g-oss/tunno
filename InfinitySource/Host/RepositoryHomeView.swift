import SwiftUI

@MainActor
struct RepositoryHomeView: View {
    @Environment(\.appLanguage) private var language
    @Environment(\.dynamicTypeSize) private var dynamicTypeSize
    @EnvironmentObject private var store: PackageRepositoryStore
    @EnvironmentObject private var library: StorageManager
    @EnvironmentObject private var host: PatchDraftCoordinator

    let onOpenSettings: () -> Void
    let onOpenLogs: () -> Void
    let onOpenFilza: () -> Void
    let onSelectSection: (AppSection) -> Void

    var body: some View {
        NavigationStack {
            ScrollView {
                LazyVStack(alignment: .leading, spacing: 26) {
                    DeviceTools(openAvatar:{ host.edit(.show(.avatar)) },load:{ host.edit(.avatarImport) })
                    hero
                    Button(action: onOpenFilza) {
                        Label("Filza · Quản lý tệp", systemImage: "folder.badge.gearshape")
                            .font(.headline).frame(maxWidth: .infinity, alignment: .leading)
                            .padding(17).background(AppTheme.elevatedSurface, in: RoundedRectangle(cornerRadius: 16))
                    }
                    Button { host.edit(.show(.bodyTab)) } label: {
                        Label("Infinity · Chỉnh cơ thể",systemImage:"infinity")
                            .font(.headline).frame(maxWidth:.infinity,alignment:.leading)
                            .padding(17).background(AppTheme.violet.opacity(0.14),in:RoundedRectangle(cornerRadius:16))
                    }.tint(AppTheme.violet)
                    quickActions

                }.frame(maxWidth:720).frame(maxWidth:.infinity)
                    .padding(.horizontal, AppTheme.contentCardInset)
                    .padding(.vertical, 18)
            }
            .background(AppTheme.pageBackground)
            .navigationTitle("3105")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement:.navigationBarLeading) {
                    Button(action:onOpenLogs) { Image(systemName:"list.bullet.rectangle") }
                        .accessibilityLabel("Thông tin quét")
                }
                ToolbarItem(placement:.navigationBarTrailing) {
                    Button(action:onOpenSettings) { Image(systemName:"gearshape") }
                        .accessibilityLabel("Cài đặt")
                }
            }
            .onAppear { library.refreshFiles() }
        }
    }

    private var hero: some View {
        VStack(alignment: .leading, spacing: 18) {
            HStack(spacing: 8) {
                Circle()
                    .fill(AppTheme.accent)
                    .frame(width: 7, height: 7)
                Text("3105 / MIDNIGHT")
                    .font(.system(size: 11, weight: .bold, design: .monospaced))
                    .tracking(2.6)
                    .foregroundStyle(AppTheme.accent)
                Spacer()
                Image(systemName: "square.stack.3d.up.fill")
                    .font(.title2.weight(.semibold))
                    .foregroundStyle(AppTheme.accent)
                    .frame(width: 44, height: 44)
                    .background(AppTheme.accent.opacity(0.12),
                                in: RoundedRectangle(cornerRadius: 14))
            }

            Text("Your iPhone.\nYour rules.")
                .font(.system(size: 35, weight: .bold, design: .rounded))
                .tracking(-1.2)
                .fixedSize(horizontal: false, vertical: true)
                .foregroundStyle(.white)

            Text("Quản lý tệp, duyệt bản sao lưu và chỉnh mô hình với Infinity.")
                .font(.subheadline)
                .foregroundStyle(Color.white.opacity(0.70))
                .fixedSize(horizontal: false, vertical: true)

            HStack(spacing: 10) {
                heroMetric(value: library.savedFiles.count,
                           label: language.text("tab.installed"),
                           symbol: "shippingbox.fill")
                heroMetric(value: store.index?.folders.count ?? 0,
                           label: "Thư mục",
                           symbol: "antenna.radiowaves.left.and.right")
            }
        }
        .padding(24)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(
            LinearGradient(
                colors: [
                    Color(red: 0.11, green: 0.18, blue: 0.30),
                    Color(red: 0.07, green: 0.11, blue: 0.22),
                    Color(red: 0.12, green: 0.09, blue: 0.23)
                ],
                startPoint: .topLeading,
                endPoint: .bottomTrailing
            ),
            in: RoundedRectangle(cornerRadius: 28, style: .continuous)
        )
        .overlay {
            RoundedRectangle(cornerRadius: 28, style: .continuous)
                .strokeBorder(
                    LinearGradient(
                        colors: [AppTheme.accent.opacity(0.42),
                                 AppTheme.violet.opacity(0.20)],
                        startPoint: .topLeading,
                        endPoint: .bottomTrailing
                    ),
                    lineWidth: 1
                )
        }
    }

    private func heroMetric(value: Int, label: String, symbol: String) -> some View {
        HStack(spacing: 7) {
            Image(systemName: symbol)
                .foregroundStyle(AppTheme.accent)
            Text("\(value)")
                .font(.subheadline.weight(.bold))
                .monospacedDigit()
                .foregroundStyle(.white)
            Text(label)
                .font(.caption2)
                .foregroundStyle(Color.white.opacity(0.65))
                .lineLimit(1)
        }
        .padding(.horizontal, 11)
        .padding(.vertical, 9)
        .background(Color.white.opacity(0.075),
                    in: Capsule(style: .continuous))
    }

    private var quickActions: some View {
        VStack(alignment: .leading, spacing: 13) {
            HStack {
                Text("TRUY CẬP NHANH")
                    .font(.system(size: 12, weight: .bold, design: .rounded))
                    .tracking(2.1)
                Spacer()
                Image(systemName: "arrow.up.right")
                    .foregroundStyle(AppTheme.accent)
            }
            .foregroundStyle(.white)

            LazyVGrid(
                columns: [GridItem(.flexible(), spacing: 12),
                          GridItem(.flexible(), spacing: 12)],
                spacing: 12
            ) {
                shortcut(title: language.text("tab.installed"),
                         subtitle: "Thư viện của bạn",
                         symbol: "square.stack.3d.up.fill",
                         tint: AppTheme.accent,
                         section: .installed)
                shortcut(title: language.text("tab.sources"),
                         subtitle: "Nạp tệp và mẫu",
                         symbol: "antenna.radiowaves.left.and.right",
                         tint: AppTheme.violet,
                         section: .sources)
                shortcut(title: language.text("tab.search"),
                         subtitle: "Tìm trong tệp",
                         symbol: "magnifyingglass",
                         tint: Color(red: 0.52, green: 0.77, blue: 1.0),
                         section: .search)
                shortcut(title:"Dữ liệu",subtitle:"Quét thư mục",symbol:"folder.fill",tint:AppTheme.accent,section:.files)
            }
        }
    }

    private func shortcut(
        title: String,
        subtitle: String,
        symbol: String,
        tint: Color,
        section: AppSection
    ) -> some View {
        Button {
            onSelectSection(section)
        } label: {
            VStack(alignment: .leading, spacing: 12) {
                HStack {
                    Image(systemName: symbol)
                        .font(.system(size: 19, weight: .semibold))
                        .foregroundStyle(tint)
                        .frame(width: 44, height: 44)
                        .background(tint.opacity(0.15),
                                    in: RoundedRectangle(cornerRadius: 13))
                    Spacer(minLength: 0)
                    Image(systemName: "arrow.up.right")
                        .font(.caption.weight(.semibold))
                        .foregroundStyle(Color.white.opacity(0.35))
                }
                VStack(alignment: .leading, spacing: 4) {
                    Text(title)
                        .font(.subheadline.weight(.bold))
                        .foregroundStyle(.white)
                        .lineLimit(1)
                    Text(subtitle)
                        .font(.caption2)
                        .foregroundStyle(Color.white.opacity(0.56))
                        .lineLimit(1)
                }
            }
            .frame(maxWidth: .infinity, minHeight: 110, alignment: .leading)
            .padding(15)
            .background(AppTheme.elevatedSurface,
                        in: RoundedRectangle(cornerRadius: 22, style: .continuous))
            .overlay {
                RoundedRectangle(cornerRadius: 22, style: .continuous)
                    .strokeBorder(Color.white.opacity(0.09), lineWidth: 1)
            }
            .contentShape(RoundedRectangle(cornerRadius: 22))
        }
        .buttonStyle(RepositoryCardButtonStyle())
        .accessibilityLabel(title)
        .accessibilityHint(subtitle)
    }

}
private struct RepositoryCardButtonStyle: ButtonStyle {
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .opacity(configuration.isPressed ? 0.72 : 1)
            .animation(
                reduceMotion ? nil : .easeOut(duration: 0.12),
                value: configuration.isPressed
            )
    }
}

