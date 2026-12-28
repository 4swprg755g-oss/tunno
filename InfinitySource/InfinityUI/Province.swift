import SwiftUI
import Foundation

struct Province: Identifiable {
    var id: String { name }
    let name: String
    let capital: String
    let latitude: Double
    let longitude: Double

    init(_ name: String, _ capital: String, _ lat: Double, _ lon: Double) {
        self.name = name
        self.capital = capital
        self.latitude = lat
        self.longitude = lon
    }
    // One representative city per historical administrative area, before July 2025.
    static let all: [Province] = [
        Province("An Giang","Long Xuyên",10.386,105.436),
        Province("Bà Rịa – Vũng Tàu","Bà Rịa",10.496,107.168),
        Province("Bắc Giang","Bắc Giang",21.274,106.195),
        Province("Bắc Kạn","Bắc Kạn",22.148,105.834),
        Province("Bạc Liêu","Bạc Liêu",9.295,105.724),
        Province("Bắc Ninh","Bắc Ninh",21.186,106.076),
        Province("Bến Tre","Bến Tre",10.243,106.376),
        Province("Bình Định","Quy Nhơn",13.783,109.219),
        Province("Bình Dương","Thủ Dầu Một",10.980,106.652),
        Province("Bình Phước","Đồng Xoài",11.535,106.881),
        Province("Bình Thuận","Phan Thiết",10.933,108.099),
        Province("Cà Mau","Cà Mau",9.176,105.152),
        Province("Cần Thơ","Ninh Kiều",10.034,105.789),
        Province("Cao Bằng","Cao Bằng",22.666,106.258),
        Province("Đà Nẵng","Hải Châu",16.068,108.221),
        Province("Đắk Lắk","Buôn Ma Thuột",12.667,108.038),
        Province("Đắk Nông","Gia Nghĩa",12.005,107.690),
        Province("Điện Biên","Điện Biên Phủ",21.386,103.017),
        Province("Đồng Nai","Biên Hòa",10.951,106.824),
        Province("Đồng Tháp","Cao Lãnh",10.460,105.634),
        Province("Gia Lai","Pleiku",13.984,108.000),
        Province("Hà Giang","Hà Giang",22.823,104.984),
        Province("Hà Nam","Phủ Lý",20.545,105.913),
        Province("Hà Nội","Hoàn Kiếm",21.028,105.852),
        Province("Hà Tĩnh","Hà Tĩnh",18.343,105.906),
        Province("Hải Dương","Hải Dương",20.941,106.333),
        Province("Hải Phòng","Hồng Bàng",20.860,106.681),
        Province("Hậu Giang","Vị Thanh",9.784,105.470),
        Province("Hòa Bình","Hòa Bình",20.817,105.337),
        Province("Hưng Yên","Hưng Yên",20.646,106.051),
        Province("Khánh Hòa","Nha Trang",12.239,109.196),
        Province("Kiên Giang","Rạch Giá",10.012,105.080),
        Province("Kon Tum","Kon Tum",14.354,108.002),
        Province("Lai Châu","Lai Châu",22.394,103.458),
        Province("Lâm Đồng","Đà Lạt",11.941,108.438),
        Province("Lạng Sơn","Lạng Sơn",21.853,106.762),
        Province("Lào Cai","Lào Cai",22.486,103.970),
        Province("Long An","Tân An",10.536,106.414),
        Province("Nam Định","Nam Định",20.420,106.169),
        Province("Nghệ An","Vinh",18.674,105.693),
        Province("Ninh Bình","Ninh Bình",20.254,105.975),
        Province("Ninh Thuận","Phan Rang – Tháp Chàm",11.564,108.988),
        Province("Phú Thọ","Việt Trì",21.323,105.402),
        Province("Phú Yên","Tuy Hòa",13.089,109.307),
        Province("Quảng Bình","Đồng Hới",17.468,106.623),
        Province("Quảng Nam","Tam Kỳ",15.574,108.474),
        Province("Quảng Ngãi","Quảng Ngãi",15.121,108.805),
        Province("Quảng Ninh","Hạ Long",20.952,107.081),
        Province("Quảng Trị","Đông Hà",16.817,107.100),
        Province("Sóc Trăng","Sóc Trăng",9.603,105.974),
        Province("Sơn La","Sơn La",21.327,103.915),
        Province("Tây Ninh","Tây Ninh",11.312,106.098),
        Province("Thái Bình","Thái Bình",20.446,106.336),
        Province("Thái Nguyên","Thái Nguyên",21.594,105.848),
        Province("Thanh Hóa","Thanh Hóa",19.807,105.776),
        Province("TP. Hồ Chí Minh","Quận 1",10.776,106.701),
        Province("Huế","Thừa Thiên Huế",16.464,107.590),
        Province("Tiền Giang","Mỹ Tho",10.361,106.360),
        Province("Trà Vinh","Trà Vinh",9.935,106.345),
        Province("Tuyên Quang","Tuyên Quang",21.824,105.215),
        Province("Vĩnh Long","Vĩnh Long",10.254,105.972),
        Province("Vĩnh Phúc","Vĩnh Yên",21.308,105.605),
        Province("Yên Bái","Yên Bái",21.705,104.873)
    ]
    static func clean(_ s: String) -> String {
        s.folding(options:[.caseInsensitive,.diacriticInsensitive],locale:Locale(identifier:"en_US"))
            .lowercased().replacingOccurrences(of:"đ",with:"d").filter { $0.isLetter || $0.isNumber }
    }
    func matches(_ query:String) -> Bool {
        let q = Province.clean(query)
        if q.isEmpty { return true }
        return [name,capital,aliases].contains { Province.clean($0).contains(q) }
    }
    private var aliases: String {
        if name == "TP. Hồ Chí Minh" { return "TPHCM Sai Gon HCM" }
        if name == "Hà Nội" { return "HN" }
        return ""
    }
    static func resolve(_ name:String) -> Province? {
        let key = clean(name)
        return all.first { clean($0.name) == key || clean($0.capital) == key }
            ?? (["hcm","tphcm","hochiminh","saigon"].contains(key) ? all.first { $0.name == "TP. Hồ Chí Minh" } : nil)
    }
}
struct ProvincePicker: View {
    let selection:String
    let choose:(String)->Void
    @Environment(\.dismiss) private var dismiss
    @State private var query = ""
    var body: some View {
        NavigationStack {
            List {
                Section {
                    ForEach(Province.all.filter { $0.matches(query) }) { place in
                        Button {
                            choose(place.name)
                            dismiss()
                        } label: {
                            HStack {
                                VStack(alignment:.leading,spacing:3) {
                                    Text(place.name).font(.body.weight(.medium)).foregroundColor(.primary)
                                    if place.name != place.capital { Text(place.capital).hint() }
                                }
                                Spacer()
                                if selection == place.name { Image(systemName:"checkmark.circle.fill") }
                            }.contentShape(Rectangle())
                        }
                    }
                } header: { Text("63 tỉnh, thành trước tháng 7/2025") }
            }
            .searchable(text:$query,prompt:"Tên tỉnh hoặc thành phố")
            .navigationTitle("Chọn địa phương").navigationBarTitleDisplayMode(.inline)
            .toolbar { ToolbarItem(placement:.cancellationAction) { Button("Đóng") { dismiss() } } }
        }
    }
}
