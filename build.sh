#!/bin/bash
set -e

PROJECT_NAME="OGIOSBUILDEscapeCorev2"
SCHEME_NAME="OGIOSBUILDEscapeCorev2"
BUILD_DIR="build"

rm -rf "$BUILD_DIR" Payload "$PROJECT_NAME.ipa"
mkdir -p "$BUILD_DIR"

xcodebuild -project "$PROJECT_NAME.xcodeproj" \
    -scheme "$SCHEME_NAME" \
    -configuration Release \
    -sdk iphoneos \
    -derivedDataPath "$BUILD_DIR/DerivedData" \
    CODE_SIGNING_ALLOWED=NO \
    CODE_SIGNING_REQUIRED=NO \
    CODE_SIGN_IDENTITY="" \
    build

APP_PATH=$(find "$BUILD_DIR/DerivedData" -name "*.app" -type d | head -n 1)
mkdir -p Payload
cp -R "$APP_PATH" "Payload/$PROJECT_NAME.app"
if [ -f "Resources/ents.plist" ] && command -v ldid >/dev/null 2>&1; then
    ldid -SResources/ents.plist "Payload/$PROJECT_NAME.app/$PROJECT_NAME"
fi
zip -qry "$PROJECT_NAME.ipa" Payload