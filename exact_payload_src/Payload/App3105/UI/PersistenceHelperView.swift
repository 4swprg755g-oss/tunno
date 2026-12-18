import SwiftUI

struct PersistenceHelperView: View {
    @State private var statusText: String = "3105 Ready"

    var body: some View {
        NavigationView {
            VStack(spacing: 16) {
                Text("3105")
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