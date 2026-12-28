import SwiftUI

private struct Signal: Shape {
    let samples: [Double]
    func path(in rect: CGRect) -> Path {
        var path = Path()
        guard !samples.isEmpty else { return path }
        let w = rect.width / CGFloat(samples.count)
        for (j,v) in samples.enumerated() {
            let x = (CGFloat(j) + 0.5) * w
            let h = rect.height * CGFloat(v) / 2
            path.move(to: CGPoint(x: x, y: rect.midY-h))
            path.addLine(to: CGPoint(x: x, y: rect.midY+h))
        }
        return path
    }
}
@MainActor
struct InfintyHome: View {
    @EnvironmentObject private var music: InfintyMusic
    @EnvironmentObject private var dest: AvatarDestination
    @ObservedObject var session: FormaSession
    @ObservedObject var weather: WeatherFeed
    @ObservedObject var meter: FrameMeter
    let load: () -> Void
    let historyLoad: (DeviceSpace.File) -> Void
    let navigate: (Destination) -> Void
    let link: () -> Void
    @State private var library = false
    @State private var historyChoice:DeviceSpace.File?
    @AppStorage("InfinityTab.showFPS") private var showFPS = true
    @AppStorage("InfinityTab.showWeather") private var showWeather = false
    var body: some View {
        ScrollView(showsIndicators: false) {
            VStack(alignment: .leading, spacing: 19) {
                HStack(spacing: 11) {
                    Image(systemName: "infinity").font(.system(size: 32, weight: .bold))
                        .foregroundColor(.accentColor).frame(width: 54,height: 54)
                        .background(Color.accentColor.opacity(0.13)).cornerRadius(18)
                    VStack(alignment: .leading, spacing: 1) {
                        Text("Công Cụ Phân Tích").font(.subheadline.weight(.semibold)).foregroundColor(Ink.muted)
                        Text("Fload Infinity").font(.system(size: 27, weight: .bold, design: .rounded))
                    }.accessibilityElement(children: .combine)
                    Spacer(minLength: 1)
                    Button(action: link) { RoundIcon(name: "link", size: 43, selected: false) }.accessibilityLabel("Kết nối bằng mã")
                }.padding(.top, 6)
                if showWeather || showFPS {
                    Button { navigate(.settings) } label: {
                        HStack(spacing: 9) {
                            if showWeather {
                                Image(systemName: weather.symbol).foregroundColor(.accentColor)
                                Text(weather.summary).lineLimit(1).minimumScaleFactor(0.8)
                            }
                            Spacer()
                            if showFPS {
                                Circle().fill(Color.accentColor).frame(width: 6,height: 6)
                                Text(meter.value > 0 ? "\(meter.value) FPS" : "Đang đo FPS").monospacedDigit()
                            }
                        }.font(.caption.weight(.semibold)).foregroundColor(Ink.muted)
                    }
                }
                if dest.automatic || !music.title.isEmpty {
                    HStack(spacing:10) {
                        if dest.automatic {
                            Button { navigate(.settings) } label: {
                                Label(dest.busy ? "Đang xử lý" : "Tự ghi Avatar",systemImage:"folder.fill")
                            }.font(.caption.bold())
                        }
                        Spacer()
                        if !music.title.isEmpty {
                            Button { music.setEnabled(!music.playingLocal) } label: {
                                Label(music.playingLocal ? "Tắt nhạc" : "Bật nhạc",systemImage:music.playingLocal ? "speaker.wave.2.fill" : "speaker.slash.fill")
                            }.font(.subheadline.bold()).frame(minHeight:40)
                        }
                    }
                }
                filePanel
                SectionLabel(name: "Công cụ", trailing: "INFINITY 10.0")
                LazyVGrid(columns: [GridItem(.flexible()),GridItem(.flexible())], spacing: 11) {
                    tool("Nhạc & video","YouTube · Nhạc nền","play.rectangle") { navigate(.settings) }
                    tool("Cơ thể","Mô hình 3D","cube") { navigate(.bodyTab) }
                    tool("Avatar","4 mẫu · Đầu và cổ","person.crop.square") { navigate(.avatar) }
                    tool("Thư viện","Tệp gốc và bản xuất","tray.full.fill") { library = true }
                }
                DetailLink(symbol: "antenna.radiowaves.left.and.right", title: "Kết nối bằng mã",
                           detail: "Chia sẻ cấu hình Avatar", action: link).surface(13)
            }.padding(.horizontal, 18).padding(.vertical, 15)
        }
        .sheet(isPresented:$library,onDismiss:{
            if let item = historyChoice { historyChoice = nil; historyLoad(item) }
        }) {
            FileHistory { value in
                historyChoice = value
                library = false
            }
        }
    }
    private var filePanel: some View {
        VStack(alignment: .leading, spacing: 13) {
            HStack {
                Label("NGUỒN ĐANG MỞ",systemImage: "doc.text").font(.caption.bold()).foregroundColor(.accentColor)
                Spacer()
                Text("\(session.state?.dirty ?? 0) thay đổi").font(.caption.weight(.medium)).foregroundColor(Ink.muted)
            }
            Text(session.state?.filename.isEmpty == false ? (session.state?.filename ?? "") : "Chọn assetindexer hoặc GLB")
                .font(.system(.headline, design: .monospaced)).lineLimit(1).truncationMode(.middle)
            if let bytes = session.source {
                HStack(spacing: 9) {
                    Text("\(bytes.count) byte").monospacedDigit()
                    Circle().frame(width: 3, height: 3)
                    Text("UnityFS")
                    Circle().frame(width: 3,height: 3)
                    Text("Nam + Nữ")
                }.font(.caption).foregroundColor(Ink.muted)
                Signal(samples: samples(bytes)).stroke(LinearGradient(colors: [.accentColor.opacity(0.22),.accentColor,.accentColor.opacity(0.46)], startPoint: .leading, endPoint: .trailing),
                    style: StrokeStyle(lineWidth: 2.4, lineCap: .round)).frame(height: 41).accessibilityHidden(true)
            }
            if let bytes = session.source {
                Text(BundledInfo.isOriginal(bytes) ? "Đang dùng mẫu tích hợp" : "Đang dùng bản nhập • Bản gốc vẫn được giữ riêng")
                    .font(.caption).foregroundColor(.secondary)
            }
            OriginalSave(size:session.source?.count ?? 46192)
            HStack(spacing: 10) {
                Button(action: load) { Label("Nạp tệp", systemImage: "arrow.down.doc.fill") }.buttonStyle(AccentButton())
                Button { session.exportFile(model: false) } label: { Label("Xuất tệp",systemImage: "square.and.arrow.up") }
                    .buttonStyle(AccentButton(filled: false)).disabled(session.source == nil)
            }
        }.padding(18).background(
            LinearGradient(colors: [Color.accentColor.opacity(0.105),Ink.panel,Ink.panel],startPoint: .topLeading, endPoint: .bottomTrailing)
        ).cornerRadius(24).overlay(RoundedRectangle(cornerRadius: 24).stroke(Color.accentColor.opacity(0.28)))
    }
    private func samples(_ data: Data) -> [Double] {
        guard !data.isEmpty else { return [] }
        return (0..<62).map { i in
            let pos = i * data.count / 62
            let range = pos..<min(pos+9,data.count)
            let mean = range.reduce(0) { $0 + Int(data[$1]) }
            return min(1, 0.10 + Double(mean) / Double(range.count * 125))
        }
    }
    private func tool(_ title: String, _ subtitle: String, _ icon: String, _ tap: @escaping () -> Void) -> some View {
        Button(action: tap) {
            VStack(alignment: .leading, spacing: 5) {
                HStack {
                    RoundIcon(name: icon, size: 38)
                    Spacer()
                    Image(systemName: "arrow.up.right").font(.caption.bold()).foregroundColor(Ink.muted)
                }.padding(.bottom, 7)
                Text(title).font(.subheadline.bold()).foregroundColor(.white).lineLimit(1).minimumScaleFactor(0.8)
                Text(subtitle).font(.caption).foregroundColor(Ink.muted)
            }.surface(14)
        }.buttonStyle(.plain)
    }
}
