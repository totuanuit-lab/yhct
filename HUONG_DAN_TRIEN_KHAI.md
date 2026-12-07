# Triển khai Bộ Công Cụ YHCT

GitHub Pages **không chạy với kho riêng tư (Private) trên gói GitHub miễn phí**. Chọn một trong ba cách:

## Cách 1 (khuyến nghị, miễn phí): giữ kho Private, đăng bằng Cloudflare Pages
1. Tạo tài khoản tại https://dash.cloudflare.com (miễn phí).
2. Workers & Pages → Create → Pages → **Connect to Git** → cấp quyền GitHub → chọn kho `yhct`.
3. Build settings: Framework preset **None**, Build command **để trống**, Build output directory **`/`** → Save and Deploy.
4. Địa chỉ ứng dụng có dạng `https://yhct.pages.dev` (có thể gắn tên miền riêng).
5. Mỗi lần đẩy `index.html` mới lên GitHub, Cloudflare tự đăng lại.

Ưu điểm: mã nguồn trong kho vẫn riêng tư; tệp `_headers` được áp dụng nên có thêm chống nhúng khung,
HSTS, COOP ở mức máy chủ (GitHub Pages không có).

## Cách 2: chuyển kho sang Public
Settings → General → Danger Zone → Change visibility → Public, rồi Settings → Pages → Source: Deploy from a branch → `main` / `(root)`.
Mọi người xem được kho mã; bản quyền vẫn được `LICENSE` bảo vệ. Dữ liệu bệnh nhân không nằm trong kho.

## Cách 3: nâng cấp GitHub Pro (trả phí, tài khoản cá nhân)
Kho vẫn Private, GitHub Pages bật được. Nếu `totuanuit-lab` là tổ chức (organization) thì cần gói GitHub Team.

## Kho Public từ v11.21
Nội dung 17 công cụ đã mã hóa trong `index.html`, nên chuyển kho sang Public không làm lộ nội dung. Người dùng mới cần
mã truy cập. Tệp danh sách mã (`MA_TRUY_CAP_*.txt`) chỉ tác giả giữ, không đưa vào kho (đã chặn trong `.gitignore`).

## Lưu ý chung
- Dù dùng cách nào, **trang web đã đăng luôn công khai với người có đường dẫn**; ai mở được trang đều tải được `index.html`.
  Dữ liệu bệnh nhân được bảo vệ bằng đăng nhập PIN / sinh trắc và mã hóa trên từng máy.
- Passkey vân tay / Face ID gắn với tên miền. Đổi tên miền (ví dụ từ `github.io` sang `pages.dev`) thì phải đăng ký lại vân tay
  trên mỗi máy (đăng nhập bằng PIN → 🛡️ Bảo mật → Bật vân tay). Dữ liệu trên máy cũng gắn với tên miền: chuyển tên miền thì
  sao lưu ở địa chỉ cũ rồi khôi phục ở địa chỉ mới.
