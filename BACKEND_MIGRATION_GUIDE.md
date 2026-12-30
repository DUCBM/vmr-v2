# HƯỚNG DẪN TÍCH HỢP & CHUYỂN ĐỔI BACKEND (TỪ `api.service.js`)

Dự án frontend hiện tại là **Static Multi-Page Frontend (HTML5 + CSS + Tailwind CSS 3.4.17 + jQuery 3.7.1)**, hoạt động độc lập bằng dữ liệu mẫu (`assets/js/data/*.data.js`) và `localStorage`, thông qua một tầng service duy nhất là `assets/js/services/api.service.js`.

---

## 1. Kiến Trúc Tầng Dữ Liệu Hiện Tại

```text
assets/js/
├── core/
│   ├── namespace.js          # window.VM, VM.utils.delay(), VM.utils.escapeHtml(), VM.utils.formatVnd()
│   ├── storage.js            # VM.storage.get / set / remove (bọc localStorage)
│   └── state.js              # VM.state & VM.store (đồng bộ state giữa UI và localStorage)
├── data/
│   ├── events.data.js        # Dữ liệu giải, lịch trình, cấu hình Expo/Racekit
│   ├── runners.data.js       # BXH, tra cứu check-in, tài khoản mẫu
│   ├── pricing.data.js       # Bảng giá vé, phụ kiện, dữ liệu khởi tạo BIB & giỏ hàng
│   ├── content.data.js       # Tin tức, hero slides, sơ đồ đường chạy, thư viện ảnh
│   └── registration.data.js  # Nhóm/CLB, gift code doanh nghiệp B2B, FPT, khách sạn, size áo
└── services/
    └── api.service.js        # Tầng API giả lập DUY NHẤT (VM.services.api.*)
```

---

## 2. Chuẩn Response `ApiResponse`

Mọi hàm trong `VM.services.api` đều trả về `Promise` (hoặc jQuery Deferred từ `$.ajax`) có cấu trúc thống nhất:

```js
{
  success: true,      // boolean
  status: 200,        // HTTP status code
  data: ...,          // Payload trả về (object | array | boolean | null)
  message: '...'      // Tùy chọn, dùng khi lỗi hoặc thông báo nghiệp vụ
}
```

Khi viết backend (Laravel, PHP Zend, Node.js, v.v.), chỉ cần trả JSON theo đúng cấu trúc này.

---

## 3. Ánh Xạ Đầy Đủ `VM.services.api` → REST API Endpoints

| Module & Hàm trong `api.service.js` | Method & Route gợi ý | Ghi chú |
| :--- | :--- | :--- |
| `events.getAll()` | `GET /api/v1/events` | Danh sách giải chạy theo tỉnh/thành |
| `news.getAll()` | `GET /api/v1/news` | Danh sách tin tức |
| `leaderboard.getResults({ distance, gender })` | `GET /api/v1/leaderboard` | Lọc theo cự ly và giới tính (`ALL` \| `M` \| `F`) |
| `runners.search(query)` | `GET /api/v1/runners/search?q=` | Tìm theo BIB hoặc tên VĐV |
| `photos.getAll()` | `GET /api/v1/photos` | Thư viện ảnh sự kiện |
| `pricing.getTiers()` | `GET /api/v1/pricing/tiers` | Bảng giá vé theo giai đoạn |
| `pricing.getAddons()` | `GET /api/v1/pricing/addons` | Danh sách phụ kiện / dịch vụ mua kèm |
| `timeline.getSchedule()` | `GET /api/v1/timeline` | Lịch trình giải đấu |
| `expo.getConfig()` | `GET /api/v1/expo/config` | Cấu hình khu vực Expo & nhận Racekit |
| `checkin.lookup(query)` | `GET /api/v1/checkin/lookup?q=` | Tra cứu check-in bằng BIB, CCCD hoặc tên |
| `auth.getCurrentUser()` | `GET /api/v1/auth/me` | Lấy phiên đăng nhập hiện tại |
| `auth.login(identifier)` | `POST /api/v1/auth/login` | Đăng nhập bằng email hoặc SĐT |
| `auth.register(userData)` | `POST /api/v1/auth/register` | Đăng ký tài khoản mới |
| `auth.logout()` | `POST /api/v1/auth/logout` | Đăng xuất |
| `registrations.createUnpaidBib(itemData)` | `POST /api/v1/registrations` | Tạo đơn giữ chỗ BIB (30 phút) |
| `registrations.deleteUnpaidBib(bibId)` | `DELETE /api/v1/registrations/:id` | Xóa đơn BIB chưa thanh toán |
| `registrations.payBibs(bibIds)` | `POST /api/v1/registrations/pay` | Thanh toán một hoặc nhiều BIB |
| `cart.addItem(item)` | `POST /api/v1/cart/items` | Thêm phụ kiện vào giỏ hàng |
| `cart.checkout(payload)` | `POST /api/v1/cart/checkout` | Thanh toán giỏ hàng (`vietqr`, ...) |
| `groups.getAll()` | `GET /api/v1/groups` | Danh sách nhóm / CLB chạy |
| `groups.getDiscountTiers()` | `GET /api/v1/groups/discount-tiers` | Bảng mức chiết khấu theo số lượng VĐV |
| `groups.create(data)` | `POST /api/v1/groups` | Tạo nhóm mới (vai trò đội trưởng) |
| `groups.getMembers(groupId)` | `GET /api/v1/groups/:id/members` | Danh sách thành viên của nhóm |
| `groups.approveMember(groupId, memberId)` | `POST /api/v1/groups/:id/members/:memberId/approve` | Duyệt một thành viên |
| `groups.rejectMember(groupId, memberId)` | `DELETE /api/v1/groups/:id/members/:memberId` | Từ chối / xóa thành viên |
| `groups.approveAll(groupId)` | `POST /api/v1/groups/:id/members/approve-all` | Duyệt toàn bộ thành viên chờ duyệt |
| `groups.toggleLock(groupId)` | `POST /api/v1/groups/:id/toggle-lock` | Khóa / mở đăng ký thêm vào nhóm |
| `corporate.validateGiftCode(code)` | `POST /api/v1/corporate/validate-gift-code` | Kiểm tra mã nhân sự / gift code B2B |
| `fpt.sendOtp(payload)` | `POST /api/v1/fpt/send-otp` | Gửi OTP xác thực email FPT |
| `fpt.verifyOtp(email, inputOtp)` | `POST /api/v1/fpt/verify-otp` | Xác thực OTP nhân sự FPT |

---

## 4. Cách Chuyển `api.service.js` Sang Gọi Backend Thật Bằng jQuery `$.ajax`

Dự án sử dụng **jQuery `3.7.1`** làm chuẩn client-side, vì vậy khi kết nối API thật hãy thay ruột hàm trong `assets/js/services/api.service.js` bằng `$.ajax` (thay vì `fetch`):

```js
(function (window, $) {
  'use strict';

  var VM = window.VM;
  var BASE_URL = window.VM_API_BASE_URL || '/api/v1';

  VM.services.api = {
    events: {
      getAll: function () {
        return $.ajax({
          url: BASE_URL + '/events',
          method: 'GET',
          dataType: 'json',
        });
      },
    },
    registrations: {
      createUnpaidBib: function (itemData) {
        return $.ajax({
          url: BASE_URL + '/registrations',
          method: 'POST',
          contentType: 'application/json',
          dataType: 'json',
          data: JSON.stringify(itemData),
        });
      },
    },
    // ... các module còn lại tương tự
  };
})(window, jQuery);
```

> Lưu ý: nhớ thêm `jQuery` làm tham số thứ 2 cho IIFE của `assets/js/services/api.service.js` khi chuyển sang dùng `$.ajax`. Toàn bộ các file trong `assets/js/components/` và `assets/js/pages/` giữ nguyên giao diện và luồng xử lý.

---

## 5. Lưu Ý Routing Khi Tích Hợp Server Thật

Hiện tại `server.js` và `.htaccess` xử lý các route sau, cần giữ tương đương khi tích hợp backend:
- `/` hoặc `/:city/:year/` → `index.html` (ví dụ `/nhatrang/2026/`, `/danang/2027/`).
- `/cart` hoặc `/cart.html` → `cart.html`
- `/:city/:year/register/` → `register.html`; giữ cặp chặng và năm khi quay lại, chuyển chặng và dùng Back/Forward.
- `/assets/*` → phục vụ static files trong thư mục `assets/`
- URL cũ `/:city`, `/:city/register`, `/register`, `?season=YYYY` chuyển hướng 302 đến mùa tương ứng. Thiếu dấu `/` cuối URL chuẩn chuyển hướng 301. Không tìm thấy cặp chặng/năm trả HTTP 404, không rơi về chặng mặc định.

`VM.data.EDITIONS` trong `assets/js/data/events.data.js` là danh sách định tuyến dùng chung cho trình duyệt và công cụ DEV. `primary` xác định mùa chính của từng chặng, độc lập với năm hệ thống; `active` xác định chặng mặc định. Các mùa 2024/2025/2027 hiện chỉ mô phỏng, chưa phải dữ liệu lịch giải đã xác minh. Không suy trạng thái công bố từ việc có route.

Khi đổi danh sách mùa, base URL hoặc nội dung JS/CSS triển khai Apache, chạy `node scripts/routes.mjs http://localhost/vmr-v2/` với URL gốc thực tế (bắt buộc có `/` cuối). Nếu có thay class Tailwind, build CSS trước khi chạy lệnh này. Lệnh sinh phần được đánh dấu trong `.htaccess`, base tĩnh của hai HTML, `sitemap.xml` và query `?v=<hash-nội-dung>` cho CSS/JS trong cả `index.html`, `cart.html`, `register.html`. Phiên bản chỉ đổi khi nội dung tài nguyên thay đổi, tránh ghép mã cũ trong cache với hợp đồng dữ liệu mới. Apache/Node trả `Cache-Control: no-cache` để trình duyệt kiểm tra lại tài nguyên thay vì giữ bản cũ theo heuristic; không xóa localStorage. Bàn giao các tệp đầu ra để Apache chạy không cần npm. Base tĩnh tránh trình duyệt tải CSS/JS sai cấp trước khi bootstrap chạy. Node preview luôn phục vụ ở `/`, tự thay base và phiên bản tài nguyên trong phản hồi HTML; không sửa tệp nguồn khi chạy server.

Sitemap hiện dành cho môi trường localhost, chứa `/` và 10 mùa chính, không chứa đăng ký/giỏ hàng hoặc 16 mùa mô phỏng. Phải sinh lại bằng domain thật và rà soát dữ liệu đã duyệt trước khi đưa lên production; đây chưa phải sitemap dựa trên dữ liệu xuất bản từ DB. Canonical phía trình duyệt theo URL đang xem, chưa thay cho SEO render phía backend. Chưa tích hợp Supabase.

Kiểm thử HTTP không cần dependency: `node scripts/test-routes.mjs http://localhost/vmr-v2/ http://localhost:3000/` sau khi chạy Apache và Node preview tương ứng.

---

## 6. Khóa `localStorage` Cần Dọn Hoặc Đồng Bộ Khi Có Backend

- `vm_current_user`
- `vm_registered_bibs`
- `vm_unpaid_bibs`
- `vm_cart_items`
- `vm_running_groups`
- `vm_group_members`
- `fpt_otp_<email>`, `fpt_verified_<email>`

---

## 7. Gợi Ý Schema Database Cho Bảng `bib_registrations`

```sql
CREATE TABLE bib_registrations (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NULL,
    race_id VARCHAR(50) NOT NULL,               -- vd: 'nhatrang', 'danang'
    distance VARCHAR(20) NOT NULL,              -- '42KM', '21KM', '10KM', '5KM'
    category VARCHAR(50) DEFAULT 'individual',  -- 'individual', 'group', 'b2b', 'fpt', 'kun'
    runner_name VARCHAR(150) NOT NULL,
    gender ENUM('M', 'F') NOT NULL,
    dob DATE NOT NULL,
    id_card VARCHAR(50) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(150) NOT NULL,
    nationality VARCHAR(100) DEFAULT 'Việt Nam',
    province VARCHAR(100) NULL,
    bib_custom_name VARCHAR(12) NULL,
    target_pace VARCHAR(50) NULL,
    corral_group VARCHAR(50) NOT NULL,
    shirt_type VARCHAR(20) DEFAULT 'tshirt',
    shirt_size VARCHAR(10) NOT NULL,
    finisher_shirt_size VARCHAR(10) NULL,
    selected_vip_bib VARCHAR(20) NULL,
    selected_hotel_name VARCHAR(150) NULL,
    hotel_room_type VARCHAR(100) NULL,
    shuttle_bus_qty INT DEFAULT 0,
    emergency_name VARCHAR(150) NULL,
    emergency_phone VARCHAR(20) NULL,
    blood_type VARCHAR(10) DEFAULT 'O',
    medical_notes TEXT NULL,
    status ENUM('held', 'paid', 'cancelled') DEFAULT 'held',
    price_paid DECIMAL(12, 2) NOT NULL,
    expires_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```
