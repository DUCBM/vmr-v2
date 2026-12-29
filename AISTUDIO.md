# AISTUDIO — QUY TẮC LÀM VIỆC DÀNH CHO AI STUDIO

> File quy chuẩn này áp dụng cho **FE (Google AI Studio)** khi chỉnh sửa và bàn giao frontend tĩnh **VnExpress Marathon Wireframe** sang **DEV (trợ lý trong VS Code)**.  
> **Quy ước tên gọi thống nhất**: **FE** = Google AI Studio (giao diện). **DEV** = trợ lý trong VS Code (review, kiểm thử và tích hợp).  
> **Đầu mỗi nhiệm vụ có chỉnh sửa tệp, FE cần đọc [`OWNERSHIP.md`](./OWNERSHIP.md), `AISTUDIO.md`, `PROJECT_RULES.md` và `HANDOVER.md`** trước khi sửa mã nguồn hoặc tài liệu (không giả định các phiên làm việc mới tự động nạp các tệp này nếu chưa xác minh). Nếu chỉ được yêu cầu review hoặc tư vấn, báo cáo trong chat, không sửa tệp hay ghi sổ.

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
- **Quy tắc cho dữ liệu/nghiệp vụ mới**: Ưu tiên tách dữ liệu nghiệp vụ mới thành JSON độc lập khỏi giao diện và để `VM.services.api.*` cung cấp cho component, giữ nguyên hợp đồng trả về bất đồng bộ hiện có (`{ data, success, status, message? }`) và xử lý đủ trạng thái tải (loading), rỗng (empty), lỗi (error) khi cần. Tuy nhiên theo [`OWNERSHIP.md`](./OWNERSHIP.md), `assets/js/services/**` (gồm `api.service.js`) thuộc quyền **chỉ đọc** của FE: nếu thiếu dữ liệu hoặc trường mới, FE chỉ mô tả yêu cầu để **DEV** bổ sung; chỉ thêm mock service khi người dùng duyệt rõ ngoại lệ.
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

## 5. Quy Trình Bàn Giao Chung Qua `HANDOVER.md`

`HANDOVER.md` tại thư mục gốc là nhật ký công việc và bàn giao chung giữa **AI Studio** và **VS Code**. Khi nhiệm vụ có chỉnh sửa tệp, bắt buộc tuân thủ quy trình dưới đây (nếu người dùng chỉ hỏi đáp, tư vấn hoặc yêu cầu review mà không sửa tệp thì không cần tạo nhật ký mới):

### 5.1. Trước khi thực hiện nhiệm vụ
- Đọc [`OWNERSHIP.md`](./OWNERSHIP.md) để xác định đúng phạm vi được phép sửa theo tệp và chức năng (nguồn phân quyền chung duy nhất — không sao chép bảng phân quyền vào `AISTUDIO.md`).
- Đọc `AISTUDIO.md`.
- Đọc `PROJECT_RULES.md`.
- Đọc `HANDOVER.md`, đặc biệt các công việc gần nhất và những công việc chưa hoàn thành.
- Kiểm tra tình trạng đồng bộ với GitHub nếu môi trường có quyền Git.
- Xác định những phần **DEV** đã chỉnh sửa.
- Không tự ý ghi đè hoặc hoàn tác thay đổi của **DEV**.
- Nếu phát hiện công việc đang làm trùng phạm vi, báo cho người dùng trước khi tiếp tục.

### 5.2. Khi bắt đầu chỉnh sửa
- Thêm mục công việc mới vào `HANDOVER.md` theo đúng mẫu có sẵn.
- Đặt trạng thái **`Đang làm`**.
- Ghi rõ mục tiêu, phạm vi, component và các tệp dự kiến sửa.
- Ghi rõ những phần cần giữ nguyên.
- Không xóa lịch sử công việc trước đó.

### 5.3. Sau khi hoàn thành
Cập nhật chính mục công việc vừa tạo trong `HANDOVER.md`, bao gồm:
- Trạng thái công việc.
- Danh sách tệp tạo mới.
- Danh sách tệp chỉnh sửa hoặc xóa.
- Nội dung thay đổi thực tế.
- Ảnh hưởng đến giao diện, API, state và dữ liệu.
- Kết quả build, lint và kiểm thử thực tế (nếu có).
- Những phần chưa kiểm chứng.
- Những việc cần **VS Code** tiếp nhận và xử lý.

Chỉ sử dụng đúng 4 trạng thái đã quy định trong `HANDOVER.md`:
- `Đang làm`
- `Tạm dừng`
- `Chờ kiểm tra`
- `Hoàn thành`

Nếu cần **VS Code** review hoặc kiểm thử trên XAMPP, đặt trạng thái **`Chờ kiểm tra`**.

### 5.4. Quy tắc phân quyền, bảo toàn & phòng tránh mất tệp khi đồng bộ GitHub
- **Tuân thủ phân quyền chung**: Chiếu theo [`OWNERSHIP.md`](./OWNERSHIP.md) theo từng tệp và chức năng (tài liệu này chỉ tham chiếu, không sao chép lại bảng phân quyền).
- **Không vượt sang phần của DEV**: Không tự sửa logic nghiệp vụ, `assets/js/services/**` (API/mock service), state/storage/helper dùng chung (`reg-state.js`, `assets/js/core/state.js`, `storage.js`, `namespace.js`), backend/PHP/PHTML hoặc các cấu hình/công cụ do **DEV** quản lý (gồm `VSCODE.md`, `kilo.json`, `BACKEND_MIGRATION_GUIDE.md`, `package.json`, `package-lock.json`, `assets/vendor/`, `scripts/`, `server.js`, `.htaccess`, `.gitignore`, `.gitattributes`).
- **Tài liệu dùng chung**: Không tự sửa `OWNERSHIP.md`, `PROJECT_RULES.md` hoặc quy trình/mẫu trong `HANDOVER.md` khi chưa có phê duyệt rõ từ người dùng.
- **Khi cần vượt phạm vi**: Dừng phần vượt quyền trước khi sửa và xin duyệt người dùng theo mẫu `Xin duyệt:` trong `OWNERSHIP.md` (ghi ngoại lệ vào mục công việc nếu được duyệt; ngoại lệ không chuyển quyền lâu dài).
- **Bảo toàn điểm kết nối**: Không tự đổi `id`, `data-*`, class dùng làm selector bắt sự kiện, tên sự kiện, route, khóa `localStorage`, cấu trúc dữ liệu hoặc hợp đồng API mà **DEV** đang sử dụng. Trong `assets/js/core/icons.js`, chỉ sửa SVG và giữ nguyên tên/cách gọi đang dùng.
- **Phòng tránh mất tệp khi đồng bộ**: Không xóa tệp của **DEV** hoặc tệp cấu hình Git. Kiểm tra các tệp bị xóa ngoài dự kiến và đối chiếu diff với phạm vi được phép trước khi bàn giao hoặc đồng bộ lên GitHub.
- **Không coi tệp vắng trong workspace là yêu cầu xóa tệp trên GitHub.** Nếu thiếu tệp đã tồn tại trên nhánh chung, dừng gửi và báo người dùng đối chiếu.
- **Nếu không kiểm tra được trạng thái Git**, phải báo rõ để người dùng kiểm tra thủ công trước khi đồng bộ.
- Không ghi kết quả kiểm thử khi chưa thực sự kiểm thử.
- Không tự commit hoặc push nếu chưa được yêu cầu.

---

## 6. Checklist Bàn Giao

1. Đã đọc `OWNERSHIP.md`, `AISTUDIO.md`, `PROJECT_RULES.md`, `HANDOVER.md` và đối chiếu diff thực tế với phạm vi được phép (không sửa phần chỉ đọc hoặc vượt ngoại lệ đã duyệt).
2. Nêu rõ tệp đã sửa/xóa, tệp được bảo toàn và phân biệt thay đổi hiện tại với quy tắc chỉ áp dụng cho code mới.
3. Kiểm tra danh sách tệp bị xóa ngoài dự kiến; đảm bảo còn đủ `OWNERSHIP.md`, `AISTUDIO.md`, `VSCODE.md`, `PROJECT_RULES.md`, `HANDOVER.md`, `kilo.json`, `.gitattributes`, `.gitignore` (nếu môi trường không kiểm tra được Git thì báo rõ để người dùng kiểm tra trước khi đồng bộ).
4. Chỉ chạy `npm run build` khi đổi class/cấu hình Tailwind, chỉ chạy `npm run lint` khi đổi JavaScript.
5. Xác nhận không sửa tay `assets/css/tailwind.css`, không làm thay đổi `package-lock.json` ngoài ý muốn và không để `bun.lock` trong bản bàn giao (hoặc báo rõ nếu môi trường không có quyền Git).
6. Không mô tả JSON thuần hay HTML Partial như một chuyển đổi đã hoàn thành trong mã nguồn hiện tại.
7. Đã cập nhật mục công việc trong `HANDOVER.md` đúng trạng thái (nếu `HANDOVER.md` hoặc `OWNERSHIP.md` chưa có trong workspace thì dừng và báo rõ để đồng bộ, không tự tạo đè mẫu gốc).
