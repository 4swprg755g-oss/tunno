#!/usr/bin/env python3
"""EscapeCore v2 — add the two newer sandbox routes to the pinned 3105 source.

Run from the repository root, after the other override steps:

    python3 overrides/apply_escapecore.py

What it adds:

  * worse_query (forcequitOS)      iOS 26.0 – 26.7.x, 27.0 – 27.2
        reaches App data, PlugInKit, daemon containers, App Group,
        and on iOS 27 System data + SystemGroup
  * MobileGestalt class-13         iOS 27.x
        read/write on the live MobileGestalt cache
  * EscapeCore.swift               route selection, per-area grants, status text
  * SupportPolicy widening         iOS 26.2+ and every 27.x build stop being
                                   reported as unsupported

Everything is idempotent: running it twice changes nothing.
"""

from __future__ import annotations

import plistlib
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MODULE = ROOT / "overrides" / "escapecore"
APP = ROOT / "appsrc" / "ThreeOneOSFive"
PBX = ROOT / "appsrc" / "ThreeOneOSFive.xcodeproj" / "project.pbxproj"

MARK = "EscapeCore"

NEW_FILES = [
    ("exploit/worse_query.h", "3105W100", "sourcecode.c.h"),
    ("exploit/worse_query.m", "3105W101", "sourcecode.c.objc"),
    ("exploit/mcm_gestalt.h", "3105W102", "sourcecode.c.h"),
    ("exploit/mcm_gestalt.m", "3105W103", "sourcecode.c.objc"),
    ("helpers/EscapeCore.swift", "3105W104", "sourcecode.swift"),
]

COMPILE_UNITS = [  # file reference id used by the Sources build phase
    ("worse_query.m", "3105W101", "3105W200"),
    ("mcm_gestalt.m", "3105W103", "3105W201"),
    ("EscapeCore.swift", "3105W104", "3105W202"),
]

failures: list[str] = []


def fail(message: str) -> None:
    failures.append(message)


def patch_text(path: Path, old: str, new: str, label: str, marker: str | None = None) -> None:
    """Replace exactly one occurrence, or fail loudly like the other scripts."""
    if not path.is_file():
        fail(f"{label}: {path} not found")
        return
    text = path.read_text()
    if marker is not None and marker in text:
        print(f"  skip {label} (already applied)")
        return
    count = text.count(old)
    if count != 1:
        fail(f"{label}: anchor found {count} times in {path.name}")
        return
    path.write_text(text.replace(old, new, 1))
    print(f"  ok   {label}")


# --------------------------------------------------------------------------- #
# 1. copy the module
# --------------------------------------------------------------------------- #
def copy_module() -> None:
    if not MODULE.is_dir():
        fail("overrides/escapecore is missing")
        return
    for relative, _, _ in NEW_FILES:
        source = MODULE / Path(relative).name
        destination = APP / relative
        if not source.is_file():
            fail(f"module file missing: {source}")
            continue
        destination.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(source, destination)
    print(f"  ok   copied {len(NEW_FILES)} source files into {APP}")


# --------------------------------------------------------------------------- #
# 2. bridging header
# --------------------------------------------------------------------------- #
def patch_bridging_header() -> None:
    path = APP / "ThreeOneOSFive-Bridging-Header.h"
    if not path.is_file():
        fail("bridging header not found")
        return
    text = path.read_text()
    if 'exploit/worse_query.h' in text:
        print("  skip bridging header (already applied)")
        return
    anchor = '#import "exploit/bad_query.h"\n'
    if anchor not in text:
        fail("bridging header: bad_query import not found")
        return
    text = text.replace(
        anchor,
        anchor + '#import "exploit/worse_query.h"\n#import "exploit/mcm_gestalt.h"\n',
        1,
    )
    path.write_text(text)
    print("  ok   bridging header")


# --------------------------------------------------------------------------- #
# 3. Info.plist — declare the App Group the app will look for
# --------------------------------------------------------------------------- #
def patch_info_plist() -> None:
    path = APP / "Info.plist"
    if not path.is_file():
        fail("Info.plist not found")
        return
    info = plistlib.loads(path.read_bytes())
    if info.get("OGIOSAppGroups"):
        print("  skip Info.plist (already applied)")
        return
    info["OGIOSAppGroups"] = ["group.com.duyle.ogios"]
    path.write_bytes(plistlib.dumps(info))
    print("  ok   Info.plist: OGIOSAppGroups")


# --------------------------------------------------------------------------- #
# 4. Xcode project file
# --------------------------------------------------------------------------- #
def append_to_group(text: str, group_path: str, entries: list[str]) -> str:
    marker = f"/* {group_path} */ = {{"
    index = text.index(marker)
    child_start = text.index("children = (", index)
    child_end = text.index(");", child_start)
    addition = "".join(f"\n\t\t\t\t{entry}," for entry in entries)
    return text[:child_end] + addition + "\n\t\t\t" + text[child_end:]


def patch_project() -> None:
    if not PBX.is_file():
        fail("project.pbxproj not found")
        return
    text = PBX.read_text()
    if "3105W200" in text:
        print("  skip project.pbxproj (already applied)")
        return

    used = set(re.findall(r"\b(3105[A-Z0-9]{4})\b", text))
    wanted = [identifier for _, identifier, _ in NEW_FILES]
    wanted += [build_id for _, _, build_id in COMPILE_UNITS]
    clash = sorted(set(wanted) & used)
    if clash:
        fail(f"project.pbxproj already uses ids: {clash}")
        return

    build_lines = "".join(
        f'\t\t{build_id} /* {name} in Sources */ = {{isa = PBXBuildFile; fileRef = {ref_id}; }};\n'
        for name, ref_id, build_id in COMPILE_UNITS
    )
    file_lines = "".join(
        f'\t\t{identifier} /* {Path(relative).name} */ = {{isa = PBXFileReference; '
        f'lastKnownFileType = {kind}; path = {Path(relative).name}; sourceTree = "<group>"; }};\n'
        for relative, identifier, kind in NEW_FILES
    )

    text = text.replace("/* End PBXBuildFile section */", build_lines + "/* End PBXBuildFile section */", 1)
    text = text.replace("/* End PBXFileReference section */", file_lines + "/* End PBXFileReference section */", 1)

    text = append_to_group(text, "exploit", [
        f"{identifier} /* {Path(relative).name} */"
        for relative, identifier, _ in NEW_FILES
        if Path(relative).parent.name == "exploit"
    ])
    text = append_to_group(text, "helpers", [
        f"{identifier} /* {Path(relative).name} */"
        for relative, identifier, _ in NEW_FILES
        if Path(relative).parent.name == "helpers"
    ])

    # Sources build phase
    phase = text.index("isa = PBXSourcesBuildPhase;")
    files_start = text.index("files = (", phase)
    files_end = text.index(");", files_start)
    additions = "".join(f"\n\t\t\t\t{build_id}," for _, _, build_id in COMPILE_UNITS)
    text = text[:files_end] + additions + "\n\t\t\t" + text[files_end:]

    PBX.write_text(text)
    print("  ok   project.pbxproj: 5 file refs, 3 compile units")


# --------------------------------------------------------------------------- #
# 5. call sites
# --------------------------------------------------------------------------- #
def patch_call_sites() -> None:
    # App launch: repair the App Group cache and log the chosen route.
    patch_text(
        APP / "App.swift",
        '        log("app: 3105 launching — iOS \\(AppInfo.osVersion) (\\(AppInfo.osBuild)) \\(AppInfo.machineName)")\n',
        '        log("app: 3105 launching — iOS \\(AppInfo.osVersion) (\\(AppInfo.osBuild)) \\(AppInfo.machineName)")\n'
        '        // EscapeCore: repair the App Group token cache, pick the escape route.\n'
        '        EscapeCore.bootstrap()\n',
        "App.swift bootstrap",
        marker="EscapeCore.bootstrap()",
    )

    # Directory listing and text reading of foreign containers.
    patch_text(
        APP / "helpers" / "ContainerStore.swift",
        "    static func listFiles(at path: String) -> [FileEntry] {\n"
        "        let fm = FileManager.default\n",
        "    static func listFiles(at path: String) -> [FileEntry] {\n"
        "        let fm = FileManager.default\n"
        "        // EscapeCore: foreign container — get the extension first.\n"
        "        _ = EscapeCore.ensureAccess(for: path)\n",
        "ContainerStore.listFiles",
        marker="_ = EscapeCore.ensureAccess(for: path)\n        guard let items",
    )
    patch_text(
        APP / "helpers" / "ContainerStore.swift",
        "    static func readTextFile(at path: String, limit: Int = 200_000) -> String {\n",
        "    static func readTextFile(at path: String, limit: Int = 200_000) -> String {\n"
        "        _ = EscapeCore.ensureAccess(for: path)\n",
        "ContainerStore.readTextFile",
        marker="static func readTextFile(at path: String, limit: Int = 200_000) -> String {\n        _ = EscapeCore",
    )
    patch_text(
        APP / "helpers" / "ContainerStore.swift",
        "        // Fallback for iOS builds where MCM refuses to hand out sandbox\n",
        "        // EscapeCore: on iOS 26+ worse_query can hand out the app-data root\n"
        "        // even when the class-2 query is refused. Ask before walking inodes.\n"
        "        _ = EscapeCore.ensureAccess(for: appDataRoot)\n\n"
        "        // Fallback for iOS builds where MCM refuses to hand out sandbox\n",
        "ContainerStore.metadataScan",
        marker="_ = EscapeCore.ensureAccess(for: appDataRoot)",
    )

    # Every file operation asks for access before touching a path.
    patch_text(
        APP / "helpers" / "FileManagerService.swift",
        "    ) throws -> URLResourceValues {\n"
        "        guard fileManager.fileExists(atPath: url.path) else { throw missingError }\n",
        "    ) throws -> URLResourceValues {\n"
        "        // EscapeCore: paths outside the sandbox need their extension first.\n"
        "        _ = EscapeCore.ensureAccess(for: url.path)\n"
        "        guard fileManager.fileExists(atPath: url.path) else { throw missingError }\n",
        "FileManagerService.values",
        marker="_ = EscapeCore.ensureAccess(for: url.path)",
    )


# --------------------------------------------------------------------------- #
# 6. support table
# --------------------------------------------------------------------------- #
def patch_support_policy() -> None:
    path = APP / "helpers" / "SupportPolicy.swift"
    patch_text(
        path,
        '    static let verifiedIOS26Range = "26.0–26.6.1"',
        '    static let verifiedIOS26Range = "26.0–26.7.x"',
        "SupportPolicy iOS 26 range",
        marker='"26.0–26.7.x"',
    )
    patch_text(
        path,
        "        if major == 26 {\n"
        "            guard minor >= 0, patch >= 0 else { return false }\n"
        "            return minor < 6 || (minor == 6 && patch <= 1)\n"
        "        }\n"
        "\n"
        "        guard major == 27, minor == 0, patch == 0 else { return false }\n"
        "        return iOS27BetaNumber(for: build) != nil\n",
        "        if major == 26 {\n"
        "            guard minor >= 0, patch >= 0 else { return false }\n"
        "            return minor <= 7\n"
        "        }\n"
        "\n"
        "        // iOS 27: worse_query covers 27.0 – 27.2, and every later build\n"
        "        // still reaches app containers through MobileHouseArrest class-2.\n"
        "        if major == 27 {\n"
        "            return true\n"
        "        }\n"
        "\n"
        "        return false\n",
        "SupportPolicy iOS 27 support",
        marker="worse_query covers 27.0",
    )


# --------------------------------------------------------------------------- #
# 7. settings screen
# --------------------------------------------------------------------------- #
def patch_settings_view() -> None:
    path = APP / "views" / "SettingsView.swift"
    if not path.is_file():
        fail("SettingsView.swift not found")
        return
    text = path.read_text()
    if "EscapeCore.statusSummary()" in text:
        print("  skip SettingsView (already applied)")
        return
    anchor = (
        "                Section {\n"
        '                    HStack {\n'
        '                        Text(language.text("settings.current_version"))'
    )
    if text.count(anchor) != 1:
        fail("SettingsView: version section anchor not found once")
        return
    section = (
        "                Section {\n"
        '                    LabeledContent("Route", value: EscapeCore.activeRoute.title)\n'
        "                    Text(EscapeCore.statusSummary())\n"
        "                        .font(.caption.monospaced())\n"
        "                        .foregroundStyle(.secondary)\n"
        "                        .textSelection(.enabled)\n"
        "                } header: {\n"
        '                    Text("Escape engine")\n'
        "                }\n\n"
    )
    path.write_text(text.replace(anchor, section + anchor, 1))
    print("  ok   SettingsView: escape engine section")


# --------------------------------------------------------------------------- #
# 8. verification
# --------------------------------------------------------------------------- #
def verify() -> None:
    bridging = (APP / "ThreeOneOSFive-Bridging-Header.h").read_text()
    if "exploit/worse_query.h" not in bridging or "exploit/mcm_gestalt.h" not in bridging:
        fail("bridging header lost the new imports")

    if PBX.is_file():
        pbx = PBX.read_text()
        if pbx.count("{") != pbx.count("}"):
            fail("project.pbxproj braces are unbalanced")
        if pbx.count("(") != pbx.count(")"):
            fail("project.pbxproj parentheses are unbalanced")
        defined = set(re.findall(r"^\s*([0-9A-Z]{6,10})(?: /\*[^*]*\*/)? = \{", pbx, re.M))
        for _, ref_id, _ in COMPILE_UNITS:
            if ref_id not in defined:
                fail(f"project.pbxproj: fileRef {ref_id} has no object")
        for _, _, build_id in COMPILE_UNITS:
            if build_id not in defined:
                fail(f"project.pbxproj: build file {build_id} has no object")
        phase = re.search(r"isa = PBXSourcesBuildPhase.*?files = \((.*?)\);", pbx, re.S)
        if not phase:
            fail("project.pbxproj: Sources phase not found")
        else:
            entries = re.findall(r"3105W2\d\d", phase.group(1))
            if len(entries) != 3:
                fail(f"project.pbxproj: {len(entries)} new compile units in Sources, expected 3")

    info = plistlib.loads((APP / "Info.plist").read_bytes())
    if not info.get("OGIOSAppGroups"):
        fail("Info.plist: OGIOSAppGroups missing")
    if info.get("CFBundleIdentifier") != "com.apple.mobile.MobileHouseArrest":
        fail("Info.plist: CFBundleIdentifier changed — MobileHouseArrest would stop working")

    for relative, _, _ in NEW_FILES:
        if not (APP / relative).is_file():
            fail(f"missing file after install: {relative}")


def main() -> int:
    print("EscapeCore v2")
    copy_module()
    patch_bridging_header()
    patch_info_plist()
    patch_project()
    patch_call_sites()
    patch_support_policy()
    patch_settings_view()
    verify()

    if failures:
        print("\nFAILED:")
        for failure in failures:
            print(f"  - {failure}")
        return 1
    print("\nEscapeCore v2 installed: worse_query + MobileGestalt class-13 routes wired.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
