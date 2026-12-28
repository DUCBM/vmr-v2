# VnExpress Marathon Wireframe

Giao diện wireframe đơn sắc (Monochrome) cho hệ thống VnExpress Marathon.

## Tech Stack

- **HTML5**: `index.html`, `cart.html`, `register.html`
- **CSS**: `assets/css/custom.css` & `assets/css/tailwind.input.css`
- **Tailwind CSS**: `3.4.17` (đã biên dịch sẵn ra `assets/css/tailwind.css`)
- **jQuery**: `3.7.1` (`assets/vendor/jquery-3.7.1.min.js`)
- **SVG Icons**: registry nội tuyến tại `assets/js/core/icons.js` (`VM.icons`)
- **Package Manager (chỉ dành cho dev)**: `npm` + `package-lock.json`

## Cách chạy chính: Apache / XAMPP (Không cần cài Node.js / npm)

1. Tải mã nguồn về và đặt vào thư mục XAMPP (ví dụ `htdocs/vmr-v2/`) hoặc trỏ VirtualHost thẳng vào thư mục dự án.
2. Đảm bảo Apache đã bật `mod_rewrite` và `AllowOverride All` (đã có sẵn file `.htaccess`).
3. Mở trực tiếp `http://localhost/vmr-v2/` — file `assets/css/tailwind.css` đã được build và đưa sẵn lên Git nên chạy ngay không cần cài `npm` hay build lại CSS.

## Môi trường phát triển (Node.js & npm — Dev Only)

Node.js và npm chỉ dùng khi chỉnh sửa giao diện, build CSS hoặc kiểm tra cú pháp:

```bash
npm install      # Cài dependency dev (jquery 3.7.1, tailwindcss 3.4.17)
npm run build    # Bắt buộc chạy sau mỗi lần thêm/sửa class Tailwind
npm run lint     # Kiểm tra cú pháp JS đa nền tảng (node scripts/check.mjs)
npm run dev      # Preview local qua server.js tại http://localhost:3000
npm run clean    # Xóa assets/css/tailwind.css (nhớ npm run build lại trước khi commit)
```

## Quy tắc CSS & Git

- Tuyệt đối **không chỉnh sửa thủ công** `assets/css/tailwind.css`.
- Mọi CSS tùy chỉnh viết trong `assets/css/custom.css`.
- Commit kèm `assets/css/tailwind.css` và `package-lock.json`.
- Không commit `node_modules/` và không dùng `bun.lock` (đã cấu hình `.gitignore`).
