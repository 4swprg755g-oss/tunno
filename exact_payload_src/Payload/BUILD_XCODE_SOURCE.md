# Build UI mới

## Run workflow (GitHub)
1. Actions → Auto Build Single IPA → **Run workflow**
2. Nếu thấy dropdown **build_mode**: chọn **xcode_source**
3. Workflow đã đặt **default = xcode_source** khi Run workflow
4. Đợi job xong (vài phút, không phải ~10s) → tải artifact IPA

Push vẫn = prebuilt (app gốc). Chỉ **Run workflow** mới ra UI mới.

## Mac
```bash
chmod +x build.sh && ./build.sh
```
