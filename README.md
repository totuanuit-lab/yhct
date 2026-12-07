# Bộ Công Cụ YHCT

Ứng dụng một tệp HTML, chạy ngoại tuyến trên điện thoại, iPad, máy tính: Kho Vàng Bệnh Lý, Kho Thuốc,
Từ Điển Huyệt Đạo, Quản Lý Bệnh Nhân, Đồng Nhân Kinh Lạc 3D, điện châm KWD-808I, siêu âm trị liệu
AK-CS-01, máy vật lý trị liệu MPT8-12, bút dò huyệt HW-508B và các công cụ khám, lý luận YHCT.

**Phiên bản:** 11.21 · **Tác giả:** PhuocLanh · © Bảo lưu mọi quyền (xem `LICENSE`).

## Sử dụng
- Mở đường dẫn ứng dụng do tác giả cung cấp (Cloudflare Pages hoặc GitHub Pages, xem `HUONG_DAN_TRIEN_KHAI.md`). Lần đầu tải khoảng 21 MB; các lần sau mở ngay từ bộ nhớ máy và **dùng được khi mất mạng**.
- **iPhone/iPad:** mở bằng Safari → nút Chia sẻ → **Thêm vào MH chính** → mở từ biểu tượng YHCT. Chạy toàn màn hình
  và Safari không tự xóa dữ liệu sau 7 ngày không mở. Không mở file `.html` từ ứng dụng Tệp: bản xem trước của iOS không chạy JavaScript.
- **Android/máy tính:** mở bằng Chrome hoặc Edge; có thể cài như ứng dụng (menu ⋮ → Cài đặt ứng dụng / Thêm vào màn hình chính).
- Dữ liệu bạn nhập chỉ lưu trên máy đang dùng. Dùng **⬇️ Sao lưu** (nên đặt mật khẩu) để chuyển máy.
- Nút **🛡️ Bảo mật** trên thanh tiêu đề: bật khóa ứng dụng, xem các lớp bảo vệ.

## Mã truy cập (từ v11.21)
- Nội dung 17 công cụ được **mã hóa ngay trong `index.html`**: kho để Public thì người xem mã chỉ thấy chuỗi vô nghĩa.
- Máy mới mở ứng dụng phải nhập **mã truy cập** do tác giả cấp (một lần trên mỗi máy), sau đó vào bằng PIN / vân tay.
- Mã truy cập không nằm trong kho. Tác giả giữ mã chủ và cấp mã nhóm cho từng lớp / phòng khám.

## Đăng nhập
- Lần đầu mở: tạo **mã PIN** (≥ 6 số hoặc mật khẩu ≥ 8 ký tự), chép **mã khôi phục** 20 ký tự, rồi (tùy chọn) đăng ký **vân tay / Face ID / Windows Hello**.
- Mỗi lần mở ứng dụng, hoặc quay lại sau khi rời ứng dụng quá thời gian cài đặt, phải mở khóa lại.
- Vân tay / Face ID chỉ dùng được khi mở qua https (GitHub Pages) trên trình duyệt hỗ trợ passkey PRF: Safari 18+ (iPhone/iPad/Mac), Chrome/Edge mới trên Android, Windows, macOS.
- Quên PIN: dùng mã khôi phục. Mất cả PIN, mã khôi phục và passkey thì hồ sơ bệnh nhân đã mã hóa trên máy không mở lại được; chỉ còn cách khôi phục từ file sao lưu.

## Bảo mật
Xem `SECURITY.md`. Tuyệt đối không đưa file sao lưu (`*Backup*.json`) lên kho này.

## Tệp trong kho
| Tệp | Vai trò |
|---|---|
| `index.html` | Toàn bộ ứng dụng (một tệp) |
| `manifest.webmanifest`, `icon-*.png` | Cài lên Màn hình chính, biểu tượng |
| `sw.js` | Chạy ngoại tuyến, báo khi có bản mới |
| `.nojekyll` | Báo GitHub Pages phục vụ nguyên trạng |
| `_headers` | Tiêu đề bảo mật khi đăng bằng Cloudflare Pages / Netlify |
| `HUONG_DAN_TRIEN_KHAI.md` | Cách đăng ứng dụng khi kho để Private |
| `.github/workflows/kiem-tra-bao-mat.yml` | Chặn đẩy nhầm dữ liệu, khóa bí mật |

## Cập nhật phiên bản
Thay `index.html` bằng bản mới và tăng `VER` trong `sw.js` (ví dụ `yhct-v11.20`). Người dùng sẽ thấy thông báo “Có bản cập nhật mới”.

## Miễn trừ
Nội dung chuyên môn chỉ để học tập và tham khảo, không thay thế chẩn đoán, chỉ định của
bác sĩ, y sĩ có chứng chỉ hành nghề.
