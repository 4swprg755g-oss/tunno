# Infinity 10.0 · bản dựng 110

Cần iOS 16 trở lên. Mã gói là `com.tuan2319v.midnight.infinity`. Màn hình chính, Avatar, Cơ thể và Cài đặt đều dùng Infinity. Thư mục `Host/` giữ mã cũ để lưu trữ, nằm ngoài target Xcode và XcodeGen. Bất kể tùy chọn trong các bản trước, ứng dụng không còn tab, công tắc hay lối tắt sang 3105.

## Dùng đúng bản mới

Trong Builder trên web, chọn **Nạp bản 110** rồi **Bắt đầu build** để đưa mã nguồn mới lên kho. Nên dùng kho riêng. Nếu đã tự sửa InfinitySource, hãy sao lưu bản đang dùng trước khi nạp ZIP mới.

Giải nén gói Full, mở `Infinity-Tools/Infinity-Builder-10.0.html` trong trình duyệt hỗ trợ JavaScript và bấm **Bắt đầu build**. Builder này đã nhúng bản dựng 110. Bạn cũng có thể nạp trực tiếp ZIP Full mới vào Builder. **Build lại từ kho** chỉ dùng mã đã có trên nhánh nên không cập nhật ứng dụng trong lần đầu. Nên dùng kho riêng vì gói có nhạc bạn cung cấp.

## Máy build

Mặc định là **macOS 26 · Apple Silicon**. Nếu GitHub báo thiếu máy ARM, trong Builder hãy chọn **Intel** ở mục **Máy build lần này**. Dùng **Build lại từ kho** để cập nhật workflow và giữ nguyên thư mục InfinitySource do Builder quản lý. Kiểm tra tên kho, nhánh và máy được chọn rồi xác nhận. Nếu muốn thay mã nguồn đang có bằng mã trong ZIP, dùng **Bắt đầu build**.

Hai loại máy đều chạy macOS 26. Bản xuất iPhone luôn dùng arm64 và được kiểm tra bằng lipo. Nếu tự chạy từ Actions, vào **Run workflow** rồi đánh dấu **Dùng macOS 26 Intel**. Nút **Re-run jobs** giữ lựa chọn cũ.

Trong **Tự động**, Builder ưu tiên Apple Silicon. Trước khi xác nhận, nếu lượt gần nhất trên nhánh mặc định trong 24 giờ đã thất bại sau ít nhất 12 phút chờ mà không được cấp máy ARM, Builder đề xuất Intel. Chọn **Intel** để gửi thẳng lượt Intel hoặc **Apple Silicon** để chỉ dùng ARM. Bản web có thể chọn sẵn Intel bằng tham số `?host=intel`. Luôn cần xác nhận trước khi gửi.

Tùy chọn **Đổi sang Intel nếu ARM hết chỗ** cần giữ trang mở. Sau khi xác nhận GitHub không cấp máy ARM, Builder đợi 30 giây, kiểm tra lại lượt chạy và commit rồi mới gửi tối đa một lượt mới với đầu vào Intel. Lượt cũ vẫn hiện lỗi trên GitHub. Không gửi thêm nếu Xcode đã chạy, lượt cũ bị hủy, nhánh đã thay đổi hoặc không xác định được trạng thái. Giờ máy có thể tính phí theo gói GitHub.

## Nhật ký Xcode

Nếu biên dịch thất bại, mở **Actions → lần chạy mới nhất → Summary** và tìm **Xcode · Lỗi biên dịch**. Nhật ký đầy đủ của Builder nằm trong **Artifacts → Infinity-build-log**. Dùng **Bắt đầu build** trong Builder 110 để cập nhật mã nguồn từ bản cũ. Nếu Xcode báo lỗi, cuối bước biên dịch cũng sẽ hiện dòng lỗi đầu tiên khi có. **Build lại từ kho** chỉ dùng lại các tệp đang có trên GitHub.

## Nạp và bảo toàn dữ liệu

- Vào **Trang chủ → Nạp tệp → Nhập từ Tệp hoặc iCloud**. Có thể chọn đồng thời tối đa 12 tệp, 32 MiB mỗi tệp. ZIP tối đa 16 MiB và 12 MiB sau giải nén. Tối đa 64 mẫu và 64 MiB dữ liệu trong một lần xem. Tên trùng trong hai thư mục khác nhau được phân biệt bằng đường dẫn.
- Chọn assetindexer UnityFS tương thích, kể cả bản đã sửa, hoặc GLB có cấu hình Infinity hay Forma. Cũng có thể mở từ ứng dụng Tệp. Kiểm tra thông tin trước khi bấm **Nạp tệp đã chọn**. Với GLB, cấu hình áp dụng lên nguồn đang mở. Hủy và so sánh đều giữ phiên hiện tại.
- Bật **Lưu bản nhập vào Thư viện** để lưu nguyên dữ liệu của mẫu đã mở. Bản trùng tên và nội dung được dùng lại. **Thư viện → Bản nhập** là các bản nhận từ ngoài. **Đã tạo** là kết quả xuất. **Lấy lại nguồn** tạo bản sao riêng từ trước khi chỉnh trong Infinity.
- **Nạp tệp → Nạp lại bản gốc** thay các chỉnh sửa chưa lưu bằng mẫu 46.192 hoặc 46.096 byte của tệp YML đã cung cấp. Chỉ hai mẫu này có mã SHA-256 trùng danh sách gốc. Để xuất, mở **Bản gốc đã khóa** ở Trang chủ. Hãy chọn đúng phiên bản theo nguồn của bạn. Ứng dụng không suy ra nội dung nguyên bản của một phiên bản khác chỉ từ kích thước tệp.
- Bản từng ghim ở bản cũ vẫn có thể mở như bản nhập nếu còn trên máy. Các bản lưu trong ứng dụng có thể mất khi gỡ ứng dụng. Hãy xuất các tệp quan trọng ra ngoài trước.

## Chỉnh Avatar ở bản 110

1. Mở **Avatar → Nạp từ Tệp**, chọn assetindexer. Một tệp hợp lệ sẽ tự mở nếu chưa có thay đổi. Nếu có bảng chọn, nhấn **Nạp tệp đã chọn**. Với ZIP từ Asset Diff, chọn A hoặc B bằng đường dẫn hiển thị dưới tên. CSV là báo cáo, cần nạp tệp nhị phân để chỉnh. Bản này đọc UnityFS một CAB không nén hoặc nén LZ4/LZ4HC, với hai khung UMA hỗ trợ. Tệp nén dùng bản làm việc đã giải nén, dung lượng khi xuất có thể khác. Giữ bản nhập trong thư viện để phục hồi đúng dữ liệu ban đầu.
2. Chọn **Đầu và cổ**, **AIM Dị Tật**, **AIM Drag USP**, **AIM R8**, **AIMHEAD** hoặc **Gắn đầu vào thân**. Cả sáu có mục Đầu và cổ với vị trí, kích thước và góc cúi từ −85° đến +85°. Chọn Ngực rồi xem từ bên để kiểm tra. Các thay đổi áp dụng cho hai bộ khung. Mở **Chỉnh cơ thể cho Nam và Nữ** để đặt chiều dài, độ dày cổ, kích cỡ thân và các cột.
3. Dùng **Tạo tệp**, xem kết quả đọc lại và **Lưu vào Tệp trên iPhone**. Trong **Cơ thể → Xuất**, chọn **Giữ thông số xương** nếu cần mở lại. Bản lưới sử dụng ma trận, nên các thanh xương có thể hiển thị số cũ.
4. Tư thế áp dụng cho đầu theo mã xương và cho các điểm gắn R8 hoặc Drag đã mang tên đầu ở thân trên. Cúi dùng góc dương, ngả sau dùng góc âm. Thao tác đặt tư thế có thể hiện lại đầu đã cắt. Tóc, mắt hoặc phụ kiện thuộc tệp khác cần dữ liệu riêng. Mô hình chỉ dùng để kiểm tra tư thế, không kiểm chứng kết quả trong trò chơi.

### AIMHEAD

Vào **Avatar → Chọn mẫu → 4 · AIMHEAD** để dùng dữ liệu đã tích hợp. Mở **Nạp từ Tệp** rồi chọn CSV nếu muốn đọc lại một bảng tương thích. CSV chỉ chứa thông số và cần một assetindexer làm nền. Để sửa bản ngoài, mở assetindexer đó trước. Tệp âm thanh được mở ở Cài đặt.

Mỗi khung có 10 số Float32 B. Bản nam có ba tỉ lệ 1.5555551 và bản nữ 1.5. Các trường còn lại trùng nhau. Infinity nhận diện điểm gắn theo mã trong từng khung, bỏ qua cột vị trí byte và đọc lại kết quả sau khi ghi. Mỗi thanh chỉnh chung chỉ thay đổi trục đã chọn. Chọn **Đặt lại mẫu** để hủy chỉnh số. Nếu cần giữ đúng 20 số CSV, dùng **Theo tệp** trong phần Đầu và cổ, giữ kích thước theo tệp và xuất **Xương**. Đổi góc hoặc kích cỡ có thể làm thay đổi các giá trị cuối tệp.

### Gắn đầu vào thân và cách xuất

Đầu gắn trực tiếp vào thân trên (Spine1) trên hai bộ khung. Chọn Ngực, Bụng hoặc Hông, sau đó chỉnh các hướng và góc cúi. Thanh **Cổ đi theo đầu** đặt phần dịch chuyển của cổ. 0% giữ cổ ở vị trí chuẩn, 100% di chuyển cổ hết quãng đường. Tắt **Giữ vị trí khi đổi mẫu** nếu cần trở về vị trí mặc định khi chuyển mẫu.

- **Xương** giữ thông số để chỉnh tiếp. Đầu và cổ cùng nhận một phần dịch chuyển trong Đầu và cổ, Drag và R8. Dị Tật vẫn dời cả cụm từ cổ và đổi tên như cũ.
- **Lưới** chuyển các thay đổi phù hợp sang ma trận của từng bộ khung. Mỗi xương được đối chiếu bằng mã trong đúng bộ khung kể cả khi đổi tên làm dịch vị trí bản ghi. Các thanh có thể hiện số gốc khi mở lại tệp lưới. Để sửa tiếp, dùng **Chỉnh tiếp bằng bản Xương** ở màn hình xuất.
- Sau khi tạo tệp, kiểm tra các số đã đọc lại cho Nam và Nữ. Các bộ phận thuộc tài nguyên riêng như mắt, tóc hoặc trang bị cần dữ liệu của chính tài nguyên đó. Các mẫu chỉ xử lý tư thế trong tệp, không xác định kết quả bắn.

### AIM R8

Khi chọn R8, Infinity dùng 10 giá trị Float32 cột B của Infinity-Bones.csv, đặt tên bone_Head và liên kết xương cha theo mã bone_Spine1. Mã gốc của điểm gắn vẫn giữ nguyên. Bảng gửi chỉ có Nam, nên Nữ dùng cùng thông số theo chế độ đồng bộ. Bốn thành phần xoay được giữ đúng như CSV, dù độ dài quaternion khoảng 0,686. **Theo tệp** ở đầu bảng R8 bỏ áp dụng mẫu. Nút **Theo tệp** ở mục Đầu và cổ chỉ đặt lại tư thế. Sau khi chỉnh tư thế, vị trí và xoay của điểm gắn có thể đổi theo.

### AIM Drag USP và AIM Dị Tật

Drag dùng điểm gắn ba lô, thay tên và giá trị trên hai bộ khung mà không dựng lại danh mục. Dị Tật đảo hai tên cổ và hông. Nạp bản đã đảo rồi chạy lại sẽ đảo ngược tên. Dùng bản sao ban đầu nếu cần phục hồi toàn bộ thông số.

## YouTube trong ứng dụng

Vào **Cài đặt → YouTube**, dán liên kết, chọn **Mở video** rồi nhấn phát. Khi trình phát báo đã bắt đầu, cửa sổ tự thu gọn sau khoảng 1,6 giây. Chạm biểu tượng YouTube để mở lại. Mũi tên cho phép đổi vị trí, nút đóng dừng video. Có thể tắt **Tự thu gọn YouTube khi phát**. Một số video không cho phép nhúng. iOS hoặc YouTube có thể dừng phát khi cửa sổ thu gọn.

Khi bật nhạc nền trong ứng dụng, Infinity đóng cửa sổ video. Để mở lại, dùng **Mở lại video gần nhất** trong Cài đặt. Ứng dụng chỉ nhớ video này trong phiên hiện tại.

## Nhạc nền

Mở **Cài đặt → Nhạc khi mở ứng dụng**. Danh sách có bốn tệp đã cung cấp. Bài Telegram đứng đầu, tiếp theo là Không bằng lừa dối, Đâu đâu cũng là em và The Spectre. Nhạc tự chạy trong ứng dụng khi cài mới, chuyển sang bài tiếp theo và lặp lại danh sách. Khi nâng cấp, Infinity giữ thiết lập bật hoặc tắt trước đó. Nếu đã tắt, nhấn Phát để bật lại. Bài hát và mức âm lượng được lưu trên máy.

**Nhập nhạc từ Tệp** nhận một tệp riêng tối đa 64 MiB. Nếu giải mã thành công, bài mới được lưu cục bộ và bắt đầu phát. Không chia sẻ kho chứa nhạc và mã nguồn riêng khi chưa có quyền.

## Avatar và mô hình 3D

- Mở **Avatar → AIM Dị Tật**. Chọn **Nam** hoặc **Nữ**, nhấn **Theo tệp / Xem trước** để đối chiếu. Chọn **Tạo tệp AIM Dị Tật** rồi **Lưu tệp đã tạo**.
- Chế độ này đổi đồng thời mọi chuỗi đúng chữ hoa thường `bone_Neck` và `bone_Hips` trong toàn bộ bản sao. Infinity kiểm tra thao tác đổi tên hai chiều trước khi ghi các trục vị trí mà bạn chọn. Tệp giữ nguyên kích thước.
- Mô hình lưới được dựng riêng cho Infinity. Khi nhận diện tên cổ và hông đã đảo, mô hình dang tay. Đây là quy ước hiển thị trong ứng dụng. Tệp không chứa lệnh tạo tư thế này và chưa xác nhận kết quả trong trò chơi.
- Kéo để xoay, chụm hai ngón để thu phóng. Dùng nút căn khung khi thay đổi tỉ lệ lớn. Để xuất GLB có tư thế mới, nạp kết quả vừa tạo rồi vào Cơ thể và chọn xuất mô hình 3D. Dữ liệu xuất GLB gồm mô hình hiển thị và thông số có thể nạp lại trong Infinity.

## Dựng ứng dụng

Có thể dùng Builder 10.0 với ZIP đã nhúng sẵn. Kiểm tra kho, nhánh và tệp thay đổi trước khi xác nhận. Chỉ nhập token GitHub trực tiếp vào Builder. Builder giải nén vào InfinitySource và dùng workflow riêng. Nếu dùng kho riêng và giải nén ZIP vào gốc kho, chạy workflow **Build Infinity 10.0**. IPA xuất từ Actions chưa ký. Cần ký hợp lệ để cài.

Trên macOS, mở MidnightInfinity.xcodeproj và chọn scheme MidnightInfinity. Dự án có sẵn tài nguyên. Tệp project.yml dùng cho XcodeGen. Mã dựng mô hình nằm trong ModelSource. Nếu muốn sửa mô hình, chạy `npm install` và `npm run build` tại thư mục đó để tạo lại ba tài nguyên trong Resources. Không cần Node để mở và biên dịch dự án đã đóng gói bằng Xcode.


### Khi GitHub chưa cấp máy

Khi gặp “The job was not acquired by Runner”, bước Xcode chưa bắt đầu. GitHub quyết định thời gian chờ của từng nhóm máy. Có thể chuyển sang nhóm máy còn lại cho lượt tiếp theo.

Tệp Infinity-Tools/infinity-ipa.yml dành cho kho có InfinitySource. Workflow ở .github/workflows/build-infinity-100.yml dành cho dự án Xcode ở thư mục gốc.
