# Ghi nhận bản quyền nội dung bên thứ ba

## Mô hình giải phẫu 3D (module Điện châm KWD-808I)

- **"Z-Anatomy - The libre 3D atlas of anatomy - CC-BY-SA 4.0"**
  Nguồn: https://github.com/Z-Anatomy/Models-of-human-anatomy
  Giấy phép: Creative Commons Attribution-ShareAlike 4.0 International — https://creativecommons.org/licenses/by-sa/4.0/
- **"BodyParts3D - The Database Center for Life Science - CC-BY-SA 2.1 Japan"**
  Nguồn gốc dữ liệu mà Z-Anatomy dựa vào. Giấy phép: https://creativecommons.org/licenses/by-sa/2.1/jp/

Những thay đổi đã thực hiện: chỉ dùng các lớp vùng da (Regions of human body), hệ cơ và hệ xương;
chuyển hệ trục Blender (Z lên) sang Y lên; bỏ lớp dày của da; sửa chiều mặt các phần đối xứng;
giảm số tam giác; lượng tử hóa tọa độ 16 bit; tạo thêm lớp "khăn phủ" từ vùng da chậu.
Không dùng các phần mang giấy phép phi thương mại của Z-Anatomy (tai trong, thận).

Từ v11.28: tọa độ 418 huyệt (từ Đồng nhân kinh lạc 3D) được chuyển sang mô hình Z-Anatomy theo khung xương
và chiếu lên mặt da / mặt cơ; bảng vị trí này (KS3D_PTS) là dữ liệu suy ra từ mô hình nên cũng theo CC BY-SA 4.0.
Phương pháp và kết quả kiểm tra: `docs/KiemTra_418_Huyet_v11_28.md`.

**Dữ liệu mô hình 3D đã chỉnh sửa nói trên được phát hành lại theo CC BY-SA 4.0**, cùng ghi nguồn như trên.

## Ảnh mặt máy KWD-808I

Ảnh chụp mặt trước máy KWD-808I (nhãn hiệu Great Wall) do tác giả cung cấp, dùng làm minh họa thiết bị trong mô phỏng
học tập. Nhãn hiệu và hình dáng sản phẩm thuộc nhà sản xuất. Nên thay bằng ảnh tự chụp máy của mình nếu công khai rộng.

## Thư viện

- three.js r128 (MIT License) — https://github.com/mrdoob/three.js
