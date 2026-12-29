# VMR v2: Sổ bàn giao AI Studio và VS Code

**FE = AI Studio** (giao diện). **DEV = trợ lý trong VS Code** (review, kiểm thử và tích hợp). Dùng FE và DEV cho các mục mới. Các mục cũ giữ nguyên tên, ngày và nội dung.

Đọc mục mới nhất và các việc chưa xong trước khi sửa. Mỗi nhiệm vụ có một mục, mới nhất ở trên. Đây là nhật ký phối hợp, không thay thế Git, quy tắc riêng hay yêu cầu của người dùng.

## Câu tiếp nhận dành cho DEV

> Đọc HANDOVER.md, tiếp nhận công việc mới nhất từ AI Studio, review và xử lý theo quy trình.

DEV tìm mục mới nhất **do FE hoặc AI Studio ghi**, không mặc định lấy mục đầu sổ. Đối chiếu trạng thái, yêu cầu bàn giao và thay đổi thực tế trong Git. Nếu thiếu bản ghi, bản ghi cũ hơn thay đổi hoặc không xác định được công việc, báo chênh lệch trước khi sửa. Không tự mở lại việc đã hoàn thành.

## Cách sử dụng

1. **Trước khi sửa:** Đồng bộ bản mới nhất của nhánh làm việc, đọc sổ và đối chiếu mã nguồn. Nếu chưa đồng bộ được, báo rõ. Nếu trùng phạm vi với việc `Đang làm` hoặc `Tạm dừng`, thống nhất người tiếp tục trước khi sửa.
2. **Khi nhận việc:** Thêm mục theo mẫu, ghi bên thực hiện, mục tiêu và tệp hoặc component dự kiến sửa. Đặt `Đang làm`. Không ghi đè mục của bên kia.
3. **Khi kết thúc:** Cập nhật chính mục đó với thay đổi thực tế, kết quả kiểm tra, phần chưa xác minh và việc bên nhận cần làm. Chọn `Tạm dừng` nếu còn vướng, `Chờ kiểm tra` nếu cần bên kia nghiệm thu, hoặc `Hoàn thành` nếu đã xong phạm vi được giao.
4. **Khi nhận bàn giao:** Với mục `Chờ kiểm tra`, bên nhận bổ sung kết quả kiểm tra, tên bên nhận và ngày. Chỉ chuyển sang `Hoàn thành` khi đạt. Nếu cần sửa, ghi rõ phần còn lại và bên phụ trách.

**Trước khi gửi lên GitHub:** Kiểm tra danh sách tệp thêm, sửa và xóa trong Git hoặc màn hình đồng bộ. Nếu thiếu tệp đã có trên nhánh chung, nhất là `HANDOVER.md`, `VSCODE.md`, `kilo.json` hoặc `.gitattributes`, dừng gửi và đối chiếu phiên bản. Không coi tệp vắng trong workspace là yêu cầu xóa trên GitHub.

**Git không đồng bộ theo thời gian thực.** Trạng thái mô tả công việc, không xác nhận đã push. Bên kia chỉ thấy bản ghi sau khi bên gửi commit/push và bên nhận pull cùng nhánh. Nếu cần báo `Đang làm` trước khi hai bên làm song song, phải chia sẻ bản ghi trước hoặc báo trực tiếp. Không tự commit/push khi chưa được yêu cầu.

## Nhật ký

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
- Mục tiêu và phạm vi: Trang, component, tệp dự kiến sửa và phần cần giữ nguyên.
- Thay đổi thực tế: Tệp đã thay đổi và ảnh hưởng đến giao diện, dữ liệu hoặc API.
- Kiểm tra: Kết quả đã chạy và phần chưa xác minh.
- Bàn giao: Bên nhận, việc tiếp theo hoặc không còn việc.
```
