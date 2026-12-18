#!/usr/bin/env python3
"""Add strictly validated read-only schema 9 application-replace support."""
from pathlib import Path

p = Path("appsrc/ThreeOneOSFive/helpers/PatchPackageCodec.swift")
s = p.read_text()

def replace_once(original, replacement):
    global s
    if s.count(original) != 1:
        raise RuntimeError("unexpected upstream source; cannot safely patch")
    s = s.replace(original, replacement)

replace_once(
    "    private static let minimumSchemaVersion = 1\n",
    """    private static let minimumSchemaVersion = 1

    // External schema 9 may only be read after validating its extended
    // operations and container kinds. Writers remain limited to v1-v3.
    private static func canReadSchemaVersion(_ version: Int) -> Bool {
        (minimumSchemaVersion...latestSchemaVersion).contains(version)
            || version == 9
    }
""",
)

replace_once(
    "        let decoder = PropertyListDecoder()\n"
    "        let payload = try decoder.decode(Payload.self, from: payloadData)",
    """        if envelope.schemaVersion == 9 {
            try validateSchema9ApplicationReplacementPayload(payloadData)
        }
        let decoder = PropertyListDecoder()
        let payload = try decoder.decode(Payload.self, from: payloadData)""",
)

replace_once(
    "    static func validate(_ project: PatchProject) throws {",
    """    // Reject v9 features not implemented by this version of 3105.
    // New container kinds or operations MUST NOT be silently ignored.
    private static func validateSchema9ApplicationReplacementPayload(
        _ data: Data
    ) throws {
        let decoded = try PropertyListSerialization.propertyList(
            from: data, options: [], format: nil
        )
        guard let payload = decoded as? [String: Any],
              Set(payload.keys).isSubset(of: Set(["project", "replacementDigests"])),
              let project = payload["project"] as? [String: Any],
              Set(project.keys).isSubset(of: Set([
                "id", "name", "author", "isPrivate", "createdAt", "updatedAt",
                "bundleIdentifiers", "appGroupIdentifiers",
                "systemAppGroupIdentifiers", "settings", "directories", "rules"
              ])),
              let groupIDs = project["appGroupIdentifiers"] as? [String],
              let systemGroupIDs = project["systemAppGroupIdentifiers"] as? [String],
              let settings = project["settings"] as? [Any],
              groupIDs.isEmpty, systemGroupIDs.isEmpty, settings.isEmpty,
              let rules = project["rules"] as? [[String: Any]],
              let directories = project["directories"] as? [[String: Any]],
              !rules.isEmpty,
              rules.allSatisfy({ rule in
                  Set(rule.keys).isSubset(of: Set([
                    "id", "bundleID", "relativePath", "replacementFilename",
                    "replacementData", "operation", "containerKind"
                  ])) &&
                  (rule["containerKind"] as? String) == "application" &&
                  (rule["operation"] as? String) == "replace"
              }),
              directories.allSatisfy({ directory in
                  Set(directory.keys).isSubset(of: Set([
                    "id", "bundleID", "relativePath", "containerKind"
                  ])) &&
                  (directory["containerKind"] as? String) == "application"
              }) else {
            throw PatchPackageError.unsupportedVersion
        }
    }

    static func validate(_ project: PatchProject) throws {""",
)

replace_once(
    "guard (minimumSchemaVersion...latestSchemaVersion).contains(envelope.schemaVersion) else {",
    "guard canReadSchemaVersion(envelope.schemaVersion) else {",
)
replace_once(
    "(minimumSchemaVersion...latestSchemaVersion).contains(\n"
    "                    envelope.keyAADVersion ?? envelope.schemaVersion\n"
    "                  )",
    "canReadSchemaVersion(\n"
    "                    envelope.keyAADVersion ?? envelope.schemaVersion\n"
    "                  )",
)
p.write_text(s)
print("Schema 9 decoder guard and typed application-replace validator installed")
