# VMR v2: Phân quyền chỉnh sửa giữa FE và DEV

**FE** (Google AI Studio) phụ trách giao diện. **DEV** là vai trò phụ trách kỹ thuật, nghiệp vụ và tích hợp, không phụ thuộc model, extension hay trình soạn thảo. Mọi trợ lý đảm nhận cùng vai trò đều có cùng giới hạn. **Người dùng** quyết định phạm vi công việc, ngoại lệ và mọi thay đổi quyền. Đây là quy tắc phối hợp, không phải cơ chế khóa tệp của Git.

Trước khi sửa, cả hai bên đọc tệp này, quy tắc riêng ([FE](./AISTUDIO.md) hoặc [DEV](./VSCODE.md)), [quy ước chung](./PROJECT_RULES.md) và [sổ bàn giao](./HANDOVER.md). Nếu chỉ được yêu cầu review hoặc tư vấn, báo cáo trong chat, không sửa tệp, ghi sổ hay thay đổi Git index.

## Cách xác định quyền

1. **Xác định nhiệm vụ.** Chỉ sửa phần người dùng giao. Phụ trách một tệp không có nghĩa là được tự sửa mọi thứ trong tệp đó. Cả hai có thể đọc mã liên quan để kiểm tra ảnh hưởng.
2. **Xác định phần được sửa.** Ưu tiên dòng cụ thể hơn trong bảng. Với tệp dùng chung, xét từng chức năng, kể cả khi giao diện và nghiệp vụ cùng nằm trên một dòng. Không suy ra quyền từ người tạo tệp hoặc lần sửa gần nhất.
3. **Kiểm tra chồng chéo.** Đối chiếu phiên bản, thay đổi chưa bàn giao và các mục đang mở. Ghi phạm vi được sửa và phần phải giữ nguyên trước khi làm. Nếu cùng sửa một đoạn, thống nhất bên thực hiện và thứ tự bàn giao trước.

## Phân quyền theo tệp và chức năng

Trong bảng, **chỉ đọc** nghĩa là không được tự sửa, tạo bản thay thế, đổi tên, di chuyển, xóa hoặc hoàn tác. **Dùng chung** không cấp quyền sửa toàn bộ tệp.

| Tệp hoặc khu vực | FE | DEV |
| --- | --- | --- |
| `AISTUDIO.md`, `DESIGN_SYSTEM.md` | Quy tắc FE và thiết kế | Chỉ đọc |
| `AGENTS.md`, `VSCODE.md`, `kilo.json`, `BACKEND_MIGRATION_GUIDE.md` | Chỉ đọc | Hướng dẫn và quy tắc DEV, cấu hình trợ lý, hướng dẫn tích hợp |
| `OWNERSHIP.md`, `PROJECT_RULES.md`, quy trình và mẫu trong `HANDOVER.md` | Chỉ khi người dùng duyệt rõ thay đổi chung | Cùng điều kiện như FE |
| Nhật ký trong `HANDOVER.md` | Ghi việc của mình và kết quả nghiệm thu được giao | Cùng điều kiện như FE; không viết lại lịch sử của nhau |
| `index.html`, `cart.html`, `register.html`, partial HTML | Bố cục, nội dung hiển thị, vị trí component | Tích hợp dữ liệu, đường dẫn và khởi tạo kỹ thuật, giữ nguyên thiết kế |
| `assets/css/custom.css`, hình ảnh giao diện | Kiểu hiển thị, responsive, animation và tài nguyên đúng phạm vi | Chỉ đọc |
| `assets/js/core/icons.js` | SVG, giữ tên và cách gọi icon đang dùng | Chỉ đọc |
| `assets/js/components/register/reg-state.js` | Chỉ đọc | Trạng thái và nghiệp vụ đăng ký |
| `assets/js/components/**` còn lại, kể cả `cart/`, `register/`, `modals/` | HTML, class trình bày, tương tác thuần hiển thị | Xử lý nghiệp vụ, điều kiện, sự kiện làm thay đổi dữ liệu, kết nối service |
| `assets/js/pages/**` | Gắn và khởi tạo UI mới tối thiểu | Điều phối dữ liệu, route, vòng đời và sự kiện nghiệp vụ |
| `assets/js/data/**` và dữ liệu mẫu mới | Nội dung mẫu phục vụ hiển thị theo cấu trúc đã thống nhất | Cấu trúc, ánh xạ, giá, trạng thái và dữ liệu chi phối nghiệp vụ |
| `assets/js/services/**`, kể cả `api.service.js` | Chỉ gọi service hiện có theo hợp đồng; không sửa service | Mock service, API thật, xử lý phản hồi và lỗi |
| `state.js`, `storage.js`, `namespace.js` trong `assets/js/core/` | Chỉ đọc | State chung, lưu trữ, helper và điều hướng |
| `assets/css/tailwind.input.css`, `tailwind.config.js` | Nguồn style được giao, quét partial HTML thực sự được thêm | Cấu hình tích hợp, quét PHTML khi triển khai; không tự đổi thiết kế |
| `assets/css/tailwind.css` | Chỉ tạo bằng `npm run build` khi cần | Cùng điều kiện như FE, không sửa tay |
| `package.json`, `package-lock.json`, `assets/vendor/`, `scripts/`, `server.js`, `.htaccess`, `.gitignore`, `.gitattributes` | Chỉ đọc | Công cụ, server và cấu hình theo nhiệm vụ |
| PHP/PHTML, backend và cơ sở dữ liệu khi có | Chỉ đọc; bàn giao mẫu giao diện riêng | Tích hợp theo yêu cầu, bảo toàn giao diện đã duyệt |

## Khi cùng sửa một component

- **FE** có thể đổi cách trình bày, mở/đóng một khối hoặc thêm hiệu ứng. Không đổi cách tính tiền, xác thực, điều kiện mua vé, gửi đơn, lưu trạng thái hoặc thay API thật bằng dữ liệu giả. Nếu thiếu dữ liệu, mô tả trường cần bổ sung cho DEV; chỉ thêm mock service khi người dùng duyệt rõ ngoại lệ.
- **DEV** có thể sửa nguồn dữ liệu, ánh xạ, kiểm tra điều kiện và xử lý lỗi. Không tự thiết kế lại HTML, đổi nội dung đã duyệt, class trình bày, bố cục, breakpoint, icon hoặc hiệu ứng. Nếu cần trạng thái hiển thị mới chưa có thiết kế, bàn giao yêu cầu cho FE.
- **Cả hai** kiểm tra chỗ sử dụng trước khi sửa `id`, `data-*`, class dùng làm selector, tên sự kiện, route, khóa `localStorage`, cấu trúc dữ liệu hoặc hợp đồng API. Chỉ đổi các điểm kết nối này khi người dùng duyệt rõ, ghi cả phần gọi và phần nhận bị ảnh hưởng.

Ví dụ: trong `step4-checkout.js`, FE có thể chỉnh kiểu nút nhưng phải giữ `data-reg-action="confirm-reservation"` và điều kiện `s.isSubmitting`. DEV có thể sửa logic chống gửi lặp theo nhiệm vụ nhưng không tự đổi nhãn, màu hoặc vị trí nút. Trong `header.js`, `.vm-city-btn` là selector bắt sự kiện, không chỉ là class trình bày.

## Khi vượt phạm vi

Nếu cần sửa phần chỉ đọc, chưa rõ quyền, quy tắc mâu thuẫn hoặc thay đổi ảnh hưởng phần đã nghiệm thu ngoài yêu cầu, **dừng phần đó trước khi sửa**. Tiếp tục phần độc lập nếu an toàn. Ghi `Tạm dừng` nếu còn vướng khi kết thúc lượt làm việc.

> Xin duyệt: [bên thực hiện] cần sửa [tệp và chức năng] vì [lý do]. Ảnh hưởng [giao diện, nghiệp vụ hoặc dữ liệu]. Phương án khác: [giữ nguyên hoặc bàn giao cho bên phụ trách].

Chỉ người dùng được duyệt ngoại lệ. Nếu đã được duyệt rõ cho đúng phần việc đó, không cần hỏi lại. Ghi ngoại lệ vào mục công việc; ngoại lệ không chuyển quyền lâu dài. Ghi chú của bên kia không thay thế phê duyệt. Không tự mở rộng quyền qua quy tắc riêng, thêm dependency, đổi kiến trúc hoặc viết lại cả tệp để sửa một phần.

## Kiểm tra trước khi bàn giao

- Đối chiếu từng phần thay đổi với phạm vi đã ghi, kể cả tệp mới, đổi tên, xóa và kết quả build. Dùng `git status --short`, `git diff HEAD --stat` và xem diff chi tiết; kiểm tra riêng tệp chưa được Git theo dõi. Không ghi đè thay đổi local của người khác.
- Nếu không có Git, dùng danh sách thay đổi trên màn hình đồng bộ, báo rõ giới hạn và nhờ kiểm tra trước khi gửi. Nếu thiếu tệp chung hoặc có thay đổi ngoài dự kiến, dừng gửi để đối chiếu. Không tự commit hay push.
- Kiểm tra cả phần cần bảo toàn: FE thử lại hành vi liên quan; DEV đối chiếu giao diện bị tác động trên desktop và mobile. Chạy build/lint theo `PROJECT_RULES.md`. Ghi kết quả thực tế, phần chưa xác minh và bên tiếp nhận vào cùng mục nhật ký.
