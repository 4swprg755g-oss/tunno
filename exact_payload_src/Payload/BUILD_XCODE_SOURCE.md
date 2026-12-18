# Build giao diện mới (xcode_source)

App đang cài trên máy là **binary prebuilt** → không dùng file SwiftUI.
Muốn thấy UI 2 tab (Trang chủ + Chức năng AIM) phải build từ source.

## Cách 1 — Máy Mac + Xcode

```bash
unzip 3105_UI_AimOnly.zip -d App3105-src
cd App3105-src
chmod +x build.sh
./build.sh
```

Ra file `App3105.ipa` → ký bằng ESign / TrollStore / Sideloadly rồi cài.

## Cách 2 — GitHub Actions

1. Push repo lên GitHub
2. Actions → **Auto Build Single IPA** → **Run workflow**
3. Chọn `build_mode` = **xcode_source** (không để prebuilt)
4. Tải artifact `App3105-Single-IPA`

## Lưu ý

- Mode **prebuilt** (mặc định khi push) = binary gốc 5 tab, **không** có UI mới.
- Mode **xcode_source** = compile `MainView.swift` mới (2 tab + AIM toggle).
- Logic import/apply patch thật nằm trong binary prebuilt; bản xcode_source hiện là UI + toggle state (log), chưa bridge exploit.
