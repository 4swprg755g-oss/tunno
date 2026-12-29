import SwiftUI

extension CustomAvatarProfile {
    static var start: CustomAvatarProfile {
        let original: [Float] = [0,0,0,0,0,0,1,1,1,1]
        return CustomAvatarProfile(name:AvatarPreset.headGroup.title,posX:original[0],posY:original[1],posZ:original[2],
              scaleX:original[7],scaleY:original[8],scaleZ:original[9],
              atena:false,handPillar:false,armLength:1.85,armThickness:1.45,bodyMultiplier:1,hitboxMultiplier:1,
              presetID:AvatarPreset.headGroup.rawValue,useAvatarHead:false)
    }
    var preset: AvatarPreset { AvatarPreset(rawValue:presetID ?? -1) ?? .aimR8 }
    var supported: Bool { presetID.flatMap { AvatarPreset(rawValue:$0) } != nil }
    mutating func choose(_ new: AvatarPreset) {
        name = new.title
        presetID = new.id
        let pos: [Float]
        switch new {
        case .headGroup, .diTat, .chestPose: pos = [0,0,0]
        case .aimDrag: pos = AvatarNumbers.drag
        case .aimR8: pos = AvatarNumbers.r8
        case .aimHead: pos = AvatarNumbers.aimHead[0]
        }
        posX = pos[0]; posY = pos[1]; posZ = pos[2]
        editedPositionAxes = nil
        dragY = nil
        dragValues = nil
        r8Edits = nil
        linkR8 = new == .aimHead ? true : nil
        headRows = nil
        headPose = new == .chestPose ? ["drop":19,"front":12,"shift":0] : nil
        magicNeck = nil
        useAvatarHead = false
    }
    // Older profiles stored [male X, female X, female Z, scale].
    // Use X, Y, Z, scale throughout the editor and writer. Keep reading old codes.
    var sharedDrag: [Float] {
        get {
            guard let previous = dragValues, previous.count == 4 else { return AvatarNumbers.drag }
            let femaleOnly = previous[0] == AvatarNumbers.drag[0] && previous[1] != -0.23
            return [femaleOnly ? previous[1] : previous[0],dragY ?? AvatarNumbers.drag[1],previous[2],previous[3]]
        }
        set {
            guard newValue.count == 4 else { return }
            dragValues = [newValue[0],newValue[0],newValue[2],newValue[3]]
            dragY = newValue[1]
        }
    }
    var synchronizedProfile: Self {
        var copy = self
        if preset == .aimDrag && safeToImport { copy.sharedDrag = sharedDrag }
        return copy
    }

    var activeTransform: [Float] {
        switch preset {
        case .aimHead: return headValues(0)
        case .aimR8:
            var values = linkR8 == true ? AvatarNumbers.r8Linked : AvatarNumbers.r8
            for (i,v) in r8Edits ?? [:] where values.indices.contains(i) { values[i] = v }
            return values
        case .aimDrag:
            let d = sharedDrag
            return [d[0],d[1],d[2],0,0,0,1,d[3],d[3],1]
        case .headGroup, .diTat, .chestPose: return [posX,posY,posZ,0,0,0,1,1,1,1]
        }
    }
    static let groupLimits:[Float] = [80,45,55]
    var groupMove:[String:Float] {
        if preset != .headGroup {
            return (headPose ?? [:]).filter { $0.key != "pitch" }.mapValues { $0/100 }
        }
        var values:[String:Float] = [:]
        for index in editedPositionAxes ?? [] where (0...2).contains(index) {
            values[["drop","front","shift"][index]] = activeTransform[index]/100
        }
        return values
    }
    mutating func edit(_ index:Int, _ value:Float) {
        if preset == .headGroup {
            guard (0...2).contains(index), value.isFinite, abs(value) <= Self.groupLimits[index] else { return }
        } else {
            guard (0..<10).contains(index), value.isFinite, abs(value) <= 10 else { return }
        }
        if index >= 7 && value == 0 { return }
        if index >= 3 && !preset.isSlot && !(preset == .aimDrag && index == 7 && value > 0) { return }
        var t = activeTransform
        t[index] = value
        if index < 3 {
            let axes = editedPositionAxes ?? []
            if !axes.contains(index) { editedPositionAxes = (axes + [index]).sorted() }
            posX = t[0]; posY = t[1]; posZ = t[2]
        }
        switch preset {
        case .aimDrag:
            sharedDrag = [t[0],t[1],t[2],t[7]]
        case .aimR8, .aimHead:
            var values = r8Edits ?? [:]
            values[index] = value
            r8Edits = values
        case .diTat, .headGroup, .chestPose: break
        }
    }
    mutating func useR8Reference() {
        choose(.aimR8)
        linkR8 = true
        for (i,v) in AvatarNumbers.r8Linked.enumerated() { edit(i,v) }
        editedPositionAxes = nil
    }
    mutating func selectPreset(_ next:AvatarPreset, keepPosition:Bool) {
        let old = activeTransform
        var common = keepPosition ? headPose ?? [:] : [:]
        if keepPosition && preset == .headGroup {
            for (key,value) in groupMove { common[key] = value*100 }
        }
        let transferringSlot = (preset == .aimDrag || preset == .aimR8) && (next == .aimDrag || next == .aimR8)
        let axes = keepPosition && transferringSlot ? (editedPositionAxes ?? []) : []
        if next == .aimR8 { useR8Reference() } else { choose(next) }
        for i in axes where (0...2).contains(i) { edit(i,old[i]) }
        if next == .headGroup {
            for (i,k) in ["drop","front","shift"].enumerated() {
                if let value = common.removeValue(forKey:k) { edit(i,value) }
            }
        }
        if !common.isEmpty { headPose = common }
    }
    var avatarRequest: [String:Any] {
        var dims = dimensions ?? [:]
        if dims["size"] == nil && bodyMultiplier != 1 { dims["size"] = bodyMultiplier }
        if let old = neckScale, old != 1 && dims["neck"] == nil { dims["neck"] = old }
        let fraction: Float = preset == .chestPose ? (magicNeck ?? 100) / 100 : (preset == .diTat ? 1 : 0.5)
        var message: [String:Any] = ["op":"prepareAvatar","keep":true,"groupMove":groupMove,
            "dimensions":dims,"columns":resolvedColumns,"magic":preset == .chestPose,"neckShare":fraction]
        if let pitch = headPose?["pitch"] { message["pitch"] = pitch }
        return message
    }
    var safeToImport: Bool {
        if let fraction = magicNeck, preset != .chestPose || !fraction.isFinite || !(0...100).contains(fraction) { return false }
        if let y = dragY, !y.isFinite || abs(y) > 10 { return false }
        if let axes = editedPositionAxes, axes.count > 3 || Set(axes).count != axes.count || !axes.allSatisfy({ (0...2).contains($0) }) { return false }
        if let d = dragValues, !AvatarNumbers.valid(d,count:4) || d[3] <= 0 { return false }
        guard supported, linkR8 != true || preset.isSlot else { return false }
        if let rows = headRows, preset != .aimHead || !AvatarNumbers.validHeadRows(rows) { return false }
        if preset == .aimHead && (linkR8 != true || !AvatarNumbers.validHeadRows([headValues(0),headValues(1)])) { return false }
        let bounds: [String:Float] = ["drop":80,"front":45,"shift":55,"pitch":85]
        for (key,v) in headPose ?? [:] {
            guard let maxValue = bounds[key], v.isFinite, abs(v) <= maxValue else { return false }
        }
        if preset == .headGroup && (0...2).contains(where: { abs(activeTransform[$0]) > Self.groupLimits[$0] }) { return false }
        if let edits = r8Edits {
            guard preset.isSlot, edits.count <= 10,
                  edits.allSatisfy({ (0..<10).contains($0.key) && $0.value.isFinite && abs($0.value) <= 10 && ($0.key < 7 || $0.value != 0) }),
                  !(3...6).allSatisfy({ edits[$0] == 0 }) else { return false }
        }
        let primary = [posX,posY,posZ,scaleX,scaleY,scaleZ,armLength,armThickness,bodyMultiplier,hitboxMultiplier]
        let extra = [chestPosX,chestPosY,chestScaleX,chestScaleY,chestScaleZ,hipsScale,headShiftVertical,headShiftHorizontal,headShiftDepth,neckScale,legScale]
        let validColumns: Set<String> = ["Lpole","Rpole","LlegPole","RlegPole","LshoulderPole","RshoulderPole"]
        let validDimensions: Set<String> = ["head","wide","depth","size","stature","breadth","bodyDepth","height","chest","thick","neck","neckW"]
        guard resolvedColumns.keys.allSatisfy({ validColumns.contains($0) }),
              (dimensions ?? [:]).allSatisfy({ validDimensions.contains($0.key) && $0.value.isFinite && $0.value >= 0.1 && $0.value <= 10 })
        else { return false }
        return name.utf8.count <= 512 && (primary + extra.compactMap { $0 }).allSatisfy { $0.isFinite && abs($0) <= 100 }
    }
}
@MainActor
struct AvatarPage: View {
    @ObservedObject var session: FormaSession
    @ObservedObject var store: StorageManager
    @Binding var draft: CustomAvatarProfile
    let load: () -> Void
    let importAvatar: () -> Void
    let link: () -> Void
    let goBody: () -> Void
    @State private var saving = false
    @State private var title = ""
    @State private var result: PatchResult?
    @State private var current: FormaFrame?
    @State private var options = StageSettings()
    @State private var gender = "M"
    @State private var showSource = false
    @State private var previewError = ""
    @State private var pending = false
    @State private var collapse = false
    @State private var bakeToMesh = false
    private var swap:Bool { draft.preset == .diTat }
    private var attachment: Bool { draft.preset.isSlot || draft.preset == .aimDrag }

    @AppStorage("Infinity.avatar.keepPosition") private var keepPosition = true
    private var previewID:String {
        return "\(session.opened)-\(session.editRevision)-\(gender)-\(showSource)-\(collapse)-" + draft.fingerprint.base64EncodedString()
    }
    var body:some View {
        GeometryReader { bounds in
            VStack(spacing:0) {
                if session.source != nil {
                    preview
                        .frame(height:collapse ? 44 : min(bounds.size.height * 0.35,300))
                    Divider()
                }
                controls
            }
        }
        .task(id:previewID) {
            guard session.source != nil, !collapse else { current = nil; return }
            result = nil
            pending = true
            try? await Task.sleep(nanoseconds:95_000_000)
            guard !Task.isCancelled else { return }
            defer { pending = false }
            do {
                let data:Data
                if showSource { data = try session.asset() }
                else { data = try makePatch().outputData }
                let resolved = try session.snapshot(data,sex:gender)
                if current?.spread != resolved.spread { options.issue("fit") }
                current = resolved
                previewError = ""
            } catch {
                current = nil
                previewError = error.localizedDescription
            }
        }
    }
    private var preview:some View {
        VStack(spacing:0) {
            HStack(spacing:9) {
                Picker("Xem trước nhân vật",selection:$gender) {
                    Text("Nam").tag("M")
                    Text("Nữ").tag("F")
                }.pickerStyle(.segmented).frame(maxWidth:136)
                Spacer(minLength:2)
                Button { showSource.toggle() } label: {
                    Label(showSource ? "Theo tệp" : "Xem trước",systemImage:showSource ? "doc" : "eye")
                        .font(.caption.bold()).lineLimit(1).minimumScaleFactor(0.8)
                }.buttonStyle(.bordered)
                Button { collapse.toggle() } label: {
                    Image(systemName:collapse ? "chevron.down" : "chevron.up").frame(width:30,height:38)
                }.accessibilityLabel(collapse ? "Mở mô hình" : "Thu gọn")
            }.padding(.horizontal,14).frame(height:44)
            if !collapse {
                ZStack {
                    RadialGradient(colors:[Color(red:0.1,green:0.2,blue:0.26),Ink.canvas],center:.center,startRadius:5,endRadius:223)
                    if let frame = current {
                        FormaStage(gender:gender,frame:frame,options:options) { _,_ in }
                            .id(gender)
                        VStack {
                            HStack {
                                Text(frame.spread ? "DANG TAY" : "TƯ THẾ ĐỨNG")
                                    .font(.caption2.monospaced().bold()).foregroundColor(.mint)
                                Spacer()
                                if pending { ProgressView().controlSize(.small) }
                            }
                            Spacer()
                            HStack(spacing:10) {
                                ForEach(["front","side","back"],id:\.self) { cmd in
                                    Button(cmd == "front" ? "Trước" : cmd == "side" ? "Bên" : "Sau") { options.issue(cmd) }
                                }
                                Spacer()
                                Button { options.rotate.toggle() } label: { Image(systemName:options.rotate ? "pause.fill" : "rotate.3d") }
                                Button { options.issue("fit") } label: { Image(systemName:"viewfinder") }
                            }.font(.caption.bold()).buttonStyle(.bordered)
                        }.padding(.horizontal,13).padding(.vertical,7)
                    } else if previewError.isEmpty { ProgressView() }
                    else { Text(previewError).font(.caption).foregroundColor(.orange).padding() }
                }
            }
        }.background(Ink.canvas)
    }
    private func makePatch() throws -> PatchResult {
        let name = session.state?.filename ?? "assetindexer"
        guard draft.safeToImport else { throw AvatarNumbers.Issue("Kiểm tra thông số, tỉ lệ và góc xoay của mẫu.") }
        let base = try session.prepareAvatar(draft,keep:true)
        switch draft.preset {
        case .headGroup, .chestPose:
            guard let original = session.source else { throw AvatarNumbers.Issue("Nạp tệp trước khi chỉnh.") }
            let report = try session.audit(base,preserveHead:false)
            let caption = draft.preset == .chestPose ? "Gắn đầu vào thân trên · Cổ đi theo "+String(draft.magicNeck ?? 100)+"%" : report
            return try AvatarNumbers.makeResult(base,name:name,original:original,summary:caption)
        case .aimDrag:
            let drag = try session.dragPatch(base,name:name,values:draft.sharedDrag,action:"dragLocal")
            return try session.alignHead(drag,key:3941857333)
        case .aimR8, .aimHead:
            let linked = draft.linkR8 == true
            let data = linked ? try session.dragPatch(base,name:name,values:AvatarNumbers.drag,action:"linkR8").outputData : base
            let patch = try AvatarNumbers.applyR8(draft,to:data,name:name)
            if linked {
                // An unmodified AIMHEAD preset must preserve every Float32 B bit.
                if draft.preset == .aimHead {
                    let changesHead = !draft.groupMove.isEmpty || draft.headPose?["pitch"] != nil ||
                        ["neck","neckW","head","wide","depth"].contains { draft.dimensions?[$0] != nil }
                    if !changesHead { return patch }
                }
                return try session.alignHead(patch,key:3097930275,label:draft.preset == .aimHead ? "AIMHEAD" : "AIM R8")
            }
            return patch
        case .diTat: return try AvatarNumbers.exchange(draft,to:base,name:name)
        }
    }
    private var controls: some View {
        ScrollView(showsIndicators:false) {
            VStack(alignment:.leading,spacing:16) {
                HStack {
                    PageTitle("Avatar","person.crop.square")
                    Spacer()
                    Button("Nhập mã",action:link)
                    Button("Lưu mẫu") { title = draft.name; saving = true }
                }.font(.subheadline.bold())
                FileBadge(name:session.state?.filename ?? "",load:load)
                HStack(spacing:10) {
                    Button(action:importAvatar) { Label("Nạp từ Tệp",systemImage:"doc.badge.plus") }
                    Spacer()
                    Button { showSource.toggle() } label: { Label(showSource ? "Xem chỉnh sửa" : "So với nguồn",systemImage:"square.on.square") }
                }.buttonStyle(.bordered).font(.subheadline.weight(.semibold))
                SharedPresetEditor(draft:$draft,groupPosition:session.state?.avatarGroupPosition,sourcePosition:session.state?.avatarHeadPosition,pair:session.r8Pair,keepPosition:$keepPosition)
                    .id(draft.preset.id)
                if let checks = session.state?.fileChecks, !checks.isEmpty {
                    DisclosureGroup {
                        VStack(alignment:.leading,spacing:10) {
                            ForEach(checks,id:\.self) { line in Text(line).font(.subheadline).textSelection(.enabled) }
                            Text("Đây là dữ liệu lúc nạp. Các dấu hiệu trên chưa xác định được nguyên nhân mất đồng đội. Kiểm tra này chỉ đọc tệp.").hint()
                        }.frame(maxWidth:.infinity,alignment:.leading).padding(.top,10)
                    } label: { Label("Kiểm tra tệp nguồn",systemImage:"doc.text.magnifyingglass") }
                    .surface()
                }
                DisclosureGroup("Kích thước đầu") {
                    VStack(spacing:12) {
                        slider("Dài",dimension("head"),0.2...4,0.05)
                        slider("Rộng",dimension("wide"),0.2...4,0.05)
                        slider("Sâu",dimension("depth"),0.2...4,0.05)
                        Button("Theo tệp") {
                            draft.dimensions?.removeValue(forKey:"head")
                            draft.dimensions?.removeValue(forKey:"wide")
                            draft.dimensions?.removeValue(forKey:"depth")
                        }
                    }.padding(.top,10)
                }.surface()
                advanced
                outputSettings
                Button(action:process) {
                    Label("Tạo tệp " + (draft.preset.title.components(separatedBy:" · ").last ?? "Avatar"),systemImage:"wand.and.stars")
                }.buttonStyle(AccentButton()).disabled(session.source == nil || (draft.preset.isSlot && session.r8Pair == nil))
                if let patch = result { resultPanel(patch) }
                if !store.customProfiles.isEmpty {
                    DisclosureGroup("Mẫu đã lưu") { saved.padding(.top,10) }
                }
            }.padding(16)
        }
        .onChange(of:draft.fingerprint) { _ in result = nil; showSource = false }
        .onChange(of:session.editRevision) { _ in result = nil; showSource = false }
        .onChange(of:session.opened) { _ in result = nil; showSource = false }
        .sheet(isPresented:$saving) { saveForm }
    }

    private var outputSettings: some View {
        VStack(alignment:.leading,spacing:10) {
            Label("Cách ghi đầu và cơ thể",systemImage:"square.3.layers.3d").font(.headline)
            Picker("Cách ghi", selection:$bakeToMesh) {
                Text("Xương").tag(false)
                Text("Lưới").tag(true)
            }.pickerStyle(.segmented)
            Text(bakeToMesh
                 ? "Ghi biến đổi vào ma trận lưới. Giữ bản Xương để sửa tiếp, vì các thanh có thể hiện số gốc khi nạp lại bản Lưới."
                 : "Giữ thông số xương để nạp lại và chỉnh tiếp. Nếu tư thế bị hoạt ảnh ghi đè, thử xuất bản Lưới.").hint()
        }.surface()
    }
    private var advanced: some View {
        DisclosureGroup("Chỉnh cơ thể cho Nam và Nữ") {
            VStack(alignment:.leading,spacing:14) {
                columns
                proportions
                if attachment {
                    Text("Mô hình chỉ minh họa cơ thể. Các giá trị điểm gắn được kiểm tra trực tiếp trên tệp xuất.").hint()
                }
            }.padding(.top,12)
        }.font(.subheadline).padding(.horizontal,4)
    }

    private var saved: some View {
        VStack(alignment:.leading,spacing:10) {
            ForEach(store.customProfiles) { profile in
                HStack {
                    Button { draft = profile } label: { Text(profile.name).lineLimit(2).foregroundColor(.white) }
                    Spacer()
                    Menu {
                        Button("Dùng mẫu") { draft = profile }
                        Button("Sao chép mã") { UIPasteboard.general.string = profile.exportShareCode() }
                        Button("Xóa mẫu",role:.destructive) {
                            if let i = store.customProfiles.firstIndex(where: { $0.id == profile.id }) {
                                store.deleteProfile(at:IndexSet(integer:i))
                            }
                        }
                    } label: { Image(systemName:"ellipsis.circle").frame(width:36,height:36) }
                }.font(.subheadline)
            }
        }.surface()
    }
    private func dimension(_ key:String) -> Binding<Float> {
        Binding(get:{
            if let value = draft.dimensions?[key] { return value }
            if key == "neck", let old = draft.neckScale, old != 1 { return old }
            if key == "size" && draft.bodyMultiplier != 1 { return draft.bodyMultiplier }
            return session.state?.avatarDimensions[key] ?? 1
        }, set:{ value in
            var fields = draft.dimensions ?? [:]
            fields[key] = value
            draft.dimensions = fields
        })
    }
    private var proportions: some View {
        VStack(alignment:.leading,spacing:13) {
            HStack {
                Text("Cổ và toàn thân").font(.headline)
                Spacer()
                Button("Theo tệp") {
                    draft.dimensions = draft.dimensions?.filter { ["head","wide","depth"].contains($0.key) }
                    draft.neckScale = 1
                    draft.bodyMultiplier = 1
                }.font(.caption.bold())
            }
            slider("Chiều dài cổ",dimension("neck"),0.2...4,0.05)
            slider("Độ dày cổ",dimension("neckW"),0.2...4,0.05)
            slider("Kích cỡ toàn thân",dimension("size"),0.2...4,0.05)
            slider("Chiều cao",dimension("stature"),0.2...4,0.05)
            slider("Chiều rộng",dimension("breadth"),0.2...4,0.05)
            slider("Chiều sâu",dimension("bodyDepth"),0.2...4,0.05)
            DisclosureGroup("Thân trên") {
                VStack(spacing:12) {
                    slider("Dài thân",dimension("height"),0.2...4,0.05)
                    slider("Rộng thân",dimension("chest"),0.2...4,0.05)
                    slider("Dày thân",dimension("thick"),0.2...4,0.05)
                }.padding(.top,10)
            }
            Text("Thanh chưa chỉnh hiển thị mẫu đang chọn trong Cơ thể. Kéo để áp dụng cho cả Nam và Nữ. Bấm Theo tệp để bỏ các thay đổi này.").hint()
        }.surface()
    }
    private func column(_ label:String,_ key:String) -> some View {
        let initial = session.state?.avatarColumns[key] ?? 0
        let mixed = initial == -1 && draft.resolvedColumns[key] == nil
        let binding = Binding<Bool>(get:{
            draft.resolvedColumns[key] ?? (initial == 1)
        }, set:{ flag in
            var changes = draft.resolvedColumns
            changes[key] = flag
            draft.handPillar = false
            draft.columns = changes
        })
        return VStack(alignment:.leading,spacing:3) {
            Toggle(label,isOn:binding)
                .accessibilityLabel(label + " " + (key.hasPrefix("L") ? "trái" : "phải"))
            if mixed { Text("Nam và Nữ khác nhau").font(.caption2).foregroundColor(.orange) }
        }.frame(maxWidth:.infinity)
    }
    private func pair(_ name:String,_ key:String) -> some View {
        HStack(spacing:14) {
            column(name,"L" + key)
            Divider().frame(height:28)
            column(name,"R" + key)
        }
    }
    private var columns: some View {
        VStack(alignment:.leading,spacing:15) {
            HStack {
                Label("Cột tay, chân và vai",systemImage:"figure.stand").font(.headline)
                Spacer()
                Button("Theo tệp") { draft.columns = nil; draft.handPillar = false }.font(.caption.bold())
            }
            HStack {
                Text("TRÁI").frame(maxWidth:.infinity,alignment:.leading)
                Text("PHẢI").frame(maxWidth:.infinity,alignment:.leading)
            }.font(.caption.bold()).foregroundColor(.accentColor)
            pair("Tay","pole")
            Divider()
            pair("Chân","legPole")
            Divider()
            pair("Vai","shoulderPole")
            Button("Tắt cả 6 cột") {
                draft.handPillar = false
                draft.columns = ["Lpole":false,"Rpole":false,"LlegPole":false,"RlegPole":false,
                                 "LshoulderPole":false,"RshoulderPole":false]
            }.buttonStyle(AccentButton(filled:false))
            Text("Dùng cùng thông số cột với Cơ thể. Bên chưa chỉnh giữ nguyên.").hint()
        }.font(.subheadline).surface()
    }
    private func slider(_ title:String, _ value:Binding<Float>, _ range:ClosedRange<Float>, _ step:Float) -> some View {
        PresetNumber(title:title,value:value,range:range,step:step)
    }
    private var saveForm: some View {
        NavigationView {
            Form {
                TextField("Tên mẫu",text:$title)
                Button("Lưu cấu hình") {
                    guard draft.safeToImport else { return }
                    var saved = draft
                    saved.name = String(title.trimmingCharacters(in:.whitespacesAndNewlines).prefix(65))
                    saved.id = UUID()
                    store.saveProfile(saved)
                    saving = false
                }.disabled(!draft.safeToImport || title.trimmingCharacters(in:.whitespacesAndNewlines).isEmpty)
            }.navigationTitle("Lưu mẫu").navigationBarTitleDisplayMode(.inline)
                .toolbar { ToolbarItem(placement:.cancellationAction){ Button("Hủy"){ saving = false } } }
        }.navigationViewStyle(.stack)
    }
    private func process() {
        do {
            guard let source = session.source else { return }
            let candidate = try makePatch()
            let detail = try session.audit(candidate.outputData,preserveHead:false)
            let summary = draft.preset == .headGroup ? detail : candidate.summary + "\n" + detail
            let patch = try AvatarNumbers.makeResult(candidate.outputData,name:candidate.fileName,original:source,
                summary:summary,changes:candidate.changes)
            guard patch.outputData.count == source.count else { throw AvatarNumbers.Issue("Kích thước tệp không khớp.") }
            _ = try session.snapshot(patch.outputData,sex:gender)
            let logical = patch.outputData
            let translated = bakeToMesh ? try session.surfaceOutput(logical) : nil
            let bytes = translated?.bytes ?? logical
            let baked = logical != bytes
            let count = zip(bytes,source).reduce(0) { $0 + ($1.0 == $1.1 ? 0 : 1) }
            var report = count == 0 ? "Bản sao giống tệp đã nạp." : "Đã kiểm tra \(count) byte khác bản nạp."
            if let mesh = translated {
                report += baked ? "\nBản Lưới · Đã đối chiếu ma trận\n" + mesh.report + "\nThông số trước khi chuyển sang lưới" : "\nChưa có biến đổi cần chuyển sang lưới. Giữ dữ liệu xương."
            } else { report += "\nBản Xương" }
            result = patch
            session.output = FormaOutput(name:patch.fileName,bytes:bytes,isModel:false,
                headReadback:report+"\n"+patch.summary,editable:baked ? logical : nil,localOnly:true)
        } catch { session.notice = error.localizedDescription }
    }
    private func resultPanel(_ patch:PatchResult) -> some View {
        VStack(alignment:.leading,spacing:12) {
            Text(patch.summary).font(.subheadline)
            Button("Chỉnh tiếp bản Xương trong Cơ thể") {
                let revision = session.opened
                session.adopt(patch.outputData,name:patch.fileName)
                if revision != session.opened { draft = .start; goBody() }
            }
                .buttonStyle(AccentButton(filled:false))
            if !patch.changes.isEmpty {
                DisclosureGroup(attachment ? "Chi tiết điểm gắn" : "Chi tiết thay đổi") {
                    ForEach(patch.changes) { row in
                        Text(row.field + " · " + row.beforeVal + " → " + row.afterVal).hint()
                    }
                }
            }
        }.surface()
    }
}
extension CustomAvatarProfile {
    var fingerprint: Data {
        let encoder = JSONEncoder()
        encoder.outputFormatting = .sortedKeys
        return (try? encoder.encode(self)) ?? Data()
    }
}

@MainActor
private struct SharedPresetEditor: View {
    @Binding var draft: CustomAvatarProfile
    let groupPosition: [Float]?
    let sourcePosition: [Float]?
    let pair: AvatarNumbers.Pair?
    @Binding var keepPosition: Bool

    private var group: Bool { draft.preset == .headGroup }
    private var chooser: some View {
        Menu {
            ForEach([AvatarPreset.headGroup, .diTat, .aimDrag, .aimR8, .aimHead, .chestPose]) { item in
                Button {
                    if item != draft.preset { draft.selectPreset(item,keepPosition:keepPosition) }
                } label: {
                    if item == draft.preset { Label(item.title,systemImage:"checkmark") }
                    else { Text(item.title) }
                }
            }
        } label: {
            HStack(spacing:10) {
                Image(systemName:"slider.horizontal.3").foregroundColor(Color.accentColor)
                VStack(alignment:.leading,spacing:3) {
                    Text("CHỌN MẪU").font(.caption2.bold()).foregroundColor(Ink.muted)
                    Text(draft.preset.title).font(.headline).foregroundColor(.primary)
                }
                Spacer()
                Image(systemName:"chevron.up.chevron.down").font(.subheadline.bold())
            }
            .padding(12).frame(maxWidth:.infinity)
            .background(Color.accentColor.opacity(0.09),in:RoundedRectangle(cornerRadius:14))
        }
    }
    private func poseBinding(_ index:Int) -> Binding<Float> {
        if group && index < 3 { return binding(index) }
        let key = ["drop","front","shift","pitch"][index]
        return Binding(get:{
            if let v = draft.headPose?[key] { return v }
            if let source = groupPosition,source.indices.contains(index) { return source[index] }
            return 0
        },set:{ value in
            var next = draft.headPose ?? [:]
            next[key] = value
            draft.headPose = next
        })
    }
    private func placement(_ label:String, _ drop:Float, _ front:Float) -> some View {
        Button {
            poseBinding(0).wrappedValue = drop
            poseBinding(1).wrappedValue = front
            poseBinding(2).wrappedValue = 0
            if drop == 0 { poseBinding(3).wrappedValue = 0 }
        } label: { Text(label).font(.caption.bold()).frame(maxWidth:.infinity).padding(.vertical,4) }
        .buttonStyle(.bordered)
    }
    private var poseFields:some View {
        VStack(alignment:.leading,spacing:12) {
            HStack {
                Text("Đầu và cổ").font(.headline)
                Spacer()
                Button("Theo tệp") {
                    draft.headPose = nil
                    if group { draft.editedPositionAxes = nil; draft.posX = 0; draft.posY = 0; draft.posZ = 0 }
                }.font(.caption.bold())
            }
            HStack(spacing:6) {
                placement("Gốc",0,0)
                placement("Ngực",19,12)
                placement("Bụng",30,10)
                placement("Hông",40,10)
            }
            PresetNumber(title:"Hạ đầu và cổ (%)",value:poseBinding(0),range:-80...80,step:0.1,adjustment:1)
            PresetNumber(title:"Trái (+) / phải (−) (%)",value:poseBinding(2),range:-55...55,step:0.1,adjustment:1)
            PresetNumber(title:"Trước (+) / sau (−) (%)",value:poseBinding(1),range:-45...45,step:0.1,adjustment:1)
            PresetNumber(title:"Cúi (+) / ngả đầu (−) · °",value:poseBinding(3),range:-85...85,step:0.5,adjustment:5)
            Text("Theo tệp giữ tư thế ban đầu của mỗi nhân vật. Mắt, tóc hoặc phụ kiện ở tệp khác có thể không đi theo. Mô hình không xác nhận vị trí trúng đạn.").hint()
        }
    }
    private var magic: Bool { draft.preset == .chestPose }
    private var drag: Bool { draft.preset == .aimDrag }
    private var aimHead: Bool { draft.preset == .aimHead }
    private var r8: Bool { draft.preset.isSlot }
    private var swap: Bool { draft.preset == .diTat }
    private var available: Bool { !r8 || pair != nil }

    private func binding(_ index:Int) -> Binding<Float> {
        Binding(get: {
            if aimHead { return draft.headValues(0)[index] }
            if r8 {
                return draft.r8Edits?[index] ?? pair?.male.values[index] ?? AvatarNumbers.r8[index]
            }
            if group && !(draft.editedPositionAxes ?? []).contains(index),
               let source = groupPosition, source.indices.contains(index) { return source[index] }
            if swap && !(draft.editedPositionAxes ?? []).contains(index),
               let source = sourcePosition, source.indices.contains(index) { return source[index] }
            return draft.activeTransform[index]
        }, set: { value in draft.edit(index,value) })
    }
    private func field(_ index:Int, _ title:String) -> some View {
        let scale = index >= 7
        let bounds:ClosedRange<Float> = scale ? (drag ? 0.01...5 : -5...5) : (index < 3 ? -1...1 : -5...5)
        let unit:Float = index == 0 ? 0.025 : (scale ? 0.05 : 0.01)
        return PresetNumber(title:title,value:binding(index),range:bounds,
                            step:scale ? 0.01 : 0.001,nonZero:scale,adjustment:unit)
    }
    private var status: some View {
        HStack(spacing:9) {
            Image(systemName:available ? "link" : "exclamationmark.triangle")
            Text(available ? "Đồng bộ Nam và Nữ" : "Chưa đủ hai điểm gắn").font(.subheadline.bold())
            Spacer(minLength:2)
            Button(aimHead ? "Đặt lại mẫu" : ((r8 || group) ? "Theo tệp" : "Mặc định")) {
                let current = draft.preset
                let pose = draft.headPose
                let imported = draft.headRows
                draft.choose(current)
                if current == .aimHead { draft.headRows = imported }
                if current != .headGroup && current != .chestPose { draft.headPose = pose }
            }.font(.caption.bold()).padding(.vertical,7)
        }.foregroundColor(available ? Color.accentColor : Color.orange)
    }
    @ViewBuilder private var descriptionPanel: some View {
        if aimHead {
            Label("AIMHEAD · 20 Float32",systemImage:"person.2.fill").font(.subheadline.bold())
            Text(draft.headRows == nil ? "Mẫu Infinity-Bones tích hợp" : "Đã đọc mẫu CSV bên ngoài").hint()
            if pair == nil {
                Text("Cần nạp assetindexer có đủ hai điểm gắn tay trái.").foregroundColor(.orange)
            } else {
                Text("Giữ tỉ lệ riêng của từng bộ khung. Mỗi thanh hiển thị số của Nam. Chỉ trục bạn chỉnh sẽ dùng chung cho cả hai.").hint()
                Text("Nam × "+String(draft.headValues(0)[7])+"   ·   Nữ × "+String(draft.headValues(1)[7])).font(.caption.monospacedDigit())
            }
        } else if r8 {
            if let found = pair {
                HStack {
                    VStack(alignment:.leading,spacing:4) {
                        Text("AIM R8 · Float32").font(.subheadline.bold())
                        Text(found.renamed ? "Đã nhận diện điểm gắn đổi tên" : "bone_Left_Weapon").font(.caption.monospaced()).foregroundColor(Ink.muted)
                    }
                    Spacer()
                    Button("Mẫu R8") { let pose = draft.headPose; draft.useR8Reference(); draft.headPose = pose }.font(.caption.bold()).buttonStyle(.bordered)
                }
                Text(draft.linkR8 == true ? "CSV · bone_Head → bone_Spine1 · Nam và Nữ" : "Theo tệp · Giữ liên kết").hint()
                Text("Đã chỉnh \(draft.r8Edits?.count ?? 0)/10 thông số. Mỗi thanh áp dụng cho cả hai. Thanh chưa chỉnh hiển thị số của Nam và giữ nguyên số riêng của Nữ.").hint()
            } else {
                Text("Nạp tệp assetindexer UnityFS có đủ bộ xương Nam và Nữ. Infinity sẽ tìm lại điểm gắn khi mở tệp.").hint()
            }
        } else if magic {
            Label("Gắn đầu vào thân trên", systemImage:"sparkles").font(.subheadline.bold())
            Text("Đầu nối trực tiếp với thân trên. Đặt 0% để cổ ở vị trí gốc, 100% để cổ đi theo đầu. Dùng các nút bên dưới để chọn vị trí.").hint()
            PresetNumber(title:"Cổ đi theo đầu (%)",value:Binding(get:{ draft.magicNeck ?? 100 },set:{ draft.magicNeck = $0 }),range:0...100,step:1,adjustment:5)
        } else if group {
            Text("Đầu và cổ di chuyển cùng nhau. Chỉnh tư thế sẽ hiện lại đầu nếu tệp đã cắt đầu.").hint()
        } else if drag {
            Text("AIM Drag · Điểm gắn lưng của cả hai nhân vật. Tỉ lệ X âm, Y dương và Z bằng 1.").hint()
        } else {
            Text("Đổi tên cổ và hông hai chiều. Chỉ trục vị trí bạn chỉnh mới ghi vào xương đầu.").hint()
        }
    }
    private var r8Fields: some View {
        VStack(alignment:.leading,spacing:12) {
            Divider()
            Text("XOAY").smallTitle()
            ForEach(3..<7,id:\.self) { i in field(i,BodyLayout.titles[i]) }
            Text("X, Y, Z và W là bốn thành phần của quaternion, không đo bằng độ.").hint()
            Divider()
            Text("TỈ LỆ").smallTitle()
            ForEach(7..<10,id:\.self) { i in field(i,BodyLayout.titles[i]) }
            DisclosureGroup(aimHead ? "Thông số mẫu trước khi chỉnh tư thế" : "Đối chiếu số từ tệp") {
                if let found = pair {
                    VStack(spacing:9) {
                        HStack {
                            Text("Trường").frame(width:66,alignment:.leading)
                            Spacer()
                            Text("Nam").frame(maxWidth:.infinity)
                            Text("Nữ").frame(maxWidth:.infinity)
                        }.font(.caption.bold())
                        ForEach(0..<10,id:\.self) { i in
                            HStack(spacing:6) {
                                Text(BodyLayout.titles[i]).frame(width:66,alignment:.leading)
                                Text(String(aimHead ? draft.headValues(0)[i] : found.male.values[i])).frame(maxWidth:.infinity)
                                Text(String(aimHead ? draft.headValues(1)[i] : found.female.values[i])).frame(maxWidth:.infinity)
                            }.font(.caption.monospacedDigit()).lineLimit(1).minimumScaleFactor(0.65)
                        }
                    }.padding(.top,8)
                }
            }.font(.footnote)
            Text(aimHead ? "Thông số gốc lấy từ cột Float32 B. Đổi góc đầu hoặc tư thế có thể làm thay đổi giá trị cuối tệp." : "Mẫu R8 dùng 10 số của cột B và gắn mục tay trái vào thân trên. Theo tệp giữ liên kết hiện có.").hint()
        }
    }
    var body: some View {
        VStack(alignment:.leading,spacing:12) {
            chooser
            status
            descriptionPanel
            Divider()
            poseFields
            if !group && !magic && available {
                Divider()
                Text(swap ? "VỊ TRÍ CỤC BỘ CỦA ĐẦU" : "VỊ TRÍ ĐIỂM GẮN").smallTitle()
                field(0,"Vị trí X · Lên / xuống")
                field(2,"Vị trí Z · Trái / phải")
                field(1,"Vị trí Y · Trước / sau")
                if drag { field(7,"Tỉ lệ chung") }
                if r8 { r8Fields }
                Text("Chạm vào số để nhập chính xác. Hướng di chuyển phụ thuộc trục cục bộ của xương.").hint()
            }
            Divider()
            Toggle("Giữ vị trí khi đổi mẫu",isOn:$keepPosition).font(.subheadline)
            if keepPosition { Text("Giữ tư thế đầu và cổ khi đổi mẫu. Các trục điểm gắn được lưu riêng với tư thế đầu.").hint() }
        }.surface()
    }
}

private struct PresetNumber: View {
    let title: String
    @Binding var value: Float
    let range: ClosedRange<Float>
    let step: Float
    var nonZero = false
    var adjustment: Float? = nil
    @State private var editing = false
    @State private var entry = ""
    @State private var problem = ""
    private var exact: String { String(value) }
    private var sliderValue: Binding<Float> {
        Binding(get:{ min(range.upperBound,max(range.lowerBound,value)) }, set:{ number in
            if nonZero && number == 0 { value = value < 0 ? -step : step }
            else { value = number }
        })
    }
    var body: some View {
        VStack(spacing:3) {
            HStack {
                Text(title).font(.subheadline)
                Spacer()
                Button {
                    entry = exact
                    problem = ""
                    editing = true
                } label: {
                    Text(exact).font(.caption.monospacedDigit()).lineLimit(1).minimumScaleFactor(0.7)
                        .padding(.horizontal,8).frame(minHeight:34)
                        .background(Color.accentColor.opacity(0.1),in:RoundedRectangle(cornerRadius:9))
                }.buttonStyle(.borderless).accessibilityLabel("Nhập " + title)
            }
            HStack(spacing:6) {
                if let delta = adjustment {
                    nudge(-delta,icon:"minus",label:"Giảm")
                }
                Slider(value:sliderValue,in:range,step:step).accessibilityLabel(title)
                if let delta = adjustment {
                    nudge(delta,icon:"plus",label:"Tăng")
                }
            }
        }.sheet(isPresented:$editing) { editor }
    }
    private func nudge(_ delta:Float, icon:String, label:String) -> some View {
        Button {
            sliderValue.wrappedValue = min(range.upperBound,max(range.lowerBound,value+delta))
        } label: {
            Image(systemName:icon).font(.callout.bold()).frame(width:38,height:42)
                .background(Color.accentColor.opacity(0.1),in:RoundedRectangle(cornerRadius:11))
        }.buttonStyle(.borderless).accessibilityLabel(label+" "+title)
    }
    private var editor: some View {
        NavigationStack {
            Form {
                Section("Float32") {
                    TextField(title,text:$entry)
                        .keyboardType(.asciiCapable).autocorrectionDisabled()
                        .textInputAutocapitalization(.never).font(.body.monospaced())
                    Button("Đổi dấu ±") {
                        if entry.hasPrefix("-") { entry.removeFirst() } else { entry = "-" + entry }
                    }
                    if !problem.isEmpty { Text(problem).foregroundColor(.orange) }
                }
                Text("Từ \(String(range.lowerBound)) đến \(String(range.upperBound)). Dùng dấu chấm, dấu phẩy hoặc dạng 1e-6.")
                    .font(.footnote).foregroundColor(.secondary)
            }.navigationTitle(title).navigationBarTitleDisplayMode(.inline)
                .toolbar {
                    ToolbarItem(placement:.cancellationAction) { Button("Hủy") { editing = false } }
                    ToolbarItem(placement:.confirmationAction) {
                        Button("Áp dụng") {
                            guard let parsed = BodyLayout.number(entry.replacingOccurrences(of:"−",with:"-")),
                                  range.contains(parsed), !(nonZero && parsed == 0) else {
                                problem = "Kiểm tra giới hạn và định dạng số. Tỉ lệ phải khác 0."
                                return
                            }
                            value = parsed
                            editing = false
                        }
                    }
                }
        }
    }
}
