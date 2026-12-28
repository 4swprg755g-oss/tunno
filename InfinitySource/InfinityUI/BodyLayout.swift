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
      guard let range = data.range(of:pattern, in:header..<limit) else { continue }
      guard range.lowerBound >= 4, word(range.lowerBound-4) == pattern.count,
            data.range(of:pattern, in:range.upperBound..<limit) == nil else { return nil }
      markers.append((name,range))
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
        guard !name.contains("\0"),
          name.hasPrefix("bone_") || name.hasPrefix("Bip01")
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
      guard group.first?.name == "bone_Head", group.contains(where: { $0.name == "Bip01" }) else {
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
