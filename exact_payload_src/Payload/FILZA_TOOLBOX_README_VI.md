# 3105 Midnight v3.0 — Trình quản lý tệp nâng cao

Đây là tiện ích độc lập sử dụng SwiftUI và các dịch vụ quản lý tệp sẵn có của dự án mã nguồn 3105. **Không sao chép tệp thực thi, mã nguồn hoặc tài sản của Filza.**

## Cách dùng

1. Mở **3105 → Dữ liệu**.
2. Chọn khu vực 3105, hoặc game đã phát hiện **Free Fire / Liên Quân**.
3. Mở thư mục, chạm giữ một tệp và chọn **Công cụ nâng cao · Text / Plist / Hex / SHA-256**.
4. Xem thông tin, sửa văn bản UTF-8, sửa plist ở dạng XML, hoặc sửa dữ liệu Hex theo từng byte.
5. Chọn **Lưu → Sao lưu và lưu tệp**. Trình quản lý tạo bản sao trong thư mục Documents của 3105 và thay tệp bằng cơ chế ghi nguyên tử có sẵn.
6. Trong tab **Thông tin**, có thể kiểm tra SHA-256, tạo bản sao dự phòng hoặc khôi phục bản cũ; mọi thao tác khôi phục đều sao lưu phiên bản hiện tại trước.
7. Nút **kính lúp** trên thanh công cụ dùng để tìm tên tệp/thư mục đệ quy. Nút **ngôi sao** mở danh sách Yêu thích; chạm giữ tệp hoặc thư mục để đánh dấu.
8. Các tính năng gốc vẫn còn: sao chép, di chuyển, đổi tên, tạo tệp/thư mục, xóa, chọn nhiều mục, nhập/xuất, xem nhanh, ZIP và Patch .3105.

## Giới hạn & an toàn

- Ứng dụng **không tự cấp quyền root, không bỏ qua sandbox, không tự nhận quyền truy cập dữ liệu game**. Nếu quyền truy cập iOS không cho phép, thao tác sẽ thất bại.
- Editor Text/Plist tối đa 2 MiB, Hex tối đa 128 KiB để tránh quá tải bộ nhớ; tệp lớn vẫn có thể xem thông tin và tính SHA-256.
- Tệp nhị phân không phải UTF-8 không được mở như văn bản có thể ghi.
- Plist được kiểm tra cấu trúc trước khi lưu và cố gắng giữ nguyên định dạng gốc (binary hoặc XML).
- Không sửa symlink và không mở đường dẫn bên ngoài container đã được phép.
- Hiện chỉ dùng nén/giải nén **ZIP** của 3105. Giải nén RAR/7z, shell SSH, root filesystem, sửa quyền hệ thống và cài IPA ngoài cơ chế ký hợp lệ **không được tích hợp**.
- Đóng game trước khi thay dữ liệu, kiểm tra tính tương thích của patch và luôn bảo toàn dữ liệu gốc. Sửa tệp game có thể gây lỗi ứng dụng hoặc vi phạm điều khoản game.

## Kiểm thử

GitHub Actions macOS 15 biên dịch iOS Release (arm64) không ký và kiểm tra gói IPA. Đây là kiểm tra biên dịch, **không phải xác nhận các thao tác hoạt động trên iPhone thực tế**.

## Cài đặt

File IPA trong GitHub Actions là **unsigned**. Dùng chứng chỉ, profile hợp lệ để ký bằng ESign hoặc công cụ tương đương trước khi cài.
