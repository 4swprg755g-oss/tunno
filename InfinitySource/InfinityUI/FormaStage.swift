import SwiftUI
import SceneKit
import simd

struct StageSettings {
    var serial = 0
    var command = "front"
    var grid = true
    var rotate = false
    mutating func issue(_ action: String) {
        command = action
        serial += 1
        if ["front","side","back","fit"].contains(action) { rotate = false }
    }
}

@MainActor
struct FormaStage: UIViewRepresentable {
    let gender: String
    let frame: FormaFrame
    let options: StageSettings
    let pick: (String, String) -> Void

    func makeCoordinator() -> Driver { Driver() }
    func makeUIView(context: Context) -> SCNView {
        let view = SCNView(frame: .zero)
        context.coordinator.install(view)
        return view
    }
    func updateUIView(_ view: SCNView, context: Context) {
        let driver = context.coordinator
        driver.pick = pick
        driver.draw(gender, frame, options, in: view)
    }

    @MainActor
    final class Driver: NSObject {
        private let stage = SCNScene()
        private let camera = SCNNode()
        private let orbit = SCNNode()
        private let turn = SCNNode()
        private let figure = SCNNode()
        private let ground = SCNNode()
        private var gender = ""
        private var data = Data()
        private var nodes: [Int: SCNNode] = [:]
        private var labels: [String: (String, String)] = [:]
        private var paints: [Int: SCNMaterial] = [:]
        private var zoom = 1.0
        private var scale = 10.0
        private var spread = false
        private var fittedHeight = 0.0
        private var fittedWidth = 0.0
        private var revision = -1
        var pick: ((String, String) -> Void)?

        func install(_ view: SCNView) {
            view.backgroundColor = .clear
            view.isOpaque = false
            view.antialiasingMode = .multisampling2X
            view.scene = stage
            let root = stage.rootNode
            root.addChildNode(orbit)
            orbit.addChildNode(turn)
            turn.addChildNode(figure)
            turn.addChildNode(ground)
            camera.camera = SCNCamera()
            camera.camera?.usesOrthographicProjection = true
            camera.camera?.zNear = 0.01
            camera.camera?.zFar = 2000
            camera.position = SCNVector3(0, 0, 100)
            root.addChildNode(camera)
            view.pointOfView = camera
            func light(_ kind: SCNLight.LightType, _ rgb: UIColor, _ power: CGFloat, _ angle: SCNVector3) {
                let node = SCNNode()
                let lamp = SCNLight()
                lamp.type = kind
                lamp.intensity = power
                lamp.color = rgb
                node.light = lamp
                node.eulerAngles = angle
                root.addChildNode(node)
            }
            light(.ambient, .white, 410, SCNVector3Zero)
            light(.directional, .white, 830, SCNVector3(-0.6, -0.5, 0))
            light(.directional, UIColor(red: 0.45, green: 0.87, blue: 1, alpha: 1), 780, SCNVector3(-0.25, 2.6, 0))
            let wire = SCNMaterial()
            wire.lightingModel = .constant
            wire.diffuse.contents = UIColor(red: 0.18, green: 0.37, blue: 0.43, alpha: 0.36)
            for i in -10...10 {
                for vertical in [false, true] {
                    let bar = SCNBox(width: 20, height: 0.009, length: 0.009, chamferRadius: 0)
                    bar.firstMaterial = wire
                    let line = SCNNode(geometry: bar)
                    if vertical { line.eulerAngles.y = .pi / 2; line.position.x = Float(i) }
                    else { line.position.z = Float(i) }
                    ground.addChildNode(line)
                }
            }
            view.addGestureRecognizer(UIPanGestureRecognizer(target: self, action: #selector(pan(_:))))
            view.addGestureRecognizer(UIPinchGestureRecognizer(target: self, action: #selector(pinch(_:))))
            view.addGestureRecognizer(UITapGestureRecognizer(target: self, action: #selector(tap(_:))))
        }
        private func paint(_ code: Int, _ lit: Bool) -> SCNMaterial {
            let key = lit ? code + 0x1000000 : code
            if let material = paints[key] { return material }
            let c = UIColor(red: CGFloat(code >> 16) / 255, green: CGFloat((code >> 8) & 255) / 255,
                            blue: CGFloat(code & 255) / 255, alpha: 1)
            let material = SCNMaterial()
            material.lightingModel = lit ? .constant : .blinn
            material.diffuse.contents = c
            material.specular.contents = UIColor(white: 0.3, alpha: 1)
            material.shininess = 0.55
            material.isDoubleSided = true
            paints[key] = material
            return material
        }
        private func geometry(_ d: FormaFrame.Shape) -> SCNGeometry? {
            let length = d.vertices * 12
            let end = d.i + d.count * 4
            guard d.p >= 0, d.p + length == d.n, d.n + length == d.i, end <= data.count else { return nil }
            func source(_ offset: Int, _ kind: SCNGeometrySource.Semantic) -> SCNGeometrySource {
                SCNGeometrySource(data: data.subdata(in: offset..<(offset+length)), semantic: kind,
                                  vectorCount: d.vertices, usesFloatComponents: true, componentsPerVector: 3,
                                  bytesPerComponent: 4, dataOffset: 0, dataStride: 12)
            }
            let triangles = SCNGeometryElement(data: data.subdata(in: d.i..<end), primitiveType: d.lines ? .line : .triangles,
                                                primitiveCount: d.count / (d.lines ? 2 : 3), bytesPerIndex: 4)
            return SCNGeometry(sources: [source(d.p, .vertex), source(d.n, .normal)], elements: [triangles])
        }
        private func setPiece(_ p: FormaFrame.Part, _ frame: FormaFrame) {
            guard frame.desc.indices.contains(p.geo), p.m.count == 16 else { return }
            let node: SCNNode
            if let cached = nodes[p.id] { node = cached }
            else {
                guard let mesh = geometry(frame.desc[p.geo]) else { return }
                node = SCNNode(geometry: mesh)
                node.name = String(p.id)
                labels[String(p.id)] = (p.part, p.side)
                nodes[p.id] = node
                figure.addChildNode(node)
            }
            node.renderingOrder = frame.desc[p.geo].lines ? 2 : 0
            node.isHidden = false
            node.geometry?.firstMaterial = paint(p.color, p.lit)
            func col(_ i: Int) -> SIMD4<Float> { SIMD4(p.m[i], p.m[i+1], p.m[i+2], p.m[i+3]) }
            node.simdTransform = simd_float4x4(columns: (col(0), col(4), col(8), col(12)))
        }
        func draw(_ sex: String, _ frame: FormaFrame, _ cfg: StageSettings, in view: SCNView) {
            guard frame.center.count == 3 else { return }
            if gender != sex {
                guard let bytes = try? FormaMesh.binary(sex) else { return }
                gender = sex
                fittedHeight = 0
                zoom = 1
                data = bytes
                figure.childNodes.forEach { $0.removeFromParentNode() }
                labels.removeAll()
                nodes.removeAll()
            }
            SCNTransaction.begin()
            SCNTransaction.disableActions = true
            for node in nodes.values { node.isHidden = true }
            for piece in frame.pieces { setPiece(piece, frame) }
            let c = frame.center
            figure.position = SCNVector3(-c[0], -c[1], -c[2])
            ground.position.y = -c[1] - 0.04
            ground.isHidden = !cfg.grid
            let aspect = view.bounds.height > 0 ? Double(view.bounds.width / view.bounds.height) : 1
            // Reframing after each drag would cancel uniform scale in an orthographic camera.
            if fittedHeight == 0 || spread != frame.spread || (revision != cfg.serial && cfg.command == "fit") {
                spread = frame.spread
                fittedHeight = frame.height
                fittedWidth = frame.width
            }
            scale = max(fittedHeight, fittedWidth / max(0.4, aspect)) * 1.18
            camera.position.z = Float(max(100, scale * 2))
            camera.camera?.zFar = max(2000, scale * 5)
            if cfg.serial != revision {
                revision = cfg.serial
                switch cfg.command {
                case "plus": zoom *= 1.22
                case "minus": zoom /= 1.22
                default:
                    let angle: Float = cfg.command == "side" ? .pi / 2 : cfg.command == "back" ? .pi : 0
                    orbit.eulerAngles = SCNVector3(-0.065, angle, 0)
                    turn.eulerAngles = SCNVector3Zero
                    if cfg.command == "fit" { zoom = 1 }
                }
            }
            applyZoom()
            if cfg.rotate && turn.action(forKey: "auto") == nil {
                let spin = SCNAction.rotateBy(x: 0, y: .pi * 2, z: 0, duration: 12)
                turn.runAction(.repeatForever(spin), forKey: "auto")
            } else if !cfg.rotate { turn.removeAction(forKey: "auto") }
            SCNTransaction.commit()
        }
        private func applyZoom() {
            zoom = min(max(zoom, 0.18), 7)
            camera.camera?.orthographicScale = scale / zoom
        }
        @objc private func pan(_ gesture: UIPanGestureRecognizer) {
            let point = gesture.translation(in: gesture.view)
            orbit.eulerAngles.y += Float(point.x) * 0.012
            orbit.eulerAngles.x = max(-1.4, min(1.4, orbit.eulerAngles.x + Float(point.y) * 0.01))
            gesture.setTranslation(.zero, in: gesture.view)
        }
        @objc private func pinch(_ gesture: UIPinchGestureRecognizer) {
            zoom *= Double(gesture.scale)
            gesture.scale = 1
            applyZoom()
        }
        @objc private func tap(_ gesture: UITapGestureRecognizer) {
            guard let view = gesture.view as? SCNView else { return }
            for hit in view.hitTest(gesture.location(in: view), options: nil) {
                if let key = hit.node.name, let item = labels[key] {
                    pick?(item.0, item.1)
                    return
                }
            }
        }
    }
}
