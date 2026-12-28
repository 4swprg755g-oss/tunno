import Foundation
enum BundledInfo {
    static let defaultAvatarFileName = String(decoding: Data(base64Encoded: "YXNzZXRpbmRleGVyLmRQWkNtTG11dW1vNG9hTFc1SDZvTmJIejFFSX4zRA==")!, as: UTF8.self)

    // Both references are byte-for-byte copies from the supplied source manifest.
    static let standardSHA = "9850160cf467d1397859dd9bb75d07e9383a5970e555b3a047e50345b638a727"
    static let compactSHA = "26dcf2e2c7a44ea75f0ec455637cfe61a74caf9cbac91f234b76ddb1e030d88c"
    static func known(_ hash:String) -> Bool { hash == standardSHA || hash == compactSHA }
    static func isOriginal(_ data:Data) -> Bool {
        switch data.count {
        case 46192: return AvatarVault.hash(data) == standardSHA
        case 46096: return AvatarVault.hash(data) == compactSHA
        default: return false
        }
    }
    static func fileName(_ size:Int) -> String {
        size == 46096 ? "assetindexer.U6Zffc4YIR3DslNj3cXvYGAqz58~3D" : defaultAvatarFileName
    }
    private static func read(_ key:String,size:Int) -> Data? {
        guard let url = Bundle.main.url(forResource:key,withExtension:"bin"),
              let data = try? Data(contentsOf:url), data.count == size, isOriginal(data) else { return nil }
        return data
    }
    static let original = read("avatar_default",size:46192)
    static let compact = read("avatar_46096",size:46096)
    static func reference(size:Int) -> Data? {
        switch size { case 46192: return original; case 46096: return compact; default: return nil }
    }
    static var previousPin: URL? {
        guard let docs = FileManager.default.urls(for:.documentDirectory,in:.userDomainMask).first else { return nil }
        let url = docs.appendingPathComponent("CustomOriginals/avatar_orig.bin")
        guard FileManager.default.fileExists(atPath:url.path),
              (try? ToolboxIO.ensureSafeFile(url,root:docs.standardizedFileURL.path)) != nil else { return nil }
        return url
    }
}
