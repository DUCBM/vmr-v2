# VnExpress Marathon Wireframe

Giao diện wireframe đơn sắc (Monochrome) cho hệ thống VnExpress Marathon.

## Tech Stack

- **HTML5**: `index.html`, `cart.html`, `register.html`
- **CSS**: `assets/css/custom.css` & `assets/css/tailwind.input.css`
- **Tailwind CSS**: `3.4.17` (biên dịch ra `assets/css/tailwind.css` theo `tailwind.config.js`)
- **jQuery**: `3.7.1` (`assets/vendor/jquery-3.7.1.min.js`)
- **SVG Icons**: registry nội tuyến tại `assets/js/core/icons.js` (`VM.icons`)
- **Package Manager**: `npm` (`package-lock.json` đồng bộ với `package.json`)

## Cài đặt & Build CSS (bắt buộc cho cả Node và XAMPP)

```bash
npm install
npm run build
```

## Cách chạy 1: Node.js (Windows / macOS / Linux)

```bash
npm run dev
```

Mở `http://localhost:3000` (hỗ trợ `/`, `/:city`, `/cart`, `/register`, `/:city/register`).

## Cách chạy 2: Apache / XAMPP (`http://localhost/vmr-v2/` hoặc VirtualHost)

1. Chạy `npm run build` để sinh file `assets/css/tailwind.css`.
2. Bật `mod_rewrite` và `AllowOverride All` trong Apache/XAMPP.
3. Đảm bảo file `.htaccess` nằm ở thư mục gốc của dự án.
4. Truy cập `http://localhost/vmr-v2/` (hoặc domain VirtualHost trỏ thẳng vào thư mục dự án).  
   Các trang HTML tự phát hiện base path (`/` hoặc `/vmr-v2/`) và tải tài nguyên/điều hướng tương ứng.

## Kiểm tra cú pháp & dọn build (đa nền tảng)

```bash
npm run lint    # Chạy node scripts/check.mjs (hỗ trợ Windows/macOS/Linux)
npm run clean   # Xóa assets/css/tailwind.css bằng Node.js
```
