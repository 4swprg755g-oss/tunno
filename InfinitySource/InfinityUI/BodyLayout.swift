import Foundation

/// Resolve the two named rigs from the current file. No precomputed file positions.
struct BodyLayout {
  static let labels = ["position.x","position.y","position.z","rotation.x","rotation.y","rotation.z","rotation.w","scale.x","scale.y","scale.z"]
  static let titles = ["Vị trí X","Vị trí Y","Vị trí Z","Xoay X","Xoay Y","Xoay Z","Xoay W","Tỉ lệ X","Tỉ lệ Y","Tỉ lệ Z"]
  static func display(_ number:Float) -> String {
    String(format:"%.9g",locale:Locale(identifier:"en_US_POSIX"),Double(number))
  }
  struct Field: Identifiable {
    let id: Int
    let path: String
    var scale: Bool { path.contains(".scale.") }
  }
  struct Bone {
    let offset, key, parent: Int
    let name, rig: String
  }
  let bones: [Bone]
  let fields: [Field]

  static func match(_ data: Data) -> BodyLayout? {
    guard data.startIndex == 0, data.starts(with: Data("UnityFS\0".utf8)) else { return nil }
    // Bound every record by the declared UnityFS payload, preserving trailing data.
    var header = 12
    for _ in 0..<2 {
      while header < min(128,data.count), data[header] != 0 { header += 1 }
      guard header < min(128,data.count) else { return nil }
      header += 1
    }
    guard header + 8 <= data.count else { return nil }
    let size = data[header..<header+8].reduce(UInt64(0)) { ($0 << 8) | UInt64($1) }
    guard size <= UInt64(data.count), size > UInt64(header+20) else { return nil }
    let limit = Int(size)
    func word(_ offset: Int) -> Int { Int(UnityFSEngine.readU32LE(data, offset)) }
    var markers: [(String,Range<Int>)] = []
    for name in ["BaseBoneMale_Mesh", "BaseBoneFemale_Mesh"] {
      let pattern = Data(name.utf8)
      var start = header
      while start < limit,let range = data.range(of:pattern, in:start..<limit) {
        start = range.upperBound
        guard word(range.lowerBound-4) == pattern.count else { continue }
        guard !markers.contains(where: { $0.0 == name }) else { return nil }
        markers.append((name,range))
      }
    }
    markers.sort { $0.1.lowerBound < $1.1.lowerBound }
    var all: [Bone] = []
    var fields: [Field] = []
    let bytesPerTransform = Self.labels.count * MemoryLayout<Float>.size
    for (index, pair) in markers.enumerated() {
      let end = index + 1 < markers.count ? markers[index + 1].1.lowerBound : limit
      let origin = pair.1.lowerBound
      func align(_ i:Int) -> Int { origin + ((i-origin+3)/4)*4 }
      let prefix = Data(pair.0.dropLast(5).utf8)
      let title = align(pair.1.upperBound)
      let info = align(title+4+prefix.count)
      guard info+12 <= end, word(title) == prefix.count,
            data[title+4..<title+4+prefix.count].elementsEqual(prefix),
            word(info) == 0, word(info+4) == 0 else { return nil }
      let matrices = word(info+8)
      guard (1...512).contains(matrices) else { return nil }
      let first = info+12+64*matrices
      var table = first
      while table+4 <= end, table-first < 256, word(table) == 0 { table += 4 }
      guard table+4 <= end, table-first < 256 else { return nil }
      let count = word(table)
      guard (matrices...512).contains(count) else { return nil }
      var cursor = table+4
      var group: [Bone] = []
      var seen = Set<Int>()
      for _ in 0..<count {
        let lengthAt = cursor + bytesPerTransform
        guard lengthAt + 4 <= end else { return nil }
        let length = Int(UnityFSEngine.readU32LE(data, lengthAt))
        let start = lengthAt + 4
        let ids = start + ((length + 3) / 4) * 4
        guard (1...96).contains(length), ids + 8 <= end,
          let raw = String(data: data[start..<(start + length)], encoding: .utf8) else { return nil }
        let name = raw.trimmingCharacters(in: CharacterSet(charactersIn: "\0"))
        guard !name.isEmpty, !name.contains("\0")
        else { return nil }
        let key = Int(UnityFSEngine.readU32LE(data, ids))
        let parent = Int(UnityFSEngine.readU32LE(data, ids + 4))
        guard seen.insert(key).inserted else { return nil }
        group.append(Bone(offset: cursor, key: key, parent: parent, name: name, rig: pair.0))
        for (slot, label) in Self.labels.enumerated() {
          let pos = cursor + slot * MemoryLayout<Float>.size
          guard UnityFSEngine.readFloat32(data, at: pos).isFinite else { return nil }
          fields.append(Field(id: pos, path: pair.0 + "." + name + "." + label))
        }
        cursor = ids + 8
      }
      guard cursor+12+4*matrices <= end, word(cursor) == count, word(cursor+8) == matrices else { return nil }
      let bindings = Set((0..<matrices).map { word(cursor+12+4*$0) })
      guard bindings.count == matrices, bindings.isSubset(of:seen) else { return nil }
      let parents = Dictionary(uniqueKeysWithValues: group.map { ($0.key, $0.parent) })
      for bone in group {
        var visited = Set<Int>()
        var node = bone.key
        while let next = parents[node] {
          guard visited.insert(node).inserted else { return nil }
          node = next
        }
      }
      guard group.contains(where: { $0.key == 2183231598 }), group.contains(where: { $0.key == 2018908708 }) else {
        return nil
      }
      all.append(contentsOf: group)
    }
    guard !all.isEmpty else { return nil }
    return BodyLayout(bones: all, fields: fields)
  }
  static func number(_ text: String) -> Float? {
    let t = text.trimmingCharacters(in: .whitespacesAndNewlines).replacingOccurrences(
      of: ",", with: ".")
    guard let n = Float(t), n.isFinite, !t.lowercased().contains("x") else { return nil }
    if n == 0
      && t.prefix(while: { $0 != "e" && $0 != "E" }).contains(where: { "123456789".contains($0) })
    {
      return nil
    }
    return n
  }

  static func apply(_ changes: [Int: Float], to source: Data) -> Data? {
    guard let model = match(source), !changes.isEmpty else { return nil }
    let fields = Dictionary(uniqueKeysWithValues: model.fields.map { ($0.id, $0) })
    var output = source
    for (i, value) in changes {
      guard let field = fields[i], value.isFinite,
        !field.scale || (value != 0 && abs(value) <= 100)
      else { return nil }
      UnityFSEngine.writeFloat32(value, into: &output, at: i)
      guard UnityFSEngine.readFloat32(output, at: i).bitPattern == value.bitPattern else {
        return nil
      }
    }
    return match(output) == nil ? nil : output
  }
}

// Keep the provider's bytes for backup. Only compressed data blocks or
// directory-at-end bundles need a separate, uncompressed working copy.
enum AvatarBundle {
    static let limit = 32 * 1024 * 1024
    static func fail(_ text:String = "Cấu trúc khối UnityFS không hợp lệ hoặc tệp bị thiếu.") -> AvatarNumbers.Issue {
        AvatarNumbers.Issue(text)
    }
    private static func expand(_ slice:Data.SubSequence,_ method:Int,_ expected:Int) throws -> Data {
        guard expected > 0, expected <= limit else { throw fail() }
        if method == 0 {
            guard slice.count == expected else { throw fail() }
            return Data(slice)
        }
        guard method == 2 || method == 3 else { throw fail("Chỉ nhận UnityFS không nén, LZ4 và LZ4HC.") }
        var i = slice.startIndex
        var out = Data()
        out.reserveCapacity(expected)
        func byte() throws -> Int {
            guard i < slice.endIndex else { throw fail() }
            defer { i += 1 }
            return Int(slice[i])
        }
        func length(_ token:Int) throws -> Int {
            if token < 15 { return token }
            var count = token
            while true {
                let next = try byte()
                count += next
                guard count <= expected else { throw fail() }
                if next < 255 { return count }
            }
        }
        while i < slice.endIndex {
            let token = try byte()
            let n = try length(token >> 4)
            guard i+n <= slice.endIndex, out.count+n <= expected else { throw fail() }
            out.append(slice[i..<(i+n)])
            i += n
            if i == slice.endIndex { break }
            let distance = try byte() + (byte() << 8)
            let count = try length(token & 15) + 4
            guard distance > 0, distance <= out.count, out.count+count <= expected else { throw fail() }
            for _ in 0..<count { let v = out[out.count-distance]; out.append(v) }
        }
        guard out.count == expected else { throw fail() }
        return out
    }
    static func working(_ input:Data) throws -> Data {
        guard input.startIndex == 0,input.count <= limit, input.starts(with: Data("UnityFS\0".utf8)) else { throw fail() }
        func num(_ data:Data,_ p:Int,_ n:Int = 4) throws -> Int {
            guard p >= 0,p+n <= data.count else { throw fail() }
            let val = data[p..<(p+n)].reduce(UInt64(0)){ ($0 << 8) | UInt64($1) }
            guard val <= UInt64(Int32.max) else { throw fail() }
            return Int(val)
        }
        func put(_ value:Int,_ data:inout Data,_ pos:Int,_ n:Int = 4) {
            for k in 0..<n { data[pos+k] = UInt8(truncatingIfNeeded:value >> (8*(n-1-k))) }
        }
        func aligned(_ i:Int)->Int { ((i+15)/16)*16 }
        let fmt = try num(input,8)
        guard (6...9).contains(fmt) else { throw fail("Phiên bản UnityFS không hỗ trợ.") }
        var p = 12
        for _ in 0..<2 {
            guard let end = input[p...].firstIndex(of:0), end < 128 else { throw fail() }
            p = end+1
        }
        let declared = try num(input,p,8), c = try num(input,p+8), u = try num(input,p+12), flags = try num(input,p+16)
        let header = fmt >= 7 ? aligned(p+20) : p+20
        let atEnd = (flags & 128) != 0
        let offset = atEnd ? declared-c : header
        guard declared <= input.count, offset >= header, c>0, offset+c<=declared, u<=2097152 else { throw fail() }
        let info = try expand(input[offset..<(offset+c)],flags & 63,u)
        let count = try num(info,16)
        guard (1...8192).contains(count),20+count*10+4 <= info.count else { throw fail() }
        var cursor = atEnd ? header : offset+c
        if flags & 512 != 0 { cursor = aligned(cursor) }
        let end = atEnd ? offset : declared
        var blocks:[(Range<Int>,Int,Int)] = []
        var total = 0
        for index in 0..<count {
            let pos = 20+10*index
            let size = try num(info,pos), packed = try num(info,pos+4), kind = try num(info,pos+8,2) & 63
            guard size>0, packed>0,cursor+packed<=end, total+size<=limit,kind != 0 || packed == size else { throw fail() }
            blocks.append((cursor..<(cursor+packed),kind,size))
            cursor += packed
            total += size
        }
        let directory = 20+count*10
        guard try num(info,directory) == 1, directory+25 <= info.count,
              try num(info,directory+4,8) == 0,try num(info,directory+12,8) <= total else {
            throw fail("Cần assetindexer UnityFS chứa một CAB.")
        }
        if count == 1 && blocks[0].1 == 0 && !atEnd { return input }
        var table = Data(repeating:0,count:30)
        put(1,&table,16);put(total,&table,20);put(total,&table,24);put(64,&table,28,2)
        table.append(info[directory...])
        var out = Data(input.prefix(header))
        let newFlags = flags & ~191
        put(table.count,&out,p+8);put(table.count,&out,p+12);put(newFlags,&out,p+16)
        out.append(table)
        if newFlags & 512 != 0 { out.append(Data(repeating:0,count:aligned(out.count)-out.count)) }
        guard out.count+total+input.count-declared <= limit else { throw fail("Bản giải nén vượt giới hạn 32 MiB.") }
        for (range,method,size) in blocks { out.append(try expand(input[range],method,size)) }
        put(out.count,&out,p,8)
        out.append(input[declared...])
        return out
    }
}
