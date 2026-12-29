# Design System & UI Guidelines: Editorial Athletic (VnExpress Marathon 2026)

> Tài liệu quy chuẩn thiết kế chính thức cho dự án **VnExpress Marathon (`vmr-v2`)**.  
> **Định hướng đã chốt:** **A. Editorial Athletic** — Báo chí thể thao hiện đại, nền sáng chủ đạo (`#FFFFFF` / `#F4F6F9`), chỉ dùng khối tối **Deep Navy (`#0B192C`)** ở **Header / Hero / Footer**, điểm nhấn **Đỏ đô VnExpress (`#9F1239`)**, font thể thao tiếng Việt tự host local (không CDN ngoài), và giữ nguyên thanh bar demo wireframe để phục vụ kiểm thử 3 giai đoạn giải.
>
> Xem bản trình diễn tương tác tại **`assets/design-system.html`** (preview local: `/assets/design-system.html`).

---

## 1. Quy chuẩn Công nghệ (Tech Stack Thực Tế)

- **Markup:** **HTML5** thuần (`index.html`, `cart.html`, `register.html`, `assets/design-system.html`), luôn dùng `class="..."` (không dùng JSX `className`).
- **Styling:**
  - Bộ token `:root` và CSS tùy chỉnh trong **`assets/css/custom.css`**.
  - Font chữ tự host local khai báo trong **`assets/css/fonts.css`** (`assets/fonts/*.woff2`) — **0 request CDN ngoài**, chạy offline trên Apache/XAMPP và `server.js`.
  - **Tailwind CSS `3.4.17`** cấu hình tại `tailwind.config.js`, biên dịch cục bộ từ `assets/css/tailwind.input.css` ra `assets/css/tailwind.css` qua `npm run build` (**không sửa tay `assets/css/tailwind.css`**).
- **Tương tác phía Client:** **jQuery `3.7.1`** local (`assets/vendor/jquery-3.7.1.min.js`). Mọi thao tác DOM, event delegation có namespace (`.on('click.vmModule', ...)`) và gọi API (`$.ajax(...)`) đều viết bằng jQuery; không dùng Vanilla DOM API (`document.getElementById`, `querySelector`, `addEventListener`, `fetch`).
- **Icon:** Registry SVG inline tại `assets/js/core/icons.js` qua `VM.icons(name, className)`. Giữ nguyên tên icon và cách gọi đang dùng.
  - Kích thước chuẩn: `w-3.5 h-3.5` (nút nhỏ/nhãn trạng thái), `w-4 h-4` (tiêu đề/input/nút chuẩn), `w-5 h-5` (icon khối chính).
- **Bảo toàn điểm kết nối:** Mọi `id`, thuộc tính `data-*`, class dùng làm selector bắt sự kiện (ví dụ `.vm-city-btn`, `data-reg-action`), khóa `localStorage`, route và hợp đồng `VM.services.api.*` đều giữ nguyên khi nâng cấp giao diện.

---

## 2. Triết lý Thiết kế: Editorial Athletic

- **Tỷ lệ 60-30-10:**
  - **60% Nền sáng trung tính:** `#F4F6F9` (canvas trang) và `#FFFFFF` (mặt card/form/bài viết).
  - **30% Cấu trúc & chữ:** xám than trung tính lạnh (`#0F172A`, `#334155`, `#475569`) và viền mảnh `1px` (`#E2E8F0`, `#CBD5E1`).
  - **10% Điểm nhấn có chủ đích:** **Đỏ đô VnExpress `#9F1239`** dành riêng cho CTA chính, tab/cự ly nổi bật và trạng thái focus.
- **Khối tối neo thị giác (Dark Anchors):** Chỉ sử dụng **Deep Navy `#0B192C`** (cùng nền phụ `#11223A`) ở **Header**, **Hero** và **Footer**. Toàn bộ khu vực đọc nội dung, bảng giá vé, sơ đồ, tra cứu, giỏ hàng và luồng đăng ký 5 bước giữ nền sáng để tối đa độ rõ ràng.
- **Thanh điều khiển demo wireframe:** Giữ nguyên thanh bar trên cùng (chuyển 3 giai đoạn *Trước giải / Chuẩn bị / Sau giải*, trạng thái Expo, ẩn/hiện giải đã kết thúc, bật/tắt Lưới Blueprint) theo yêu cầu kiểm thử sản phẩm.
- **Nguyên tắc chống rối (Anti-Slop):**
  - Không lồng nhiều lớp card bo viền chồng lên nhau; tách khối bằng **khoảng trắng** (`24px–48px`) và **đường kẻ mảnh `1px`**.
  - Không dùng **viền trái dày có màu (`border-l-4`)** cho card, callout hay blockquote.
  - Không bọc metadata tĩnh (danh mục, ngày đăng, tác giả, địa điểm, lượt đọc) trong **pill badge**; trình bày thành chữ sạch nối bằng dấu `·` hoặc `/`.
  - Không dùng chấm nhấp nháy (`animate-pulse`) trang trí cạnh tiêu đề tĩnh.
  - Không dùng màu đơn lẻ để báo trạng thái; luôn kèm **nhãn chữ hoặc icon**.

---

## 3. Hệ màu & Token (`:root` + Tailwind `vm-*`)

Nguồn chuẩn duy nhất nằm tại `:root` trong `assets/css/custom.css` và được ánh xạ vào `tailwind.config.js` với tiền tố `vm-*`.

### 3.1. Bề mặt & Viền

| Vai trò | CSS Variable | HEX | Tailwind Class |
| :--- | :--- | :--- | :--- |
| Nền trang tổng thể (Canvas) | `--vm-bg-canvas` | `#F4F6F9` | `bg-vm-canvas` |
| Bề mặt Card / Form / Bài viết | `--vm-bg-surface` | `#FFFFFF` | `bg-vm-surface` |
| Bề mặt phụ / Input mặc định / Hàng xen kẽ | `--vm-bg-subtle` | `#F8FAFC` | `bg-vm-subtle` |
| Rãnh tab / Segmented track | `--vm-bg-muted` | `#EEF2F6` | `bg-vm-muted` |
| Khối tối chính (Header / Hero / Footer) | `--vm-bg-navy` | `#0B192C` | `bg-vm-navy` |
| Khối tối phụ (Thanh chọn giải) | `--vm-bg-navy-soft` | `#11223A` | `bg-vm-navy-soft` |
| Đường kẻ trên nền tối | `--vm-bg-navy-border` | `#1E3552` | `border-vm-navy-border` |
| Viền chia bên trong / hairline | `--vm-border-subtle` | `#E2E8F0` | `border-vm-line-subtle` |
| Viền mặc định card / input / nút phụ | `--vm-border-default` | `#CBD5E1` | `border-vm-line` |
| Viền nhấn mạnh / card đang chọn | `--vm-border-strong` | `#0B192C` | `border-vm-line-strong` |

### 3.2. Thương hiệu VnExpress Crimson (10% Accent)

| Vai trò | CSS Variable | HEX | Tailwind Class | Tương phản |
| :--- | :--- | :--- | :--- | :--- |
| Brand chính / Primary CTA | `--vm-brand` | `#9F1239` | `bg-vm-brand` / `text-vm-brand` | `7.4:1` với trắng (AAA) |
| Hover Primary CTA | `--vm-brand-hover` | `#881337` | `hover:bg-vm-brand-hover` | `9.0:1` với trắng (AAA) |
| Active / Pressed | `--vm-brand-active` | `#6F0F2C` | `active:bg-vm-brand-active` | `11.1:1` với trắng (AAA) |
| Nền tint nổi bật | `--vm-brand-soft` | `#FFF1F2` | `bg-vm-brand-soft` | Dùng kèm chữ `#9F1239` |
| Viền tint | `--vm-brand-border` | `#FECDD3` | `border-vm-brand-border` | Viền khối ưu đãi / cảnh báo nhẹ |

### 3.3. Chữ (Ink)

| Vai trò | CSS Variable | HEX | Tailwind Class | Tương phản trên `#FFFFFF` |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề, số liệu chính | `--vm-text-primary` | `#0F172A` | `text-vm-ink` | `17.8:1` (AAA) |
| Nội dung chính (Body) | `--vm-text-secondary` | `#334155` | `text-vm-ink-secondary` | `10.3:1` (AAA) |
| Mô tả phụ, nhãn form | `--vm-text-muted` | `#475569` | `text-vm-ink-muted` | `7.5:1` (AAA) |
| Chú thích, metadata tĩnh | `--vm-text-subtle` | `#64748B` | `text-vm-ink-subtle` | `4.76:1` (AA) |
| Chữ trên nền Navy | `--vm-text-inverse` | `#FFFFFF` | `text-vm-ink-inverse` | `17.1:1` trên `#0B192C` |
| Chữ phụ trên nền Navy | `--vm-text-inverse-muted` | `#CBD5E1` | `text-vm-ink-inverse-muted` | `12.0:1` trên `#0B192C` |

### 3.4. Màu Ngữ nghĩa (Semantic Status — luôn kèm nhãn chữ/icon)

| Trạng thái | Solid | Nền nhạt | Viền | Chữ | Ví dụ ngữ cảnh |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Success** | `#15803D` | `#F0FDF4` | `#BBF7D0` | `#166534` | Đang mở bán, Đã thanh toán, Check-in hợp lệ |
| **Warning** | `#B45309` | `#FFFBEB` | `#FDE68A` | `#92400E` | Sắp hết vé, Chờ duyệt nhóm, Chờ thanh toán |
| **Danger** | `#B91C1C` | `#FEF2F2` | `#FECACA` | `#991B1B` | Lỗi validation, Đã đóng/Hết vé, Hủy đơn |
| **Info** | `#0369A1` | `#F0F9FF` | `#BAE6FD` | `#075985` | Sắp diễn ra, Lưu ý BTC, Thông tin lưu trữ |

### 3.5. Điểm nhấn Cự ly (Distance Identity)

| Cự ly | CSS Variable | HEX | Tailwind Class |
| :--- | :--- | :--- | :--- |
| `42KM` Full Marathon | `--vm-dist-42` | `#9F1239` | `text-vm-dist-42` / `bg-vm-dist-42` |
| `21KM` Half Marathon | `--vm-dist-21` | `#0B192C` | `text-vm-dist-21` / `bg-vm-dist-21` |
| `10KM` | `--vm-dist-10` | `#0F766E` | `text-vm-dist-10` / `bg-vm-dist-10` |
| `5KM` | `--vm-dist-5` | `#334155` | `text-vm-dist-5` / `bg-vm-dist-5` |

---

## 4. Hệ thống Typography (Quy tắc 2+1, Self-hosted Tiếng Việt)

Toàn bộ file `.woff2` nằm tại `assets/fonts/` (subset `vietnamese` + `latin`), khai báo qua `assets/css/fonts.css` và được `@import` ở đầu `assets/css/custom.css`.

| Vai trò | Font Family | Trọng số | Class Tailwind | Ứng dụng |
| :--- | :--- | :--- | :--- | :--- |
| **Display / Athletic** | `Barlow Condensed` | `600`, `700`, `800` | `font-display` | Tiêu đề Hero, tiêu đề Section, tên cự ly (`42KM`, `21KM`), số đếm ngược, thứ hạng Podium |
| **Body / UI** | `Be Vietnam Pro` | `400`, `500`, `600`, `700` | `font-sans` | Toàn bộ điều hướng, đoạn văn tiếng Việt, nhãn form, nút bấm, checklist, thẻ tin tức |
| **Data / Timing** | `JetBrains Mono` | `400`, `500`, `700` | `font-mono vm-tabular` | Mã BIB (`NT42-01048`), thời gian chip/gun (`02:45:12`), mã đơn hàng, OTP, giá tiền căn cột |

### Thang chữ (Type Scale)
- **Hero Headline:** `font-display font-extrabold text-[clamp(2.5rem,5vw,4rem)] leading-[1.02] tracking-tight vm-balance`
- **Section Heading (`H2`):** `font-display font-bold text-3xl sm:text-4xl leading-[1.08] tracking-tight text-vm-ink`
- **Card Heading (`H3`):** `font-sans font-bold text-base sm:text-lg leading-snug text-vm-ink`
- **Body Prose:** `font-sans text-[15px] sm:text-base leading-relaxed text-vm-ink-secondary` (độ rộng dòng tối ưu `65–75ch`)
- **UI Control / Label / Table Cell:** `font-sans text-sm` (`14px`) hoặc `text-[13px]` (`font-medium` / `font-semibold`)
- **Metadata tĩnh:** `font-sans text-xs text-vm-ink-subtle` (không viết hoa toàn bộ với chữ nhỏ)
- **Số liệu bảng & giá:** luôn gắn **`vm-tabular`** (`font-variant-numeric: tabular-nums`)

*Lưu ý tiếng Việt:* Không dùng `tracking-widest` hay `leading-none` cho chữ `Be Vietnam Pro` có dấu chồng (`Ắ`, `Ệ`, `Ữ`, `Ộ`) để tránh cắt dấu thanh; giữ `leading-snug` (`1.3`) trở lên cho tiêu đề nội dung.

---

## 5. Hình khối, Độ nổi, Khoảng cách & Chuyển động

### 5.1. Bo góc (Radius Scale — Công thức lồng nhau `r_inner = max(4px, r_outer - padding)`)
- `4px` (`rounded-vm-sm`): checkbox, micro-indicator, input nhỏ trong bảng
- `6px` (`rounded-vm-md`): button, input chuẩn, segmented tab, status chip
- `8px` (`rounded-vm-lg`): card giá vé, card tin tức, panel form
- `12px` (`rounded-vm-xl`): khung Hero banner, modal ngoài cùng

### 5.2. Độ nổi (Elevation — tối đa 1 cấp nổi trên mỗi màn hình)
- **Flat:** `border border-vm-line-subtle` (bảng dữ liệu, danh sách tin, hàng giỏ hàng)
- **Card:** `border border-vm-line` hoặc `shadow-vm-card` (chọn 1 trong 2, tránh vừa bóng dày vừa viền đậm)
- **Raised:** `shadow-vm-raised` (chỉ dùng cho dropdown, sticky bar, toast, modal)

### 5.3. Khoảng cách & Chạm (Spacing & Touch Targets)
- Lề ngoài container tối thiểu `16px` (`px-4 lg:px-8`), luôn lớn hơn hoặc bằng khoảng cách giữa các phần tử con.
- Đệm nút bấm chuẩn: chiều ngang khoảng `2×` chiều dọc (`px-5 py-2.5`).
- Chiều cao tối thiểu vùng chạm: `>= 40px` trên desktop, `>= 44px` trên mobile.
- Độ rộng vùng nội dung chuẩn: `max-w-7xl` (`1280px`) bên trong shell tối đa `1600px`.

### 5.4. Chuyển động & Truy cập (Motion & A11y)
- Phản hồi tương tác (`hover`, `focus`, `active`): `150ms–180ms cubic-bezier(0.16, 1, 0.3, 1)`.
- Chỉ animate `transform`, `opacity` hoặc đổi màu; hỗ trợ sẵn `@media (prefers-reduced-motion: reduce)` trong `custom.css`.
- Mọi nút/input/link có vòng focus rõ nét (`.vm-focus` hoặc `focus-visible:ring-2 focus-visible:ring-vm-brand focus-visible:ring-offset-2`).

---

## 6. Quy chuẩn Component HTML5 + Tailwind v3

### 6.1. Header (3 vùng + Thanh demo wireframe giữ nguyên)
1. **Demo Bar (giữ nguyên):** nền `#09090B`/`#0B192C` chuyển 3 giai đoạn giải & bật/tắt Blueprint grid.
2. **Primary Dark Bar (`bg-vm-navy`):** `[Logo VM wordmark]` — `[4–5 link 1 dòng whitespace-nowrap]` — `[1 CTA chính bg-vm-brand]`.
3. **City Switcher (`bg-vm-navy-soft`):** thanh chọn 10 chặng năm 2026.

### 6.2. Nút bấm (Buttons)
- **Primary:** `bg-vm-brand hover:bg-vm-brand-hover active:bg-vm-brand-active text-white font-semibold text-sm px-5 py-2.5 rounded-vm-md transition-colors whitespace-nowrap shrink-0`
- **Secondary (Navy):** `bg-vm-navy hover:bg-vm-navy-soft text-white font-semibold text-sm px-5 py-2.5 rounded-vm-md transition-colors whitespace-nowrap shrink-0`
- **Outline:** `bg-white hover:bg-vm-subtle border border-vm-line hover:border-vm-line-strong text-vm-ink font-semibold text-sm px-5 py-2.5 rounded-vm-md transition-colors whitespace-nowrap shrink-0`
- **Ghost / Quiet:** `text-vm-ink-secondary hover:text-vm-brand hover:bg-vm-brand-soft/60 font-medium text-sm px-3.5 py-2 rounded-vm-md transition-colors whitespace-nowrap shrink-0`
- **Destructive:** `bg-vm-danger-bg hover:bg-red-100 border border-vm-danger-border text-vm-danger-text font-semibold text-sm px-4 py-2 rounded-vm-md transition-colors`

### 6.3. Ô nhập liệu (Inputs)
- Mặc định: `w-full px-3.5 py-2.5 bg-vm-subtle border border-vm-line rounded-vm-md text-sm text-vm-ink placeholder:text-vm-ink-subtle focus:bg-white focus:border-vm-brand focus:ring-2 focus:ring-vm-brand/20 outline-none transition-colors`
- Lỗi validation: `border-vm-danger bg-vm-danger-bg/40 focus:border-vm-danger focus:ring-vm-danger/20` kèm dòng hướng dẫn lỗi `text-xs text-vm-danger-text`.

### 6.4. Metadata, Trạng thái & Card
- **Metadata tĩnh:** dùng chữ mảnh nối bằng `·` (`Nha Trang · 23/08/2026 · 4 phút đọc`), **không đóng hộp pill**.
- **Nhãn trạng thái nghiệp vụ:** dùng nền tint semantic + icon/chữ rõ ràng (vd. `Đang mở bán`, `Sắp hết vé`, `Đã đóng cổng`).
- **Card nổi bật (ví dụ `42KM`):** dùng viền `border-2 border-vm-brand` + bóng `shadow-vm-card` — không dùng viền trái dày `border-l-4`.
- **Hình ảnh:** luôn đặt `object-cover` đúng tỷ lệ (`16:9` Hero, `4:3` Tin tức/Racekit, `1:1` Avatar/Huy chương) kèm `alt` tiếng Việt và nền fallback khi ảnh lỗi.

### 6.5. Bảng dữ liệu & Trạng thái đầy đủ
- Chiều cao dòng chuẩn `40px–44px`, chữ canh trái, số liệu (`BIB`, `Chip Time`, `Giá tiền`) canh phải kèm `font-mono vm-tabular`.
- Luôn thiết kế đủ 4 trạng thái cho khối tải dữ liệu: **Đang tải (skeleton)**, **Có dữ liệu**, **Rỗng (empty + hành động gợi ý)** và **Lỗi (error + nút thử lại)**.

---

## 7. Checklist Khi Chuyển Wireframe Sang Giao Diện Chính Thức

1. **Giữ nguyên hợp đồng kỹ thuật:** Không đổi `id`, `data-*`, class selector JS (`.vm-city-btn`, `.vm-jump-btn`, `data-reg-action`, ...), khóa `localStorage` và `VM.services.api.*`.
2. **Thay dần class màu `zinc-*` sang token `vm-*`** trên `index.html`, `register.html`, `cart.html` và `assets/js/components/**`.
3. **Thay placeholder gạch chéo (`wireframePlaceholder`)** bằng ảnh thật trong `assets/images/` (đúng tỷ lệ `16:9` / `4:3` / `1:1`) kèm scrim tương phản tối thiểu `4.5:1` khi có chữ đè lên ảnh.
4. **Kiểm tra chữ tiếng Việt:** Dùng `font-display` cho tiêu đề thể thao/cự ly, `font-sans` cho nội dung/form, `font-mono vm-tabular` chỉ cho số liệu căn cột/mã BIB.
5. **Chạy kiểm tra sau mỗi đợt:** `npm run build` (cập nhật `assets/css/tailwind.css`) và `npm run lint` (nếu có sửa JS). Kiểm tra cả desktop (`1440px`) và mobile (`390px`), cả đường dẫn `/` lẫn `/vmr-v2/`.
