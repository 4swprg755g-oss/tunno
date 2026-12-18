//
//  EscapeCore.swift
//  OGIOS — EscapeCore v2
//
//  One place that decides which sandbox-escape primitive this device has, asks
//  for access to a path before it is touched, and keeps the granted handles for
//  the life of the app.
//
//  Routes, in the order they are tried:
//    1. kernel R/W (kexploit_opa334 + sandbox_escape) — iOS 17.0 – 18.7.1
//    2. worse_query (forcequitOS)                    — iOS 26.0 – 26.7.x, 27.0 – 27.2
//    3. MobileHouseArrest class-2 (mcm_bridge)       — every iOS 18+ build
//    4. Desktop-only, no escape                      — nothing external reachable
//
//  worse_query needs the com.apple.security.application-groups entitlement, so
//  it is skipped automatically when the signing profile does not carry one.
//

import Foundation
import Darwin

// MARK: - Route

enum EscapeRoute: String {
    case kernel = "kernel"
    case worseQuery = "worse_query"
    case containerOnly = "mha_only"

    var title: String {
        switch self {
        case .kernel:
            return "Kernel R/W"
        case .worseQuery:
            return "worse_query + MHA"
        case .containerOnly:
            return "MobileHouseArrest"
        }
    }

    var detail: String {
        switch self {
        case .kernel:
            return "Đọc/ghi toàn bộ file system (iOS 17 – 18.7.1)"
        case .worseQuery:
            return "App data, App Group, System data, SystemGroup"
        case .containerOnly:
            return "Chỉ container của app (không cần App Group)"
        }
    }
}

// MARK: - Areas

/// Folders worse_query can hand out an extension for.
enum EscapeArea: String, CaseIterable {
    case appData
    case pluginKit
    case internalDaemon
    case appGroup
    case systemData
    case legacySystemData
    case systemGroup
    case mobileMedia
    case mobileLibrary

    var path: String {
        switch self {
        case .appData:
            return "/var/mobile/Containers/Data/Application"
        case .pluginKit:
            return "/var/mobile/Containers/Data/PluginKitPlugin"
        case .internalDaemon:
            return "/var/mobile/Containers/Data/InternalDaemon"
        case .appGroup:
            return "/var/mobile/Containers/Shared/AppGroup"
        case .systemData:
            return "/var/containers/Data/System"
        case .legacySystemData:
            return "/var/mobile/Containers/Data/System"
        case .systemGroup:
            return "/var/containers/Shared/SystemGroup"
        case .mobileMedia:
            return "/var/mobile/Media"
        case .mobileLibrary:
            return "/var/mobile/Library"
        }
    }

    var title: String {
        switch self {
        case .appData:      return "App data"
        case .pluginKit:    return "PlugInKit"
        case .internalDaemon: return "Internal daemon"
        case .appGroup:     return "App Group"
        case .systemData:   return "System data"
        case .legacySystemData: return "System data (legacy)"
        case .systemGroup:  return "SystemGroup"
        case .mobileMedia:  return "Media"
        case .mobileLibrary: return "Library"
        }
    }

    /// `/var/containers/Data/System` only exists from iOS 27 on; the older
    /// `/var/mobile/Containers/Data/System` is used before that.
    var requiresIOS27: Bool {
        self == .systemData
    }

    var requiresBeforeIOS27: Bool {
        self == .legacySystemData
    }
}

// MARK: - Core

enum EscapeCore {
    private static let stateLock = NSLock()
    private static var handles: [String: Int64] = [:]
    private static var failed: Set<String> = []
    private static var gestaltHandle: Int64 = -1
    private static var didBootstrap = false

    // MARK: Device

    static var version: (major: Int, minor: Int, patch: Int) {
        let v = ProcessInfo.processInfo.operatingSystemVersion
        return (v.majorVersion, v.minorVersion, v.patchVersion)
    }

    /// The App Group the signature actually authorised, if any.
    static var appGroupIdentifier: String? {
        guard let declared = Bundle.main.object(forInfoDictionaryKey: "OGIOSAppGroups") as? [String] else {
            return nil
        }
        return declared.first {
            FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: $0) != nil
        }
    }

    static var appGroupRoot: String? {
        guard let group = appGroupIdentifier else { return nil }
        return FileManager.default
            .containerURL(forSecurityApplicationGroupIdentifier: group)?
            .path
    }

    /// worse_query is usable: the OS still has the behaviour and we hold a group.
    static var worseQueryAvailable: Bool {
        og_wq_os_supported() && appGroupIdentifier != nil
    }

    static var activeRoute: EscapeRoute {
        if version.major >= 26 {
            return worseQueryAvailable ? .worseQuery : .containerOnly
        }
        return KernelExploit.hasSandboxAccess() ? .kernel : .containerOnly
    }

    // MARK: Lifecycle

    /// Repairs the App Group token cache and logs the chosen route.
    /// Safe to call more than once.
    static func bootstrap() {
        stateLock.lock()
        let alreadyDone = didBootstrap
        didBootstrap = true
        stateLock.unlock()
        guard !alreadyDone else { return }

        let v = version
        log("escape: iOS \(v.major).\(v.minor).\(v.patch)")

        if let group = appGroupIdentifier {
            let usable = og_wq_recover(group)
            log("escape: app group \(group) usable=\(usable) — \(og_wq_cache_state(group))")
        } else {
            log("escape: no App Group entitlement — worse_query disabled (containers still work through MHA)")
        }

        log("escape: route=\(activeRoute.rawValue) (\(activeRoute.detail))")
    }

    /// Drops every extension. Call when browsing stops or the app backgrounds
    /// for a long time.
    static func releaseAll() {
        stateLock.lock()
        let held = handles
        handles.removeAll()
        let gestalt = gestaltHandle
        gestaltHandle = -1
        stateLock.unlock()

        for (_, handle) in held {
            og_wq_release(handle)
        }
        if gestalt >= 0 {
            og_mg_release(gestalt)
        }
        log("escape: released \(held.count) extension(s)")
    }

    // MARK: Access

    /// Makes sure `path` is readable. Returns YES when the caller may proceed.
    @discardableResult
    static func ensureAccess(for path: String) -> Bool {
        guard !path.isEmpty else { return false }
        let target = normalized(path)

        if isInsideOwnContainer(target) {
            return true
        }
        if access(target, R_OK) == 0 {
            return true
        }
        guard worseQueryAvailable, let group = appGroupIdentifier else {
            return false
        }
        if let area = matchingArea(for: target), grant(area: area, group: group) {
            return access(target, R_OK) == 0
        }
        // Path outside every known area (a custom location inside /var):
        // grant the deepest ancestor that exists.
        return grantAncestor(of: target, group: group) && access(target, R_OK) == 0
    }

    /// Write test on a folder. Used by the diagnostics screen.
    static func canWrite(_ path: String) -> Bool {
        guard ensureAccess(for: path) else { return false }
        return access(path, W_OK) == 0
    }

    /// Grants the class-13 MobileGestalt route (iOS 27).
    static func enableMobileGestaltAccess() -> Bool {
        stateLock.lock()
        if gestaltHandle >= 0 {
            stateLock.unlock()
            return og_mg_writable()
        }
        stateLock.unlock()

        var error: NSString?
        let handle = og_mg_grant(&error)
        stateLock.lock()
        if handle >= 0 {
            gestaltHandle = handle
        }
        stateLock.unlock()

        if handle >= 0 {
            log("escape: MobileGestalt cache granted (handle \(handle))")
            return og_mg_writable()
        }
        let detail = error.map { $0 as String } ?? "unknown"
        log("escape: MobileGestalt grant failed — \(detail)")
        return false
    }

    // MARK: Status

    static func statusSummary() -> String {
        let v = version
        var lines: [String] = []
        lines.append("iOS \(v.major).\(v.minor).\(v.patch)")
        lines.append("Route: \(activeRoute.title)")
        lines.append(activeRoute.detail)

        if let group = appGroupIdentifier {
            lines.append("App Group: \(group)")
            lines.append("worse_query: \(og_wq_os_supported() ? "OS supported" : "patched on this build")")
            lines.append(og_wq_cache_state(group))
        } else {
            lines.append("App Group: none (sign with one to unlock System/App Group areas)")
            lines.append("worse_query: unavailable")
        }

        stateLock.lock()
        let granted = handles.keys.sorted()
        let broken = failed.sorted()
        stateLock.unlock()

        lines.append("Granted: \(granted.isEmpty ? "—" : granted.joined(separator: ", "))")
        if !broken.isEmpty {
            lines.append("Refused: \(broken.joined(separator: ", "))")
        }
        if version.major >= 27 {
            lines.append("MobileGestalt: \(og_mg_writable() ? "writable" : "not granted")")
        }
        return lines.joined(separator: "\n")
    }

    // MARK: Internals

    static func normalized(_ path: String) -> String {
        if path == "/var" {
            return "/private/var"
        }
        if path.hasPrefix("/var/") {
            return "/private" + path
        }
        return path
    }

    private static func isInsideOwnContainer(_ path: String) -> Bool {
        let own = [
            NSHomeDirectory(),
            NSTemporaryDirectory()
        ].filter { !$0.isEmpty }
        for root in own {
            let normalizedRoot = normalized(root)
            if path == normalizedRoot || path.hasPrefix(normalizedRoot + "/") {
                return true
            }
            if path == root || path.hasPrefix(root + "/") {
                return true
            }
        }
        return false
    }

    private static func matchingArea(for path: String) -> EscapeArea? {
        EscapeArea.allCases
            .filter { area in
                let major = EscapeCore.version.major
                if area.requiresIOS27 && major < 27 {
                    return false
                }
                if area.requiresBeforeIOS27 && major >= 27 {
                    return false
                }
                let root = normalized(area.path)
                return path == root || path.hasPrefix(root + "/")
            }
            .sorted { $0.path.count > $1.path.count }
            .first
    }

    private static func grant(area: EscapeArea, group: String) -> Bool {
        stateLock.lock()
        let alreadyGranted = handles[area.rawValue] != nil
        let alreadyFailed = failed.contains(area.rawValue)
        stateLock.unlock()

        if alreadyGranted {
            return access(normalized(area.path), R_OK) == 0
        }
        if alreadyFailed {
            return false
        }

        var error: NSString?
        let handle = og_wq_grant(area.path, group, &error)

        stateLock.lock()
        if handle >= 0 {
            handles[area.rawValue] = handle
        } else {
            failed.insert(area.rawValue)
        }
        stateLock.unlock()

        if handle >= 0 {
            log("escape: granted \(area.title) (handle \(handle))")
            return access(normalized(area.path), R_OK) == 0
        }
        let detail = error.map { $0 as String } ?? "unknown"
        log("escape: \(area.title) refused — \(detail)")
        return false
    }

    private static func grantAncestor(of path: String, group: String) -> Bool {
        var candidate = path
        while candidate.count > 1 {
            candidate = (candidate as NSString).deletingLastPathComponent
            if candidate.count <= 1 {
                return false
            }
            if access(candidate, R_OK) == 0 {
                return true
            }
            stateLock.lock()
            let cached = handles[candidate]
            let known = failed.contains(candidate)
            stateLock.unlock()
            if cached != nil {
                return access(candidate, R_OK) == 0
            }
            if known {
                continue
            }
            var error: NSString?
            let handle = og_wq_grant(candidate, group, &error)
            stateLock.lock()
            if handle >= 0 {
                handles[candidate] = handle
            } else {
                failed.insert(candidate)
            }
            stateLock.unlock()
            if handle >= 0 {
                log("escape: granted \(candidate) (handle \(handle))")
                return access(candidate, R_OK) == 0
            }
            let detail = error.map { $0 as String } ?? "unknown"
            log("escape: \(candidate) refused — \(detail)")
        }
        return false
    }
}
