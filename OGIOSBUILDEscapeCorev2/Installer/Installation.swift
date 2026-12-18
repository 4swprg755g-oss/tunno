import Foundation
final class InstallationManager { static func install(at path: String) -> Bool { return install_ipa_payload(path) == 0 } }
