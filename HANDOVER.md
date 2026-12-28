# VMR v2: Sổ bàn giao AI Studio và VS Code

Đọc mục mới nhất và các việc chưa xong trước khi sửa. Mỗi nhiệm vụ có một mục, mới nhất ở trên. Đây là nhật ký phối hợp, không thay thế Git, quy tắc riêng hay yêu cầu của người dùng.

## Cách sử dụng

1. **Trước khi sửa:** Đồng bộ bản mới nhất của nhánh làm việc, đọc sổ và đối chiếu mã nguồn. Nếu chưa đồng bộ được, báo rõ. Nếu trùng phạm vi với việc `Đang làm` hoặc `Tạm dừng`, thống nhất người tiếp tục trước khi sửa.
2. **Khi nhận việc:** Thêm mục theo mẫu, ghi bên thực hiện, mục tiêu và tệp hoặc component dự kiến sửa. Đặt `Đang làm`. Không ghi đè mục của bên kia.
3. **Khi kết thúc:** Cập nhật chính mục đó với thay đổi thực tế, kết quả kiểm tra, phần chưa xác minh và việc bên nhận cần làm. Chọn `Tạm dừng` nếu còn vướng, `Chờ kiểm tra` nếu cần bên kia nghiệm thu, hoặc `Hoàn thành` nếu đã xong phạm vi được giao.
4. **Khi nhận bàn giao:** Với mục `Chờ kiểm tra`, bên nhận bổ sung kết quả kiểm tra, tên bên nhận và ngày. Chỉ chuyển sang `Hoàn thành` khi đạt. Nếu cần sửa, ghi rõ phần còn lại và bên phụ trách.

**Git không đồng bộ theo thời gian thực.** Trạng thái mô tả công việc, không xác nhận đã push. Bên kia chỉ thấy bản ghi sau khi bên gửi commit/push và bên nhận pull cùng nhánh. Nếu cần báo `Đang làm` trước khi hai bên làm song song, phải chia sẻ bản ghi trước hoặc báo trực tiếp. Không tự commit/push khi chưa được yêu cầu.

## Nhật ký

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
### YYYY-MM-DD | AI Studio hoặc VS Code | Tên công việc

- Trạng thái: Đang làm
- Mục tiêu và phạm vi: Trang, component, tệp dự kiến sửa và phần cần giữ nguyên.
- Thay đổi thực tế: Tệp đã thay đổi và ảnh hưởng đến giao diện, dữ liệu hoặc API.
- Kiểm tra: Kết quả đã chạy và phần chưa xác minh.
- Bàn giao: Bên nhận, việc tiếp theo hoặc không còn việc.
```
