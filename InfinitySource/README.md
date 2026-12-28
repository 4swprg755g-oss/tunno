# Infinity 10.0 · bản dựng 107

Cần iOS 16 trở lên. Mã gói là `com.tuan2319v.midnight.infinity`. Màn hình chính, Avatar, Cơ thể và Cài đặt đều dùng Infinity. Thư mục `Host/` giữ mã cũ để lưu trữ, nằm ngoài target Xcode và XcodeGen. Bất kể tùy chọn trong các bản trước, ứng dụng không còn tab, công tắc hay lối tắt sang 3105.

## Dùng đúng bản mới

Giải nén gói Full, mở `Infinity-Tools/Infinity-Builder-10.0.html` trong trình duyệt hỗ trợ JavaScript và bấm **Bắt đầu build**. Builder này đã nhúng bản dựng 107. Bạn cũng có thể nạp trực tiếp ZIP Full mới vào Builder. **Build lại từ kho** chỉ dùng mã đã có trên nhánh nên không cập nhật ứng dụng trong lần đầu. Nên dùng kho riêng vì gói có nhạc bạn cung cấp.

## Máy build

Builder và hai workflow cố định **macOS 26 · Apple Silicon** bằng lệnh `runs-on: macos-26`. Cấu hình nằm trong tệp workflow, độc lập với cài đặt trình duyệt. Khi GitHub chưa cấp máy, quy trình chờ máy macOS 26 và không tự đổi sang nhóm máy khác.

Nếu kho đã có InfinitySource do Builder quản lý, chọn **Build lại từ kho** trong Builder mới để chỉ cập nhật workflow và chạy lại mã nguồn hiện có. Nếu dùng kho mới, chọn **Bắt đầu build**. Các lần chạy từ commit cũ vẫn dùng cấu hình tại commit đó.

## Nhật ký Xcode

Nếu biên dịch thất bại, mở **Actions → lần chạy mới nhất → Summary** và tìm **Xcode · Lỗi biên dịch**. Nhật ký đầy đủ của Builder nằm trong **Artifacts → Infinity-build-log**. Dùng **Bắt đầu build** trong Builder 107 để cập nhật mã nguồn từ bản cũ. Nếu Xcode báo lỗi, cuối bước biên dịch cũng sẽ hiện dòng lỗi đầu tiên khi có. **Build lại từ kho** chỉ dùng lại các tệp đang có trên GitHub.

## Nạp và bảo toàn dữ liệu

- Vào **Trang chủ → Nạp tệp → Nhập từ Tệp hoặc iCloud**. Có thể chọn đồng thời tối đa 12 tệp, 32 MiB mỗi tệp. ZIP tối đa 16 MiB và 12 MiB sau giải nén. Tối đa 64 mẫu và 64 MiB dữ liệu trong một lần xem. Tên trùng trong hai thư mục khác nhau được phân biệt bằng đường dẫn.
- Chọn assetindexer UnityFS tương thích, kể cả bản đã sửa, hoặc GLB có cấu hình Infinity hay Forma. Cũng có thể mở từ ứng dụng Tệp. Kiểm tra thông tin trước khi bấm **Nạp tệp đã chọn**. Với GLB, cấu hình áp dụng lên nguồn đang mở. Hủy và so sánh đều giữ phiên hiện tại.
- Bật **Lưu bản nhập vào Thư viện** để lưu nguyên dữ liệu của mẫu đã mở. Bản trùng tên và nội dung được dùng lại. **Thư viện → Bản nhập** là các bản nhận từ ngoài. **Đã tạo** là kết quả xuất. **Lấy lại nguồn** tạo bản sao riêng từ trước khi chỉnh trong Infinity.
- **Nạp tệp → Nạp lại bản gốc** thay các chỉnh sửa chưa lưu bằng mẫu 46.192 hoặc 46.096 byte của tệp YML đã cung cấp. Chỉ hai mẫu này có mã SHA-256 trùng danh sách gốc. Để xuất, mở **Bản gốc đã khóa** ở Trang chủ. Hãy chọn đúng phiên bản theo nguồn của bạn. Ứng dụng không suy ra nội dung nguyên bản của một phiên bản khác chỉ từ kích thước tệp.
- Bản từng ghim ở bản cũ vẫn có thể mở như bản nhập nếu còn trên máy. Các bản lưu trong ứng dụng có thể mất khi gỡ ứng dụng. Hãy xuất các tệp quan trọng ra ngoài trước.

## Avatar và bảng thông số dọc

**Chọn mẫu** và các thanh chỉnh nằm trong cùng một bảng. Mặc định khi nạp mới là **Đầu và cổ**. Các mẫu **AIM Dị Tật**, **AIM Drag USP** và **AIM R8** vẫn dùng được với mã đã lưu.

### Hạ đầu về ngực

1. Mở **Avatar → Nạp từ Tệp**. Chọn assetindexer UnityFS hoặc ZIP chứa tệp UMA chưa nén, có đủ bộ xương nam và nữ. Có thể dùng bản đã chỉnh. Chọn **Nạp tệp đã chọn** rồi mở **Kiểm tra tệp nguồn** để xem các dấu hiệu bất thường.
2. Trong **Chọn mẫu → Đầu và cổ**, nhấn **Ngực**. Tinh chỉnh hạ đầu, ngang và trước sau theo phần trăm. Cả hai nhân vật cùng nhận các trục đã chỉnh. Các nút Nam và Nữ chỉ đổi mô hình xem trước. **Theo tệp** bỏ điều chỉnh vị trí và **Gốc** đặt lại vị trí chuẩn của hai bộ xương. Với đầu đã cắt, hãy dùng **Cơ thể → Đầu → Trên cổ** trước nếu muốn hiện lại.
3. Nhấn **Tạo tệp Đầu và cổ**, xem thông số đọc lại và lưu bản mới. Có thể nạp lại để kiểm tra. Với **Cơ thể → Đầu → Ngực**, hãy chọn bản **Xương** khi xuất. Mục Lưới ghi ma trận hiển thị, có thể để các điểm gắn ở vị trí cũ.
4. Đầu thật được nhận diện theo mã và quan hệ đầu → cổ → ngực. Chương trình đặt trục đầu tại vị trí chuẩn tương đối với cổ rồi di chuyển cổ trong hệ tọa độ thân riêng của mỗi bộ xương. Không sửa các điểm gắn ba lô hoặc vũ khí chỉ vì chúng cùng mang tên đầu. Mô hình 3D là bản xem trước. Phụ kiện, mắt hoặc hoạt ảnh từ tệp khác và cách trò chơi xác nhận sát thương nằm ngoài phạm vi kiểm tra của công cụ.

### Kiểm tra chỉ đọc

Trong các tệp đã cung cấp, một số điểm gắn ba lô hoặc vũ khí bị đổi thành tên đầu. Có mẫu đổi tên cổ thành đầu, rút ngắn tên xương ngực và có mẫu khác đặt thành phần m33 của ma trận hai ngón tay thành 500 và 256. Các giá trị này có thể gây biến dạng hình ảnh. Chưa có bằng chứng xác định nguyên nhân mất đồng đội. Kiểm tra không tự sửa bất kỳ mục nào. Hai bộ xương mẫu có 48 và 43 xương, không tìm thấy xương mắt riêng theo tên.

### Các mẫu dùng tọa độ cục bộ

1. Vào **Avatar → Nạp từ Tệp** để chọn một tệp assetindexer UnityFS hoặc ZIP chứa tệp tương thích. Có thể dùng bản đã sửa. Kiểm tra tên, dung lượng và dòng **AIM R8** rồi chạm **Nạp tệp đã chọn**.
2. Chọn mẫu **AIM R8** để xem các thanh vị trí, xoay và tỉ lệ theo chiều dọc. Kéo thanh, bấm dấu cộng hoặc trừ hoặc chạm số để nhập Float32. **X** chỉnh dọc, **Z** chỉnh ngang, **Y** chỉnh trước và sau. Đây là hướng tham khảo trong hệ trục cục bộ. Xoay X, Y, Z và W là bốn thành phần quaternion, không tính theo độ.
3. Các thông số đã chỉnh áp dụng cho cả hai bộ xương. Nút Nam và Nữ trên mô hình chỉ đổi nhân vật xem trước. Để dùng lại các trục vị trí vừa chỉnh khi chọn mẫu khác, bật **Giữ vị trí khi đổi mẫu**.
4. **Lưu mẫu** lưu những thay đổi để dùng lại. Chọn **Tạo tệp AIM R8** rồi **Lưu tệp đã tạo** hoặc **Lưu vào Tệp trên iPhone**. Mở lại bằng **Nạp từ Tệp** để kiểm tra kết quả.

### AIM R8

Infinity tìm điểm gắn tay trái theo mã xương trong từng bộ xương Nam và Nữ. Tên thông thường là `bone_Left_Weapon`. Infinity có thể đọc lại một số tệp đã đổi tên điểm gắn. Nếu không tìm được liên kết hợp lệ ở cả hai bộ xương, ứng dụng ngừng xuất R8. Dữ liệu được đọc theo cấu trúc của từng tệp, không phụ thuộc vị trí cố định hay việc các số trong tệp còn khớp mẫu.

- **Theo tệp** bỏ chỉnh sửa R8 và giữ giá trị riêng của từng nhân vật. Thanh chưa chỉnh hiển thị số của Nam. Xem số riêng của từng bên trong **Đối chiếu số từ tệp**.
- **Mẫu R8** đặt 10 giá trị tham chiếu cho cả hai bên. Khi chỉ chỉnh một thanh, các trường khác vẫn giữ giá trị trong tệp, trừ khi đã chọn Mẫu R8 hoặc mang theo thay đổi trước đó.
- Tọa độ, góc xoay và tỉ lệ là số Float32. Tên, độ dài và liên kết xương được giữ nguyên. Mô hình xem trước minh họa cơ thể và không thể hiện đường ngắm. Điểm gắn này không phải xương đầu. Tác dụng trong trò chơi chưa được kiểm chứng.

| Trường | Float32 tham chiếu | Nguồn |
|---|---|---|
| Vị trí X | -0.0533402413 | Đoạn trích |
| Vị trí Y | -0.00351470942 | Đoạn trích |
| Vị trí Z | -0.000763432938 | Đoạn trích |
| Xoay X | 0.00634028483 | Đoạn trích |
| Xoay Y | 0.041255556 | Đoạn trích |
| Xoay Z | -0.037034899 | Tệp mẫu Nam |
| Xoay W | 0.998441875 | Tệp mẫu Nam |
| Tỉ lệ X | 1.00000048 | Tệp mẫu Nam |
| Tỉ lệ Y | 1.00000012 | Tệp mẫu Nam |
| Tỉ lệ Z | 0.999999762 | Đoạn trích |

### Các chế độ khác

- **AIM Drag USP** dùng chung vị trí X, Y, Z và tỉ lệ của điểm gắn lưng cho hai bộ xương. Infinity giữ phép xoay riêng của từng bên và dựng lại danh sách 12 mục.
- **AIM Dị Tật** mặc định hoán đổi tên cổ và hông. Chỉ những trục vị trí đã chỉnh được ghi vào hai xương đầu. Đảo tên hai lần phục hồi tên cũ. Dùng bản gốc nếu muốn phục hồi cả vị trí.
- **Cơ thể** tự bật đồng bộ cho các lần chỉnh sau khi nạp tệp. Không cần chuyển qua lại giữa hai mẫu. Các giá trị sẵn có vẫn được giữ cho đến khi bạn chỉnh. Muốn chỉnh riêng một bên, dùng **Đồng bộ Nam + Nữ → Tắt đồng bộ**.

## YouTube trong ứng dụng

Vào **Cài đặt → YouTube**, dán liên kết, chọn **Mở video** rồi nhấn phát. Khi trình phát báo đã bắt đầu, cửa sổ tự thu gọn sau khoảng 1,6 giây. Chạm biểu tượng YouTube để mở lại. Mũi tên cho phép đổi vị trí, nút đóng dừng video. Có thể tắt **Tự thu gọn YouTube khi phát**. Một số video không cho phép nhúng. iOS hoặc YouTube có thể dừng phát khi cửa sổ thu gọn.

Khi bật nhạc nền trong ứng dụng, Infinity đóng cửa sổ video. Để mở lại, dùng **Mở lại video gần nhất** trong Cài đặt. Ứng dụng chỉ nhớ video này trong phiên hiện tại.

## Nhạc nền

Vào **Trang chủ → Nhạc & video** hoặc **Cài đặt → Nhạc nền**. Bản `The Spectre` là MP3 bạn đã cung cấp, dài khoảng 64 giây. Nhạc lặp khi ở trong ứng dụng và dừng khi ra ngoài. Tắt chế độ im lặng để nghe. Có thể chỉnh âm lượng, nhập nhạc cá nhân và chọn lại bài đi kèm.

## Avatar và mô hình 3D

- Mở **Avatar → AIM Dị Tật**. Chọn **Nam** hoặc **Nữ**, nhấn **Theo tệp / Xem trước** để đối chiếu. Chọn **Tạo tệp AIM Dị Tật** rồi **Lưu tệp đã tạo**.
- Chế độ này đổi đồng thời mọi chuỗi đúng chữ hoa thường `bone_Neck` và `bone_Hips` trong toàn bộ bản sao. Infinity kiểm tra thao tác đổi tên hai chiều trước khi ghi các trục vị trí mà bạn chọn. Tệp giữ nguyên kích thước.
- Mô hình lưới được dựng riêng cho Infinity. Khi nhận diện tên cổ và hông đã đảo, mô hình dang tay. Đây là quy ước hiển thị trong ứng dụng. Tệp không chứa lệnh tạo tư thế này và chưa xác nhận kết quả trong trò chơi.
- Kéo để xoay, chụm hai ngón để thu phóng. Dùng nút căn khung khi thay đổi tỉ lệ lớn. Để xuất GLB có tư thế mới, nạp kết quả vừa tạo rồi vào Cơ thể và chọn xuất mô hình 3D. Dữ liệu xuất GLB gồm mô hình hiển thị và thông số có thể nạp lại trong Infinity.

## Dựng ứng dụng

Có thể dùng Builder 10.0 với ZIP đã nhúng sẵn. Kiểm tra kho, nhánh và tệp thay đổi trước khi xác nhận. Chỉ nhập token GitHub trực tiếp vào Builder. Builder giải nén vào InfinitySource và dùng workflow riêng. Nếu dùng kho riêng và giải nén ZIP vào gốc kho, chạy workflow **Build Infinity 10.0**. IPA xuất từ Actions chưa ký. Cần ký hợp lệ để cài.

Trên macOS, mở MidnightInfinity.xcodeproj và chọn scheme MidnightInfinity. Dự án có sẵn tài nguyên. Tệp project.yml dùng cho XcodeGen. Mã dựng mô hình nằm trong ModelSource. Nếu muốn sửa mô hình, chạy `npm install` và `npm run build` tại thư mục đó để tạo lại ba tài nguyên trong Resources. Không cần Node để mở và biên dịch dự án đã đóng gói bằng Xcode.


### Khi GitHub chưa cấp máy

Nếu Annotations báo “The job was not acquired by Runner”, GitHub chưa giao việc cho máy macOS. Hãy chờ rồi thử lại trên macOS 26. Bản xuất cho iPhone vẫn dùng arm64. GitHub quyết định thời gian xếp hàng.

1. Giải nén gói Full mới. Mở Infinity-Tools/Infinity-Builder-10.0.html trong trình duyệt có hỗ trợ chạy JavaScript. Chọn đúng kho.
2. Bấm **Build lại từ kho** để giữ nguyên InfinitySource trên nhánh mặc định. Trang kiểm tra dữ liệu do Builder quản lý. Lần đầu trang cập nhật workflow chuẩn của Builder sau khi bạn xác nhận. Trang sẽ dừng nếu gặp workflow lạ hoặc nguồn đã bị sửa thủ công. Để build mã nguồn mới trong ZIP, dùng **Bắt đầu build**.
3. Sau khi đã nâng cấp workflow, có thể vào Actions → Infinity IPA → Run workflow, chọn nhánh và giữ trống digest để dùng bản nguồn đã lưu. Nút Re-run jobs trên lần chạy cũ vẫn dùng cấu hình của lần đó. Mỗi lượt build có thể phát sinh phí.

Nếu trình duyệt không mở HTML, tệp Infinity-Tools/infinity-ipa.yml trong gói Full là bản workflow riêng cho kho có InfinitySource và .infinity-build/source-tree.txt của Builder. So sánh với .github/workflows/infinity-ipa.yml trước khi cập nhật. Nếu giải nén dự án thẳng vào gốc kho, dùng Build Infinity 10.0 có sẵn ở .github/workflows/build-infinity-100.yml.
