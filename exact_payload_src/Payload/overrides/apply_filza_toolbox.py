#!/usr/bin/env python3
"""Integrate standalone, permission-scoped file tools into the existing 3105 browser."""
from pathlib import Path

source_path = Path("appsrc/ThreeOneOSFive/views/FileBrowserView.swift")
toolbox_path = Path("overrides/FilzaAdvancedToolbox.swift")
source = source_path.read_text()
toolbox = toolbox_path.read_text()

def patch(old: str, new: str) -> None:
    global source
    count = source.count(old)
    if count != 1:
        raise SystemExit(f"Unexpected upstream FileBrowserView.swift: {old[:72]!r}, found {count}")
    source = source.replace(old, new, 1)

patch(
    "    @State private var fileSearchText = \"\"\n",
    "    @State private var fileSearchText = \"\"\n"
    "    @State private var advancedToolsTarget: ToolboxFileTarget?\n"
    "    @State private var showsDeepSearch = false\n",
)

patch(
    "            ToolbarItem(placement: .navigationBarTrailing) {\n"
    "                sortMenu\n"
    "            }\n",
    "            ToolbarItem(placement: .navigationBarTrailing) {\n"
    "                Button {\n"
    "                    showsDeepSearch = true\n"
    "                } label: {\n"
    "                    Image(systemName: \"text.magnifyingglass\")\n"
    "                }\n"
    "                .accessibilityLabel(\"Tìm kiếm sâu trong thư mục\")\n"
    "            }\n"
    "            ToolbarItem(placement: .navigationBarTrailing) {\n"
    "                sortMenu\n"
    "            }\n",
)

patch(
    "        .sheet(item: $replacementRequest) { request in\n",
    "        .sheet(item: $advancedToolsTarget) { target in\n"
    "            FilzaAdvancedInspector(target: target)\n"
    "        }\n"
    "        .sheet(isPresented: $showsDeepSearch) {\n"
    "            FilzaDeepSearch(rootPath: containerPath, startingPath: currentPath)\n"
    "        }\n"
    "        .sheet(item: $replacementRequest) { request in\n",
)

patch(
    "        ShareLink(item: URL(fileURLWithPath: entry.path)) {\n",
    "        if !entry.isDirectory {\n"
    "            Button {\n"
    "                advancedToolsTarget = ToolboxFileTarget(\n"
    "                    url: URL(fileURLWithPath: entry.path),\n"
    "                    rootPath: containerPath\n"
    "                )\n"
    "            } label: {\n"
    "                Label(\"Công cụ nâng cao · Text / Plist / Hex / SHA-256\",\n"
    "                      systemImage: \"chevron.left.forwardslash.chevron.right\")\n"
    "            }\n"
    "        }\n"
    "        ShareLink(item: URL(fileURLWithPath: entry.path)) {\n",
)


# A second, optional pass adds favorites without replacing the existing
# FileBrowser clipboard, multi-select, and context-menu actions.
patch(
    "    @State private var showsDeepSearch = false\n",
    "    @State private var showsDeepSearch = false\n"
    "    @State private var showsFavorites = false\n",
)
patch(
    "            ToolbarItem(placement: .navigationBarTrailing) {\n"
    "                sortMenu\n"
    "            }\n",
    "            ToolbarItem(placement: .navigationBarTrailing) {\n"
    "                Button { showsFavorites = true } label: {\n"
    "                    Image(systemName: \"star\")\n"
    "                }\n"
    "                .accessibilityLabel(\"Thư mục yêu thích\")\n"
    "            }\n"
    "            ToolbarItem(placement: .navigationBarTrailing) {\n"
    "                sortMenu\n"
    "            }\n",
)
patch(
    "        .sheet(item: $replacementRequest) { request in\n",
    "        .sheet(isPresented: $showsFavorites) {\n"
    "            FilzaFavoritesView(rootPath: containerPath)\n"
    "        }\n"
    "        .sheet(item: $replacementRequest) { request in\n",
)
patch(
    "        ShareLink(item: URL(fileURLWithPath: entry.path)) {\n",
    "        Button {\n"
    "            let added = ToolboxBookmarks.toggle(entry.path)\n"
    "            operationNotice = FileReplacementNotice(\n"
    "                title: added ? \"Đã thêm Yêu thích\" : \"Đã bỏ Yêu thích\",\n"
    "                message: entry.name\n"
    "            )\n"
    "        } label: {\n"
    "            Label(\"Đánh dấu / Bỏ đánh dấu\", systemImage: \"star\")\n"
    "        }\n"
    "        ShareLink(item: URL(fileURLWithPath: entry.path)) {\n",
)

if "struct FilzaAdvancedInspector" in source or "struct FilzaDeepSearch" in source:
    raise SystemExit("Duplicate advanced file tools")

source_path.write_text(source.rstrip() + "\n\n" + toolbox)
assert "struct FilzaAdvancedInspector" in source_path.read_text()
assert "FilzaAdvancedInspector(target: target)" in source_path.read_text()
print("Installed Filza-style editor, SHA-256, deep search and reversible backups")
