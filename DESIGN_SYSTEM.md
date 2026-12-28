# Design System & UI Guidelines: Monochrome Technical Wireframe (HTML5 + CSS + Tailwind CSS 3.4.17 + jQuery 3.7.1)

> Tài liệu quy chuẩn giao diện cho dự án **VnExpress Marathon Wireframe**.  
> Mọi chỉnh sửa hoặc bổ sung giao diện cần tuân thủ **Tech Stack thực tế của dự án** lẫn **phong cách Monochrome Technical Wireframe** hiện có.

---

## 1. Quy chuẩn Công nghệ (Tech Stack Thực Tế)

- **Markup:** **HTML5** thuần (`index.html`, `cart.html`, `register.html`), luôn dùng `class="..."` (không dùng JSX `className`).
- **Styling:** **CSS** (`assets/css/custom.css`) kết hợp **Tailwind CSS `3.4.17`** cấu hình tại `tailwind.config.js`, biên dịch cục bộ từ `assets/css/tailwind.input.css` ra `assets/css/tailwind.css` bằng lệnh `npm run build` (không dùng Tailwind CDN hay Tailwind v4).
- **Tương tác phía Client:** **jQuery `3.7.1`** nạp local từ `/assets/vendor/jquery-3.7.1.min.js`. Mọi thao tác DOM, event delegation (`.on(...)`), scroll, render HTML và gọi API về sau (`$.ajax(...)`) đều viết bằng jQuery.
- **Không sử dụng:** React, Next.js, Vue, Angular, TypeScript, JSX, Vite, Tailwind v4, hoặc Vanilla DOM (`document.getElementById`, `document.querySelector`, `addEventListener`, `fetch`).
- **Hệ thống Icon:** Dùng registry SVG inline local tại `assets/js/core/icons.js` thông qua hàm `VM.icons(name, className)` (không cần npm icon package hay CDN):
  ```js
  var icon = VM.icons;
  var html = icon('package', 'w-4 h-4 text-zinc-700');
  ```
  Quy chuẩn kích thước: `w-3.5 h-3.5` (nút nhỏ/badge), `w-4 h-4` (tiêu đề/input), `w-5 h-5` (icon khối chính). Màu icon ưu tiên đơn sắc (`text-zinc-900`, `text-zinc-700`, `text-zinc-500`, `text-white`).

---

## 2. Triết lý thiết kế (Design Philosophy)

- **Phong cách:** **Monochrome Technical Wireframe** (Wireframe kỹ thuật đơn sắc đen – trắng kết hợp lưới Blueprint / Schematic tối giản).
- **Mục tiêu:** Ưu tiên độ rõ ràng của cấu trúc dữ liệu, luồng nghiệp vụ và độ tương phản.
- **Nguyên tắc phân cấp:** Tách khối bằng **đường viền sắc nét (`border`)** và **tương phản đen/trắng**, hạn chế bóng đổ dày.

---

## 3. Hệ màu & Token Tailwind CSS `3.4.17`

### Bảng màu chủ đạo (Strict Zinc Palette)

| Vai trò | Tailwind Class | Ghi chú |
| :--- | :--- | :--- |
| **Nền trang tổng thể (Canvas)** | `bg-zinc-100` | Nổi khối cho vùng nội dung trắng |
| **Nền Card / Panel chính** | `bg-white` | Khu vực nội dung & form chính |
| **Nền phụ / Chi tiết lồng nhau** | `bg-zinc-50` | Vùng tóm tắt, ô nhập liệu mặc định, sub-card |
| **Header / Nút chính / Active** | `bg-zinc-950 text-white` hoặc `bg-zinc-900 text-white` | Điểm nhấn tương phản cao nhất |
| **Chữ tiêu đề & Số liệu chính** | `text-zinc-950` hoặc `text-zinc-900` | Rõ nét, độ tương phản cao |
| **Chữ nội dung (Body)** | `text-zinc-700` | Mô tả, hướng dẫn |
| **Chữ phụ / Nhãn meta / Ghi chú** | `text-zinc-500` hoặc `text-zinc-400` | Nhãn phụ, placeholder, disabled |
| **Đường kẻ chia bên trong** | `border-zinc-200` | Phân tách dòng, header card |
| **Viền Card thường & Input** | `border border-zinc-300` | Độ dày `1px` |
| **Viền Card trọng tâm / Đang chọn** | `border-2 border-zinc-900` | Độ dày `2px`, trạng thái Selected/Focus |
| **Viền ghi chú / Vùng tùy chọn** | `border border-dashed border-zinc-300` | Phân biệt nội dung phụ / optional |

### Token mở rộng đang cấu hình trong `tailwind.config.js`
- `fontFamily.sans` / `fontFamily.mono`: stack font hệ thống chuẩn.
- `spacing.18`: `4.5rem`.
- `borderRadius.2xs`: `0.125rem`.
- `boxShadow.xs` / `boxShadow.2xs`: bóng mảnh tối giản.
- `opacity.98`: `0.98`.
- `backdropBlur.xs`: `2px`.

### Helper CSS tùy chỉnh trong `assets/css/custom.css`
- `.wireframe-grid-overlay`: lưới blueprint `20px × 20px`.
- `.scrollbar-none`, `.scrollbar-thin`: tùy biến thanh cuộn.
- `.vm-fade-in`: hiệu ứng xuất hiện mượt cho sticky nav & toast.
- `.line-clamp-1`, `.line-clamp-2`: giới hạn dòng văn bản.

### Ghi chú về màu nhấn
- Ưu tiên tuyệt đối thang màu `zinc` (`white`, `black`, `zinc-50` → `zinc-950`).
- Chỉ dùng `red-*` cho lỗi validation, badge cảnh báo/số lượng giỏ hàng hoặc thao tác hủy/xóa.
- Một số khối trạng thái nghiệp vụ trong luồng đăng ký hiện có (ví dụ trạng thái chờ duyệt nhóm `amber-*` ở `step1-distance.js`, chọn áo Kun `amber-*` ở `step2-runner.js`) là ngoại lệ có sẵn của giao diện — không tự ý sửa đổi khi không có yêu cầu.

---

## 4. Hệ thống Typography

- **`font-mono`:**
  - Tiêu đề Section & Card: `font-mono font-bold text-xs sm:text-sm uppercase tracking-wider text-zinc-900`
  - Đánh số thứ tự (`01.`, `02.`, `1.`, `2.`), nhãn `<label>`, badge/tag, số tiền (`tabular-nums`), mã BIB / mã đơn hàng, nút bấm.
- **`font-sans`:**
  - Đoạn mô tả dài, hướng dẫn, điều lệ (`text-xs` hoặc `text-sm leading-relaxed`).

---

## 5. Mẫu Component HTML5 + Tailwind v3 + jQuery Chuẩn

### 5.1. Khung Card tiêu chuẩn
```html
<!-- Card thường -->
<div class="bg-white border border-zinc-300 rounded-lg p-5 font-mono space-y-4">
  <div class="flex items-center justify-between border-b border-zinc-200 pb-2">
    <h3 class="font-bold text-sm uppercase tracking-wider text-zinc-900 flex items-center gap-2">
      <!-- icon('package', 'w-4 h-4 text-zinc-700') -->
      <span>1. TIÊU ĐỀ KHỐI NỘI DUNG</span>
    </h3>
    <span class="text-[10px] text-zinc-500 uppercase">MÔ TẢ NGẮN</span>
  </div>
  <!-- Nội dung -->
</div>

<!-- Card trọng tâm / Đang chọn -->
<div class="bg-white border-2 border-zinc-900 rounded-lg p-5 font-mono shadow-xs space-y-4">
  ...
</div>
```

### 5.2. Nút bấm (Buttons)
```html
<!-- Primary CTA -->
<button type="submit" class="px-6 py-3 bg-zinc-950 hover:bg-black text-white font-mono font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer inline-flex items-center justify-center gap-2">
  Xác nhận &amp; Tiếp tục
</button>

<!-- Secondary Action -->
<button type="button" class="px-5 py-3 bg-white border-2 border-zinc-900 hover:bg-zinc-100 text-zinc-900 font-mono font-bold text-xs uppercase rounded transition-colors cursor-pointer inline-flex items-center justify-center gap-2">
  Lưu &amp; Thêm mới
</button>

<!-- Ghost / Back -->
<a href="/" class="px-4 py-2.5 border border-zinc-300 hover:border-zinc-700 rounded font-mono text-xs uppercase text-zinc-700 cursor-pointer inline-block">
  ← Quay lại
</a>
```

### 5.3. Ô nhập liệu (Inputs)
```html
<input type="text" class="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded text-xs font-mono text-zinc-900 focus:bg-white focus:border-zinc-900 outline-none transition-colors" />
```

### 5.4. Badge & Box chi tiết
```html
<!-- Badge thường -->
<span class="px-2 py-0.5 bg-zinc-100 border border-zinc-300 rounded text-[10px] font-mono font-bold text-zinc-800 uppercase">
  NHÃN THƯỜNG
</span>

<!-- Badge nhấn mạnh -->
<span class="px-2.5 py-0.5 bg-zinc-900 text-white rounded text-[10px] font-mono font-bold uppercase">
  ĐÃ CHỌN
</span>
```

### 5.5. Tương tác Client bằng jQuery `3.7.1`
```js
(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;

  function bindEvents($el) {
    $el.off('.vmExample');
    $el.on('click.vmExample', '.js-select-option', function () {
      $el.find('.js-select-option')
        .removeClass('border-2 border-zinc-900 bg-zinc-50')
        .addClass('border border-zinc-200 bg-white');
      $(this)
        .removeClass('border border-zinc-200 bg-white')
        .addClass('border-2 border-zinc-900 bg-zinc-50');
    });
  }

  VM.components.example = {
    render: function (selector) {
      var $el = $(selector);
      if (!$el.length) return;
      $el.html('<div>' + icon('check', 'w-4 h-4') + ' ' + esc('Sẵn sàng') + '</div>');
      bindEvents($el);
    },
  };
})(window, jQuery);
```

---

## 6. Nguyên tắc UX & Bảo toàn Giao diện

1. **Không chọn sẵn mặc định gây hiểu nhầm:** Các trường lựa chọn cá nhân (size áo, giới tính, tùy chọn riêng...) để người dùng tự chọn.
2. **Hiển thị đúng ngữ cảnh từng bước:** Không lộ trước số BIB/dữ liệu chưa cấp ở các bước đầu.
3. **Đặt hành động đúng cấp độ:** Phương thức thanh toán và mã giảm giá đặt ở bước checkout tập trung.
4. **Dữ liệu gắn kết rõ ràng:** Mọi phụ kiện/dịch vụ mua kèm gắn trực tiếp với từng BIB và bóc tách đầy đủ ở giỏ hàng lẫn tổng kết thanh toán.
5. **Tách biệt UI và Service:** Component chỉ render HTML và bắt sự kiện bằng jQuery, mọi thao tác dữ liệu gọi qua `VM.services.api.*`.
