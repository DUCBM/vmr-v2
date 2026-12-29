# Design System & UI Guidelines: Editorial Athletic — Sharp & Borderless (VnExpress Marathon 2026)

> Tài liệu quy chuẩn thiết kế chính thức cho dự án **VnExpress Marathon (`vmr-v2`)**.  
> **Định hướng đã chốt:** **Editorial Athletic — Sharp & Borderless** — Báo chí thể thao hiện đại, giữ nguyên bản sắc **Deep Navy (`#0B192C`) + Đỏ đô VnExpress (`#9F1239`)** trên nền sáng trung tính (`#F2F4F7` / `#FFFFFF` / `#F7F8FA`), **góc sắc cạnh (`0px–4px`)**, **giảm tối đa đường kẻ mảnh**, phân tách bố cục bằng **khoảng trắng rộng rãi** và **lớp nền chuyển sắc nhẹ (tonal surfaces)**.
>
> Xem bản trình diễn tương tác tại **`assets/design-system.html`** (preview local: `/assets/design-system.html`).

---

## 1. Quy chuẩn Công nghệ (Tech Stack Thực Tế)

- **Markup:** **HTML5** thuần (`index.html`, `cart.html`, `register.html`, `assets/design-system.html`), luôn dùng `class="..."` (không dùng JSX `className`).
- **Styling:**
  - Bộ token `:root` (bao gồm các biến kênh **RGB** để hỗ trợ độ mờ Tailwind v3) và CSS tùy chỉnh trong **`assets/css/custom.css`**.
  - Font chữ tự host local khai báo trong **`assets/css/fonts.css`** (`assets/fonts/*.woff2`) — **0 request CDN ngoài**, chạy offline trên Apache/XAMPP và `server.js`.
  - **Tailwind CSS `3.4.17`** cấu hình tại `tailwind.config.js`, biên dịch cục bộ từ `assets/css/tailwind.input.css` ra `assets/css/tailwind.css` qua `npm run build` (**không sửa tay `assets/css/tailwind.css`**).
- **Tương tác phía Client:** **jQuery `3.7.1`** local (`assets/vendor/jquery-3.7.1.min.js`). Mọi thao tác DOM, event delegation có namespace (`.on('click.vmModule', ...)`) và gọi API (`$.ajax(...)`) đều viết bằng jQuery; không dùng Vanilla DOM API (`document.getElementById`, `querySelector`, `addEventListener`, `fetch`).
- **Icon:** Registry SVG inline tại `assets/js/core/icons.js` qua `VM.icons(name, className)`. Giữ nguyên tên icon và cách gọi đang dùng.
  - Kích thước chuẩn: `w-3.5 h-3.5` (nút nhỏ/nhãn trạng thái), `w-4 h-4` (tiêu đề/input/nút chuẩn), `w-5 h-5` (icon khối chính).
- **Bảo toàn điểm kết nối:** Mọi `id`, thuộc tính `data-*`, class dùng làm selector bắt sự kiện (ví dụ `.vm-city-btn`, `.vm-phase-btn`, `.vm-expo-btn`, `.vm-jump-btn`, `.vm-lang-btn`, `data-reg-action`), khóa `localStorage`, route và hợp đồng `VM.services.api.*` đều giữ nguyên khi thiết kế trang mới hoặc nâng cấp giao diện.

---

## 2. Triết lý Thiết kế: Sharp & Borderless Editorial Athletic

- **Tỷ lệ 60-30-10:**
  - **60% Nền sáng trung tính phân tầng:** `#F2F4F7` (canvas trang), `#F7F8FA` (subtle), `#FFFFFF` (surface), `#ECEFF3` (muted track / nút phụ).
  - **30% Cấu trúc & chữ:** xám than trung tính lạnh (`#0F172A`, `#334155`, `#475569`) và khối tối **Deep Navy (`#0B192C`, `#12243D`)**.
  - **10% Điểm nhấn có chủ đích:** **Đỏ đô VnExpress `#9F1239`** dành riêng cho CTA chính, tab/cự ly nổi bật, chỉ báo kích hoạt và vòng focus.
- **Ngân sách Mảng Tối (Dark Anchor Budget — Light-First):**
  - **Deep Navy `#0B192C` CHỈ dùng làm điểm neo cấu trúc** tại **Header toàn cục**, **Sticky Nav (`bg-vm-navy/95 backdrop-blur-md`)**, **Footer**, **bản đồ đường chạy/khối media tối** và **countdown nổi bật trên nền tối**.
  - **Tuyệt đối không xếp chồng nhiều mảng Navy đặc trong nội dung trang con (`/cart`, `/register`)**:
    - Thanh phụ / breadcrumb ngay dưới Header toàn cục phải dùng **nền sáng `bg-vm-surface/95 backdrop-blur-md border-b border-vm-line-subtle`** (không đặt thanh Navy thứ 2 dính liền Header).
    - Banner giải đấu, tiêu đề section (`1. / 2. / 3.`), ô mã BIB xem nhanh, tiêu đề bảng dữ liệu, bảng kích thước, thanh tổng kết tiền (`Tổng phải trả`), header modal và nút phụ (`QR Check-in`, `Áp dụng`, `Quay lại`) **phải dùng nền sáng** (`bg-vm-surface` hoặc `bg-vm-subtle`) kèm viền hairline mảnh `1px` (`border-vm-line-subtle`).
    - Mỗi vùng màn hình **chỉ nên có tối đa 1 nút nhấn chính solid Crimson (`#9F1239`)**; tránh đặt nút Navy đặc cạnh nút Crimson khiến tranh giành thị giác.
    - Không dùng vàng chanh chói (`amber-300`/`amber-400`) trên nền tối cho giá tiền hoặc số BIB; giữ màu Amber dịu (`#92400E` trên `#FFFBEB`) riêng cho trạng thái cảnh báo/chờ xử lý trên nền sáng.
- **Phân tách tinh tế bằng khoảng trắng, nền tonal & viền hairline `1px`:**
  - **Không đặt `border-b` đậm** ngăn cách giữa các `<section>` lớn; ưu tiên luân phiên nền `bg-vm-canvas` (`#F2F4F7`) ↔ `bg-vm-surface` (`#FFFFFF`) ↔ `bg-vm-subtle` (`#F7F8FA`).
  - **ĐƯỢC phép dùng viền hairline mảnh `1px` (`border-vm-line-subtle` `#E6E9EF`)** để định hình rõ thẻ trắng, đường ngăn ngang dưới tiêu đề card (`border-b`), đường phân tách dòng tổng kết hóa đơn (`border-t`) và các hàng danh sách gọn gàng — tinh tế hơn nhiều so với mảng đen đặc hoặc viền `border-2`.
  - **Ngoại lệ khác ĐƯỢC dùng viền:**
    1. Ô nhập liệu chức năng (`input`, `select`, `textarea`): `border border-vm-line focus:border-vm-brand`.
    2. Vùng kéo thả tải ảnh / khung QR / biên lai: `border border-dashed border-vm-line`.
    3. Thanh màu định danh cự ly phía trên thẻ (accent rule): `border-t-2` hoặc `border-t-[3px]`.
    4. Nút secondary dạng outline (`bg-vm-surface border border-vm-line hover:bg-vm-subtle`) và vòng focus truy cập (`.vm-focus`).
- **Nguyên tắc chống rối (Anti-Slop):**
  - Không dùng **viền trái dày có màu (`border-l-4`)** cho card, callout hay blockquote.
  - Không dùng **dấu `·` (middot) làm phần tử rời** giữa các cụm text dài trong `flex-wrap` (dễ rớt dòng lơ lửng cuối hàng); thay bằng khoảng cách `gap-x-4 gap-y-1` hoặc gói cụm chữ bằng `whitespace-nowrap`.
  - Không bọc nhãn phụ / metadata tĩnh (danh mục, ngày đăng, tác giả, địa điểm, `"Phổ biến"`, `"Lưu trữ 2025"`) trong **pill badge có viền**.
  - Không dùng chấm nhấp nháy (`animate-pulse`) trang trí cạnh tiêu đề tĩnh.
  - Không dùng màu đơn lẻ để báo trạng thái; luôn kèm **nhãn chữ hoặc icon**.
  - **Thanh điều khiển demo wireframe:** Giữ nguyên thanh bar trên cùng trên các trang cần kiểm thử 3 giai đoạn (*Trước giải / Chuẩn bị / Sau giải*, trạng thái Expo, ẩn/hiện giải đã kết thúc, bật/tắt Lưới Blueprint).

---

## 3. Hệ màu & Token (`:root` + Tailwind `vm-*` hỗ trợ kênh RGB)

Nguồn chuẩn duy nhất nằm tại `:root` trong `assets/css/custom.css` và được ánh xạ vào `tailwind.config.js` với tiền tố `vm-*`.  
**Quy tắc quan trọng với Tailwind v3:** Các màu cần dùng opacity modifier (ví dụ `bg-vm-navy/95`, `bg-vm-brand-soft/45`, `bg-vm-subtle/60`) **bắt buộc** khai báo kèm biến kênh `*-rgb` (`11 25 44`) trong `custom.css` và ánh xạ `rgb(var(--vm-*-rgb) / <alpha-value>)` trong `tailwind.config.js`. Không ghi đè định dạng `*-rgb` bằng mã hex.

### 3.1. Bề mặt & Viền

| Vai trò | CSS Variable | RGB Channel Var | HEX | Tailwind Class |
| :--- | :--- | :--- | :--- | :--- |
| Nền trang tổng thể (Canvas) | `--vm-bg-canvas` | — | `#F2F4F7` | `bg-vm-canvas` |
| Bề mặt Card / Panel chính | `--vm-bg-surface` | — | `#FFFFFF` | `bg-vm-surface` |
| Bề mặt phụ / Card con trên nền trắng | `--vm-bg-subtle` | `--vm-bg-subtle-rgb` | `#F7F8FA` | `bg-vm-subtle` |
| Rãnh tab / Nút phụ tonal / Skeleton | `--vm-bg-muted` | — | `#ECEFF3` | `bg-vm-muted` |
| Khối tối chính (Header / Sticky Nav / Footer) | `--vm-bg-navy` | `--vm-bg-navy-rgb` | `#0B192C` | `bg-vm-navy` |
| Khối tối phụ (Thanh chọn giải / Dropdown / Nút trên nền tối) | `--vm-bg-navy-soft` | `--vm-bg-navy-soft-rgb` | `#12243D` | `bg-vm-navy-soft` |
| Nền hover / nhấn trên nền tối | `--vm-bg-navy-border` | `--vm-bg-navy-border-rgb` | `#1E3552` | `bg-vm-navy-border` |
| Viền nhạt (chỉ dùng hiếm khi cần) | `--vm-border-subtle` | — | `#E6E9EF` | `border-vm-line-subtle` |
| Viền ô nhập liệu / dropzone | `--vm-border-default` | — | `#CFD6E0` | `border-vm-line` |
| Viền nhấn mạnh / active hiếm dùng | `--vm-border-strong` | — | `#0B192C` | `border-vm-line-strong` |

### 3.2. Thương hiệu VnExpress Crimson (10% Accent)

| Vai trò | CSS Variable | RGB Channel Var | HEX | Tailwind Class | Tương phản |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Brand chính / Primary CTA | `--vm-brand` | `--vm-brand-rgb` | `#9F1239` | `bg-vm-brand` / `text-vm-brand` | `7.4:1` với trắng (AAA) |
| Hover Primary CTA | `--vm-brand-hover` | — | `#881337` | `hover:bg-vm-brand-hover` | `9.0:1` với trắng (AAA) |
| Active / Pressed | `--vm-brand-active` | — | `#6F0F2C` | `active:bg-vm-brand-active` | `11.1:1` với trắng (AAA) |
| Nền tint nổi bật (card 42KM, callout) | `--vm-brand-soft` | `--vm-brand-soft-rgb` | `#FFF1F2` | `bg-vm-brand-soft` | Dùng kèm chữ `#9F1239` |
| Viền tint (dùng chọn lọc) | `--vm-brand-border` | — | `#FBCFD6` | `border-vm-brand-border` | Phối với nền tint khi cần |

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

| Trạng thái | Solid | Nền nhạt (không cần viền) | Viền (khi input lỗi/valid) | Chữ | Ví dụ ngữ cảnh |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Success** | `#15803D` | `#F0FDF4` | `#BBF7D0` | `#166534` | Đang mở bán, Đã thanh toán, Check-in hợp lệ |
| **Warning** | `#B45309` | `#FFFBEB` | `#FDE68A` | `#92400E` | Sắp hết vé, Chờ duyệt nhóm, Chờ thanh toán |
| **Danger** | `#B91C1C` | `#FEF2F2` | `#FECACA` | `#991B1B` | Lỗi validation, Đã đóng/Hết vé, Hủy đơn |
| **Info** | `#0369A1` | `#F0F9FF` | `#BAE6FD` | `#075985` | Sắp diễn ra, Lưu ý BTC, Thông tin lưu trữ |

### 3.5. Điểm nhấn Cự ly (Distance Identity — dùng cho `border-t-[3px]`)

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
- **Section Heading (`H2`):** `font-display font-extrabold uppercase text-2xl sm:text-3xl tracking-tight text-vm-navy` (hoặc `font-bold text-3xl sm:text-4xl text-vm-ink`)
- **Card Heading (`H3`):** `font-sans font-bold text-base sm:text-lg leading-snug text-vm-navy`
- **Body Prose:** `font-sans text-sm sm:text-[15px] leading-relaxed text-vm-ink-secondary` (độ rộng dòng tối ưu `65–75ch`)
- **UI Control / Label / Table Cell:** `font-sans text-xs` hoặc `text-sm` (`font-semibold`)
- **Kicker / Metadata tĩnh:** chữ sạch không đóng khung, `font-sans text-xs font-semibold tracking-wide text-vm-brand` (nhấn) hoặc `text-vm-ink-subtle` (tĩnh)
- **Số liệu bảng & giá:** luôn gắn **`vm-tabular`** (`font-variant-numeric: tabular-nums`)

*Lưu ý tiết chế tiếng Việt & `font-display`:* Không dùng `tracking-widest` hay `leading-none` cho chữ `Be Vietnam Pro` có dấu chồng (`Ắ`, `Ệ`, `Ữ`, `Ộ`) để tránh cắt dấu thanh; giữ `leading-snug` (`1.3`) trở lên cho tiêu đề nội dung. Trên trang nghiệp vụ (`/cart`, `/register`), **chỉ dùng `font-display` (`Barlow Condensed`) cho tiêu đề trang, con số cự ly lớn (`42KM`, `21KM`) và con số nổi bật**; tiêu đề card, mục `1. / 2. / 3.`, nút bấm và nhãn tổng kết ưu tiên `font-sans` (`Be Vietnam Pro` `font-semibold`/`font-bold`) để giữ nhịp đọc nhẹ nhàng, tinh tế.

---

## 5. Hình khối, Độ nổi, Khoảng cách & Chuyển động

### 5.1. Bo góc sắc cạnh (Sharp Architectural Editorial)
- `0px` (`rounded-vm-sm`): chip nhãn nhỏ, checkbox, thanh tiến độ, nút trong segmented control, micro-indicator.
- `2px` (`rounded-vm-md`): button, input chuẩn, card nội dung, tile logo đối tác, khung con.
- `2px` (`rounded-vm-lg`): panel lớn, map shell, khối giá vé/tin tức, modal.
- `4px` (`rounded-vm-xl`): khung Hero banner ngoài cùng hoặc container đặc biệt.
- **`rounded-full` chỉ dùng cho:** avatar chân dung tròn, huy hiệu thứ hạng tròn (`1/2/3`) và chấm chỉ báo nhỏ.

### 5.2. Độ nổi (Elevation — Phẳng mặc định)
- **Default / Flat:** `--vm-shadow-card: none;` — card và section tách nhau hoàn toàn bằng **nền tonal + khoảng trắng**, không đổ bóng thường trực.
- **Raised (chỉ dành cho lớp nổi):** `--vm-shadow-raised: 0 12px 32px -12px rgba(11, 25, 44, 0.16);` — chỉ dùng cho **dropdown**, **sticky nav** (`bg-vm-navy/95 backdrop-blur-md shadow-vm-raised`), **modal** và **toast**.

### 5.3. Khung Full-Width & Nhịp Khoảng Cách (Spacing & Touch Targets)
- **Shell ngoài toàn màn hình:** `w-full bg-vm-surface min-h-screen flex flex-col` (không bó `max-w-[1600px] border-x` trên màn hình 1920px).
- **Container nội dung chuẩn:**
  - Trang chủ biên tập / gallery / lưới rộng (`index.html`): `w-full max-w-[1840px] mx-auto px-4 lg:px-8 xl:px-10`.
  - Trang giao dịch & biểu mẫu (`cart.html`, `register.html`): **`w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8`** để bảng giá, tóm tắt đơn và biểu mẫu gọn gàng, cân đối trên laptop `1366px–1440px`.
- **Nhịp dọc giữa các section:** **`py-14 lg:py-16`** (thay cho `py-10` kèm đường gạch ngang).
- **Nhịp bên trong section:** `space-y-8` giữa khối tiêu đề và nội dung; `space-y-10` với section nhiều tầng (Thư viện ảnh, Đối tác).
- **Đệm card chuẩn:** `p-5 sm:p-6` (card nhỏ/tin tức) hoặc `p-6 sm:p-8` (panel lớn/khối tìm kiếm).
- **Đệm nút bấm & vùng chạm:** chiều ngang xấp xỉ `2×` chiều dọc (`px-5 py-2.5`); chiều cao tối thiểu `>= 40px` desktop, `>= 44px` mobile.

### 5.4. Chuyển động & Truy cập (Motion & A11y)
- Phản hồi tương tác (`hover`, `focus`, `active`): `150ms–180ms cubic-bezier(0.16, 1, 0.3, 1)`.
- Chỉ animate `transform`, `opacity` hoặc đổi màu; hỗ trợ sẵn `@media (prefers-reduced-motion: reduce)` trong `custom.css`.
- Mọi nút/input/link có vòng focus rõ nét (`.vm-focus` hoặc `focus-visible:ring-2 focus-visible:ring-vm-brand focus-visible:ring-offset-2`).

---

## 6. Quy chuẩn Component & Thương hiệu HTML5 + Tailwind v3

### 6.1. Bộ Logo chính thức & Phân bậc Đối tác
- **Logo VnExpress Marathon (`assets/images/`):**
  - `logo-vm-full-dark.svg` (`160×46`): icon `#E11D48` + chữ `#FFFFFF` — dùng trên nền tối Navy (`Header`, `Sticky Nav`, `Footer`).
  - `logo-vm-full-light.svg` (`160×46`): đồng bộ màu thương hiệu `--vm-brand` `#9F1239` — dùng trên nền sáng.
  - `logo-vm-icon.svg` (`53×46`): icon lục giác — dùng cho mobile header, favicon hoặc vị trí hẹp.
  - Gọi qua helper `VM.components.brandLogo({ theme: 'dark' | 'light' })` và `VM.components.brandIcon()` trong `sponsor-logo.js`.
- **Thẻ logo đối tác (`sponsor-logo.js`):** tile không viền `bg-white hover:bg-vm-muted/70 rounded-vm-md overflow-hidden`, phân bậc rõ ràng:
  - **Đơn vị tổ chức & Điều hành** (3–4 cột cân đối: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`, đã gồm Herbalife Việt Nam) & **Nhà tài trợ Vàng**: cỡ `lg`.
  - **Nhà tài trợ đồng hành**: cỡ `md` (nhỏ hơn Tài trợ Vàng nhưng hiển thị rõ logo).
  - **Đối tác kỹ thuật / thiết bị / du lịch**: cỡ `sm`; **Cột phải (sidebar)**: cỡ `xs`–`sm`.

### 6.2. Header, Sticky Nav & Footer (Dùng chung mọi trang)
- Cả `index.html`, `cart.html`, `register.html` và mọi trang mới nạp **chung** `sponsor-logo.js`, `header.js`, `sticky-nav.js` (nếu có cuộn dài) và `footer.js`.
- **Header:** nền `bg-vm-navy` + thanh chọn chặng `bg-vm-navy-soft`; **không** dùng `border-b`/`border-l`/`divide-x` thừa; các nút chọn giai đoạn/expo/ngôn ngữ dùng nền tonal `bg-vm-navy-soft`.
- **Sticky Nav (`#scroll-sticky-nav`):** dùng `bg-vm-navy/95 backdrop-blur-md shadow-vm-raised` (đảm bảo đọc rõ trên mọi nền nội dung phía dưới).
- **Chống nhảy layout (Zero Shift):** cố định `font-semibold` (hoặc `font-bold` trên nút ngôn ngữ), cố định độ rộng khung icon/mũi tên (`w-3`), không thay đổi `border-width` khi chuyển trạng thái active.
- **Footer:** nền `bg-vm-navy`, nới khoảng thở (`pt-16 pb-10`, `space-y-12`, `gap-10`), bỏ các vạch `border-t`/`border-b` chia tầng và ô tile không viền (`bg-vm-navy-soft`).

### 6.3. Nút bấm (Buttons — Thứ bậc rõ ràng, tiết chế màu đậm)
- **Primary (tối đa 1 nút chính mỗi vùng nhìn):** `bg-vm-brand hover:bg-vm-brand-hover active:bg-vm-brand-active text-white font-semibold text-sm px-5 py-2.5 rounded-vm-md transition-colors whitespace-nowrap shrink-0 vm-focus`
- **Secondary Outlined (trên nền sáng — ưu tiên dùng cho `QR Check-in`, `Đăng ký thêm`, `Quay lại`):** `bg-vm-surface border border-vm-line hover:border-vm-ink-subtle hover:bg-vm-subtle text-vm-ink font-semibold text-sm px-4 py-2.5 rounded-vm-md transition-colors whitespace-nowrap shrink-0 vm-focus`
- **Tonal Light (nút phụ nhẹ, `Áp dụng` mã giảm giá):** `bg-vm-muted hover:bg-slate-200 text-vm-ink font-semibold text-sm px-4 py-2.5 rounded-vm-md transition-colors whitespace-nowrap shrink-0 vm-focus`
- **Secondary Navy (chỉ dùng chọn lọc khi nền xung quanh không có mảng tối):** `bg-vm-navy hover:bg-vm-navy-soft text-white font-semibold text-sm px-5 py-2.5 rounded-vm-md transition-colors whitespace-nowrap shrink-0 vm-focus`
- **Tonal Dark (chỉ dùng trên Header/Footer Navy):** `bg-vm-navy-soft hover:bg-vm-navy-border text-slate-200 hover:text-white font-medium text-sm px-4 py-2.5 rounded-vm-md transition-colors whitespace-nowrap shrink-0`
- **Ghost / Quiet:** `text-vm-ink-secondary hover:text-vm-brand hover:bg-vm-brand-soft/60 font-medium text-sm px-3.5 py-2 rounded-vm-md transition-colors whitespace-nowrap shrink-0`
- **Destructive:** `bg-vm-surface hover:bg-vm-danger-bg text-vm-ink-subtle hover:text-vm-danger-text font-semibold text-sm px-3.5 py-2 rounded-vm-md transition-colors`

### 6.4. Ô nhập liệu (Inputs — Giữ viền chức năng rõ ràng)
- Mặc định: `w-full px-3.5 py-2.5 bg-vm-surface border border-vm-line rounded-vm-md text-sm text-vm-ink placeholder:text-vm-ink-subtle focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 outline-none transition-colors`
- Lỗi validation: `border-vm-danger bg-vm-danger-bg/40 focus:border-vm-danger focus:ring-vm-danger/20` kèm dòng hướng dẫn lỗi `text-xs text-vm-danger-text`.

### 6.5. Card, Metadata, Hình ảnh & Cự ly
- **Card nổi bật (ví dụ `42KM`):** dùng thanh màu trên cùng **`border-t-[3px]`** + nền tint **`bg-vm-brand-soft/45`** — **không** dùng `border-2` dày quanh 4 cạnh và **không** dùng `border-l-4`.
- **Card thường (ví dụ `21KM`, `10KM`, `5KM`):** thanh nhấn **`border-t-[3px]`** theo màu cự ly + nền tonal **`bg-vm-subtle hover:bg-vm-muted/65`** (không viền 4 cạnh, không bóng).
- **Card bài viết / ảnh:** không viền; đặt `bg-vm-surface` trên nền `bg-vm-canvas` (hoặc `bg-vm-subtle` trên nền `bg-vm-surface`), ảnh luôn `object-cover` đúng tỷ lệ (`16:9` Hero, `16:10` Tin tức, `4:3` Album/Expo, `1:1` Avatar/Huy chương).
- **Avatar BXH:** khung `rounded-full overflow-hidden`, dùng ảnh thật `assets/images/avatar-*.jpg` kèm `object-cover` và canh chỉnh crop để rõ khuôn mặt.
- **Metadata & trạng thái:** metadata tĩnh dùng chữ mảnh nối bằng `·` (không đóng pill); trạng thái nghiệp vụ dùng nền tint semantic (`bg-vm-success-bg text-vm-success-text`, không bắt buộc viền) kèm icon hoặc nhãn rõ nghĩa.
- **Cự ly trên trang chủ:** chỉ hiển thị 4 cự ly thương mại (`42KM`, `21KM`, `10KM`, `5KM`); ẩn `1KM` ở tầng hiển thị khi không cần, **không xóa trong file dữ liệu gốc** `pricing.data.js`.

### 6.6. Bảng dữ liệu & Trạng thái đầy đủ
- Chiều cao dòng chuẩn `40px–44px`, phân tách hàng bằng **hover/zebra tonal** (`even:bg-vm-subtle/60 hover:bg-vm-muted/60`), **không** dùng lưới kẻ ô dày.
- Chữ canh trái, số liệu (`BIB`, `Chip Time`, `Giá tiền`) canh phải kèm `font-mono vm-tabular`.
- Luôn thiết kế đủ 4 trạng thái cho khối tải dữ liệu: **Đang tải (skeleton không viền `bg-vm-muted`)**, **Có dữ liệu**, **Rỗng (empty + hành động gợi ý)** và **Lỗi (error nền `bg-vm-danger-bg` + nút thử lại)**.

---

## 7. Checklist Khi Áp Dụng Cho Các Trang Tiếp Theo (`cart.html`, `register.html`, trang con mới)

1. **Giữ nguyên hợp đồng kỹ thuật:** Không đổi `id`, `data-*`, class selector JS, khóa `localStorage` và `VM.services.api.*`.
2. **Dùng khung đồng bộ toàn site:** Shell `w-full bg-vm-surface min-h-screen flex flex-col`; nội dung mỗi section đặt trong `w-full max-w-[1840px] mx-auto px-4 lg:px-8 xl:px-10` kèm Header/Footer chung (nạp `sponsor-logo.js` trước `header.js`/`footer.js`).
3. **Bỏ đường kẻ mảnh thừa, chuyển sang phân tách tonal:**
   - Gỡ `border-b` giữa các section và dưới tiêu đề; luân phiên `bg-vm-canvas` / `bg-vm-surface` / `bg-vm-subtle`.
   - Gỡ `border` lồng trong card và `shadow-xs` / `shadow-vm-card`; chỉ giữ viền ở `input`/`select`/`textarea`, dropzone và `border-t-[3px]` nhấn cự ly.
4. **Dùng bo góc sắc cạnh `rounded-vm-*` (`0px–4px`):** Không dùng `rounded-lg`/`rounded-xl`/`rounded-2xl` tự do; chỉ dùng `rounded-full` cho avatar tròn và huy hiệu số tròn.
5. **Kiểm tra chữ & chống nhảy layout:** `font-display` cho tiêu đề thể thao/cự ly, `font-sans` cho nội dung/form, `font-mono vm-tabular` chỉ cho số liệu/mã; cố định `font-semibold` và kích thước khung icon trên menu/tab.
6. **Kiểm tra RGB alpha token:** Nếu dùng class opacity như `bg-vm-navy/95`, đảm bảo token tương ứng có biến `*-rgb` trong `custom.css` và `tailwind.config.js`.
7. **Kiểm tra sau mỗi đợt:** Chạy `npm run build` (cập nhật `assets/css/tailwind.css`) và `npm run lint` (`scripts/check.mjs`). Đối chiếu desktop (`1440px`, `1920px`) và mobile (`390px`), cả đường dẫn `/` lẫn `/vmr-v2/`.
