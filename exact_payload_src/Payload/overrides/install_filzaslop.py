#!/usr/bin/env python3
from pathlib import Path
import subprocess

base=Path("appsrc")
folder=base/"ThreeOneOSFive"/"filzaslop"
folder.mkdir(parents=True,exist_ok=True)
for name in ("MCMBridge.h","MCMBridge.m","MCMFilzaIntegration.h","MCMFilzaIntegration.m"):
    p=Path("filzaslop-src/FilzaSlop-main")/name
    assert p.exists(),str(p)
    (folder/name).write_bytes(p.read_bytes())
(folder/"FilzaSlopBridge.m").write_bytes(Path("overrides/FilzaSlopBridge.m").read_bytes())
# Keep the user-supplied bridge independent of 3105's existing similarly named helper.
header = folder/"MCMBridge.h"
header.write_text("#define MCMBridgeAvailable FilzaSlopMCMBridgeAvailable\n"
                  "#define MCMEnumerateIdentifiersForClass FilzaSlopMCMEnumerateIdentifiersForClass\n"
                  + header.read_text())

pbx=base/"ThreeOneOSFive.xcodeproj"/"project.pbxproj"
s=pbx.read_text()
names=["MCMBridge.m","MCMFilzaIntegration.m","FilzaSlopBridge.m"]
for i,name in enumerate(names):
    fid=f"F17A000000000000000001{i:02d}"
    bid=f"F17A000000000000000002{i:02d}"
    s=s.replace("/* End PBXFileReference section */",f'\t\t{fid} /* {name} */ = {{isa = PBXFileReference; lastKnownFileType = sourcecode.c.objc; path = ../filzaslop/{name}; sourceTree = "<group>"; }};\n/* End PBXFileReference section */',1)
    s=s.replace("/* End PBXBuildFile section */",f'\t\t{bid} /* {name} in Sources */ = {{isa = PBXBuildFile; fileRef = {fid}; }};\n/* End PBXBuildFile section */',1)
    # Insert near existing sources reference
    assert "\t\t\t\t3105A112 /* FileBrowserView.swift */," in s
    s=s.replace("\t\t\t\t3105A112 /* FileBrowserView.swift */,",f'\t\t\t\t3105A112 /* FileBrowserView.swift */,\n\t\t\t\t{fid} /* {name} */,',1)
    assert "\t\t\t\t3105L205," in s
    s=s.replace("\t\t\t\t3105L205,",f'\t\t\t\t3105L205,\n\t\t\t\t{bid},',1)
pbx.write_text(s)
print("FilzaSlop MCM Objective-C sources added")
