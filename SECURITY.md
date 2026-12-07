# Bảo mật — Bộ Công Cụ YHCT (từ v11.18, cập nhật v11.21)

## Dữ liệu nằm ở đâu
- Ứng dụng **không có máy chủ**. Mọi dữ liệu người dùng (bệnh nhân, bệnh án, ghi chú, ảnh) lưu trong
  bộ nhớ trình duyệt (localStorage, IndexedDB) **trên chính máy của người dùng**.
- GitHub chỉ chứa tệp `index.html` (mã ứng dụng). Không có dữ liệu bệnh nhân nào trên GitHub,
  **trừ khi bạn tự đưa file sao lưu lên** — `.gitignore` và kiểm tra tự động trong `.github/workflows` chặn việc này.

## Các lớp bảo vệ đã có
| Lớp | Chống lại |
|---|---|
| Chống nhúng khung (frame-busting) | Trang lạ nhúng ứng dụng vào iframe để lừa bấm hoặc lấy dữ liệu |
| Lọc postMessage ở khung và ở từng module | Trang lạ gửi lệnh “sao lưu” / “khôi phục” để đọc hoặc ghi đè dữ liệu |
| `window.parent.postMessage` thay cho `window.top` | Module gửi dữ liệu nhầm sang trang bao ngoài |
| Content-Security-Policy | Mã độc (nếu lọt vào) gửi dữ liệu ra máy chủ lạ qua fetch, XHR, ảnh, form |
| `referrer: no-referrer`, `robots: noindex` | Lộ đường dẫn, bị máy tìm kiếm lập chỉ mục |
| Sao lưu mã hóa AES-GCM 256, PBKDF2-SHA256 600.000 vòng | File sao lưu bị lộ (USB, Zalo, email) |
| Làm sạch khi khôi phục | File sao lưu bị cài mã (script, `on*=`, `javascript:`, `__proto__`) |
| Nội dung 17 module mã hóa AES-256-GCM trong `index.html`; mở bằng mã truy cập (PBKDF2-SHA256) | Sao chép mã nguồn, dữ liệu chuyên môn từ kho Public hoặc trang web |
| Đăng nhập bắt buộc bằng PIN / vân tay / Face ID mỗi lần mở; module không tải trước khi mở khóa | Người cầm máy mở ứng dụng xem hồ sơ |
| Mã hóa trên máy (AES-256-GCM) hồ sơ bệnh nhân và phiếu khám; khóa dữ liệu chỉ ở trong bộ nhớ sau khi mở khóa | Đọc trộm dữ liệu bằng công cụ nhà phát triển, sao chép thư mục trình duyệt |
| Khóa dữ liệu bọc bởi PIN (PBKDF2-SHA256 600.000 vòng), mã khôi phục, passkey WebAuthn PRF | Dò PIN trực tiếp trên khóa; lộ một phương thức không lộ các phương thức khác |
| Tự khóa khi rời ứng dụng / không thao tác: tải lại trang, xóa khóa khỏi bộ nhớ | Máy bị bỏ quên khi đang mở |
| Chặn thử PIN sai: chờ tăng dần từ lần sai thứ 5 | Đoán PIN trên giao diện |

## Giới hạn cần biết
- **Phần khung (màn hình đăng nhập, mã bảo mật) vẫn đọc được**; chỉ 17 module nội dung được mã hóa. Thiết kế an toàn
  không dựa vào việc giấu phần khung.
- **Người đã có mã truy cập** về kỹ thuật vẫn trích được nội dung đã giải mã trong máy họ. Mã truy cập chỉ ngăn người
  không được cấp. Nếu một mã bị lộ: dựng bản mới đổi khóa nội dung và thu hồi mã đó (máy đã kích hoạt phải nhập mã mới).
- **Phạm vi mã hóa:** hồ sơ bệnh nhân (Quản Lý Bệnh Nhân) và phiếu Khám tổng quát YHHĐ. Dữ liệu tham khảo
  (Kho Vàng, Kho Thuốc, Từ Điển Huyệt, ảnh) chỉ được che bởi màn hình đăng nhập, không mã hóa trên máy.
- **PIN 6 số và tấn công ngoại tuyến:** người lấy được bản sao bộ nhớ trình duyệt có thể dùng máy mạnh dò hết
  1 triệu tổ hợp PIN. Với hồ sơ quan trọng, dùng mật khẩu dài ≥ 10 ký tự hoặc chỉ mở bằng passkey sinh trắc.
- Đếm lần nhập sai chỉ chặn đoán trên giao diện; người rành kỹ thuật có thể xóa bộ đếm (không lấy được dữ liệu nếu không biết PIN).
- Máy đã bị cài phần mềm gián điệp, hoặc trình duyệt có tiện ích độc hại, có thể đọc dữ liệu sau khi bạn mở khóa.
- Nhập dữ liệu riêng lẻ trong từng module (nút nhập JSON/Excel của module) chưa đi qua bộ làm sạch;
  chỉ nhập file do chính bạn tạo.
- Phông chữ Google Fonts và thư viện dự phòng từ jsDelivr được phép tải; các máy chủ khác bị chặn.

## Riêng iPhone/iPad (Safari)
- Safari có thể **xóa dữ liệu của trang web sau 7 ngày không mở** nếu chỉ dùng trong tab. Ứng dụng đã cài
  lên Màn hình chính không bị quy tắc này. Ứng dụng hiện hướng dẫn cài và nhắc sao lưu khi quá 14 ngày.
- File sao lưu được lưu qua bảng Chia sẻ (Lưu vào Tệp / AirDrop). Nên đặt mật khẩu trước khi gửi đi.
- Service worker chỉ lưu các tệp của ứng dụng (không lưu dữ liệu bệnh nhân) và chỉ hoạt động trên https.

## Báo lỗi bảo mật
Liên hệ trực tiếp tác giả PhuocLanh. Không mở Issue công khai cho lỗ hổng bảo mật.
