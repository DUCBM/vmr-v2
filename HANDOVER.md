# VMR v2: Sổ bàn giao FE và DEV

**FE = Google AI Studio** (giao diện). **DEV = trợ lý kỹ thuật** (review, kiểm thử và tích hợp), không phụ thuộc công cụ. Khi đổi trợ lý DEV, bắt đầu từ [AGENTS.md](./AGENTS.md) và đối chiếu công việc đang mở với Git. Dùng FE và DEV cho các mục mới. Các mục cũ giữ nguyên tên, ngày và nội dung.

**Trước khi sửa, FE và DEV phải đọc [OWNERSHIP.md](./OWNERSHIP.md)** cùng quy tắc riêng, `PROJECT_RULES.md`, mục mới nhất và các việc chưa xong. Nếu thiếu tài liệu phân quyền, dừng sửa và báo để đồng bộ. Mỗi nhiệm vụ có một mục, mới nhất ở trên. Nhật ký không cấp quyền sửa phần của bên kia.

## Giao việc cho FE và DEV

**Hai câu dưới đây là lời nhắc tùy chọn.** Người giao việc chỉ cần nêu yêu cầu. Khi nhiệm vụ có sửa tệp, FE và DEV vẫn phải đọc quy trình, kiểm tra sổ và cập nhật công việc trước và sau khi làm, kể cả khi không được nhắc. Nếu chỉ hỏi đáp, tư vấn hoặc yêu cầu review, chỉ báo cáo trong chat, không tự sửa tệp hay ghi sổ.

**Giao việc thiết kế cho FE:**

> FE đọc quy trình và HANDOVER.md trước khi thực hiện. Yêu cầu thiết kế: [Nội dung bạn muốn thực hiện].

**Giao việc cho DEV sau khi FE hoàn thành và đã đồng bộ GitHub:**

> DEV đọc HANDOVER.md, tiếp nhận công việc mới nhất từ FE, review và xử lý theo quy trình.

**Nếu một bên quên ghi sổ:** Bên nhận đối chiếu bản đã đồng bộ với Git diff hoặc danh sách thay đổi, báo phần thiếu và yêu cầu bên thực hiện ghi bổ sung trước khi sửa tiếp phần liên quan. Không tự suy đoán việc đã hoàn thành hoặc đã được kiểm thử.

DEV tìm mục mới nhất **do FE hoặc AI Studio ghi**, không mặc định lấy mục đầu sổ. Đối chiếu trạng thái, yêu cầu bàn giao và thay đổi thực tế trong Git. Nếu thiếu bản ghi, bản ghi cũ hơn thay đổi hoặc không xác định được công việc, báo chênh lệch trước khi sửa. Không tự mở lại việc đã hoàn thành.

## Cách sử dụng

1. **Trước khi sửa:** Đồng bộ bản mới nhất của nhánh làm việc, đọc sổ và đối chiếu mã nguồn. Nếu chưa đồng bộ được, báo rõ. Nếu trùng phạm vi với việc `Đang làm` hoặc `Tạm dừng`, thống nhất người tiếp tục trước khi sửa.
2. **Khi nhận việc:** Thêm mục theo mẫu với trạng thái `Đang làm`. Ghi rõ phần được sửa và phần phải giữ nguyên theo chức năng, không chỉ theo tên tệp. Nếu cần vượt quyền, dừng phần đó và xin người dùng duyệt trước. Không ghi đè mục của bên kia.
3. **Khi kết thúc:** Đối chiếu diff với phạm vi và ngoại lệ đã duyệt. Cập nhật chính mục đó với thay đổi thực tế, kết quả kiểm tra, phần chưa xác minh và việc bên nhận cần làm. Chọn `Tạm dừng` nếu còn vướng, `Chờ kiểm tra` nếu cần bên kia nghiệm thu, hoặc `Hoàn thành` nếu đã xong phạm vi được giao.
4. **Khi nhận bàn giao:** Với mục `Chờ kiểm tra`, bên nhận bổ sung kết quả kiểm tra, tên bên nhận và ngày. Chỉ chuyển sang `Hoàn thành` khi đạt. Nếu cần sửa, ghi rõ phần còn lại và bên phụ trách.

**Trước khi gửi lên GitHub:** Kiểm tra danh sách tệp thêm, sửa và xóa trong Git hoặc màn hình đồng bộ. Nếu thiếu tệp đã có trên nhánh chung, nhất là `AGENTS.md`, `OWNERSHIP.md`, `HANDOVER.md`, `AISTUDIO.md`, `VSCODE.md`, `PROJECT_RULES.md`, `kilo.json`, `.gitignore` hoặc `.gitattributes`, dừng gửi và đối chiếu phiên bản. Không coi tệp vắng trong workspace là yêu cầu xóa trên GitHub.

**Git không đồng bộ theo thời gian thực.** Trạng thái mô tả công việc, không xác nhận đã push. Bên kia chỉ thấy bản ghi sau khi bên gửi commit/push và bên nhận pull cùng nhánh. Nếu cần báo `Đang làm` trước khi hai bên làm song song, phải chia sẻ bản ghi trước hoặc báo trực tiếp. Không tự commit/push khi chưa được yêu cầu.

## Nhật ký

### 2026-12-29 | DEV | Dùng chung vai trò DEV khi đổi trợ lý lập trình

- Trạng thái: Hoàn thành
- Mục tiêu và phạm vi: Tạo `AGENTS.md` ở gốc dự án, đồng bộ cách gọi DEV trong `VSCODE.md`, `OWNERSHIP.md` và `HANDOVER.md` theo yêu cầu của người dùng.
- Giữ nguyên: Phân công FE/DEV, quy tắc riêng của FE, lịch sử bàn giao, cấu hình Kilo và mã ứng dụng.
- Ngoại lệ: Không mở rộng quyền chỉnh sửa khi đổi công cụ.
- Thay đổi thực tế: Thêm hướng dẫn khởi đầu cho DEV, ghi rõ `AGENTS.md` chỉ đọc với FE và bổ sung tệp này vào danh sách cần bảo toàn khi đồng bộ.
- Kiểm tra: Đã đối chiếu năm liên kết trong `AGENTS.md`, phạm vi Git và `git diff --check`. Chưa kiểm thử tự nạp trong phiên mới của từng công cụ.
- Bàn giao: Khi đổi trợ lý, nếu công cụ không tự nạp hướng dẫn, yêu cầu đọc `AGENTS.md` trước khi nhận việc. FE giữ nguyên tệp này khi đồng bộ.

### 2026-12-28 | FE | Review OWNERSHIP.md và cập nhật quy tắc phân quyền trong AISTUDIO.md

- Trạng thái: Chờ kiểm tra
- Mục tiêu và phạm vi: Kiểm tra đồng bộ đủ 8 tệp quy ước, review phần phân quyền của FE trong `OWNERSHIP.md` (chỉ báo cáo, không sửa), cập nhật liên kết và nghĩa vụ tuân thủ trong `AISTUDIO.md`, và ghi sổ `HANDOVER.md`.
- Giữ nguyên: `OWNERSHIP.md`, `VSCODE.md`, `PROJECT_RULES.md`, `kilo.json`, `.gitattributes`, `.gitignore`, toàn bộ lịch sử `HANDOVER.md` (kể cả mục DEV `2026-12-29`), mã nguồn, CSS, JS, dependency và cấu hình build.
- Ngoại lệ: Không có.
- Thay đổi thực tế: Cập nhật `AISTUDIO.md` để thêm `OWNERSHIP.md` vào danh sách đọc bắt buộc, làm rõ `assets/js/services/**` chỉ đọc với FE ở mục 3.1, tham chiếu `OWNERSHIP.md` làm nguồn phân quyền duy nhất tại mục 5.1/5.4 (không sao chép bảng phân quyền), và bổ sung kiểm tra phạm vi/diff cùng danh sách đủ 8 tệp tại mục 6. Không thay đổi giao diện, API, state hay dữ liệu.
- Kiểm tra: Đã xác nhận đủ 8 tệp trên workspace; đã đọc đầy đủ `OWNERSHIP.md`, `AISTUDIO.md`, `PROJECT_RULES.md`, `HANDOVER.md`. Review xác nhận không có mâu thuẫn cản trở áp dụng; có 2 đề xuất làm rõ nhỏ (quyền gắn thẻ `<script>` khi thêm component UI mới trong HTML trang, và ranh giới state thuần hiển thị cục bộ vs. `reg-state.js`/`assets/js/pages/**`). Không chạy build/lint/cài dependency vì chỉ sửa tài liệu. Chưa kiểm tra được Git diff (`fatal: not a git repository` trong workspace FE).
- Bàn giao: Nhờ **DEV** kiểm tra diff thực tế của `AISTUDIO.md` và `HANDOVER.md` trên Git trước khi commit/push, đồng thời cùng người dùng xem xét các đề xuất làm rõ nhỏ cho `OWNERSHIP.md` nếu thấy cần.

### 2026-12-29 | DEV | Thiết lập phân quyền chung FE và DEV

- Trạng thái: Chờ kiểm tra
- Mục tiêu và phạm vi: Theo yêu cầu của người dùng, tạo `OWNERSHIP.md` cho cả hai bên, liên kết trong `VSCODE.md`, `kilo.json` và cập nhật quy trình, mẫu ghi việc của `HANDOVER.md`.
- Giữ nguyên: `AISTUDIO.md` để FE tự review, `PROJECT_RULES.md`, lịch sử và ghi chú có sẵn trong sổ, mã ứng dụng, dependency và cấu hình build.
- Ngoại lệ: Người dùng đã duyệt thiết lập phân quyền chung và cập nhật mẫu bàn giao. Không thay đổi quy tắc riêng của FE.
- Thay đổi thực tế: Tạo `OWNERSHIP.md` với bảng phân quyền theo tệp và chức năng, cách xin duyệt và kiểm tra diff. Thêm tài liệu vào `kilo.json`, `VSCODE.md` và quy trình chung trong `HANDOVER.md`.
- Kiểm tra: Cấu hình Kilo hợp lệ, đã đối chiếu đường dẫn, diff và trạng thái Git. Không đổi giao diện, API, state hay dữ liệu. Chưa xác minh nạp trong phiên Kilo mới hoặc đồng bộ bên FE.
- Bàn giao: Sau khi đồng bộ, FE đối chiếu `AISTUDIO.md` với `OWNERSHIP.md`, nhất là component dùng chung, mock service và Tailwind. Nếu chỉ được yêu cầu review, báo chênh lệch trong chat, không sửa tệp. Khi được giao cập nhật, FE chỉ bổ sung liên kết và nghĩa vụ tuân thủ trong quy tắc riêng, ghi kết quả vào sổ; không tự sửa bảng phân quyền.

### 2026-12-29 | DEV | Ghi chú cách giao việc cho FE và DEV

- Trạng thái: Hoàn thành
- Mục tiêu và phạm vi: Ghi hai câu mẫu và cách xử lý khi thiếu lời nhắc hoặc nhật ký trong `HANDOVER.md`. Giữ nguyên các mục cũ và quy tắc riêng.
- Thay đổi thực tế: Đưa hai câu mẫu lên đầu sổ, phân biệt lời nhắc tùy chọn với trách nhiệm ghi nhật ký khi sửa tệp.
- Kiểm tra: Đã đối chiếu hai câu mẫu và phạm vi thay đổi. `git diff --check` không báo lỗi. Chưa kiểm chứng việc tự đọc quy trình trong phiên mới của FE.
- Bàn giao: FE đọc hướng dẫn mới sau khi đồng bộ. Không cần sửa mã ứng dụng.

### 2026-12-28 | FE | Ghi nhận quy trình bàn giao (commit 360b040), quy ước FE/DEV và chống mất tệp

- Trạng thái: Chờ kiểm tra
- Mục tiêu và phạm vi: Bổ sung nhật ký cho lần cập nhật quy trình `HANDOVER.md` tại commit `360b040` (lúc đó workspace thiếu 4 tệp nên chưa ghi sổ được), đồng thời cập nhật `AISTUDIO.md` với quy ước tên gọi **FE/DEV** và quy tắc phòng tránh mất tệp khi đồng bộ GitHub. Chỉ sửa `AISTUDIO.md` và `HANDOVER.md`; giữ nguyên mã nguồn, giao diện, CSS, JS, dependency, `PROJECT_RULES.md`, `.gitattributes`, `VSCODE.md` và `kilo.json`.
- Thay đổi thực tế:
  - Ghi nhận lại thay đổi của commit `360b040`: bổ sung mục 5 (quy trình bàn giao qua `HANDOVER.md`, 4 trạng thái chuẩn, quy tắc bảo toàn) và cập nhật mục 6 trong `AISTUDIO.md`. Lưu ý: khi thực hiện `360b040`, workspace FE chưa có `.gitattributes`, `HANDOVER.md`, `VSCODE.md`, `kilo.json` nên chưa ghi được nhật ký và đồng bộ từ FE đã làm mất 4 tệp này trên GitHub trước khi DEV khôi phục từ `5b2467c`.
  - Cập nhật `AISTUDIO.md` trong lượt này: bổ sung quy ước **FE = Google AI Studio**, **DEV = trợ lý trong VS Code**, yêu cầu đọc `AISTUDIO.md`, `PROJECT_RULES.md` và `HANDOVER.md` đầu mỗi nhiệm vụ, thêm quy tắc kiểm tra tệp bị xóa ngoài dự kiến, không xóa tệp của DEV/cấu hình Git, không coi tệp vắng trong workspace là yêu cầu xóa trên GitHub và phải báo rõ nếu không kiểm tra được trạng thái Git.
  - Không thay đổi giao diện, API, state hoặc dữ liệu.
- Kiểm tra: Đã xác nhận đủ 4 tệp `.gitattributes`, `HANDOVER.md`, `VSCODE.md`, `kilo.json` hiện diện trên ổ đĩa workspace sau khi người dùng đồng bộ; đã đọc đầy đủ `AISTUDIO.md`, `PROJECT_RULES.md`, `HANDOVER.md` trước khi sửa. Chưa chạy build/lint/XAMPP vì chỉ chỉnh tài liệu. Chưa kiểm tra được trạng thái Git/GitHub (`fatal: not a git repository` trong workspace FE).
- Bàn giao: Nhờ **DEV** kiểm tra diff của `AISTUDIO.md` và `HANDOVER.md` trên Git trước khi commit/push, đảm bảo không mất 4 tệp `.gitattributes`, `HANDOVER.md`, `VSCODE.md`, `kilo.json` và giữ nguyên toàn bộ lịch sử cũ.

### 2026-12-29 | DEV | Tiếp nhận quy trình của FE và khôi phục sổ bàn giao

- Trạng thái: Hoàn thành
- Mục tiêu và phạm vi: Review `360b040`, khôi phục bốn tệp đã được duyệt từ `5b2467c`, thêm tên DEV/FE và câu tiếp nhận vào `HANDOVER.md` và `VSCODE.md`. Giữ nguyên `AISTUDIO.md` và mã ứng dụng.
- Kết quả review: Mục 5 và 6 của `AISTUDIO.md` đúng nội dung FE báo, nhưng `360b040` cũng xóa cả bốn tệp trên. FE chưa ghi được nhật ký cho lần này.
- Thay đổi thực tế: Khôi phục cả bốn tệp tại local. Thêm câu tiếp nhận, tên DEV/FE và bước kiểm tra tệp bị xóa trước khi gửi lên GitHub. Không đổi giao diện, API, state hoặc dữ liệu.
- Kiểm tra: Cả bốn tệp khớp `5b2467c` trước khi bổ sung. Xác nhận câu tiếp nhận trong hai tài liệu, quy tắc LF và không có thay đổi tệp đang được Git theo dõi. Chưa kiểm tra đồng bộ phía FE.
- Bàn giao: Sau khi bốn tệp được commit và push, FE cần đồng bộ cùng nhánh, xác nhận đủ tệp và ghi bổ sung kết quả của `360b040` trước lần gửi tiếp theo.

### 2026-12-28 | VS Code | Chuẩn hóa xuống dòng LF

- Trạng thái: Hoàn thành
- Mục tiêu và phạm vi: Đặt LF cho tệp văn bản trong `.gitattributes`, chuẩn hóa Git index và kiểm tra phạm vi bàn giao.
- Thay đổi thực tế: Thêm `* text=auto eol=lf`, giữ nguyên cấu hình Git trên máy và việc gỡ theo dõi `bun.lock`. Chỉ bỏ qua tệp kế hoạch hiện tại trên máy này qua `.git/info/exclude`.
- Kiểm tra: `git add --renormalize .` không tạo diff mã nguồn. `git check-attr --cached` xác nhận LF cho `HANDOVER.md`, `VSCODE.md` và `kilo.json`. `git diff --cached --check` không báo lỗi.
- Bàn giao: Đưa `.gitattributes` vào commit để chia sẻ quy tắc LF. Các bản CRLF có sẵn trên máy không bị ghi đè.

### 2026-12-28 | VS Code | Thiết lập sổ bàn giao

- Trạng thái: Hoàn thành
- Mục tiêu và phạm vi: Tạo `HANDOVER.md` và liên kết quy trình trong `VSCODE.md`. Không sửa quy tắc AI Studio, quy ước chung hay mã ứng dụng.
- Thay đổi thực tế: Thêm quy trình, mẫu ghi việc và hai mục lịch sử vào `HANDOVER.md`. Bổ sung quy tắc đọc và cập nhật sổ trong `VSCODE.md`.
- Kiểm tra: Đã đối chiếu liên kết và Git diff. `AISTUDIO.md`, `PROJECT_RULES.md` và frontend không đổi. Chưa kiểm chứng đồng bộ giữa hai môi trường.
- Bàn giao: Sau khi đồng bộ, nhắc AI Studio đọc và cập nhật `HANDOVER.md` ở nhiệm vụ tiếp theo. Chưa có cấu hình tự đọc sổ bên AI Studio.

### 2026-12-28 | VS Code | Tách quy tắc VS Code và dọn lockfile

- Trạng thái: Hoàn thành
- Thay đổi thực tế: Tạo `VSCODE.md`, cấu hình `kilo.json` đọc tệp này và gỡ `bun.lock` khỏi Git index, giữ bản local được ignore. Không sửa frontend.
- Kiểm tra: Git vẫn theo dõi `package-lock.json` và `assets/css/tailwind.css`. Cấu hình Kilo hợp lệ, chưa kiểm chứng nạp trong phiên mới.
- Bàn giao: Khi đồng bộ, AI Studio giữ nguyên `VSCODE.md`, `kilo.json` và không đưa `bun.lock` trở lại Git.

### 2026-12-28 | AI Studio | Chuẩn hóa quy tắc frontend

- Trạng thái: Hoàn thành
- Thay đổi thực tế: Commit `320fb2f` chỉ cập nhật `AISTUDIO.md` và `PROJECT_RULES.md`. Chưa chuyển đổi dữ liệu hoặc template.
- Kiểm tra: VS Code đã đối chiếu diff và các component đọc `VM.data`. Không kiểm thử lại XAMPP cho thay đổi tài liệu.
- Bàn giao: Phần gỡ theo dõi `bun.lock` được xử lý riêng ở mục VS Code phía trên.

## Mẫu mục mới

```markdown
### YYYY-MM-DD | FE hoặc DEV | Tên công việc

- Trạng thái: Đang làm
- Mục tiêu và phạm vi: Trang, tệp hoặc component và chức năng được phép sửa (FE, DEV hoặc phần dùng chung).
- Giữ nguyên: Phần của bên kia, selector, hành vi, API hoặc thiết kế liên quan.
- Ngoại lệ: Không có, hoặc ghi rõ phần cần xin duyệt và quyết định thực tế của người dùng.
- Thay đổi thực tế: Tệp đã thay đổi và ảnh hưởng đến giao diện, dữ liệu hoặc API.
- Kiểm tra: Đối chiếu diff với phạm vi, kết quả kiểm tra phần cần bảo toàn và phần chưa xác minh.
- Bàn giao: Bên nhận, việc tiếp theo hoặc không còn việc.
```
