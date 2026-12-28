# AISTUDIO — QUY TẮC LÀM VIỆC DÀNH CHO AI STUDIO

> File quy chuẩn này áp dụng cho **AI Studio** khi chỉnh sửa và bàn giao frontend tĩnh **VnExpress Marathon Wireframe** sang **VS Code**.  
> **Đầu mỗi nhiệm vụ, AI Studio cần đọc `AISTUDIO.md` và `PROJECT_RULES.md`** trước khi sửa mã nguồn hoặc tài liệu (không giả định các phiên làm việc mới tự động nạp hai tệp này nếu chưa xác minh).

---

## 1. Phạm Vi Công Nghệ (Cột AI Studio)

| Hạng mục | Quy chuẩn AI Studio |
| :--- | :--- |
| **Markup** | **HTML5** (thuộc tính `class="..."`, không dùng `.phtml`, PHP hay JSX `className`) |
| **Styling** | **Native CSS** (mọi CSS tùy chỉnh viết trong `assets/css/custom.css`) |
| **CSS Framework** | **Tailwind CSS `3.4.17`** nếu cần (`tailwind.config.js` + `assets/css/tailwind.input.css` → `assets/css/tailwind.css`) |
| **Logic** | **Vanilla JavaScript** (JS thuần trình duyệt cho logic nghiệp vụ/xử lý dữ liệu, không TypeScript, không React/Vite) |
| **JS Library** | **jQuery `3.7.1`** local (`assets/vendor/jquery-3.7.1.min.js`) cho thao tác DOM, sự kiện và AJAX |
| **Animation** | **CSS Animation** (`@keyframes`, `transition` trong `assets/css/custom.css` hoặc utility Tailwind v3) |
| **Icon** | **SVG inline** (hiện qua `assets/js/core/icons.js` — `VM.icons(name, className)` hoặc thẻ `<svg>` trực tiếp; không dùng thư viện icon npm hay CDN) |
| **Component** | **HTML Partial** *(định hướng tách giao diện cho phần mới — xem mục 3.2)* |
| **Data** | **JSON Mock Data** *(quy tắc ưu tiên cho dữ liệu mới — xem mục 3.1)* |

Không thêm framework, CDN ngoài, PHP, PHTML, backend hay quy tắc riêng của VS Code vào dự án.

---

## 2. Quy Ước JavaScript & jQuery `3.7.1`

- **JavaScript thuần** dùng cho logic nghiệp vụ, biến đổi dữ liệu, kiểm tra điều kiện và helper.
- **jQuery `3.7.1` local** dùng cho DOM, sự kiện và AJAX:
  - Bắt sự kiện: `$(document).on('click', '.button', handler)` (khuyến nghị gắn namespace sự kiện như `click.vmModule` để tránh đăng ký lặp khi render lại).
  - Ghi văn bản thuần (an toàn XSS): `$('#label').text(value)`.
  - Ghi markup HTML: `$('#content').html(html)` — chỉ dùng khi dữ liệu động đã được escape qua `VM.utils.escapeHtml(...)`.
  - Đọc/ghi giá trị form: `$('#input').val(value)`.
  - Gọi API khi kết nối backend: `$.ajax(...)`.
- Không dùng Vanilla DOM API trực tiếp (`document.getElementById`, `document.querySelector`, `addEventListener`, `fetch`) trong module ứng dụng (ngoại lệ duy nhất hiện tại là đoạn bootstrap đồng bộ trong `<head>` của `index.html`, `cart.html`, `register.html` để xác định `window.VM_BASE_PATH` trước khi tải jQuery).

---

## 3. Hiện Trạng Mã Nguồn vs. Quy Tắc Áp Dụng Cho Code Mới

### 3.1. Dữ liệu & Tầng API (`JSON Mock Data` — chưa chuyển đổi hàng loạt)
- **Hiện trạng**: Dữ liệu mẫu đang nằm trong các tệp `assets/js/data/*.data.js` gắn vào `VM.data`, chưa phải các tệp `.json` thuần. Nhiều component hiện có (gồm `header.js`, `hero.js`, `sticky-nav.js`, `route-map.js`, `photo-gallery.js`, các modal và các module trong `assets/js/components/register/`) vẫn đọc trực tiếp `VM.data`.
- **Quy tắc cho dữ liệu/nghiệp vụ mới**: Ưu tiên tách dữ liệu nghiệp vụ mới thành JSON độc lập khỏi giao diện và để `VM.services.api.*` cung cấp cho component. Giữ nguyên hợp đồng trả về bất đồng bộ hiện có (`{ data, success, status, message? }`), và xử lý đủ trạng thái tải (loading), rỗng (empty) và lỗi (error) khi cần.
- **Không tự ý refactor**: Không đổi đuôi tệp, không chuyển đổi hàng loạt `assets/js/data/*.data.js` và không sửa các component đang đọc `VM.data` nếu không có yêu cầu riêng.

### 3.2. Thành phần giao diện (`HTML Partial` — định hướng tách giao diện)
- **Hiện trạng**: Giao diện hiện được dựng bằng chuỗi HTML trong các module JavaScript (`assets/js/components/**/*.js`). `tailwind.config.js` hiện chỉ cấu hình `content: ['./*.html', './assets/js/**/*.js']`.
- **Quy tắc về sau**: HTML Partial là định hướng tách giao diện khi mở rộng, không phải yêu cầu viết lại các module JS đang hoạt động.
- Khi thực sự bổ sung partial HTML trong một thư mục con (ví dụ `partials/`), phải cập nhật `content` trong `tailwind.config.js` để quét thêm thư mục đó (ví dụ `./partials/**/*.html`) và giữ nguyên `./*.html` cùng `./assets/js/**/*.js`.
- Việc cấu hình quét `.phtml` thuộc phạm vi bên **VS Code** khi tích hợp PHP. Không tạo sẵn thư mục, template hoặc cấu hình giả định.

---

## 4. Tương Thích Điều Hướng, CSS, Build & Git

1. **Bảo toàn giao diện & hợp đồng hiện có**: Khi chỉnh sửa sau này, giữ nguyên các `id`, thuộc tính `data-*`, khóa `localStorage` và hợp đồng `VM.services.api.*` nếu không có yêu cầu thay đổi.
2. **Hỗ trợ cả `/` và thư mục con `/vmr-v2/`**: Dùng đường dẫn tương đối cho tài nguyên tĩnh và dùng `VM.utils.url()` / `VM.utils.appPath()` cho điều hướng/đọc route để chạy ổn định trên cả Node (`server.js`) lẫn Apache/XAMPP.
3. **Vận hành Apache/XAMPP**: Người dùng cuối chỉ cần tải mã nguồn, đặt vào XAMPP và chạy website; Node.js/npm chỉ là công cụ phát triển.
4. **Quy trình Tailwind CSS `3.4.17`**:
   - Tuyệt đối không sửa thủ công `assets/css/tailwind.css`.
   - Mọi CSS tùy chỉnh viết trong `assets/css/custom.css`.
   - Chạy `npm run build` và bàn giao kèm `assets/css/tailwind.css` đã build **khi** thay đổi class Tailwind, nguồn `assets/css/tailwind.input.css` hoặc `content` trong `tailwind.config.js`.
   - Chạy `npm run lint` (`node scripts/check.mjs`) **khi** thay đổi JavaScript.
   - Không chạy `npm run clean`, build lại CSS hoặc cài lại dependency khi chỉ chỉnh tài liệu hoặc dọn lockfile cũ.
5. **Lockfile & `.gitignore`**:
   - Chỉ sử dụng `npm` và `package-lock.json`; không xóa hoặc tạo lại `package-lock.json`.
   - Không đưa `node_modules/` hay `bun.lock` (`bun.lockb`, `yarn.lock`, `pnpm-lock.yaml`) lên Git.
   - Lưu ý: `.gitignore` không tự loại bỏ tệp đã được Git theo dõi; nếu `bun.lock` cũ vẫn bị tracked trên repo Git, cần gỡ khỏi index (`git rm --cached bun.lock`) ở môi trường có quyền Git.
6. **Script đa nền tảng**: Không dùng lệnh chỉ chạy được trên Unix (`rm -f`, `find ... -exec`) trong `package.json`.

---

## 5. Checklist Bàn Giao

1. Nêu rõ tệp đã sửa/xóa và phân biệt thay đổi hiện tại với quy tắc chỉ áp dụng cho code mới.
2. Chỉ chạy `npm run build` khi đổi class/cấu hình Tailwind, chỉ chạy `npm run lint` khi đổi JavaScript.
3. Xác nhận không sửa tay `assets/css/tailwind.css`, không làm thay đổi `package-lock.json` ngoài ý muốn và không để `bun.lock` trong bản bàn giao (hoặc báo rõ nếu môi trường không có quyền Git).
4. Không mô tả JSON thuần hay HTML Partial như một chuyển đổi đã hoàn thành trong mã nguồn hiện tại.
