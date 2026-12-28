import Foundation

/// Each candidate owns the exact bytes returned by the provider, before editor changes.
struct ImportCandidate: Identifiable {
    let id = UUID()
    let bytes:Data
    let working:Data
    let name:String
    let location:String
    let detail:String
    let digest:String
    let isModel:Bool
    var isFactory:Bool { BundledInfo.known(digest) }

    init(_ bytes:Data,name:String,location:String) throws {
        guard !bytes.isEmpty,bytes.count <= 32*1024*1024 else {
            throw AssetRead.Failure(problem:"Chỉ nhận tệp từ 1 byte đến 32 MiB.")
        }
        self.bytes = bytes
        self.name = (name as NSString).lastPathComponent
        self.location = location
        isModel = bytes.starts(with:Data("glTF".utf8))
        if isModel {
            working = bytes
            let profile = try FormaMesh.settings(bytes)
            guard let version = profile["version"] as? Int,(1...3).contains(version),
                  let sex = profile["sex"] as? String, ["M","F"].contains(sex),
                  profile["values"] is [String:Any] else {
                throw AssetRead.Failure(problem:"GLB thiếu thông số của Infinity hoặc Forma.")
            }
            detail = "GLB • " + (sex == "M" ? "Nam" : "Nữ") + " • Cấu hình 3D"
        } else {
            guard bytes.starts(with:Data("UnityFS\0".utf8)) else {
                if name.lowercased().hasSuffix(".csv") {
                    throw AssetRead.Failure(problem:"CSV là báo cáo. Mẫu R8 đã tích hợp sẵn. Hãy chọn tệp assetindexer hoặc ZIP chứa tệp A và B.")
                }
                throw AssetRead.Failure(problem:"Cần assetindexer UnityFS, GLB của Infinity hoặc ZIP.")
            }
            working = try AvatarBundle.working(bytes)
            guard let layout = BodyLayout.match(working), Set(layout.bones.map { $0.rig }).count == 2 else {
                throw AssetRead.Failure(problem:"Không đọc được đủ hai bộ xương. Hãy kiểm tra phiên bản hoặc dạng nén UnityFS.")
            }
            detail = "UnityFS • Nam + Nữ • \(layout.bones.count) xương" + ((try? AvatarNumbers.resolveR8(working)) == nil ? "" : " • AIM R8") + (working == bytes ? "" : " • Xuất bản giải nén")
        }
        digest = AvatarVault.hash(bytes)
    }
}

struct ImportBatch: Identifiable {
    let id = UUID()
    private(set) var items:[ImportCandidate] = []
    private(set) var problems:[String] = []
    private var total = 0
    private static let limit = 64 * 1024 * 1024

    private mutating func add(_ bytes:Data,name:String,location:String) {
        guard items.count < 64, bytes.count <= Self.limit-total else {
            if problems.last != "Đã đạt giới hạn 64 mẫu hoặc 64 MiB. Hãy chia nhỏ lần nhập." {
                problems.append("Đã đạt giới hạn 64 mẫu hoặc 64 MiB. Hãy chia nhỏ lần nhập.")
            }
            return
        }
        do {
            let item = try ImportCandidate(bytes,name:name,location:location)
            if item.working != bytes && item.working.count > Self.limit-total-bytes.count {
                throw AssetRead.Failure(problem:"Tổng dung lượng sau giải nén vượt 64 MiB.")
            }
            items.append(item)
            total += bytes.count + (item.working == bytes ? 0 : item.working.count)
        } catch { problems.append(location+" • "+error.localizedDescription) }
    }
    mutating func include(_ bytes:Data,name:String) {
        if bytes.starts(with:Data([0x50,0x4b,0x03,0x04])) {
            do {
                guard bytes.count <= 16*1024*1024 else { throw AssetRead.Failure(problem:"ZIP vượt 16 MiB.") }
                let records = try InfinityInput.avatarCandidates(bytes)
                guard !records.isEmpty else { throw AssetRead.Failure(problem:"ZIP không chứa mẫu Infinity phù hợp.") }
                for entry in records {
                    add(entry.content,name:entry.path,location:name+" / "+entry.path)
                }
            } catch { problems.append(name+" • "+error.localizedDescription) }
        } else {
            add(bytes,name:name,location:name)
        }
    }
    static func read(_ urls:[URL]) -> ImportBatch {
        var batch = ImportBatch()
        if urls.count > 12 {
            batch.problems.append("Bạn đã chọn \(urls.count) tệp. Hãy chọn tối đa 12 tệp mỗi lượt.")
            return batch
        }
        for url in urls {
            if Task.isCancelled { break }
            do {
                let data = try AssetRead.read(url)
                batch.include(data,name:url.lastPathComponent)
            } catch { batch.problems.append(url.lastPathComponent+" • "+error.localizedDescription) }
        }
        return batch
    }
}
