# QUY TẮC PHÁT TRIỂN & KIẾN TRÚC DỰ ÁN (HTML5 + CSS + Tailwind CSS 3.4.17 + jQuery 3.7.1)

Tài liệu này tổng hợp kiến trúc thư mục, quy ước lập trình và cách chạy/kiểm tra dự án **VnExpress Marathon Wireframe** theo đúng tech stack thực tế của mã nguồn.  
Quy tắc làm việc riêng dành cho **AI Studio** xem tại [`AISTUDIO.md`](./AISTUDIO.md).  
Đầu mỗi nhiệm vụ, AI Studio cần đọc cả `AISTUDIO.md` và `PROJECT_RULES.md` trước khi thực hiện (không giả định các phiên mới tự động nạp hai tệp này nếu chưa xác minh).

---

## PHẦN 1: TỔNG QUAN CÔNG NGHỆ & KIẾN TRÚC

Dự án được xây dựng theo mô hình **Multi-Page Static Frontend (Frontend tách biệt backend)**:
- **Ngôn ngữ & Thư viện bắt buộc**:
  - **HTML5**: 3 trang chính (`index.html`, `cart.html`, `register.html`).
  - **CSS**: `assets/css/tailwind.input.css` (compile qua CLI ra `assets/css/tailwind.css`) và `assets/css/custom.css`.
  - **Tailwind CSS `3.4.17`**: cấu hình tại `tailwind.config.js`, build tĩnh ra `assets/css/tailwind.css`.
  - **jQuery `3.7.1`**: nạp local từ `assets/vendor/jquery-3.7.1.min.js`.
  - **Icon SVG nội tuyến**: quản lý tập trung tại `assets/js/core/icons.js` (`VM.icons(name, className)`), không phụ thuộc CDN hay thư viện React icon.
- **Static Server nội bộ**: `server.js` (Node.js ESM thuần) phục vụ các trang HTML, city slug (`/:city`, `/:city/register`) và thư mục `assets/` trên port `3000`.
- **Không sử dụng**: React, Next.js, Vue, TypeScript, JSX, Vite, Tailwind v4, hoặc Vanilla DOM API trực tiếp (`document.getElementById`, `document.querySelector`, `addEventListener`, `fetch`) trong module ứng dụng (ngoại lệ duy nhất là đoạn bootstrap đồng bộ trong `<head>` xác định `window.VM_BASE_PATH` trước khi tải jQuery).

---

## PHẦN 2: CẤU TRÚC THƯ MỤC

```text
├── index.html                        # Trang chủ (/:city cũng trỏ về trang này)
├── cart.html                         # Trang giỏ hàng & quản lý BIB (/cart)
├── register.html                     # Trang đăng ký BIB 5 bước (/register, /:city/register)
├── server.js                         # Static server Node.js (port 3000)
├── tailwind.config.js                # Cấu hình Tailwind CSS 3.4.17
├── package.json                      # Chỉ giữ jquery 3.7.1 & tailwindcss 3.4.17
├── assets/
│   ├── vendor/
│   │   └── jquery-3.7.1.min.js       # jQuery 3.7.1 local
│   ├── css/
│   │   ├── tailwind.input.css        # @tailwind base / components / utilities
│   │   ├── tailwind.css              # File CSS build ra (npm run build)
│   │   └── custom.css                # Helper CSS (blueprint grid, scrollbar, animation, line-clamp)
│   └── js/
│       ├── core/
│       │   ├── namespace.js          # Khởi tạo global namespace window.VM & utils (escapeHtml, formatVnd, pad2, delay)
│       │   ├── icons.js              # Registry icon SVG inline: VM.icons(name, className)
│       │   ├── storage.js            # Wrapper localStorage an toàn: VM.storage.get / set / remove
│       │   └── state.js              # Global state & pub/sub store (VM.state, VM.store)
│       ├── data/                     # Kho dữ liệu mẫu (mock data) gắn vào VM.data.*
│       │   ├── events.data.js        # EVENT_CITIES, TIMELINE_EVENTS, EXPO_RACEKIT_CONFIG
│       │   ├── runners.data.js       # MOCK_RUNNERS, MOCK_CHECKIN_DATA, MOCK_USER_PROFILES, AVATAR_OPTIONS
│       │   ├── pricing.data.js       # PRICING_DATA, INITIAL_REGISTERED_BIBS, INITIAL_UNPAID_BIBS, INITIAL_CART_ITEMS, MERCHANDISE_ADDONS
│       │   ├── content.data.js       # NEWS_DATA, HERO_SLIDES, ROUTE_DETAILS, PHOTO_GALLERY_ITEMS, SAMPLE_MALE_PHOTOS, SAMPLE_FEMALE_PHOTOS
│       │   └── registration.data.js  # Dữ liệu đăng ký cá nhân, nhóm/CLB, doanh nghiệp B2B, FPT, size áo, khách sạn, VIP BIB
│       ├── services/
│       │   └── api.service.js        # Tầng API giả lập duy nhất: VM.services.api.* (Promise + delay + localStorage)
│       ├── components/               # Các module render HTML bằng chuỗi + jQuery (.on, .html, .val, ...)
│       │   ├── header.js, footer.js, sticky-nav.js, hero.js, prep-checkin.js, ticket-pricing.js
│       │   ├── route-map.js, race-info.js, news-section.js, result-search.js, leaderboard.js
│       │   ├── photo-gallery.js, sponsors-section.js, sponsor-sidebar.js, sponsor-logo.js
│       │   ├── toast.js, wireframe.js
│       │   ├── modals/               # auth-modal, register-modal, result-modal, photo-modal, article-modal
│       │   ├── cart/                 # registered-bibs, unpaid-bibs, cart-items, cart-summary, cart-modals
│       │   └── register/             # reg-state, step-header, step1-distance..step5-confirmation, reg-modals
│       └── pages/                    # Entry point từng trang
│           ├── home.js               # Khởi tạo index.html
│           ├── cart.js               # Khởi tạo cart.html
│           └── register.js           # Khởi tạo register.html
```

---

## PHẦN 3: QUY ƯỚC LẬP TRÌNH BẮT BUỘC

### Quy tắc 1: Module hóa theo namespace `window.VM`
- Mọi file JS bọc trong IIFE `(function (window, $) { 'use strict'; ... })(window, jQuery);` (hoặc `(function (window) { ... })(window);` với file thuần data/helper không dùng DOM).
- Không dùng `import`/`export` ES module ở phía trình duyệt vì các trang nạp trực tiếp qua thẻ `<script src="...">` theo đúng thứ tự:
  `jquery-3.7.1.min.js` → `core/` → `data/` → `state.js` → `api.service.js` → `components/` → `modals/` → `pages/`.

### Quy tắc 2: Tuân thủ Vanilla JS (logic) & jQuery `3.7.1` (DOM, sự kiện, AJAX)
- Dùng JavaScript thuần cho logic nghiệp vụ và xử lý dữ liệu; dùng jQuery `3.7.1` local cho DOM, sự kiện và AJAX.
- Bắt sự kiện bằng jQuery event delegation: `$(document).on('click', '.button', handler)` (khuyến nghị gắn namespace như `click.vmModule` để tránh nhân đôi listener khi render lại).
- Khởi tạo trang bằng `$(function () { ... });`.
- Dùng `$('#label').text(value)` với văn bản thuần; chỉ dùng `$('#content').html(html)` với markup đã escape dữ liệu động; dùng `$('#input').val(value)` cho form.
- Khi cần gọi backend thật, dùng `$.ajax(...)` trong `assets/js/services/api.service.js`.

### Quy tắc 3: Chống XSS khi ghép chuỗi HTML
- Mọi dữ liệu động (tên VĐV, email, query tìm kiếm, mã nhóm, nội dung nhập tay) bắt buộc escape qua `VM.utils.escapeHtml(value)` trước khi nối vào HTML.

### Quy tắc 4: Dữ liệu hiện trạng vs. dữ liệu mới & tầng API Service
- **Hiện trạng**: Dữ liệu mẫu hiện nằm trong `assets/js/data/*.data.js` gắn vào `VM.data` (chưa phải tệp JSON thuần). Nhiều component hiện có (gồm `header.js`, `hero.js`, `sticky-nav.js`, `route-map.js`, `photo-gallery.js`, các modal và module `register/`) vẫn đọc trực tiếp `VM.data`.
- **Quy tắc cho phần mới**: Dữ liệu nghiệp vụ mới ưu tiên tách dạng JSON độc lập khỏi giao diện và cung cấp cho component qua `VM.services.api.*`, giữ hợp đồng `{ data, success, status, message? }` và xử lý đủ trạng thái tải, rỗng, lỗi khi cần.
- Khi nối backend thật, chỉ sửa ruột hàm trong `assets/js/services/api.service.js` sang `$.ajax(...)`. Không tự ý chuyển đổi hàng loạt dữ liệu hay component hiện có khi chưa có yêu cầu.

### Quy tắc 5: Các khóa `localStorage` đang dùng
- `vm_current_user` — thông tin tài khoản hiện tại.
- `vm_registered_bibs` — danh sách BIB đã thanh toán.
- `vm_unpaid_bibs` — danh sách BIB đang giữ chỗ chờ thanh toán.
- `vm_cart_items` — giỏ hàng phụ kiện / dịch vụ mua kèm.
- `vm_running_groups` — danh sách nhóm / CLB chạy.
- `vm_group_members` — danh sách thành viên nhóm / CLB.
- `fpt_otp_<email>` & `fpt_verified_<email>` — trạng thái OTP xác thực nhân sự FPT.

### Quy tắc 6: Không sửa cấu trúc class Tailwind v3 khi tối ưu code
- Toàn bộ màu sắc, spacing, border, shadow được giữ chuẩn theo `tailwind.config.js` (Tailwind CSS `3.4.17`), bao gồm các token mở rộng như `shadow-xs`, `shadow-2xs`, `rounded-2xs`, `backdrop-blur-xs`, `spacing-18`, `opacity-98`.
- `tailwind.config.js` hiện chỉ quét `./*.html` và `./assets/js/**/*.js`. Khi thực sự thêm partial HTML ở thư mục con (ví dụ `partials/`), cập nhật thêm `./partials/**/*.html` vào `content`. Việc quét `.phtml` thuộc bên VS Code khi tích hợp PHP.

### Quy tắc 7: Quy trình CSS, Build & Git (BẮT BUỘC)
- Dự án chạy trực tiếp trên **Apache/XAMPP** (`http://localhost/vmr-v2/` hoặc VirtualHost). **Node.js & npm chỉ là công cụ phát triển**, không bắt buộc khi vận hành website trên Apache.
- **Tuyệt đối không chỉnh sửa thủ công** file `assets/css/tailwind.css`.
- Mọi CSS tùy chỉnh phải viết trong `assets/css/custom.css`.
- Khi thay đổi class Tailwind, nguồn `assets/css/tailwind.input.css` hoặc cấu hình quét `tailwind.config.js`, chạy `npm run build` để cập nhật `assets/css/tailwind.css`. Khi thay đổi JavaScript, chạy `npm run lint`. Không chạy `clean`, build lại CSS hoặc cài lại dependency chỉ vì sửa tài liệu hoặc dọn lockfile cũ.
- **Phải bàn giao/commit** `assets/css/tailwind.css` đã build và `package-lock.json` cùng mã nguồn để người nhận đặt vào XAMPP và chạy ngay không cần cài npm hay build lại CSS.
- **Không đưa** `node_modules/` lên Git (đã chặn trong `.gitignore`).
- **Chỉ sử dụng `npm` và `package-lock.json`**, không sử dụng hoặc commit `bun.lock`. Lưu ý `.gitignore` không tự loại bỏ tệp đã được Git theo dõi (cần `git rm --cached bun.lock` nếu repo Git còn theo dõi tệp này).

---

## PHẦN 4: LỆNH DÀNH CHO MÔI TRƯỜNG PHÁT TRIỂN (DEV ONLY)

```bash
npm install      # Chỉ dành cho dev: cài jquery 3.7.1 và tailwindcss 3.4.17
npm run build    # Biên dịch assets/css/tailwind.input.css -> assets/css/tailwind.css (--minify)
npm run dev      # Preview local bằng server.js tại http://localhost:3000
npm run lint     # Kiểm tra cú pháp toàn bộ assets/js/**/*.js và server.js bằng node scripts/check.mjs
npm run clean    # Xóa file build assets/css/tailwind.css (nhớ chạy lại npm run build trước khi commit)
```
