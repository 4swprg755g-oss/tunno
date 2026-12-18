import SwiftUI

struct MainView: View {
    @State private var selectedTab = 0
    @State private var showLegacyUI = false
    @StateObject private var patchStore = PatchStore.shared

    var body: some View {
        ZStack {
            Color(hex: "0B0B12").ignoresSafeArea()
            VStack(spacing: 0) {
                Group {
                    if selectedTab == 0 {
                        HomeTabView(selectedTab: $selectedTab)
                    } else {
                        AimTabView()
                    }
                }
                .frame(maxWidth: .infinity, maxHeight: .infinity)
                bottomTabBar
            }
        }
        .preferredColorScheme(.dark)
        .fullScreenCover(isPresented: $showLegacyUI) {
            LegacyShellView(isPresented: $showLegacyUI)
        }
        .environmentObject(patchStore)
        .safeAreaInset(edge: .top, spacing: 0) {
            HStack {
                Text(selectedTab == 0 ? "Trang chủ" : "Aim")
                    .font(.system(size: 17, weight: .semibold))
                    .foregroundColor(.white)
                Spacer()
                Button { showLegacyUI = true } label: {
                    Image(systemName: "gearshape")
                        .font(.system(size: 17, weight: .medium))
                        .foregroundColor(Color(hex: "9CA3AF"))
                        .frame(width: 36, height: 36)
                }
            }
            .padding(.horizontal, 16)
            .padding(.vertical, 10)
            .background(Color(hex: "0B0B12"))
        }
    }

    private var bottomTabBar: some View {
        HStack(spacing: 0) {
            tabButton(icon: "house.fill", title: "Trang chủ", tag: 0)
            tabButton(icon: "scope", title: "Aim", tag: 1)
        }
        .padding(.top, 10)
        .padding(.bottom, 26)
        .background(
            Color(hex: "0E0E16")
                .overlay(Rectangle().frame(height: 0.5).foregroundColor(Color.white.opacity(0.07)), alignment: .top)
                .ignoresSafeArea(edges: .bottom)
        )
    }

    private func tabButton(icon: String, title: String, tag: Int) -> some View {
        Button {
            withAnimation(.easeInOut(duration: 0.2)) { selectedTab = tag }
        } label: {
            VStack(spacing: 4) {
                Image(systemName: icon).font(.system(size: 20, weight: .medium))
                Text(title).font(.system(size: 11, weight: .medium))
            }
            .foregroundColor(selectedTab == tag ? Color(hex: "2EE6A6") : Color(hex: "6B7280"))
            .frame(maxWidth: .infinity)
        }
    }
}

struct PatchItem: Identifiable, Equatable {
    let id: String
    let name: String
    let filename: String
    let sizeLabel: String
    let icon: String
    let iconColor: Color
    var isOn: Bool
}

final class PatchStore: ObservableObject {
    static let shared = PatchStore()
    @Published var patches: [PatchItem] = [
        PatchItem(id: "aimbody70aten", name: "AIM BODY 70- x ATEN FFVN", filename: "AIM BODY 70- x ATEN FFVN.3105", sizeLabel: "48 KB", icon: "scope", iconColor: Color(hex: "2EE6A6"), isOn: false),
        PatchItem(id: "aimaten", name: "AIM x ATEN FFVN", filename: "AIM x ATEN FFVN.3105", sizeLabel: "48 KB", icon: "scope", iconColor: Color(hex: "3B82F6"), isOn: false),
        PatchItem(id: "aimbody70", name: "AIMBODY 70- FFVN", filename: "AIMBODY 70- FFVN.3105", sizeLabel: "48 KB", icon: "figure.stand", iconColor: Color(hex: "8B5CF6"), isOn: false),
        PatchItem(id: "aimdrag", name: "AIMDRAG FIX FFVN", filename: "AIMDRAG FIX FFVN.3105", sizeLabel: "48 KB", icon: "hand.point.up.left.fill", iconColor: Color(hex: "F59E0B"), isOn: false),
        PatchItem(id: "aimlock", name: "AIMLOCK x ATEN FFVN", filename: "AIMLOCK x ATEN FFVN.3105", sizeLabel: "48 KB", icon: "lock.fill", iconColor: Color(hex: "EF4444"), isOn: false),
    ]
    var dataItems: [PatchItem] { patches.filter(\.isOn) }
    func toggle(_ id: String) {
        guard let idx = patches.firstIndex(where: { $0.id == id }) else { return }
        patches[idx].isOn.toggle()
        let p = patches[idx]
        Logger.shared.log(p.isOn ? "[Dữ liệu] + \(p.name)" : "[Dữ liệu] − \(p.name)")
    }
}

struct HomeTabView: View {
    @EnvironmentObject var store: PatchStore
    @Binding var selectedTab: Int
    var body: some View {
        ScrollView(showsIndicators: false) {
            VStack(spacing: 16) {
                HStack(spacing: 12) {
                    Circle().fill(Color(hex: "2EE6A6")).frame(width: 10, height: 10)
                        .shadow(color: Color(hex: "2EE6A6").opacity(0.5), radius: 5)
                    Text("3105 Ready").font(.system(size: 15, weight: .semibold)).foregroundColor(.white)
                    Spacer()
                    Text("v3.0").font(.system(size: 12, weight: .medium, design: .monospaced)).foregroundColor(Color(hex: "6B7280"))
                }
                .padding(16)
                .background(RoundedRectangle(cornerRadius: 14, style: .continuous).fill(Color(hex: "16161F")))

                HStack(spacing: 12) {
                    statCard("AIM", "\(store.patches.count)", Color(hex: "2EE6A6"))
                    statCard("Trong Dữ liệu", "\(store.dataItems.count)", Color(hex: "22D3EE"))
                }

                VStack(alignment: .leading, spacing: 10) {
                    HStack {
                        Image(systemName: "externaldrive.fill").foregroundColor(Color(hex: "2EE6A6"))
                        Text("DỮ LIỆU").font(.system(size: 12, weight: .bold)).foregroundColor(Color(hex: "6B7280")).tracking(1)
                        Spacer()
                        Text("\(store.dataItems.count) patch").font(.system(size: 12, weight: .semibold)).foregroundColor(Color(hex: "2EE6A6"))
                    }
                    if store.dataItems.isEmpty {
                        Text("Chưa có patch nào bật.\nVào tab Aim để bật/tắt.")
                            .font(.system(size: 13)).foregroundColor(Color(hex: "6B7280"))
                            .multilineTextAlignment(.center).frame(maxWidth: .infinity).padding(.vertical, 20)
                    } else {
                        ForEach(store.dataItems) { item in
                            HStack(spacing: 12) {
                                ZStack {
                                    RoundedRectangle(cornerRadius: 8, style: .continuous).fill(item.iconColor.opacity(0.2)).frame(width: 36, height: 36)
                                    Image(systemName: item.icon).font(.system(size: 14, weight: .semibold)).foregroundColor(item.iconColor)
                                }
                                VStack(alignment: .leading, spacing: 2) {
                                    Text(item.name).font(.system(size: 13, weight: .semibold)).foregroundColor(.white).lineLimit(1)
                                    Text(item.filename).font(.system(size: 11)).foregroundColor(Color(hex: "6B7280")).lineLimit(1)
                                }
                                Spacer()
                                Text("ON").font(.system(size: 11, weight: .bold)).foregroundColor(Color(hex: "2EE6A6"))
                                    .padding(.horizontal, 8).padding(.vertical, 4)
                                    .background(Capsule().fill(Color(hex: "2EE6A6").opacity(0.15)))
                            }
                            .padding(12)
                            .background(RoundedRectangle(cornerRadius: 12, style: .continuous).fill(Color(hex: "16161F")))
                        }
                    }
                }
                .padding(14)
                .background(RoundedRectangle(cornerRadius: 14, style: .continuous).fill(Color(hex: "16161F")))

                Button { withAnimation { selectedTab = 1 } } label: {
                    HStack {
                        Image(systemName: "scope")
                        Text("Mở Aim — bật/tắt patch").font(.system(size: 14, weight: .semibold))
                    }
                    .foregroundColor(.black).frame(maxWidth: .infinity).padding(.vertical, 14)
                    .background(RoundedRectangle(cornerRadius: 14, style: .continuous).fill(Color(hex: "2EE6A6")))
                }
            }
            .padding(.horizontal, 16).padding(.top, 8).padding(.bottom, 24)
        }
    }
    private func statCard(_ title: String, _ value: String, _ color: Color) -> some View {
        VStack(spacing: 6) {
            Text(value).font(.system(size: 24, weight: .bold, design: .rounded)).foregroundColor(color)
            Text(title).font(.system(size: 12, weight: .medium)).foregroundColor(Color(hex: "9CA3AF"))
        }
        .frame(maxWidth: .infinity).padding(.vertical, 18)
        .background(RoundedRectangle(cornerRadius: 14, style: .continuous).fill(Color(hex: "16161F")))
    }
}

struct AimTabView: View {
    @EnvironmentObject var store: PatchStore
    var body: some View {
        ScrollView(showsIndicators: false) {
            VStack(alignment: .leading, spacing: 12) {
                Text("Bật patch để đưa vào Dữ liệu")
                    .font(.system(size: 12)).foregroundColor(Color(hex: "6B7280")).padding(.horizontal, 4)
                ForEach(store.patches) { patch in
                    PatchToggleRow(patch: patch) { store.toggle(patch.id) }
                }
            }
            .padding(.horizontal, 16).padding(.top, 8).padding(.bottom, 24)
        }
    }
}

struct PatchToggleRow: View {
    let patch: PatchItem
    let onToggle: () -> Void
    var body: some View {
        HStack(spacing: 12) {
            ZStack {
                RoundedRectangle(cornerRadius: 10, style: .continuous).fill(patch.iconColor).frame(width: 40, height: 40)
                Image(systemName: patch.icon).font(.system(size: 16, weight: .semibold)).foregroundColor(.white)
            }
            VStack(alignment: .leading, spacing: 3) {
                Text(patch.name).font(.system(size: 14, weight: .semibold)).foregroundColor(.white).lineLimit(1)
                Text("\(patch.filename) · \(patch.sizeLabel)").font(.system(size: 11)).foregroundColor(Color(hex: "6B7280")).lineLimit(1)
            }
            Spacer(minLength: 8)
            Toggle("", isOn: Binding(get: { patch.isOn }, set: { _ in onToggle() }))
                .labelsHidden().tint(Color(hex: "2EE6A6"))
        }
        .padding(.horizontal, 14).padding(.vertical, 12)
        .background(RoundedRectangle(cornerRadius: 14, style: .continuous).fill(Color(hex: "16161F")))
    }
}

struct LegacyShellView: View {
    @Binding var isPresented: Bool
    @State private var section = 0
    private let titles = ["Menu", "Settings", "Logs", "Credits", "Unsandbox", "Persistence", "TrollOTA", "Popup"]
    var body: some View {
        NavigationView {
            VStack(spacing: 0) {
                Picker("", selection: $section) {
                    ForEach(0..<titles.count, id: \.self) { i in Text(titles[i]).tag(i) }
                }
                .pickerStyle(.segmented).padding(.horizontal, 8).padding(.vertical, 10)
                Group {
                    switch section {
                    case 0: MenuView()
                    case 1: SettingsView()
                    case 2: LogView()
                    case 3: CreditsView()
                    case 4: UnsandboxView()
                    case 5: PersistenceHelperView()
                    case 6: TrollHelperOTAView()
                    default: PopupView()
                    }
                }
                .frame(maxWidth: .infinity, maxHeight: .infinity)
            }
            .navigationTitle("Giao diện gốc")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .navigationBarLeading) {
                    Button { isPresented = false } label: {
                        HStack(spacing: 4) { Image(systemName: "chevron.left"); Text("Quay lại") }
                    }
                }
            }
        }
    }
}

#Preview { MainView() }
