# Portfolio — Nguyễn Minh Anh

Website portfolio một trang, viết bằng HTML/CSS/JavaScript thuần. **Không cần cài đặt, không cần server, không cần mạng.**

## Cách mở
Nhấp đôi vào `index.html` (hoặc kéo file vào cửa sổ Chrome / Safari / Edge / Firefox).

## Cách cập nhật nội dung
Mọi nội dung nằm trong **`js/data.js`**. Mở file bằng TextEdit / VS Code, sửa chữ trong dấu nháy `"..."`, lưu lại, rồi tải lại trang.

| Muốn đổi | Sửa ở mục |
|---|---|
| Email, LinkedIn, tagline, hiện/ẩn số điện thoại | `profile` |
| Các con số nổi bật | `stats` |
| Dự án (thêm / sửa / xóa / đổi thứ tự) | `projects` — copy một khối `{ ... }` rồi sửa |
| Kinh nghiệm, kỹ năng, chứng chỉ | `experience`, `skills`, `certifications` |
| Nhận xét | `testimonials` |

Thay ảnh: ghi đè file trong thư mục `assets/` (giữ nguyên tên) hoặc đổi đường dẫn trong `data.js`. Thay CV: ghi đè `assets/CV_Nguyen_Minh_Anh.pdf`.

## Lưu ý quan trọng
- Email `minhanh.demo@example.com`, số điện thoại, tên công ty, trường học và testimonial là **dữ liệu giả lập**. Hãy thay bằng thông tin thật trước khi chia sẻ.
- Số điện thoại đang **ẩn** (`showPhone: false`) để tránh spam. Đổi thành `true` nếu muốn hiển thị.
- Form liên hệ không gửi thư trực tiếp: nó mở ứng dụng email của người xem với nội dung soạn sẵn (`mailto`).
- Giao diện sáng/tối và nội dung nháp trong form được lưu trong trình duyệt (localStorage), chỉ trên máy của người xem.

## Đưa lên mạng (tùy chọn)
Kéo cả thư mục `Portfolio` vào [Netlify Drop](https://app.netlify.com/drop) hoặc bật GitHub Pages — sẽ có đường link công khai. Sau khi có link, đổi `og:image` trong `index.html` thành đường dẫn đầy đủ (ví dụ `https://ten-ban.netlify.app/assets/avatar.jpg`) để link gửi qua LinkedIn/Zalo hiển thị ảnh xem trước.

## Cấu trúc
```
Portfolio/
  index.html      khung trang
  css/style.css   giao diện (sáng/tối, responsive, in ấn)
  js/data.js      NỘI DUNG — sửa file này
  js/app.js       hiển thị, bộ lọc, chi tiết dự án, form
  assets/         ảnh đã nén + CV (bản copy, file gốc không bị đụng tới)
```
