import SwiftUI
import UIKit

enum Ink {
    static let canvas = Color(red: 0.035, green: 0.047, blue: 0.078)
    static let panel = Color(red: 0.075, green: 0.095, blue: 0.143)
    static let muted = Color(red: 0.665, green: 0.715, blue: 0.79)
    static let stroke = Color.white.opacity(0.085)
    static let tones = [0x56E6CE, 0x69BEFF, 0xBCA0FF, 0xFFA4C4, 0xFFCC57, 0xACED71]
    static func rgb(_ code: Int) -> Color {
        Color(red: Double((code >> 16) & 255) / 255, green: Double((code >> 8) & 255) / 255, blue: Double(code & 255) / 255)
    }
    static func readable(_ input: Color) -> Int {
        var r: CGFloat = 0, g: CGFloat = 0, b: CGFloat = 0, alpha: CGFloat = 0
        guard UIColor(input).getRed(&r, green: &g, blue: &b, alpha: &alpha) else { return tones[0] }
        let brightness = 0.213 * r + 0.715 * g + 0.072 * b
        let lift = brightness < 0.54 ? (0.54 - brightness) / (1 - brightness) : 0
        func channel(_ n: CGFloat) -> Int { Int((max(0,min(1,n + (1-n) * lift))*255).rounded()) }
        return (channel(r) << 16) | (channel(g) << 8) | channel(b)
    }
}

extension View {
    func surface(_ padding: CGFloat = 16) -> some View {
        self.padding(padding).frame(maxWidth: .infinity, alignment: .leading)
            .background(Ink.panel).cornerRadius(21)
            .overlay(RoundedRectangle(cornerRadius: 21, style: .continuous).stroke(Ink.stroke))
    }
    func smallTitle() -> some View {
        self.font(.system(size: 11, weight: .bold, design: .rounded))
            .foregroundColor(Ink.muted)
    }
    func hint() -> some View {
        self.font(.footnote).foregroundColor(Ink.muted).fixedSize(horizontal: false, vertical: true)
    }
}
struct AccentButton: ButtonStyle {
    var filled = true
    func makeBody(configuration: Configuration) -> some View {
        configuration.label.font(.subheadline.bold()).multilineTextAlignment(.center)
            .padding(.horizontal, 10).frame(maxWidth: .infinity, minHeight: 46)
            .foregroundColor(filled ? Ink.canvas : Color.accentColor)
            .background(filled ? Color.accentColor : Color.accentColor.opacity(0.115))
            .clipShape(RoundedRectangle(cornerRadius: 15, style: .continuous))
            .scaleEffect(configuration.isPressed ? 0.972 : 1).opacity(configuration.isPressed ? 0.74 : 1)
    }
}
struct RoundIcon: View {
    let name: String
    var size: CGFloat = 39
    var selected = true
    var body: some View {
        Image(systemName: name).font(.system(size: size * 0.43, weight: .medium))
            .foregroundColor(selected ? Color.accentColor : Color.white)
            .frame(width: size, height: size)
            .background(selected ? Color.accentColor.opacity(0.12) : Color.white.opacity(0.06))
            .clipShape(Circle()).overlay(Circle().stroke(Ink.stroke))
    }
}
struct PageTitle: View {
    let title: String
    let symbol: String
    init(_ title: String, _ symbol: String) { self.title = title; self.symbol = symbol }
    var body: some View {
        HStack(spacing: 9) {
            Image(systemName: symbol).foregroundColor(.accentColor).font(.headline)
            Text(title).font(.system(.title3, design: .rounded).bold()).lineLimit(1).minimumScaleFactor(0.7)
        }
    }
}
struct DetailLink: View {
    let symbol: String
    let title: String
    let detail: String
    let action: () -> Void
    var body: some View {
        Button(action: action) {
            HStack(spacing: 13) {
                RoundIcon(name: symbol)
                VStack(alignment: .leading, spacing: 4) {
                    Text(title).font(.subheadline.bold()).foregroundColor(.white)
                    if !detail.isEmpty { Text(detail).font(.caption).foregroundColor(Ink.muted).lineLimit(2) }
                }
                Spacer(minLength: 2)
                Image(systemName: "chevron.right").font(.caption.bold()).foregroundColor(Ink.muted)
            }.contentShape(Rectangle()).multilineTextAlignment(.leading).frame(minHeight: 48)
        }.buttonStyle(.plain)
    }
}
struct SectionLabel: View {
    let name: String
    var trailing: String = ""
    var body: some View {
        HStack {
            Text(name).font(.headline)
            Spacer()
            if !trailing.isEmpty { Text(trailing).smallTitle() }
        }
    }
}
enum Destination: Int, CaseIterable, Identifiable {
    case home, avatar, bodyTab, settings
    var id: Int { rawValue }
    var name: String { ["Trang chủ","Avatar","Cơ thể","Cài đặt"][rawValue] }
    var symbol: String { ["house.fill","person.crop.square","cube.fill","slider.horizontal.3"][rawValue] }
}
struct Dock: View {
    let active: Destination
    let select: (Destination) -> Void
    @Namespace private var slide
    var body: some View {
        HStack(spacing: 1) {
            ForEach(Destination.allCases) { page in
                let on = active == page
                Button { select(page) } label: {
                    VStack(spacing: 5) {
                        Image(systemName: page.symbol).font(.system(size: 19, weight: .medium)).frame(height: 22)
                        Text(page.name).font(.system(size: 11, weight: .semibold, design: .rounded))
                            .lineLimit(1).minimumScaleFactor(0.73)
                    }
                    .foregroundColor(on ? Color.accentColor : Ink.muted)
                    .frame(maxWidth: .infinity, minHeight: 54)
                    .background(Group {
                        if on {
                            Capsule().fill(Color.accentColor.opacity(0.14)).matchedGeometryEffect(id: "current", in: slide)
                        }
                    }).contentShape(Rectangle())
                }.buttonStyle(.plain).accessibilityAddTraits(on ? .isSelected : [])
            }
        }.padding(5).background(.ultraThinMaterial, in: Capsule())
            .overlay(Capsule().stroke(Color.white.opacity(0.12)))
            .padding(.horizontal, 10).padding(.vertical, 6)
            .animation(.easeOut(duration: 0.21), value: active)
    }
}
struct FileBadge: View {
    let name: String
    let load: () -> Void
    var body: some View {
        Button(action: load) {
            HStack(spacing: 9) {
                Image(systemName: "doc.fill").foregroundColor(.accentColor)
                Text(name.isEmpty ? "Chưa nạp tệp" : name).font(.system(.caption, design: .monospaced))
                    .lineLimit(1).truncationMode(.middle).foregroundColor(Ink.muted)
                Spacer(minLength: 3)
                Text("Nạp tệp").font(.caption.bold())
                Image(systemName: "arrow.down.doc").font(.caption.bold())
            }.padding(.horizontal, 13).frame(height: 43).background(Color.white.opacity(0.055)).cornerRadius(13)
        }
    }
}
