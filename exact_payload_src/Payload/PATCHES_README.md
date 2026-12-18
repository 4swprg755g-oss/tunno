# Preloaded 3105 patches

This source archive includes seven original `.3105` packages in `PreloadedPatches/`
and the ready-to-import archive `3105_7_PATCH_IMPORT.zip`.

## Important integration detail

The supplied project contains a prebuilt app executable in
`exact_payload_src/Payload/3105.app/3105`. The GitHub Actions workflow packages
that exact prebuilt app; it does not compile the placeholder SwiftUI files into
the shipped executable.

The app's installed-patch list is backed by its private app Documents workspace.
Adding package files to the source tree or app bundle does not, by itself, add
them to that private workspace. The seven packages are therefore supplied as
an import pack; import them through 3105's built-in `.3105` import flow.

The original patch files are preserved byte-for-byte. Their encrypted payloads
were not altered.
