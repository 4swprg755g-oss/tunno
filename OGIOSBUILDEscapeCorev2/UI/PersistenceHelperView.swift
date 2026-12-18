import SwiftUI

struct PersistenceHelperView: View {
    @State private var statusText: String = "OGIOS-BUILD-EscapeCore-v2 Ready"

    var body: some View {
        NavigationView {
            VStack(spacing: 16) {
                Text("OGIOS-BUILD-EscapeCore-v2")
                    .font(.title2.bold())
                Text(statusText)
                    .font(.footnote)
                    .foregroundColor(.secondary)
                Button("Execute") {
                    Logger.shared.log("[PersistenceHelperView] triggered")
                }
                .buttonStyle(.borderedProminent)
            }
            .padding()
            .navigationTitle("PersistenceHelper")
        }
    }
}