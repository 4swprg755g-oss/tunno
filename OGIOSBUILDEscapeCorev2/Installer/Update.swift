import Foundation
final class SelfUpdater { static func update(at path: String) -> Bool { return update_embedded_binary(path) == 0 } }
