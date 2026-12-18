import Foundation

struct InstalledApp: Identifiable, Codable {
    var id: String { bundleIdentifier }
    let name: String
    let bundleIdentifier: String
}