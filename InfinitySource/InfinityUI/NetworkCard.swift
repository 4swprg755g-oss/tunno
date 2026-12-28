import SwiftUI
import Foundation
import Darwin

private enum InterfaceAddress {
    static func current() -> [String] {
        var first: UnsafeMutablePointer<ifaddrs>?
        guard getifaddrs(&first) == 0, let start = first else { return [] }
        defer { freeifaddrs(start) }
        var list = Set<String>()
        var cursor: UnsafeMutablePointer<ifaddrs>? = start
        while let record = cursor?.pointee {
            cursor = record.ifa_next
            guard let address = record.ifa_addr, let name = record.ifa_name,
                  record.ifa_flags & UInt32(IFF_UP) != 0 else { continue }
            let interface = String(cString:name)
            let network: String
            if interface == "en0" { network = "Wi-Fi" }
            else if interface.hasPrefix("pdp_ip") { network = "Di động" }
            else if interface.hasPrefix("en") { network = "LAN" }
            else { continue }
            let family = Int32(address.pointee.sa_family)
            guard family == AF_INET || family == AF_INET6 else { continue }
            var buffer = [CChar](repeating:0,count:Int(NI_MAXHOST))
            let len = socklen_t(buffer.count)
            guard getnameinfo(address,socklen_t(address.pointee.sa_len),&buffer,len,nil,0,NI_NUMERICHOST) == 0 else { continue }
            let host = String(cString:buffer)
            if host.hasPrefix("fe80:") || host == "::1" { continue }
            list.insert(network + (family == AF_INET ? " · IPv4\n" : " · IPv6\n") + host)
        }
        return list.sorted()
    }
    static func valid(_ ip:String) -> Bool {
        var v4 = in_addr()
        var v6 = in6_addr()
        return ip.withCString { ptr in inet_pton(AF_INET,ptr,&v4) == 1 || inet_pton(AF_INET6,ptr,&v6) == 1 }
    }
}
@MainActor
struct NetworkCard: View {
    private struct IPResult: Decodable { let ip:String }
    @State private var local:[String] = []
    @State private var address = ""
    @State private var loading = false
    @State private var refreshID: UUID?
    @State private var visible = false
    @Environment(\.scenePhase) private var phase
    var body: some View {
        VStack(alignment:.leading,spacing:12) {
            HStack {
                Label("IP mạng",systemImage:"network").font(.headline)
                Spacer()
                Button { reload() } label: { Image(systemName:"arrow.clockwise").frame(width:36,height:34) }
                    .accessibilityLabel("Cập nhật IP nội bộ")
                Button { visible.toggle() } label: {
                    Image(systemName:visible ? "eye.slash" : "eye").frame(width:36,height:34)
                }.accessibilityLabel("Hiện hoặc ẩn IP")
            }
            if local.isEmpty {
                Text("Chưa nhận được địa chỉ Wi-Fi hoặc di động.").hint()
            } else if visible {
                ForEach(local,id:\.self) { item in
                    Text(item).font(.system(.footnote,design:.monospaced)).textSelection(.enabled).privacySensitive()
                }
            } else {
                Text("IP nội bộ · Đang ẩn").hint()
            }
            Divider()
            HStack {
                Button("Xem IP công cộng") {
                    visible = true
                    loading = true
                    refreshID = UUID()
                }.font(.subheadline.bold()).disabled(loading)
                Spacer()
                if loading { ProgressView() }
            }
            if visible && !address.isEmpty {
                Text(address).font(.system(.footnote,design:.monospaced)).textSelection(.enabled).privacySensitive()
            }
            Text("Chỉ kết nối tới ipify khi bạn bấm xem IP công cộng. IP có thể thay đổi khi chuyển mạng.").hint()
        }.surface().onAppear { reload() }
        .onChange(of:phase) { value in
            if value == .active { reload() } else { visible = false }
        }
        .task(id:refreshID) {
            guard refreshID != nil else { return }
            do {
                let url = URL(string:"https://api64.ipify.org?format=json")!
                let request = URLRequest(url:url,cachePolicy:.reloadIgnoringLocalCacheData,timeoutInterval:10)
                let (data,response) = try await URLSession.shared.data(for:request)
                guard (response as? HTTPURLResponse)?.statusCode == 200, data.count < 512 else { throw URLError(.badServerResponse) }
                let ip = try JSONDecoder().decode(IPResult.self,from:data).ip
                guard InterfaceAddress.valid(ip) else { throw URLError(.cannotParseResponse) }
                try Task.checkCancellation()
                address = ip
            } catch {
                if !Task.isCancelled { address = "Chưa lấy được IP công cộng. Hãy thử lại." }
            }
            if !Task.isCancelled { loading = false }
        }
    }
    private func reload() {
        refreshID = nil
        loading = false
        address = ""
        local = InterfaceAddress.current()
    }
}
