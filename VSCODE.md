# VMR v2: Quy tắc làm việc của DEV

Tệp này áp dụng cho mọi trợ lý đảm nhận vai trò DEV, không phụ thuộc model, extension hay trình soạn thảo. Bắt đầu theo [AGENTS.md](./AGENTS.md), đọc [phân quyền FE/DEV](./OWNERSHIP.md), [quy ước chung](./PROJECT_RULES.md) và đối chiếu với mã nguồn liên quan. Không sửa `AISTUDIO.md` hoặc đưa quy tắc riêng của DEV vào tài liệu chung.

## Phạm vi thay đổi

- Trong trao đổi và nhật ký mới, dùng **DEV** cho trợ lý kỹ thuật và **FE** cho Google AI Studio. Đổi công cụ không thay đổi phạm vi được giao.
- Trước khi sửa, đọc [sổ bàn giao chung](./HANDOVER.md), kiểm tra tình trạng đồng bộ và các việc đang mở. Ghi `Đang làm`, phạm vi được sửa và phần phải giữ nguyên. Với tệp dùng chung, xác định chức năng cụ thể của DEV. Nếu cần sửa phần của FE mà người dùng chưa duyệt rõ, dừng phần đó và xin duyệt theo `OWNERSHIP.md`.
- Nếu chỉ tư vấn hoặc review, đọc sổ khi có liên quan và báo cáo phát hiện, vị trí, tác động và cách xử lý trong cuộc trò chuyện. Không tự sửa tệp, ghi sổ hoặc thay đổi Git index.
- Khi tối ưu, tích hợp, sửa cấu hình hoặc tài liệu, không tự đổi bố cục, màu sắc, kiểu chữ, khoảng cách, giao diện trên di động hoặc hành vi người dùng. Nếu cần đổi ngoài phạm vi, nêu riêng để duyệt.
- Giữ `id`, `data-*`, khóa `localStorage`, hợp đồng API và các đường dẫn hiện có trừ khi yêu cầu nêu rõ thay đổi. Dùng `VM.utils.url()` để tạo liên kết và `VM.utils.appPath()` để đọc route ở cả `/` và `/vmr-v2/`.

## Tiếp nhận từ FE

> DEV đọc HANDOVER.md, tiếp nhận công việc mới nhất từ FE, review và xử lý theo quy trình.

Khi nhận yêu cầu tiếp nhận và xử lý, DEV xác định đúng mục của FE theo [quy trình chung](./HANDOVER.md), đối chiếu từng thay đổi với `OWNERSHIP.md` kể cả tệp bị xóa và báo phát hiện theo mức độ. Chỉ xử lý phần được giao. Khi được giao nghiệm thu mục `Chờ kiểm tra`, bổ sung kết quả vào chính mục đó. Không tự commit, push hay khôi phục tệp bị xóa ngoài phạm vi đã duyệt.

## JavaScript và sự kiện

Giữ module IIFE trong `window.VM`. Dùng JavaScript thuần cho logic và jQuery 3.7.1 local cho DOM, sự kiện và AJAX. Dùng `.text()` cho văn bản, `.val()` cho giá trị form; khi ghép HTML, escape phần văn bản động bằng `VM.utils.escapeHtml()` trước khi gọi `.html()`.

Ưu tiên gắn sự kiện một lần trên phần tử cha ổn định. Namespace chỉ giúp chọn đúng handler để gỡ, không ngăn `.on()` đăng ký trùng. Nếu hàm khởi tạo có thể chạy lại, gỡ đúng sự kiện và selector của module trên cùng phần tử trước khi gắn lại:

```js
$root.off('click.vmCart', '.vm-checkout')
     .on('click.vmCart', '.vm-checkout', handleCheckout);
```

Không gọi `.off()` không tham số trên phần tử dùng chung. Khi sửa luồng này, kiểm tra sau nhiều lần render: một lần bấm chỉ thực hiện một hành động.

## Dữ liệu và tích hợp backend

Hiện tại đây là frontend tĩnh. PHP/PHTML và các endpoint trong [hướng dẫn tích hợp](./BACKEND_MIGRATION_GUIDE.md) là định hướng, không phải backend đang chạy. Chỉ triển khai khi nhiệm vụ yêu cầu.

- Dữ liệu nghiệp vụ mới ưu tiên JSON tách khỏi giao diện, cung cấp qua `VM.services.api.*`. Giữ kết quả bất đồng bộ `{ data, success, status, message? }` và xử lý trạng thái tải, rỗng, lỗi.
- Khi nối API thật, ưu tiên thay mock bằng `$.ajax()` trong `assets/js/services/api.service.js`. Kiểm tra cả cách bên gọi nhận lỗi nghiệp vụ và lỗi HTTP, không mặc định hai trường hợp có cùng cách trả về.
- Trước khi thay từng nguồn dữ liệu, tìm các chỗ đọc trực tiếp `VM.data` trong component và `assets/js/core/state.js`. State đang dùng dữ liệu mẫu đồng bộ làm giá trị mặc định cho `localStorage`. Kiểm tra cả lần mở đầu tiên và khi đã có dữ liệu lưu. Không giả định chỉ sửa service là đủ, không chuyển đổi hàng loạt.
- Khi thực sự thêm partial HTML/PHTML, bổ sung đúng thư mục và đuôi tệp vào `content` của `tailwind.config.js`, giữ `./*.html` và `./assets/js/**/*.js` cho frontend hiện tại.

## Kiểm tra và bàn giao

- Chỉ dùng npm và `package-lock.json`. Apache/XAMPP phải chạy được với CSS đã build, không yêu cầu người nhận cài npm. Không đưa `bun.lock` hoặc `node_modules/` vào Git.
- Viết CSS tùy chỉnh trong `assets/css/custom.css`. Khi đổi class Tailwind, `assets/css/tailwind.input.css` hoặc cấu hình ảnh hưởng đầu ra Tailwind 3.4.17, chạy `npm run build` và bàn giao `assets/css/tailwind.css`. Không sửa tay tệp đã build.
- Khi đổi JavaScript, chạy `npm run lint`. Nếu đổi giao diện hoặc routing, kiểm tra luồng bị ảnh hưởng trên desktop và mobile, tại `/` và `/vmr-v2/` khi có môi trường tương ứng. Không dùng kết quả phiên trước thay cho kiểm tra bản hiện tại.
- Nếu chỉ sửa tài liệu hoặc dọn lockfile cũ, không chạy `clean`, build lại CSS hay cài lại dependency. Kiểm tra `git status --short` và `git diff HEAD --stat`, lưu ý các tệp mới chưa được theo dõi. Báo rõ phần đã kiểm tra và phần chưa xác minh. Không tự commit hoặc push.
