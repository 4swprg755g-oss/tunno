import SwiftUI
import UIKit

// Start in Infinity. The classic workspace can be revealed in Settings.
@MainActor
public struct InfinitySwitcher<Original: View>: View {
    private let original: Original
    @EnvironmentObject private var host: PatchDraftCoordinator
    private var selection: WorkspaceSelection { host.selection }
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @Environment(\.dynamicTypeSize) private var fontSize
    @Namespace private var mark
    @AppStorage("Infinity.showClassic") private var showClassic = false

    public init(@ViewBuilder content: () -> Original) {
        original = content()
    }

    public var body: some View {
        VStack(spacing:0) {
            if showClassic {
            HStack(spacing:3) {
                tab(.original, title:"3105", icon:"square.stack.3d.up.fill")
                tab(.editor, title:"Infinity", icon:"infinity")
            }
            .padding(3)
            .background(Color.white.opacity(0.065),in:Capsule())
            .overlay(Capsule().stroke(Color.white.opacity(0.085),lineWidth:1))
            .frame(maxWidth:fontSize.isAccessibilitySize ? 540 : 340)
            .padding(.horizontal,16).padding(.vertical,5)
            .frame(maxWidth:.infinity)
            .background(Ink.canvas)
            Divider()
            }
            ZStack {
                if showClassic {
                original
                    .opacity(selection.active == .original ? 1 : 0)
                    .allowsHitTesting(selection.active == .original)
                    .accessibilityHidden(selection.active != .original)
                }
                if selection.hasOpenedEditor {
                    InfinityWorkspace(visible:selection.active == .editor)
                        .opacity(selection.active == .editor ? 1 : 0)
                        .allowsHitTesting(selection.active == .editor)
                        .accessibilityHidden(selection.active != .editor)
                        .imageScale(.medium)
                }
            }.frame(maxWidth:.infinity,maxHeight:.infinity)
        }.onChange(of:showClassic) { enabled in if !enabled { host.select(.editor) } }
    }

    private func tab(_ page: WorkspaceSelection.Page, title:String, icon:String) -> some View {
        let chosen = selection.active == page
        return Button {
            guard !chosen else { return }
            UIApplication.shared.sendAction(#selector(UIResponder.resignFirstResponder),to:nil,from:nil,for:nil)
            host.select(page)
        } label: {
            HStack(spacing:8) {
                if !fontSize.isAccessibilitySize {
                    Image(systemName:icon).font(.system(size:17,weight:.semibold))
                }
                Text(title).font(.subheadline.weight(.semibold)).lineLimit(1).minimumScaleFactor(0.7)
            }
            .foregroundColor(chosen ? Color(red:0.39,green:0.94,blue:0.86) : Color.white.opacity(0.72))
            .frame(maxWidth:.infinity,minHeight:40)
            .contentShape(Capsule())
            .background {
                if chosen {
                    Capsule().fill(Color(red:0.10,green:0.24,blue:0.26))
                        .matchedGeometryEffect(id:"activeWorkspace",in:mark)
                }
            }
            .animation(reduceMotion ? nil : .easeInOut(duration:0.18),value:chosen)
        }
        .buttonStyle(.plain)
        .accessibilityLabel(title)
        .accessibilityIdentifier(page == .editor ? "infinity.workspace" : "midnight.workspace")
        .accessibilityAddTraits(chosen ? .isSelected : [])
    }
}
