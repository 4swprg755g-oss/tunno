import SwiftUI

@main
@MainActor
struct InfinityApp: App {
    @StateObject private var files = StorageManager()
    @StateObject private var target = AvatarDestination()
    var body:some Scene {
        WindowGroup {
            InfinityWorkspace(visible:true)
                .environmentObject(files)
                .environmentObject(target)
                .preferredColorScheme(.dark)
                .onAppear { files.refreshFiles() }
        }
    }
}
