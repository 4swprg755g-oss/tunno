#!/bin/bash
set -euo pipefail

PROJECT_NAME="App3105"
SCHEME_NAME="App3105"
BUILD_DIR="build"

rm -rf "$BUILD_DIR" Payload "$PROJECT_NAME.ipa"
mkdir -p "$BUILD_DIR"

xcodebuild -project "$PROJECT_NAME.xcodeproj" \
    -scheme "$SCHEME_NAME" \
    -configuration Release \
    -sdk iphoneos \
    -destination "generic/platform=iOS" \
    -derivedDataPath "$BUILD_DIR/DerivedData" \
    CODE_SIGNING_ALLOWED=NO \
    CODE_SIGNING_REQUIRED=NO \
    CODE_SIGN_IDENTITY="" \
    ENABLE_USER_SCRIPT_SANDBOXING=NO \
    ARCHS=arm64 \
    ONLY_ACTIVE_ARCH=NO \
    build

APP_PATH=$(find "$BUILD_DIR/DerivedData/Build/Products/Release-iphoneos" -maxdepth 2 -name "*.app" -type d | head -n 1 || true)
if [ -z "$APP_PATH" ] || [ ! -d "$APP_PATH" ]; then
    echo "ERROR: Built .app bundle not found in $BUILD_DIR/DerivedData" >&2
    exit 1
fi

mkdir -p Payload
cp -Rp "$APP_PATH" "Payload/$PROJECT_NAME.app"

if [ -f "Payload/$PROJECT_NAME.app/$PROJECT_NAME" ]; then
    chmod 755 "Payload/$PROJECT_NAME.app/$PROJECT_NAME"
fi

if [ -f "Resources/ents.plist" ] && command -v ldid >/dev/null 2>&1; then
    echo "Signing with ldid using Resources/ents.plist..."
    ldid -SResources/ents.plist "Payload/$PROJECT_NAME.app/$PROJECT_NAME"
fi

zip -qry "$PROJECT_NAME.ipa" Payload
unzip -tq "$PROJECT_NAME.ipa"
ls -lh "$PROJECT_NAME.ipa"
