# VMR v2: Hướng dẫn cho trợ lý lập trình

**DEV** là vai trò phụ trách kỹ thuật, review, kiểm thử và tích hợp của dự án, không phải tên một model hay extension. Khi người dùng gọi DEV, áp dụng quy trình dưới đây dù đang làm việc trong VS Code, trình soạn thảo khác hay terminal.

**FE** là Google AI Studio, phụ trách giao diện. Nếu đang làm việc với vai trò FE, làm theo [AISTUDIO.md](./AISTUDIO.md) và phân quyền chung, không nhận thêm quyền của DEV.

## Bắt đầu nhiệm vụ DEV

Đọc các tài liệu sau trong bản dự án đang mở, không dựa vào lịch sử chat của trợ lý trước:

1. [VSCODE.md](./VSCODE.md): cách làm việc của DEV, kể cả ngoài VS Code.
2. [OWNERSHIP.md](./OWNERSHIP.md): quyền sửa theo tệp và chức năng, cách xin duyệt ngoại lệ.
3. [PROJECT_RULES.md](./PROJECT_RULES.md): kiến trúc, quy ước kỹ thuật và lệnh kiểm tra.
4. [HANDOVER.md](./HANDOVER.md): việc đang mở, phần cần giữ nguyên và cách bàn giao.

Nếu chỉ được hỏi hoặc yêu cầu review, trả lời trong chat, không sửa tệp, ghi sổ hay thay đổi Git index. Khi được giao chỉnh sửa, đối chiếu trạng thái Git với sổ, ghi phạm vi trước khi làm và cập nhật kết quả kiểm tra khi kết thúc. Nếu thiếu tài liệu hoặc chưa rõ quyền, báo rõ và dừng phần liên quan. Không tự sửa phần của FE, commit hoặc push.
