import Foundation

/// Only matches in the immutable input are eligible. Neither replacement is scanned again.
enum NameExchange {
    static let neck = Array("bone_Neck".utf8)
    static let hips = Array("bone_Hips".utf8)
    static func exchange(_ input: Data, name:String) -> PatchResult {
        var output = input
        var fromNeck = 0, fromHips = 0
        let size = neck.count
        let prefix = Data("bone_".utf8)
        var cursor = input.startIndex
        while cursor + size <= input.endIndex,
              let match = input.range(of:prefix,in:cursor..<input.endIndex) {
            let start = match.lowerBound
            guard start+size <= input.endIndex else { break }
            let span = start..<(start+size)
            if input[span].elementsEqual(neck) {
                output.replaceSubrange(span,with:hips)
                fromNeck += 1
            } else if input[span].elementsEqual(hips) {
                output.replaceSubrange(span,with:neck)
                fromHips += 1
            } else {
                cursor = match.upperBound
                continue
            }
            cursor = span.upperBound
        }
        let rows = [
            PatchChangeRow(field:"\(fromNeck) lần",beforeVal:"bone_Neck",afterVal:"bone_Hips"),
            PatchChangeRow(field:"\(fromHips) lần",beforeVal:"bone_Hips",afterVal:"bone_Neck")
        ]
        let count = fromNeck+fromHips
        let changed = zip(neck,hips).filter { $0 != $1 }.count * count
        return PatchResult(outputData:output,fileName:name,changedBytesCount:changed,changes:rows,
            summary: count == 0 ? "Không tìm thấy tên cổ hoặc hông." :
                "Đã đổi \(count) tên trên toàn tệp · \(changed) byte khác\nCổ → Hông  \(fromNeck)   •   Hông → Cổ  \(fromHips)")
    }
    static func verified(_ input:Data,_ patch:PatchResult) -> Bool {
        guard patch.outputData.count == input.count, patch.changedBytesCount > 0 else { return false }
        return exchange(patch.outputData,name:patch.fileName).outputData == input
    }
}
