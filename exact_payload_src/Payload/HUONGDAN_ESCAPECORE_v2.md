# EscapeCore v2 — nâng cấp engine đọc/ghi ngoài sandbox cho OGIOS/3105

Bản nâng cấp này gắn thêm **2 route mới** vào pipeline build hiện tại của anh,
lấy từ 4 tác giả anh chỉ định. Repo anh vẫn là repo override — em **không sửa
source gốc 3105**, chỉ thêm 1 bước patch vào workflow.

---

## 1. Đã thêm gì

| Đường dẫn | Loại | Việc nó làm |
|---|---|---|
| `overrides/escapecore/worse_query.h/.m` | mới | Route **worse_query** (forcequitOS) cho iOS 26.0–26.7.x và 27.0–27.2. Đổi chỗ `Library/Caches` của App Group thành symlink trỏ tới thư mục cần đọc, xin sandbox extension, rồi trả lại nguyên trạng. Có `flock` chống chạy song song và tự phục hồi nếu app chết giữa lúc đổi. |
| `overrides/escapecore/mcm_gestalt.h/.m` | mới | Route **class-13 MobileGestalt** (0xjohnnydev) cho iOS 27: đọc/ghi `com.apple.MobileGestalt.plist`, không cần App Group. |
| `overrides/escapecore/EscapeCore.swift` | mới | Bộ điều phối: chọn route theo iOS, xin quyền theo từng vùng trước khi đọc, cache handle, hiện trạng thái trong Settings. |
| `overrides/escapecore/OGIOS.entitlements` | mới | App Group + get-task-allow, để import khi ký bằng eSign/TrollStore. |
| `overrides/apply_escapecore.py` | mới | Script ghép: copy file, thêm vào pbxproj, khai báo bridging header, thêm `OGIOSAppGroups` vào Info.plist, gắn call site, mở rộng bảng phiên bản. Chạy 2 lần không đổi gì. |
| `.github/workflows/build-3105-midnight-ipa.yml` | sửa | Thêm 1 step **“Apply EscapeCore v2”** sau bước FilzaSlop, trước bước build. Có grep kiểm tra sau khi ghép. |

Vùng đọc/ghi mở thêm so với trước:

| Vùng | Trước | Sau |
|---|---|---|
| Container app (`Data/Application`) | MHA class-2 | MHA + worse_query (dự phòng) |
| App Group (`Shared/AppGroup`) | ✗ | ✓ |
| PlugInKit / daemon container | ✗ | ✓ |
| System data (`/var/containers/Data/System`) | ✗ | ✓ iOS 27 |
| SystemGroup (`systemgroup.apple.*`) | ✗ | ✓ iOS 27 |
| MobileGestalt cache | ✗ | ✓ iOS 27 (class-13) |

---

## 2. Cách áp vào repo của anh

Giải nén file zip em gửi, nó **đã là repo của anh + bản nâng cấp**:

```
overrides/escapecore/…            ← 6 file mới
overrides/apply_escapecore.py     ← script ghép
.github/workflows/…               ← workflow đã thêm 1 step
HUONGDAN_ESCAPECORE_v2.md         ← file này
BAOCAO_ESCAPECORE_v2.txt           ← báo cáo kỹ thuật
```

Push lên branch `build/3105-v31-scan-restore-b14` (đúng branch workflow đang
nghe) → Actions tự chạy → tải artifact IPA như cũ. Tên file IPA **không đổi**,
nên nếu anh đang chia sẻ link cố định thì không phải sửa gì.

Nếu anh muốn tự áp lên bản repo hiện tại thay vì dùng zip: chỉ cần copy
`overrides/escapecore/`, `overrides/apply_escapecore.py` và thêm 1 step vào
workflow (xem file workflow trong zip).

---

## 3. Ký và cài — chỗ này quan trọng

`worse_query` **chỉ chạy khi profile ký có App Group** `group.com.duyle.ogios`.

- **Có App Group** → route `worse_query + MHA`: đọc được App Group, SystemGroup,
  System data, container của mọi app.
- **Không có** (cert chia sẻ, đa số cert bán sẵn) → app tự bỏ qua worse_query,
  chạy ở mức **MHA container**. Không crash, không treo, chỉ hẹp hơn.

Muốn có App Group: Apple Developer → Identifiers → App Groups → tạo
`group.com.duyle.ogios` → gán cho App ID `com.apple.mobile.MobileHouseArrest` →
tạo profile mới → ký bằng eSign/TrollStore và **import `OGIOS.entitlements`**.

⚠️ **Đừng đổi `CFBundleIdentifier`.** Nó đang là
`com.apple.mobile.MobileHouseArrest` — chính cái tên đó là điều kiện của lỗi
MobileHouseArrest. Đổi là mất luôn đường đọc container.

---

## 4. Kiểm tra sau khi cài

Mở app → **Settings → Escape engine**:

```
iOS 26.4.1
Route: worse_query + MHA
App data, App Group, System data, SystemGroup
App Group: group.com.duyle.ogios
worse_query: OS supported
Caches folder, saved copy none
Granted: appData, appGroup, systemGroup
```

Đọc là biết ngay đang ở đâu:

| Dòng | Ý nghĩa |
|---|---|
| `Route: worse_query + MHA` | ăn cả 2 route |
| `Route: MobileHouseArrest` | profile thiếu App Group (vẫn đọc container được) |
| `worse_query: patched on this build` | iOS 27.3+ — Apple đã vá, chỉ còn MHA |
| `Granted: …` | những vùng đã lấy được quyền |
| `Refused: systemGroup` | vùng đó bị từ chối, xem dòng lỗi trong app log |

Test thực tế:

1. Tab Files → mở container 1 app bất kỳ → phải thấy `Documents`, `Library`, `tmp`.
2. Vào sâu `Library/Preferences` → mở 1 file plist → phải đọc được.
3. Copy 1 file vào container app khác → mở lại xem còn không.
4. iOS 27: mở mục MobileGestalt → phải báo `writable`.
5. Tắt app giữa lúc đang duyệt (vuốt lên), mở lại → log phải hiện
   `escape: app group … usable=1` (tự phục hồi cache).

---

## 5. Đã kiểm những gì — và chưa kiểm gì

**Đã kiểm trong môi trường của em:**

- Chạy `apply_escapecore.py` trên **đúng commit gốc** `a72617e` của
  YangJiiii/3105 (không phải bản mô phỏng) → 12/12 patch ăn, chạy lần 2 ra 11
  dòng “skip” (idempotent).
- Chạy **toàn bộ pipeline** của anh trong sandbox theo đúng thứ tự: UI override →
  schema9 → Filza toolbox → FilzaSlop → EscapeCore. Không bước nào đụng nhau.
- `project.pbxproj` sau khi ghép: parse được bằng parser pbxproj thật, 3 file
  mới đều nằm trong Sources, không có id treo.
- Ngoặc `{}` `()` cân bằng ở cả 3 file mới; YAML workflow parse OK (12 step).

**Chưa kiểm:**

- **Chưa biên dịch.** Máy em không có Xcode nên chưa build thử. Lần build đầu
  trên Actions có thể vướng 1–2 lỗi cú pháp — gửi em log là sửa trong 1 lượt.
- **Chưa chạy trên máy thật.** Em không có iPhone. Hành vi sandbox là dựa trên
  code + README của 4 tác giả.

---

## 6. Giới hạn — nói thật trước

1. **iOS 27.3+**: worse_query đã bị Apple vá (từ 27.3 beta 2). Route còn lại là
   MHA (container từng app). Muốn mở lại SystemGroup trên 27.3+ thì phải thêm
   **hotd0g** (route thứ hai của WQFiles, qua siriactionsd + bookmark FileProvider).
   Cái đó cần người dùng chọn 1 folder làm “carrier” và ~1700 dòng code — em để
   vòng sau, anh nói một câu là em làm.
2. **Giấy phép**: worse_query là GPL-3.0. Gắn vào project thì project thành
   derivative GPL-3.0. Phát hành nội bộ thì không ai kiểm, nhưng em vẫn báo trước.
3. **App Group không có trên cert dùng chung** — xem mục 3.
4. **class-13 chỉ đụng MobileGestalt cache**, không đụng container app. Nó không
   thay thế MHA, chỉ mở thêm đúng 1 file plist.

---

## 7. Ghi công

- **forcequitOS** — worse_query, sandbox escape iOS 26/27 (GPL-3.0)
- **kolbicz** — WQFiles: kiến trúc nhiều route + fallback, xử lý cache token an
  toàn, cách chọn route theo iOS
- **sasobhabha** — Gester: route class-7 app group / class-2 fallback trên 27.x
- **0xjohnnydev** — MobileHouseArrest class-2 + class-13 MobileGestalt
  (chính là backend FilzaSlop anh đang dùng)
