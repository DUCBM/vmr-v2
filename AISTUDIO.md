# AISTUDIO — QUY TẮC LÀM VIỆC DÀNH RIÊNG CHO AI STUDIO

> File quy chuẩn này chỉ áp dụng cho **AI Studio** khi thiết kế, chỉnh sửa và bàn giao mã nguồn **VnExpress Marathon Wireframe** sang môi trường **VS Code**.  
> Mọi công việc của AI Studio bắt buộc tuân thủ đúng cột **AI Studio nên sử dụng** trong bảng công nghệ đồng bộ bên dưới.

---

## 1. Bảng Công Nghệ Bắt Buộc (Cột AI Studio)

| Hạng mục | Quy chuẩn AI Studio |
| :--- | :--- |
| **Markup** | **HTML5** (dùng `class="..."`, semantic tags, không dùng `.phtml`, PHP hay JSX `className`) |
| **Styling** | **Native CSS** (mọi CSS tùy chỉnh viết trong `assets/css/custom.css`) |
| **CSS Framework** | **Tailwind CSS `3.4.17`** nếu cần (dùng `tailwind.config.js` + `assets/css/tailwind.input.css`, build ra `assets/css/tailwind.css`) |
| **Logic** | **Vanilla JavaScript** (thuần ES5/ES6 trình duyệt, không TypeScript, không module bundler React/Vite) |
| **JS Library** | **jQuery `3.7.1`** (`assets/vendor/jquery-3.7.1.min.js`) cho thao tác DOM, event delegation (`.on(...)`) và gọi API (`$.ajax(...)`) |
| **Animation** | **CSS Animation** (`@keyframes`, `transition` trong `custom.css` hoặc utility Tailwind v3) |
| **Icon** | **SVG** nội tuyến (qua registry `assets/js/core/icons.js` — `VM.icons(name, className)` hoặc `<svg>` trực tiếp; không dùng thư viện icon npm hay CDN) |
| **Component** | **HTML Partial** (tách module giao diện gọn, rõ ranh giới để VS Code ánh xạ 1:1 sang `.phtml` partial) |
| **Data** | **JSON Mock Data** (tách biệt khỏi giao diện, chỉ truy cập qua tầng service `VM.services.api.*` để VS Code dễ ánh xạ sang PHP Array / Fixture / API thật) |

---

## 2. Những Thứ Tuyệt Đối KHÔNG Dùng Trong AI Studio

- Không tạo hoặc sửa file `.phtml`, PHP, PHP Array / Fixture (phần này thuộc phạm vi file rule của **VS Code**).
- Không dùng React, Next.js, Vue, Angular, TypeScript, JSX, Vite, Webpack, Tailwind CSS v4, hay thư viện icon `lucide-react`.
- Không dùng CDN ngoài cho Tailwind, jQuery hoặc Lucide icon — ưu tiên file local trong `assets/`.
- Không gắn cứng đường dẫn gốc kiểu `/assets/...`, `href="/cart"`, `href="/nhatrang"` — luôn dùng đường dẫn tương đối cho tài nguyên và `VM.utils.url()` / `VM.utils.appPath()` cho điều hướng để chạy tốt cả ở gốc `/` lẫn thư mục con `/vmr-v2/` trên Apache/XAMPP.
- Không dùng lệnh chỉ chạy được trên Unix (`rm -f`, `find ... -exec`) trong `package.json`.

---

## 3. Quy Tắc CSS, Build, XAMPP & Git

1. **Vận hành chính trên Apache/XAMPP**: website chạy trực tiếp bằng HTML/CSS/JS tĩnh và `.htaccess` (không cần cài Node.js/npm trên máy người nhận).
2. **Node.js & npm chỉ là công cụ dev**: dùng để build Tailwind CSS, chạy `npm run lint` (`node scripts/check.mjs`) và preview local qua `server.js`.
3. **Tuyệt đối không sửa thủ công `assets/css/tailwind.css`**.
4. **Mọi CSS tùy chỉnh viết trong `assets/css/custom.css`**.
5. **Bắt buộc chạy `npm run build`** sau mỗi lần thêm hoặc thay đổi class Tailwind trong HTML/JS.
6. **Commit kèm** `assets/css/tailwind.css` đã build và `package-lock.json` lên Git.
7. **Không commit** `node_modules/` và không dùng/commit `bun.lock` (hoặc `yarn.lock`, `pnpm-lock.yaml`).
8. **Không tự ý thay đổi giao diện hiện có** khi người dùng chỉ yêu cầu rà soát, tối ưu code hoặc cập nhật cấu hình/tài liệu.

---

## 4. Nguyên Tắc Tối Ưu Cho Phối Hợp AI Studio ↔ VS Code

- **Giữ DOM & cấu trúc module rõ ràng**: mỗi block/section có HTML độc lập, id/data-attribute dễ đọc để VS Code chuyển sang `.phtml` partial không phải sửa JS.
- **Tách dữ liệu & logic**: không nhúng dữ liệu mẫu rải rác bên trong markup; dữ liệu mới ưu tiên đặt dạng JSON chuẩn (`assets/js/data/`) và đi qua `VM.services.api.*`.
- **Escape dữ liệu động**: luôn dùng `VM.utils.escapeHtml(...)` khi render text động để khớp với chuẩn escape phía PHP/PHTML.
- **Dùng jQuery cho DOM/event/AJAX**: ưu tiên `$.on`, `$.html`, `$.val`, `$.ajax` để dùng chung nguyên bản ở cả AI Studio và VS Code.

---

## 5. Checklist Trước Khi Bàn Giao Cho VS Code

Mỗi khi hoàn thành một lượt chỉnh sửa trên AI Studio, AI phải tự kiểm tra và ghi rõ ngắn gọn:
1. Đã tuân thủ đúng toàn bộ cột **AI Studio** (HTML5, Native CSS, Tailwind 3.4.17 nếu cần, Vanilla JS, jQuery 3.7.1, CSS Animation, SVG, HTML Partial, JSON Mock Data).
2. Đã chạy `npm run build` (nếu có thêm/sửa class Tailwind) và `npm run lint` thành công.
3. Không sửa tay `assets/css/tailwind.css`, không để sót `bun.lock` hay phụ thuộc thừa trong `package.json`.
4. Các đường dẫn tài nguyên & link điều hướng tương thích cả root `/` và thư mục con `/vmr-v2/`.
5. Liệt kê ngắn gọn file/component/data nào đã thay đổi để VS Code đồng bộ sang `.phtml` và PHP Array/Fixture.
