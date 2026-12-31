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

### 2026-12-30 | DEV | Xuất Excel danh sách trường DB để review

- Trạng thái: Hoàn thành.
- Phạm vi: Tạo `DB_Fields_Review.xlsx` theo danh sách trường đã trao đổi, mỗi bảng DB một cột, kèm chi tiết cấu hình JSON và ghi chú review. Chỉ xuất tài liệu, không thay đổi schema/dữ liệu DB hoặc mã nguồn ứng dụng.
- Bảo toàn: Giữ toàn bộ thay đổi UI, asset và công cụ DB đang có trong working tree; không fetch, stage, commit/push hoặc cài dependency.
- Kết quả: Đã tạo `DB_Fields_Review.xlsx`, 12 sheet: hướng dẫn, tổng quan 13 bảng (mỗi bảng một cột), các nhóm nội dung, chi tiết 13 cấu hình mẫu JSON và JSON thẻ cự ly, trường hệ thống, danh sách 185 trường/đường dẫn với cột ghi nhận review. Có tiêu đề, wrap text, độ rộng cột và freeze pane; không chứa dữ liệu cá nhân, macro hoặc kết nối DB.
- Kiểm tra: Đọc lại ZIP/OOXML bằng .NET, 17 XML entry hợp lệ và đủ 12 sheet; chưa mở trực tiếp bằng Microsoft Excel để nghiệm thu hiển thị. Không build/lint ứng dụng vì chỉ xuất tài liệu; không coi tài liệu kiểm kê là thiết kế DB đã chốt hoặc bộ dữ liệu để import. Script sinh file đặt ngoài workspace trong thư mục temp, không thêm dependency hoặc công cụ vào mã nguồn.

### 2026-12-30 | DEV | Đồng bộ menu mobile từ vmr-v3

- Trạng thái: Chờ kiểm tra.
- Phạm vi: Người dùng duyệt tích hợp trực tiếp hai component header.js và sticky-nav.js theo diff dù nguồn thiếu HANDOVER.md; lấy drawer mobile, chọn mùa/chặng, tài khoản, giỏ hàng và thanh điều hướng khi cuộn. Build CSS và refresh asset hashes liên quan; kiểm tra breakpoint và tương tác đóng/mở.
- Giữ nguyên: Routing/bootstrap, nghiệp vụ/API/state/storage, selectors tương thích và các cập nhật Racekit/cart/map cùng thay đổi local trước đó; nguồn vmr-v3 chỉ đọc. Đã đối chiếu Git với sổ; không fetch/commit/push, chưa đồng bộ remote.
- Kết quả: Đã tích hợp hai component, build CSS và refresh hashes index/cart/register. Sửa tối thiểu breakpoint drawer thành lg:hidden để nút sticky ở 768–1023px mở được menu; đóng và bỏ khóa body khi resize lên desktop, chặn mở drawer ở >=1024px.
- Kiểm tra: Build đạt (cảnh báo caniuse-lite cũ), lint 49 JS đạt; diff-check đạt. Preview /vmr-v2/nhatrang/2026/: drawer hiển thị ở 375/767/768/1023px, không mở ở 1920px; header không vượt viewport. Mở/đóng, Escape, backdrop, đổi VN/EN, chọn mùa, jump và bỏ khóa body đạt qua dispatchEvent/API; cart/register mở menu và URL cart đúng subfolder. Nút sticky đạt với requestAnimationFrame chạy đồng bộ trong phép thử.
- Giới hạn: Pointer click thường timeout chờ stable trong browser tool; viewport emulation không tự phát resize đáng tin cậy, đã kiểm tra handler bằng resize event tổng hợp. Chưa xác nhận thao tác pointer thật, focus trap, chọn chặng thực tế hoặc auth modal. Toàn trang còn overflow 11px tại 768px (đã gặp ngoài vùng cart trước đó), không mở rộng sửa ngoài menu. Screenshot drawer mobile đã xem.

### 2026-12-30 | DEV | Đồng bộ box bản đồ đường chạy từ vmr-v3

- Trạng thái: Chờ kiểm tra.
- Kết quả: Đã lấy nguyên component bản đồ từ nguồn, thêm metadata và hai ảnh demo, dùng VM.utils.url cho đường dẫn subfolder; build Tailwind và refresh asset hashes liên quan.
- Kiểm tra: npm run build PASS (cảnh báo caniuse-lite cũ), npm run lint PASS (49 JS), git diff --check PASS. Preview /vmr-v2/nhatrang/2026/#map: screenshot desktop 1920 không thấy vỡ bố cục; vùng bản đồ không tràn ngang ở 1920/768/375. Hai ảnh 42KM/21KM tải thành công; bốn tab đổi nội dung đúng; modal mở/đóng và Escape hoạt động qua sự kiện tự động, modal mobile không tràn ngang; link download có tên tệp, trạng thái chờ 10KM/5KM có action phản hồi.
- Giới hạn: Click tự động thông thường bị timeout chờ stable nên dùng dispatchEvent, chưa kết luận thao tác con trỏ thực tế; chưa tải tệp thật, kiểm tra backdrop hoặc môi trường root /. Cần người dùng nghiệm thu ảnh demo và thao tác thực tế.
- Phạm vi: Người dùng duyệt lấy nguyên UI và hai ảnh mẫu để demo sau khi được báo nguồn thiếu HANDOVER.md và ảnh Hải Phòng không khớp ngữ cảnh Nha Trang. Tích hợp route-map.js, metadata ảnh ROUTE_DETAILS, hai tài nguyên ảnh, CSS build và asset hashes liên quan; sửa đường dẫn ảnh để chạy trong subfolder.
- Giữ nguyên: Thông số cự ly, route/bootstrap, API/state/storage, UI Racekit/giỏ hàng và thay đổi local trước đó; nguồn vmr-v3 chỉ đọc. Không fetch/commit/push, chưa đồng bộ remote.
- Lưu ý: Hai ảnh là dữ liệu demo theo phê duyệt, không xác nhận bản đồ chính thức cho Nha Trang.

### 2026-12-30 | DEV | Đồng bộ UI giỏ hàng từ vmr-v3

- Trạng thái: Chờ kiểm tra.
- Kết quả: Đã đồng bộ UI 5 component cart và phần trình bày page controller; chỉ lấy shell cart.html, giữ bootstrap/metadata/script dependencies hiện tại. Đã build Tailwind và refresh asset hashes ở các trang dùng CSS chung.
- Kiểm tra: npm run build PASS (cảnh báo caniuse-lite cũ), npm run lint PASS (49 JS), git diff --check PASS. Preview thật /vmr-v2/cart.html với dữ liệu có sẵn: desktop 1920 và mobile 375 không tràn ngang; bảng đăng ký hiển thị trên desktop, card riêng trên mobile. Ở 768px trang có overflow ngoài vùng cart; các phần tử trong vm-cart-root không vượt viewport, không sửa header ngoài phạm vi. Event chuyển tab, thu gọn chi tiết (aria-expanded true → false), mở/đóng thẻ QR hoạt động qua dispatchEvent; click tự động thông thường bị timeout chờ stable nên chưa kết luận thao tác con trỏ thực tế.
- Giới hạn: Chưa kiểm tra thị giác bằng screenshot, dữ liệu rỗng/nhiều dòng, tìm kiếm/phân trang, voucher/checkout thật hoặc môi trường root /. Không sửa dữ liệu lưu hay thực hiện thanh toán.
- Phạm vi: Người dùng yêu cầu lấy UI giỏ hàng đã cập nhật tại vmr-v3; đã duyệt tiếp tục đối chiếu diff trực tiếp dù nguồn thiếu HANDOVER.md. Tích hợp phần trình bày trong 5 component cart, pages/cart.js và shell cart.html; build CSS và cập nhật asset version liên quan.
- Giữ nguyên: Nghiệp vụ tính tiền/voucher/thanh toán, API/state/storage, sự kiện và selector, route/bootstrap/thứ tự script của vmr-v2; không sửa nguồn vmr-v3. Bảo toàn thay đổi Racekit, nhật ký DB và hai script untracked có sẵn. Không fetch/commit/push.
- Đối chiếu: Diff 5 component và page controller chỉ đổi trình bày; cart.html nguồn còn đổi bootstrap, metadata và script nên không chép toàn trang.

### 2026-12-30 | DEV | Đồng bộ giao diện box Racekit từ vmr-v3

- Trạng thái: Hoàn tất đồng bộ UI; kiểm tra DOM trên preview thật, chưa xác minh bằng ảnh chụp.
- Yêu cầu/phạm vi được duyệt: Người dùng yêu cầu so sánh bản cập nhật vmr-v3 và áp dụng đúng box Racekit sang vmr-v2; đây là ngoại lệ sửa phần trình bày FE, không thiết kế lại.
- Được sửa: Markup/class trong `assets/js/components/prep-checkin.js`, CSS Tailwind sinh bằng build, asset version HTML liên quan và nhật ký này.
- Giữ nguyên: Logic tra cứu/tải QR, dữ liệu, API/state/storage, route, phần UI khác và các thay đổi DB local có sẵn (19 dòng HANDOVER cùng hai script chưa tracked). Không sửa nguồn vmr-v3, không commit/push; chưa fetch remote.
- Đối chiếu: Bản mới chỉ đổi phần trình bày kết quả Racekit; custom.css không khác nội dung. Hai cột dùng items-stretch, thẻ thông tin/QR/nút và sidebar được sắp xếp lại.
- Kết quả: Component khớp nguồn vmr-v3; đối chiếu HEAD xác nhận thay đổi chỉ trong renderResultArea. Đã sinh lại asset version của component trong index.html; build CSS không tạo diff tracked. Không đổi dependency manifest/lockfile.
- Kiểm tra: npm run build PASS; npm run lint PASS (49 JS); git diff --check PASS. Ban đầu thiếu Tailwind; npm ci gặp lockfile có sẵn thiếu fsevents@2.3.3, đã khôi phục dependency bằng npm install --package-lock=false --ignore-scripts --no-audit --no-fund (không sửa lockfile). Có cảnh báo caniuse-lite cũ, không cập nhật ngoài phạm vi.
- Preview thật: http://localhost/vmr-v2/nhatrang/2026/ mở được; tra cứu BIB 42089 bằng Enter trả Nguyễn Hoàng Long. Tại viewport 1920×1080: hai card cùng cao 455.5px, không có phần tử tràn ngang trong box. Tại 375×812: chuyển một cột, không có phần tử tràn ngang trong box. Kiểm tra bằng DOM; screenshot timeout khi chờ phần tử ổn định nên chưa kết luận kiểm tra thị giác toàn trang. Chưa thử tải QR/link lịch nhận. Không sửa lỗi preview vmr-v3 404.

### 2026-12-30 | DEV | Đồng bộ DB theo FE, mẫu Nha Trang 2026

- Trạng thái: Hoàn tất phần đồng bộ bộ mẫu DB
- Yêu cầu: Người dùng duyệt sửa DB khi mâu thuẫn với FE; dùng Nha Trang 2026 làm bộ mẫu xuyên suốt để hình dung dữ liệu và chuẩn bị CMS. Không phải nhiệm vụ nối website vào DB hay xây CMS.
- Base: `main` tại `b3af325`, working tree sạch và tracking `origin/main` tại thời điểm bắt đầu; chưa fetch từ remote. Supabase project `kovcyocsqxqnpnzorsgn` đã đọc được schema và dữ liệu.
- Được sửa: Schema và dữ liệu mẫu nội dung `vm_a_*`, dữ liệu catalog mẫu theo FE khi cần, công cụ đối chiếu DB trong `scripts/` và nhật ký này. Giữ định danh DB hiện có; lưu bản trước sửa, không xóa các tham chiếu cũ chưa có bản FE tương ứng mà đánh dấu không dùng cho bộ mẫu.
- Giữ nguyên: Toàn bộ UI/CSS/HTML/JS ứng dụng, route, hợp đồng service, localStorage, dependency, cấu hình kết nối, dữ liệu Auth/Storage, bảng legacy `users`/`registrations`/`event_datafullstatus`/`fake_distance`, các hồ sơ và dữ liệu nghiệp vụ riêng tư trong `vm_private`. Không commit/push, không tự xuất bản dữ liệu demo hoặc mở quyền ghi từ trình duyệt.
- Quy tắc dữ liệu: FE là chuẩn của bộ mẫu, không phải lịch giải thật đã xác minh. Chặng/năm tách riêng; 16 mùa preview chỉ là demo. Với FE tự mâu thuẫn, giữ giá trị nguồn theo từng khối và ghi chú chờ xác nhận, không tự dựng lịch/giá/chính sách mới.
- Phát hiện trước sửa: Nha Trang trong DB là 09/08/2026, mùa 5, 1 Hero tự soạn, lịch và tin/đối tác nguồn ngoài; FE là 23/08/2026, Mùa 4, 4 Hero, 16 album. DB chưa biểu diễn trạng thái bán vé/completed/demo độc lập, URL ảnh chỉ chấp nhận HTTPS nên chưa chứa được asset local FE; chưa có catalog giá theo FE. 9 bảng public nội dung đều draft. Có 7 bảng `vm_private` chứa fixture cũ được giữ nguyên.
- Đã sửa DB: 10 chặng/26 mùa theo `EVENT_CITIES`/`EDITIONS`; Nha Trang 2026 là 23/08/2026, Mùa 4, duy nhất có nội dung riêng. Bổ sung `is_completed`, `sales_status`, `fe_status`, `is_demo_edition`, `has_dedicated_content`; không dùng `is_current` làm điều kiện bán vé hoặc suy trạng thái theo đồng hồ hệ thống. 16 mùa preview không biến thành lịch thật đã duyệt.
- Bộ mẫu Nha Trang: 4 Hero; 5 cự ly (4 route người lớn + 1KM KUN, không bịa route KUN); 7 mốc timeline; 10 khối thông tin (điều lệ 6 chương, 5 ảnh địa điểm, 4 khối hướng dẫn); 3 tin; 16 album/30.630 ảnh metadata; 19 vị trí tài trợ section + 15 sidebar; 5 giá vé; 6 addon cart + 6 addon đăng ký tách kênh; 13 cấu hình mẫu không chứa tài khoản/giấy tờ/y tế/mã xác thực; 31 kết quả minh họa, không phải thành tích thật đã chứng nhận. Đường dẫn ảnh local giữ đúng index nguồn; không dựng URL bài viết, album hoặc logo inline chưa có ở FE.
- Bảo toàn: Lưu snapshot 9 bảng nội dung trước sửa trong `vm_private.vm_fe_alignment_backups`, batch `fe-nhatrang-2026-20261230`; giữ đủ 143 ID cũ, không xóa bản ghi. Các tham chiếu cũ chưa có bản FE tương ứng mang `is_active=false`, `data_origin=legacy-reference`; bản mẫu hiện dùng `is_active=true`, `data_origin=fe-demo`. Với 4 bảng mới `vm_a_ticket_prices`/`vm_a_addons`/`vm_a_sample_configs`/`vm_a_result_samples`, toàn bộ là draft và chưa cấp API client. Xem draft bằng SQL Editor/Table Editor với quyền quản trị, không mở policy để xem từ trình duyệt.
- Truy vết schema: 6 migration trên Supabase: `20261230031431_align_fe_sample_schema`, `20261230031534_fe_sample_import_manifest`, `20261230032207_apply_nhatrang_2026_fe_sample`, `20261230032537_index_fe_result_sample_courses`, `20261230032633_validate_fe_media_paths`, `20261230032853_complete_fe_sample_metadata`. Các manifest/dữ liệu bổ sung được nạp bằng DML qua MCP; không mặc định replay riêng migration history sẽ có đủ seed. Chưa thử reset/replay một DB trống; không tự sửa lịch sử migration cũ.
- Công cụ local: `scripts/fe-db-sample.mjs --check` đọc nguồn hiện tại, kiểm tra shape/asset; `--sql <group>` sinh DML manifest theo nhóm (editions/homepage/albums/sponsors/info/supplemental/catalog/options/results), không tự kết nối hoặc ghi DB; `--verify-sql` sinh truy vấn checksum 29 nhóm. Manifest nguồn nằm ở `vm_private.vm_fe_source_datasets`; `scripts/verify-fe-db.sql` đối chiếu read-only các bảng chuẩn hóa về đúng 29 payload FE, không chỉ đếm bản ghi. Không đưa fixture cá nhân, OTP, PIN nhóm hay danh sách nhân viên vào manifest.
- Kiểm tra/kết quả: 29/29 checksum nguồn khớp; reviewer độc lập chạy round-trip 29/29 nhóm khớp, `differences=NULL`; kiểm tra đầy đủ giá trị/thứ tự/quan hệ, timestamp route theo Asia/Ho_Chi_Minh và giữ đủ ID cũ. Media domain giữ validator HTTPS cũ, thêm asset local không traversal; 8/8 ca kiểm tra hợp lệ/từ chối đạt, có retest độc lập. Các FK hợp lệ và đã thêm index FK cho kết quả mẫu. `npm run lint` đạt 49 JS; `node --check scripts/fe-db-sample.mjs` và `git diff --check` đạt. Sau bổ sung cột SELECT sponsor theo projection nội dung sẵn có, cả anon/authenticated đọc thử đều thấy 0 bản ghi draft; không cấp quyền ghi hoặc quyền xem metadata duyệt.
- Mâu thuẫn FE giữ minh bạch: Timeline tháng 1 khác ngày giải tháng 8 (`starts_at`/`ends_at` lịch để NULL); nhãn thứ Expo không đúng lịch; giờ xuất phát 42/21KM, COT 5KM và tuổi 10KM khác giữa route/đăng ký/điều lệ; Hero +128m khác route +85m; hai catalog addon khác giá; BIB đẹp trùng suffix giữa bậc giá; album KUN ghi 5KM khác đăng ký 1KM. Giữ giá trị từng nguồn, ghi `review_notes`, tất cả `published_at=NULL`/`needs_review=true`; không tự chọn dữ kiện chính thức.
- An toàn/tồn đọng: Advisors đã chạy đủ security/performance/health trước và sau; còn cảnh báo có sẵn về `rls_auto_enable()`/`vm_a_visible_partners()` SECURITY DEFINER và leaked-password protection, không tự chỉnh Auth/RPC ngoài nhiệm vụ. RPC `vm_a_visible_partners()` cũ còn tham chiếu bảng không tồn tại, cần cleanup riêng. Các bảng mẫu/audit mới bật RLS không policy là chủ ý deny-all, không chữa bằng allow-all. [RPC remediation](https://supabase.com/docs/guides/database/database-linter?lint=0028_anon_security_definer_function_executable), [password protection](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection).
- Chưa xác minh/tiếp nhận: Không nối FE đọc DB, không tạo CMS hoặc backend giao dịch, không build CSS/browser test vì UI/routing không thay đổi. 7 bảng hồ sơ private giữ nguyên phạm vi, không thực hiện lệnh ghi; số lượng không đổi nhưng không có fingerprint trước sửa để chứng nhận byte-for-byte. Backend vận hành/PII/payment không được coi hoàn chỉnh chỉ vì bộ mẫu nội dung khớp FE. DEV tiếp nhận khi làm adapter/CMS; FE không cần sửa giao diện cho lượt này. Không commit/push.

### 2026-12-30 | DEV | Sửa trang trắng khi trình duyệt giữ JS cũ

- Trạng thái: Hoàn tất
- Phạm vi: Sửa trên XAMPP main theo báo lỗi trang chủ trắng sau khi đổi routing. Tái hiện bằng dữ liệu events.data.js cũ không có EDITIONS: lỗi `Cannot read properties of undefined (reading 'some')`, header không được dựng. Trang tải mới không lỗi. Kiểm tra trước chưa bao phủ cache của người đã mở bản cũ.
- Được sửa: Phiên bản tài nguyên trong index/cart/register HTML, công cụ sinh asset version, cache header Apache/Node và kiểm thử liên quan. Giữ nguyên UI, CSS, nghiệp vụ, dữ liệu localStorage, DB, dependency và các thay đổi FE. Không commit/push.
- Kết quả: `scripts/routes.mjs` sinh query phiên bản theo nội dung CSS/JS của cả ba trang HTML. `.htaccess` và Node trả `Cache-Control: no-cache` để tái xác minh tài nguyên. Node preview tự cập nhật version khi phục vụ HTML. Đã sinh lại bản XAMPP và cập nhật hướng dẫn triển khai; sau khi thay JS/CSS phải sinh lại asset version (build CSS trước nếu có đổi Tailwind). Không sửa nội dung JS/CSS ứng dụng trong lần sửa cache này.
- Kiểm tra: Chromium với proxy HTTP local nạp và giữ bản events.data.js cũ bằng max-age dài, xác nhận HTTP cache được dùng lại và tái hiện trang trắng; sau đổi sang HTML có version, cùng context/cache tải đúng dữ liệu mới, dựng header, không lỗi JS và không xóa storage. Mở trực tiếp `http://localhost/vmr-v2/` đạt. Chạy lại 92 kiểm tra trình duyệt desktop/mobile ở cả Apache subfolder và Node root, 304 kiểm tra HTTP gồm cache header/hash tài nguyên/routing/sitemap, `npm run lint` 49 tệp JS và `git diff HEAD --check` đều đạt. Công cụ browser/proxy chỉ trong temp, không đổi dependency repo.
- Bàn giao: Nếu tab còn giữ chính tài liệu HTML cũ trong cache, cần Ctrl+F5 một lần để nhận HTML có asset version; các lần sau dùng cơ chế revalidation. Không xóa localStorage hoặc dữ liệu đăng ký. Chưa commit/push, giữ nguyên các thay đổi FE có sẵn.

### 2026-12-30 | DEV | URL theo chặng và năm

- Trạng thái: Hoàn tất
- Phạm vi: Người dùng chọn sửa trên XAMPP main (02ed1ba, khớp origin HEAD), tích hợp với 16 tệp FE local đã bàn giao. Sửa định tuyến Apache/Node, base path, URL chi tiết và đăng ký, điều hướng theo mùa, lịch sử, canonical và sitemap. Tiếp nhận phần route mục FE bên dưới.
- Giữ nguyên: Giao diện, bộ lọc danh sách độc lập với mùa đang xem, các thay đổi FE khác, hợp đồng service, khóa lưu trữ, DB, dependency và Git index. Không triển khai dữ liệu thật hoặc đổi chính sách bán vé.
- Kết quả: Chuẩn `/:city/:year/`, đăng ký `/:city/:year/register/`; URL cũ và `?season=YYYY` chuyển 302, bổ sung dấu `/` chuyển 301. Route không có dữ liệu trả 404; từ chối path mã hóa gây sai chặng. Năm lấy từ mùa chính trong dữ liệu, không từ đồng hồ hệ thống. Header dùng state chung, đổi năm cùng chặng cập nhật history, Back/Forward khôi phục đúng cặp chặng/năm. Giữ nguyên ý nghĩa bộ lọc FE.
- Dữ liệu: Chuyển 16 mùa mô phỏng hiện có từ header sang `VM.data.EDITIONS` trong `events.data.js`, không thêm mùa giả mới. Bổ sung `cityId`/`editionYear` vào BIB mới, giữ qua mock thanh toán và nút đăng ký thêm từ cart; tính nhóm tuổi và nhãn đăng ký theo năm giải. BIB local cũ thiếu cả hai trường vẫn thuộc demo Nha Trang 2026; không đổi khóa hoặc xóa dữ liệu lưu.
- Tệp DEV sửa: `.htaccess`, `server.js`, `index.html`, `register.html`, `core/namespace.js`, `core/state.js`, `data/events.data.js`, `pages/home.js`, `pages/register.js`, `pages/cart.js`, `services/api.service.js`, phần route của `header.js`, fallback link của `hero.js`/`sticky-nav.js`/`prep-checkin.js`, `components/register/{reg-state,reg-modals,step-header,step1-distance,step2-runner,step5-confirmation}.js`, `BACKEND_MIGRATION_GUIDE.md`, nhật ký này. Đường dẫn JS tính từ `assets/js/`. Tệp mới: `scripts/routes.mjs`, `scripts/test-routes.mjs`, `sitemap.xml`.
- Sitemap: Có `/` và 10 mùa chính, không chứa cart/đăng ký/16 mùa mô phỏng. Mùa mô phỏng có HTTP `X-Robots-Tag: noindex` và robots meta cập nhật khi đổi mùa. Canonical phía trình duyệt theo URL chi tiết. Generator sinh `.htaccess`, base HTML và sitemap cùng nguồn dữ liệu; đã sinh cho `http://localhost/vmr-v2/`. Khi đổi base/domain hoặc danh sách mùa phải chạy lại `node scripts/routes.mjs <site-base-kết-thúc-bằng-/>`; Apache dùng đầu ra đã sinh, không cần npm khi chạy. Node preview tự dùng base `/`.
- Kiểm tra: `npm run lint` đạt 49 tệp JS; `node scripts/test-routes.mjs http://localhost/vmr-v2/ http://localhost:3018/` đạt 296 kiểm tra HTTP. Chromium đạt 92 kiểm tra desktop 1440/mobile 390 tại cả hai base: URL/canonical, chọn chặng/năm, filter không đổi mùa, reload, Back/Forward, link quay lại, đăng ký thêm từ cart, lưu và mock thanh toán BIB đúng năm, render DOB đã nhập; 0 page error, 0 tài nguyên local HTTP lỗi. Chụp và đối chiếu viewport desktop/mobile, không đổi class/style. Kiểm thử trình duyệt và dependency chỉ trong thư mục temp, không thêm vào repo hoặc storage trình duyệt người dùng.
- Review độc lập phát hiện lỗi phạm vi biến năm ở step2, rơi năm khi mock thanh toán/đăng ký thêm và index mùa demo; đã sửa và chạy lại các kiểm tra trên. `git diff HEAD --check` đạt (chỉ cảnh báo chuẩn hóa CRLF). Đã đối chiếu status, diff thống kê, diff kỹ thuật và các tệp mới. Không build CSS vì không thay class/config Tailwind; giữ bản build FE đang có. Không commit/push.
- Giới hạn: Chưa nghiệm thu toàn bộ UI/lightbox FE, chưa xác minh domain production/Apache ở root, SEO render phía server hay dữ liệu thật đa mùa/giá/điều kiện bán; DB không thay đổi. Bộ dữ liệu vẫn là mock. Không coi sitemap localhost và trạng thái primary là dữ liệu đã duyệt xuất bản production.

### 2026-12-30 | FE | Sửa đồng bộ giao diện đa mùa & hoàn thiện lightbox địa điểm

- Trạng thái: Chờ kiểm tra
- DEV tiếp nhận 2026-12-30: Phần route chặng/năm, URL đăng ký, Back/Forward và metadata BIB đã tích hợp, kiểm thử trong mục DEV ngay trên. Chỉ nghiệm thu phần kỹ thuật này; các hạng mục giao diện/lightbox và dữ liệu thật còn giữ trạng thái chờ kiểm tra theo phạm vi riêng.
- Mục tiêu và phạm vi:
  - Phân biệt rõ **bộ lọc mùa** (`Đang mở / 2027 / 2026 / 2025 / 2024`) trên dropdown với **cặp chặng + năm đang xem** trên trang chi tiết.
  - Khi đổi năm trên cùng một chặng (hoặc đổi chặng/mùa), cập nhật toàn bộ nội dung liên quan (Header, Sticky Nav, Hero, Giá vé/Check-in, Đường chạy, Thông tin giải, Kết quả, BXH, Ảnh, Đối tác, Footer), không chỉ Header và Sticky Nav.
  - Sửa lỗi ánh xạ ngày trên Hero (`ctx.date` thay cho `ctx.city.date`).
  - Rà soát điểm điều hướng thuộc phạm vi FE (chặng/mùa, Đăng ký, Hero, Sticky Nav, link về trang giải, kết quả/ảnh) để giữ đúng chặng + năm.
  - Không trình bày dữ liệu mùa khác như dữ liệu thật: ghi rõ minh họa/đang cập nhật khi khác Nha Trang 2026; hiển thị trạng thái không tồn tại rõ ràng thay vì âm thầm rơi về Nha Trang 2026.
  - Sửa lightbox địa điểm (`race-info.js`): thiếu `grid-cols-5` và `bg-[#0B192C]/92` trong `tailwind.css`, kiểm tra scroll/chiều cao mobile và các lớp hover, thêm quản lý focus (đưa focus vào modal, trap `Tab`/`Shift+Tab`, giữ focus khi chuyển ảnh, trả focus về nút mở khi đóng), build lại `assets/css/tailwind.css`.
- Tệp chỉnh sửa (16 tệp, 0 tệp tạo mới, 0 tệp xóa):
  - `assets/js/components/header.js`
  - `assets/js/components/sticky-nav.js`
  - `assets/js/components/hero.js`
  - `assets/js/components/prep-checkin.js`
  - `assets/js/components/ticket-pricing.js`
  - `assets/js/components/route-map.js`
  - `assets/js/components/race-info.js`
  - `assets/js/components/result-search.js`
  - `assets/js/components/leaderboard.js`
  - `assets/js/components/photo-gallery.js`
  - `assets/js/components/sponsors-section.js`
  - `assets/js/components/footer.js`
  - `assets/js/components/modals/result-modal.js`
  - `assets/js/components/modals/register-modal.js`
  - `assets/css/tailwind.css` (build lại qua `tailwindcss@3.4.17`, không sửa tay)
  - `HANDOVER.md`
- Giữ nguyên: Thiết kế đã duyệt, `assets/js/core/{state,storage,namespace}.js`, `assets/js/services/**`, `assets/js/data/*.data.js`, `assets/js/pages/**`, `assets/js/components/register/**`, `server.js`, `package.json`, `package-lock.json`, `scripts/**`, `OWNERSHIP.md`, `PROJECT_RULES.md`, `AGENTS.md`, `VSCODE.md`, toàn bộ `id`/`data-*`/selector/khóa `localStorage`/hợp đồng service.
- Ngoại lệ: Không có.
- Thay đổi thực tế:
  1. **`header.js`**:
     - Tách rõ `activeSeason` (`seasonFilter` — chỉ lọc thanh chặng ngang) với `selectedCityYear` (năm của chặng đang xem chi tiết). Đọc read-only query `?season=` khi khởi tạo.
     - Sửa lỗi nút `.vm-city-btn` ghi đè `data-year` của mùa đang xem lên chặng khác năm trên thanh lọc `Mùa 2027` (giờ mỗi nút mang đúng `data-year` của nó; riêng chặng giao mùa `26/27` ở chế độ `Đang mở` hiển thị đúng ngày & năm đang chọn).
     - `resolveViewData()` không còn âm thầm rơi về Nha Trang 2026 (`23/08/2026`) khi cặp chặng + năm không tồn tại — trả `exists: false, date: null, status: 'missing'`, hiện banner cảnh báo kèm nút `Về mùa đang mở bán`.
     - Xuất thêm `getCityUrl()`, `getRegisterUrl()`, `selectOpenSeason()` và bổ sung các trường `exists`, `isDemoEdition`, `hasDedicatedContent`, `seasonFilter`, `cityEditions` trong `getViewContext()` (giữ `activeSeason` tương thích ngược).
     - Khi đổi năm hoặc đổi chặng trên cùng thành phố (`.vm-edition-switch`, `.vm-city-btn`, `#vm-back-to-open-season`, tắt `Giao mùa 26/27` khi đang xem 2027), phát `VM.store.emit('city')` (không tự gọi `history.pushState`) và remount `sponsorsSection` / `footer` để **toàn bộ** nội dung trang cập nhật đồng bộ.
     - Bảo toàn `?season=YYYY` trên brand home link, nút Đăng ký sub-nav và các link `.vm-city-btn` / `.vm-edition-switch` / `.vm-jump-btn` khi `isPageMode = true`.
     - Hiện ghi chú rõ trên thanh ngữ cảnh khi bộ lọc dropdown đang khác mùa trang chi tiết đang xem (kèm link chuyển nhanh nếu thành phố đó có chặng ở năm đang lọc).
  2. **`sticky-nav.js`**: đọc `exists`, `getRegisterUrl()`, giữ đúng `?season=YYYY` cho CTA desktop/mobile, ẩn nút Đăng ký và hiện nút `Về mùa đang mở` khi `!exists` hoặc mùa lưu trữ.
  3. **`hero.js`**: sửa lỗi đọc `ctx.city.date` → **`ctx.date`**; hiển thị card riêng khi `!exists` (không rò rỉ Nha Trang 2026); sửa `#btn-register-hero` truyền `?season=YYYY`; gắn nhãn `Ảnh minh họa · Nha Trang 2026` trên slider khi không phải Nha Trang 2026; đổi nền lightbox `bg-[#0B192C]/92` → `bg-[#0B192C]/90`.
  4. **`prep-checkin.js`, `ticket-pricing.js`, `route-map.js`, `result-search.js`, `leaderboard.js`, `photo-gallery.js`, `sponsors-section.js`, `footer.js`, `modals/result-modal.js`, `modals/register-modal.js`**:
     - Đọc `getViewContext()`, hiển thị trạng thái rỗng/chưa có dữ liệu khi `!exists`.
     - `prep-checkin.js` hiện trạng thái đã đóng cổng nhận Kit cho mùa lưu trữ và trạng thái mở bán sớm (kèm link `?season=2027`) cho mùa 2027.
     - `ticket-pricing.js` đóng bán vé cho mùa lưu trữ (chuyển CTA sang `Xem kết quả [YYYY]`), gắn nhãn minh họa và gắn đúng `cityName + year` vào item giỏ hàng khi không phải Nha Trang 2026.
     - `result-search.js`, `leaderboard.js`, `photo-gallery.js`, `route-map.js`, `sponsors-section.js`, `footer.js`, `modals/result-modal.js`, `modals/register-modal.js` hiển thị động đúng chặng + năm (tham chiếu `year - 1` khi xem mùa sắp chạy/mở bán sớm) và ghi rõ minh họa khi chưa có dữ liệu thật.
  5. **`race-info.js` & `assets/css/tailwind.css`**:
     - Đa mùa: hiển thị trạng thái chưa có dữ liệu khi `!exists`, banner minh họa khi khác Nha Trang 2026, và tiêu đề động trong modal điều lệ.
     - Lightbox địa điểm (`#vm-modal-venue`): giữ `grid-cols-5` (đã có trong `tailwind.css` sau build), sửa nền phủ `bg-[#0B192C]/92` → `bg-[#0B192C]/90`, thêm `overflow-y-auto`, `max-h-[92vh]`, `max-h-[54vh] sm:max-h-[68vh]`, `min-h-0`, `shrink-0` để không tràn màn hình mobile; thêm quản lý focus hoàn chỉnh bằng jQuery (đưa focus vào nút đóng đầu modal khi mở, giữ focus ở nút Trước/Sau/thumbnail khi chuyển ảnh, trap `Tab`/`Shift+Tab` bên trong modal, và trả focus về nút mở khi đóng bằng Đóng / click nền / `Escape`).
     - Build lại `assets/css/tailwind.css` bằng `tailwindcss@3.4.17` (`Done in 882ms`).
- Kiểm tra:
  - `npm run lint`: **`Syntax OK (49 JS files checked).`** (exit 0).
  - Build CSS: `node_modules/` chưa có sẵn; `npm ci` báo `Missing: fsevents@2.3.3 from lock file` (không tự sửa `package-lock.json` vì thuộc quyền DEV). Đã chạy `npx --yes tailwindcss@3.4.17 -i ./assets/css/tailwind.input.css -o ./assets/css/tailwind.css --minify` → **`Done in 882ms.`** (exit 0, không sửa `package.json` hay `package-lock.json`).
  - Kiểm tra rule CSS trong `assets/css/tailwind.css`: **`13/13 OK` (`Missing count: 0`)** gồm `.grid-cols-5`, `.sm\:grid-cols-5`, `bg-[#0B192C]/90`, `.max-h-[92vh]`, `.max-h-[54vh]`, `.max-h-[68vh]`, `.hover\:shadow-vm-raised:hover`, `.group:hover .group-hover\:scale-105`, `.group:hover .group-hover\:opacity-100`, `.z-[80]`, `backdrop-blur-md`, `.overflow-y-auto`, `.bg-vm-navy/75`.
  - Smoke test mô phỏng Node (62 kiểm tra trên toàn bộ component đã sửa): **`62/62 PASS`** (kiểm tra mặc định NT 2026; dropdown lọc `2027` không đổi chặng đang xem Đà Nẵng 2026; nút `Đà Nẵng 2027` mang đúng `data-year="2027"`; chuyển `.vm-edition-switch` sang Đà Nẵng 2027 phát `'city'` và cập nhật Hero `18/07/2027 (CN)` cùng toàn bộ Pricing/Prep/Route/RaceInfo/Results/Leaderboard/Photos/Sponsors/Footer; `?season=2027` trên `nhatrang` & `?season=2099` trên `danang` trả `exists=false` và không rò rỉ Nha Trang 2026; `hue?season=2025` đóng bán vé & ẩn CTA đăng ký; lightbox chứa `grid-cols-5`, `bg-[#0B192C]/90`, focus vào modal, `ArrowRight` giữ focus, `Shift+Tab` trap focus, `Escape` đóng và trả focus về nút mở).
  - `git status --short` / `git diff --stat`: chỉ có đúng 16 tệp trong phạm vi FE (`16 files changed, 889 insertions(+), 195 deletions(-)`), không có tệp ngoài phạm vi hoặc bị xóa ngoài dự kiến.
- Chưa kiểm thử trên trình duyệt thực tế:
  - Chưa kiểm tra trực quan (pixel/layout/scroll/animation/focus ring thật) trên desktop và mobile thật (đặc biệt dải 5 ảnh thumbnail lightbox trên màn hình 320px–390px, thanh cuộn modal trên màn hình thấp, nền mờ `bg-[#0B192C]/90`, và các lớp hover trên card ảnh).
  - Chưa test click thực tế luồng điều hướng liên trang `/danang?season=2027` ↔ `/danang/register?season=2027` ↔ `/cart` trên server Node hoặc Apache/XAMPP.
- Bàn giao DEV cần tiếp nhận:
  1. **Route & đồng bộ URL**: hiện `header.js` mới đọc `?season=` ban đầu (read-only) và phát `VM.store.emit('city')` khi đổi năm trên cùng thành phố mà không tự `pushState`. DEV cần bổ sung hàm `setActiveEdition(cityId, year)` trong `core/state.js` / `pages/home.js` để cập nhật URL (`?season=YYYY` hoặc `/:city/:year`) và xử lý `popstate` đúng cặp chặng + năm.
  2. **Dữ liệu & API đa mùa**: đưa `DEMO_EDITIONS_2027`, `DEMO_ARCHIVE_EDITIONS`, cờ `isOverlapDemo` ra khỏi `header.js` vào `data/events.data.js` / `services/api.service.js`, cung cấp dữ liệu thật theo `(cityId, year)` (giá vé, ngày Expo, lịch trình, sơ đồ, điều lệ, kết quả, BXH, album ảnh, đối tác địa phương).
  3. **Định danh mùa trong trang Đăng ký & Giỏ hàng**: cập nhật `pages/register.js`, `components/register/reg-state.js`, `step-header.js`, `step1-distance.js`, `step2-runner.js`, `step5-confirmation.js`, `reg-modals.js` và `pages/cart.js` để đọc `?season=YYYY`, lưu `editionYear` / `cityId` vào BIB đăng ký & giỏ hàng, tính tuổi theo đúng năm thi đấu (hiện `reg-state.js:257` đang viết cứng `2026 - dobYear`), và giữ `?season=YYYY` trên link quay lại trang giải (`step-header.js:24`, `step1-distance.js:603`) cũng như nút thêm BIB từ `/cart` (`cart.js:321`).
  4. **Cảnh báo `npm ci` trên Windows**: `package-lock.json` đang thiếu optional entry `fsevents@2.3.3` khiến `npm ci` báo `EUSAGE`; DEV rà soát lại nếu cần.

### 2026-12-29 | FE | Thêm xem trước ảnh (Lightbox) cho mục Địa điểm tổ chức

- Trạng thái: Chờ kiểm tra
- Mục tiêu và phạm vi: Cho phép nhấn vào 5 ảnh ở phần *Địa điểm tổ chức* (`VENUE_THUMBS`) trong tab *Địa điểm & Lịch trình* để mở modal xem ảnh lớn, chuyển ảnh Trước/Sau, chọn nhanh theo dải thumbnail và đóng bằng nút Đóng / click nền / phím `Escape`.
- Phạm vi sửa: `assets/js/components/race-info.js`, `HANDOVER.md`.
- Giữ nguyên: Dữ liệu ảnh local trong `VENUE_THUMBS`, bố cục lưới 5 ảnh, tab điều hướng, modal `Quy tắc điều lệ` (`#vm-modal-rules`), `Lịch trình sự kiện`, toàn bộ service/data/core và `tailwind.css` (dùng lại các class sẵn có).
- Ngoại lệ: Không có.
- Thay đổi thực tế (`assets/js/components/race-info.js`):
  - Chuyển 5 thẻ `VENUE_THUMBS` từ `<div>` tĩnh sang `<button type="button" data-venue-idx="0..4">` có `cursor-pointer`, hiệu ứng zoom nhẹ và biểu tượng `maximize-2` khi hover.
  - Bổ sung lightbox `#vm-modal-venue` đồng bộ giao diện tối với lightbox Hero (`bg-[#0B192C]/92 backdrop-blur-md`, `z-[80]`): hiển thị tên địa điểm, bộ đếm `1 / 5`, nút Trước/Sau (xoay vòng), dải 5 ảnh thu nhỏ (`sm:w-24`), nút Đóng, click nền để đóng và phím tắt `Escape` / `ArrowLeft` / `ArrowRight`.
  - Chỉ gắn hiệu ứng `vm-fade-in` khi **mới mở** modal (`renderVenueModal(true)`), không chớp lại khi bấm chuyển ảnh.
- Kiểm tra:
  - `npm run lint`: **`Syntax OK (49 JS files checked)`** (sau chỉnh cuối `sm:w-24`).
  - Kiểm thử mô phỏng Node: 5 nút `data-venue-idx` hợp lệ; mở ảnh 1 (`1 / 5`) có `vm-fade-in`; bấm Trước xoay vòng về ảnh 5 (`5 / 5`) không lặp `vm-fade-in`; bấm Sau về ảnh 1; `ArrowRight` sang ảnh 2; `Escape` đóng sạch modal.
  - HTTP check `GET http://127.0.0.1:3000/`: **`200`**.
  - Chưa kiểm thử trực quan trên trình duyệt thực tế (môi trường FE headless).
- Bàn giao: Người dùng mở tab *Địa điểm & Lịch trình*, nhấn vào từng ảnh ở *Địa điểm tổ chức* để kiểm tra xem ảnh lớn, chuyển ảnh và đóng bằng phím `Esc`.

### 2026-12-29 | FE | Bỏ nút Đổi chặng khỏi menu pin top (Sticky Nav)

- Trạng thái: Chờ kiểm tra
- Mục tiêu và phạm vi: Loại bỏ nút và dropdown `Đổi chặng` (desktop) / `Đổi` (mobile) khỏi menu pin top theo yêu cầu người dùng để tránh lệch dữ liệu và đỡ phức tạp khi cuộn; việc đổi chặng/mùa tập trung duy nhất ở menu chính (`header.js`).
- Phạm vi sửa: `assets/js/components/sticky-nav.js`, `HANDOVER.md`.
- Giữ nguyên: Toàn bộ menu chính `assets/js/components/header.js`, hiển thị tên chặng + năm trên brand mark của Sticky Nav, dãy nút cuộn section, `updateActiveNav()`, hysteresis, `requestAnimationFrame`, giỏ hàng, đăng nhập, nút CTA và nút lên đầu trang.
- Ngoại lệ: Không có.
- Thay đổi thực tế (`assets/js/components/sticky-nav.js`): Xóa `isCityMenuOpen`, `desktopDropdown`, `mobileDropdown`, nút `Đổi chặng` (desktop) và `Đổi` (mobile), cùng các handler `.vm-sticky-city-btn`, `.vm-sticky-city` và `click.vmStickyOutside`.
- Kiểm tra:
  - `npm run lint`: **`Syntax OK (49 JS files checked)`**.
  - Kiểm thử mô phỏng Node: không còn `vm-sticky-city`, `isCityMenuOpen`, `Đổi chặng`, `Đổi`; vẫn hiển thị đúng `NHA TRANG 2026`, badge giỏ hàng `2`, hiệu ứng `vm-fade-in` khi mới hiện và không remount thừa khi cuộn.
  - HTTP check `GET http://127.0.0.1:3000/`: **`200`**.
  - Chưa kiểm thử trực quan trên trình duyệt thực tế (môi trường FE headless).
- Bàn giao: Người dùng tải lại trang và cuộn xuống kiểm tra menu pin top gọn gàng trên desktop/mobile (nếu muốn đổi chặng/mùa thì bấm nút lên đầu trang hoặc cuộn về menu chính).

### 2026-12-29 | FE | Sửa lỗi menu pin top (Sticky Nav) nhấp nháy khi cuộn trang

- Trạng thái: Chờ kiểm tra
- Mục tiêu và phạm vi: Khắc phục hiện tượng `<nav id="scroll-sticky-nav">` chớp mờ và trượt lại từ đầu mỗi khi cuộn qua section mới hoặc tương tác khi menu đã hiện. Giữ nguyên giao diện, bố cục, màu sắc, selector, ID và hợp đồng hàm.
- Phạm vi sửa: `assets/js/components/sticky-nav.js`, `HANDOVER.md`.
- Giữ nguyên: `assets/js/components/header.js`, `assets/css/custom.css`, `assets/css/tailwind.css`, toàn bộ data/core/service và các ID/class cũ (`#scroll-sticky-nav`, `.vm-sticky-jump`, `.vm-sticky-city-btn`, `.vm-sticky-city`, `#vm-sticky-auth-btn`).
- Ngoại lệ: Không có.
- Thay đổi thực tế (`assets/js/components/sticky-nav.js`):
  - Chỉ gắn class `vm-fade-in` đúng lúc menu chuyển từ ẩn sang hiện (`draw(justShown)`). Bỏ `transition-all duration-200` trên thẻ `<nav>` gốc để tránh nháy khi render lại lúc đổi chặng/giỏ hàng/dropdown.
  - Gắn `data-nav-item="desktop"` và `data-nav-item="mobile"` cho các nút điều hướng section (không đụng tới nút CTA cùng class `.vm-sticky-jump`); thêm `updateActiveNav()` để cập nhật class active/inactive tại chỗ khi đổi section mà không xóa/tạo lại `<nav>`.
  - Thêm vùng trễ (hysteresis): hiện khi `scrollY > 180`, ẩn khi `scrollY <= 120` để không chớp khi dừng sát mép cuộn.
  - Gom sự kiện `scroll` qua `requestAnimationFrame` (`processScroll` / `scrollTicking`).
- Kiểm tra:
  - `npm run lint`: **`Syntax OK (49 JS files checked)`**.
  - Kiểm thử mô phỏng Node trên `sticky-nav.js`: init ẩn rỗng; cuộn `150` từ ẩn giữ ẩn; cuộn `200` hiện kèm `vm-fade-in`; cuộn sang section `map` **không gọi lại `$el.html()`** và đổi đúng class active/inactive cả desktop lẫn mobile; cuộn `150` từ hiện giữ hiện không remount; cuộn `80` ẩn; gọi lại `render()` khi đang hiện không gắn lại `vm-fade-in`.
  - HTTP check `GET http://127.0.0.1:3000/`: **`200`**.
  - Chưa kiểm thử trực quan trên trình duyệt thực tế (môi trường FE headless).
- Bàn giao: Người dùng tải lại trang chủ, cuộn qua nhiều section và dừng quanh vùng header để kiểm tra thanh menu pin top mượt, không còn chớp nháy.

### 2026-12-29 | FE | Chuẩn hóa dữ liệu demo Trang chủ & kiểm kê tài sản bàn giao DEV nạp Supabase

- Trạng thái: Chờ kiểm tra
- Base / môi trường & tệp thay đổi: Workspace FE không có `.git` repo (base sau mục `2026-12-29 | FE | Triển khai dropdown chọn nhiều mùa (2024–2027)`). Không kết nối Supabase, không sửa dữ liệu nguồn DEV, không triển khai route mới `/{chặng}/{năm}/`.
  - Tệp đã sửa (chỉ FE-owned):
    1. `assets/js/components/hero.js`
    2. `assets/js/components/prep-checkin.js`
    3. `assets/js/components/ticket-pricing.js`
    4. `assets/js/components/modals/article-modal.js`
    5. `HANDOVER.md`
  - Giữ nguyên tuyệt đối: `assets/js/data/*.data.js` (DEV-owned theo `OWNERSHIP.md`), `assets/js/core/{state,storage,namespace}.js`, `assets/js/services/**`, `assets/js/components/register/reg-state.js`, `server.js`, `package.json`, `package-lock.json`, `kilo.json`, `.kilo/*`, `OWNERSHIP.md`, `PROJECT_RULES.md`, `assets/css/tailwind.css`, toàn bộ id/selector/`data-*`/tên sự kiện/khóa `localStorage`/hợp đồng service.
- Ngoại lệ: Không có. Mọi mâu thuẫn nằm trong `assets/js/data/*.data.js` hoặc dữ kiện chưa có nguồn xác minh đều được giữ nguyên và lập bảng chờ DEV/chủ dự án chốt.

#### 1. Các sửa đổi thống nhất đã thực hiện ngay trên FE
- **`assets/js/components/hero.js`**:
  - Sửa ngày đua Nha Trang từ `24/08/2026 (CN)` → **`23/08/2026 (CN)`** (khớp mốc chuẩn `EVENT_CITIES.date`).
  - Đọc `EVENT_CITIES` + `VM.components.header.getViewContext()` để khi đổi sang chặng/mùa khác Nha Trang 2026: hiển thị đúng tên chặng + năm + ngày đua + thứ thực tế (vd `Đà Nẵng 2026`, `19/07/2026 (CN)`), ẩn badge `Mùa 4`, đổi địa điểm/giờ xuất phát sang `Đang cập nhật` (không âm thầm hiển thị `Quảng trường 2/4` hay `03:00 – 05:30`), và hiển thị ghi chú `data-demo-fallback="nhatrang"` báo rõ phần chi tiết & ảnh bên dưới đang dùng bản minh họa Nha Trang 2026.
  - Ở `prep-race`, nhãn ngày Expo đọc động từ `VM.data.EXPO_RACEKIT_CONFIG.datesLabel` (không viết cứng trùng lặp).
- **`assets/js/components/prep-checkin.js`**: tách nhãn ngày và khung giờ khi `EXPO_RACEKIT_CONFIG.timeDay1/timeDay2` đã chứa `HH:MM - HH:MM (...)`, tránh in lặp giờ trên cùng một dòng; đồng bộ fallback `08:30 – 18:00`.
- **`assets/js/components/ticket-pricing.js`**: sửa lỗi đồng hồ đếm ngược demo `timeLeft.hours: 30` (không hợp lệ ≥ 24) → `hours: 14`.
- **`assets/js/components/modals/article-modal.js`**: bỏ 2 đoạn thân bài cứng nhắc chứa `VnExpress Marathon Nha Trang 2026` dùng chung cho mọi bài (tránh mâu thuẫn khi mở `news-2` TP HCM hay `news-3` về bia); hỗ trợ `article.body` nếu sau này DB trả về và hiển thị ghi chú nội dung demo chờ CMS khi thiếu `body`.

#### 2. Nguồn dữ liệu chuẩn cho từng nhóm trường & 10 chặng/mùa
- **Mốc ngày đua chuẩn DEMO:** `VM.data.EVENT_CITIES[].date` (`assets/js/data/events.data.js:6-17`). Kiểm tra lịch năm 2026: cả 10 ngày đua đều rơi đúng **Chủ Nhật (CN)**.
- **Bảng đối chiếu đủ 10 chặng (mùa 2026 trong `EVENT_CITIES`):**
| `id` | `name` | `date` chuẩn DEMO | Thứ (2026) | `isCompleted` | `status` | Nội dung riêng Trang chủ? |
| --- | --- | --- | --- | --- | --- | --- |
| `hcm` | `HỒ CHÍ MINH` | `01/03/2026` | CN | `true` | `'completed'` | Chưa có (fallback minh họa Nha Trang) |
| `hue` | `HUẾ` | `05/04/2026` | CN | `true` | `'completed'` | Chưa có (fallback minh họa Nha Trang) |
| `quynhon` | `QUY NHƠN` | `07/06/2026` | CN | `true` | `'completed'` | Chưa có (fallback minh họa Nha Trang) |
| `danang` | `ĐÀ NẴNG` | `19/07/2026` | CN | `false` | `'registering'` | Chưa có (fallback minh họa Nha Trang) |
| `nhatrang` | `NHA TRANG` | `23/08/2026` | CN | `false` | `'registering'` (`active: true`) | **Có** (chặng duy nhất có bộ demo đầy đủ) |
| `cantho` | `CẦN THƠ` | `27/09/2026` | CN | `false` | `'registering'` | Chưa có (fallback minh họa Nha Trang) |
| `hanoi` | `HÀ NỘI` | `25/10/2026` | CN | `false` | `'upcoming'` | Chưa có (fallback minh họa Nha Trang) |
| `haiphong` | `HẢI PHÒNG` | `22/11/2026` | CN | `false` | `'upcoming'` | Chưa có (fallback minh họa Nha Trang) |
| `nghean` | `NGHỆ AN` | `13/12/2026` | CN | `false` | `'upcoming'` | Chưa có (fallback minh họa Nha Trang) |
| `allstar` | `ALLSTAR` | `20/12/2026` | CN | `false` | `'upcoming'` | Chưa có (fallback minh họa Nha Trang) |

  *(Lưu ý: `DEMO_EDITIONS_2027` [3 chặng] và `DEMO_ARCHIVE_EDITIONS` [`2025`: 7, `2024`: 6] trong `assets/js/components/header.js` chỉ là dữ liệu mô phỏng giao diện đa mùa, **không phải** lịch giải đã xác minh.)*

#### 3. Các mâu thuẫn chưa tự sửa (chờ DEV / chủ dự án chốt nguồn chuẩn)
| Hạng mục | Giá trị A (đang có ở đâu) | Giá trị B (đang có ở đâu) | Ghi chú / đề xuất |
| --- | --- | --- | --- |
| **Lần tổ chức (`Mùa 4`)** | `Mùa 4` (`hero.js` chỉ cho `nhatrang` 2026) | Không có trường `edition` trong `events.data.js` hay 9 chặng còn lại | Chờ chủ dự án xác nhận số mùa chính thức từng chặng; không tự suy cho 9 chặng khác. |
| **Expo ngày/thứ** | `EXPO_RACEKIT_CONFIG` (`events.data.js:78-85`): `22 - 23/08/2026`, ghi `(Thứ Sáu 22/08)` và `(Thứ Bảy 23/08)` | Lịch thực 2026: `21/08 = T6`, `22/08 = T7`, `23/08 = CN` (trùng ngày đua!) | Đề xuất kiểm tra lại **T6 21/08 – T7 22/08/2026** (hoặc xác nhận lại giờ/ngày phát Racekit trước ngày đua CN 23/08). |
| **Timeline sự kiện** | `TIMELINE_EVENTS` (`events.data.js:19-76`): cả 7 mốc đều ghi **`10/1/2026` / `11/1/2026`** và lặp `17:00, 11/1/2026` + mô tả `'Tập trung trước 15 phút...'` | Ngày đua chuẩn Nha Trang `23/08/2026` | Rõ ràng là dữ liệu mẫu cũ; DEV cập nhật lại theo lịch chính thức khi nạp DB. |
| **Giờ xuất phát 42KM** | `ROUTE_DETAILS['42KM'].startTime` (`content.data.js:84`): `'02:30 AM'` | `hero.js`, `HERO_SLIDES[0]`, `runners.data.js`, `prep-checkin.js`, `photo-gallery.js`, `registration.data.js`: `'03:00'` | Chờ chốt `02:30` hay `03:00` (ảnh hưởng cả COT `09:00 AM`). |
| **Giờ xuất phát 21KM** | `ROUTE_DETAILS['21KM'].startTime` (`content.data.js:93`): `'03:45 AM'` | `runners.data.js`, `content.data.js:151`, `registration.data.js`: `'04:00'` | Chờ chốt `03:45` hay `04:00`. |
| **COT 5KM** | `ROUTE_DETAILS['5KM'].cutoffTime` (`content.data.js:112`): `'07:00 AM (1h30)'` | `hero.js:146` (`COT 1h15`), `race-info.js:61` (`1 giờ 15 phút`) | Chờ chủ dự án chốt `1h15` hay `1h30`. *(10KM thống nhất `05:00 AM` / COT `2h00`, 5KM start thống nhất `05:30 AM`.)* |
| **Độ cao tích lũy 42KM** | `HERO_SLIDES[1].statsBadge` (`content.data.js:52`): `'ĐỘ CAO +128M'` | `ROUTE_DETAILS['42KM'].elevationGain` (`content.data.js:88`): `'+85m'` | Chờ chốt số đo AIMS thực tế. |
| **Số lượng ảnh album** | `photo-gallery.js:323` ghi `> 250.000 ảnh` | Tổng `photoCount` của 16 album (`content.data.js:120-137`) là **`30.630`** (`p-1..p-16`) | Không tự sửa số liệu quảng bá; DEV chốt số thật từ hệ thống ảnh. |
| **Tin tức demo** | `news-2` (`content.data.js:17`) trùng y nguyên `summary` của `news-1`; ngày đăng cả 3 tin (`20/09`, `18/09`, `15/09/2026`) đều **sau** ngày đua `23/08/2026` | Trang chủ demo Nha Trang 2026 | Chờ nội dung CMS thật (kèm trường `body` đầy đủ & URL bài gốc). |
| **Dữ liệu VĐV vs AI ảnh** | `photo-gallery.js`: BIB `42101` = `'Phạm Thu Hà'`; `42001` = `03:00:00` / `04:16 /km`; placeholder `21088` | `MOCK_RUNNERS` (`runners.data.js`): `42101` = `'Hoàng Thị Ngọc Hoa'`; `42001` = `02:32:15` / `03:36`; không có `21088` | DEV đồng bộ từ bảng kết quả thật khi tích hợp. |
| **Hotline hỗ trợ** | `0966 559 155` (`header.js`, `hero.js` pre/prep, `prep-checkin.js`) | `1900 633 003` (`hero.js` post-race, `footer.js`) | Chờ xác nhận số nào là tổng đài chính, số nào là hotline Expo/BIB. |
| **Dữ liệu cứng Nha Trang còn lại trong component/HTML** | `index.html:23-26`, `ticket-pricing.js:140,245` (+ mốc giá Early Bird `01/02–28/02`, Regular `01/03–31/05`, Late `01/06–31/07`), `prep-checkin.js:93,103,207`, `route-map.js:75,117,152,156,159`, `race-info.js:27-33,39,217,326,440`, `photo-gallery.js:275,314`, `footer.js:36` (đặt cạnh địa chỉ FPT Tower Hà Nội), `sponsors-section.js:100` (`Sở Du lịch Khánh Hòa`), `modals/result-modal.js:46,57`, `modals/register-modal.js:187,220`, `registration.data.js:45,60,143,173,220,284` | Dùng chung cho mọi chặng hiện tại | DEV chuyển thành dữ liệu động theo `edition/city` khi nối DB; giữ nguyên thiết kế FE. |
| **Ảnh ngoài (external URL)** | `runners.data.js:130-184` (`MOCK_USER_PROFILES`, `AVATAR_OPTIONS`) còn dùng `images.unsplash.com` | Các component khác đã dùng ảnh local `assets/images/` | DEV thay bằng asset local hoặc storage Supabase (FE không sửa `runners.data.js`). |
| **Lớp CSS legacy chưa có trong `tailwind.css`** | `bg-vm-success-soft` / `bg-vm-danger-soft` ở `hero.js:69`, `result-search.js:70,101`, `leaderboard.js:166`, `photo-gallery.js:89,152` | Không sinh từ lần sửa này | Ghi nhận để dọn sau khi rà soát design token (không tự đổi giao diện trong nhiệm vụ này). |

#### 4. Mốc số lượng khối nội dung đang demo & vị trí biến/hàm
| Khối | Số lượng demo hiện có | Tệp dữ liệu / Component & tên biến/hàm | Phạm vi (Chung / Riêng chặng / Minh họa) |
| --- | --- | --- | --- |
| **Hero slider** | **`4` slide** | `content.data.js` (`HERO_SLIDES`), `hero.js` (`SLIDE_IMAGES`, `renderLeftColumn`, `renderSliderColumn`, `resolveHeroMeta`) | Riêng theo chặng/mùa (hiện chỉ có Nha Trang 2026) |
| **Tin tức** | **`3` thẻ** | `content.data.js` (`NEWS_DATA`), `news-section.js`, `modals/article-modal.js` (`article.body` chưa có trong data) | Có thể dùng chung toàn hệ thống + gắn tag chặng |
| **Album ảnh** | **`16` album** (hiển thị ban đầu **`8`**, tổng `photoCount` = `30.630`) | `content.data.js` (`PHOTO_GALLERY_ITEMS`), `photo-gallery.js` (`SAMPLE_MALE_PHOTOS` [8], `SAMPLE_FEMALE_PHOTOS` [6]), `modals/photo-modal.js` (8 BIB mẫu cứng `['98888',...]`) | Riêng theo chặng/mùa |
| **Tài trợ khối chính** | **`19` vị trí** | `sponsors-section.js` + `sponsor-logo.js`: Tier 1 Tổ chức (`3`: `vnexpress`, `fpt`, `herbalife`); Tier 2 Vàng (`2`: `vietnam-airlines`, `lazada`); Tier 3 Đồng hành (`8`: `2balm`, `irace`, `sendo`, `unicity`, `pacific-airlines`, `habeco`, `vinh-hao`, `bac-a-bank`); Tier 4 Kỹ thuật/Thiết bị/Du lịch (`6`: `garmin`, `revive`, `salomon`, `traveloka`, `tiki`, `khanh-hoa-tourism`) | 18 vị trí minh họa dùng chung; **`khanh-hoa-tourism`** (Sở Du lịch Khánh Hòa) riêng cho Nha Trang |
| **Tài trợ sidebar** | **`15` vị trí** | `sponsor-sidebar.js` + `sponsor-logo.js`: Tổ chức (`3`), Vàng (`2`), Đồng hành (`6`, ẩn `pacific-airlines`, `habeco`), Thiết bị & Du lịch (`4`, ẩn `tiki`, `khanh-hoa-tourism`) | Minh họa dùng chung |
| **Quy tắc & Điều lệ** | **`6` chương** (mục lục + tìm kiếm + Accordion `#vm-modal-rules`) | `race-info.js` (`RULES_RAW_HTML`): (1) Đối tượng & Độ tuổi; (2) Đăng ký, Thay đổi & Chuyển nhượng BIB; (3) Số BIB, Chip & Xuất phát; (4) COT & Trạm tiếp tế; (5) Hành vi cấm & Xử lý vi phạm; (6) Y tế, Bảo hiểm & Miễn trừ | Khung quy định dùng chung + thông số ngày/giờ/địa điểm/COT riêng theo chặng/mùa |
| **Ảnh địa điểm (Venue)** | **`5` thumbnail** | `race-info.js:27-33` (`VENUE_THUMBS`) | Riêng theo chặng/mùa |
| **Bảng xếp hạng (BXH)** | **`6` ảnh chân dung local** | `leaderboard.js:18-28`, `runners.data.js` (`MOCK_RUNNERS`) | Riêng theo chặng/mùa (demo minh họa) |
| **Lộ trình / Bản đồ** | **`4` cự ly** (`42KM`, `21KM`, `10KM`, `5KM`) | `content.data.js` (`ROUTE_DETAILS`), `route-map.js` | Riêng theo chặng/mùa |
| **Vé & bảng giá** | Gói giá demo | `pricing.data.js` (`23/08/2026`), `ticket-pricing.js` | Riêng theo chặng/mùa |
| **Footer / Thông tin liên hệ** | 1 khối dùng chung | `footer.js` (riêng dòng `Thông tin giải Nha Trang 2026` ở line 36 cần động hóa) | Dùng chung hệ thống |
| **Tra cứu kết quả / BXH đa mùa** | Nhãn năm cứng `2025` / `2026` | `result-search.js:17-34,74`, `leaderboard.js:220-228` | Riêng theo chặng/mùa |

#### 5. Danh sách đầy đủ 17 tệp asset local trong `assets/images/` & phân biệt 4 loại URL
- **14 ảnh JPG đang tham chiếu trực tiếp trong `assets/js/`** (kiểm tra tồn tại: `0` thiếu):
  - Hero / Album / Venue: `assets/images/hero-start-night.jpg`, `assets/images/ds-hero-marathon.jpg`, `assets/images/hero-finish-medal.jpg`, `assets/images/hero-expo-festival.jpg`
  - Tin tức / Album / Venue: `assets/images/news-coastal-bridge.jpg`, `assets/images/news-finisher-medal.jpg`, `assets/images/news-postrace-social.jpg`
  - Album / Racekit: `assets/images/ds-card-racekit.jpg`
  - Avatar local (`leaderboard.js`, `auth-modal.js`): `assets/images/avatar-male-1.jpg`, `assets/images/avatar-male-2.jpg`, `assets/images/avatar-male-3.jpg`, `assets/images/avatar-female-1.jpg`, `assets/images/avatar-female-2.jpg`, `assets/images/avatar-female-3.jpg`
- **3 tệp SVG thương hiệu độc lập** (đã duyệt, lưu trong `assets/images/`; hiện UI `header.js`/`sticky-nav.js`/`footer.js`/`prep-checkin.js` render inline SVG qua `sponsor-logo.js`):
  - `assets/images/logo-vm-full-dark.svg`, `assets/images/logo-vm-full-light.svg`, `assets/images/logo-vm-icon.svg`
- **Phân biệt 4 loại URL / đường dẫn:**
  1. **URL nguồn đối chiếu:** chưa gắn trong component Trang chủ (ngoài `images.unsplash.com` trong `runners.data.js:130-184` cần thay).
  2. **URL bài gốc / tài liệu / album gốc:** chưa có trong `NEWS_DATA` / `PHOTO_GALLERY_ITEMS` / `RULES_RAW_HTML` (chờ DEV bổ sung từ nguồn/CMS).
  3. **Đường dẫn ảnh hiển thị:** chỉ dùng đường dẫn tương đối local `assets/images/...` (không thay bằng URL ngoài).
  4. **Route nội bộ website:** `/`, `/:city`, `/cart`, `/register`, `/:city/register`, query `?season=YYYY`. Không biến URL nguồn thành route nội bộ.

#### 6. Phân biệt trạng thái nghiệp vụ & phần DEV cần ánh xạ khi nạp Supabase
- **Không gộp khái niệm:** `eventPhase` (`pre-race` | `prep-race` | `post-race`), `racekitStatus` (`upcoming` | `distributing` | `closed`), `isCompleted` (boolean), trạng thái bán vé (`selling` / `closed` / `upcoming`), và điều kiện đăng ký (số suất, khung giá, độ tuổi...) là **5 khái niệm độc lập**. Không suy trạng thái bán vé từ ngày đua (xem thêm Rule đa mùa & giao mùa ở mục `2026-12-29` ngay bên dưới).
- **Lớp ánh xạ DEV cần xử lý:** giữ nguyên hợp đồng dữ liệu FE đang đọc (`VM.data.EVENT_CITIES`, `EXPO_RACEKIT_CONFIG`, `TIMELINE_EVENTS`, `HERO_SLIDES`, `NEWS_DATA`, `PHOTO_GALLERY_ITEMS`, `ROUTE_DETAILS`, `MOCK_RUNNERS`), ánh xạ từ schema Supabase về đúng shape FE; thay dần các chuỗi cứng còn lại (`ticket-pricing.js`, `route-map.js`, `race-info.js`, `prep-checkin.js`, `photo-gallery.js`, `footer.js`, `sponsors-section.js`, `modals/result-modal.js`, `modals/register-modal.js`, `index.html`); bổ sung `article.body` cho modal bài viết và dữ liệu riêng cho 9 chặng còn thiếu + ảnh địa phương + đối tác địa phương thay `khanh-hoa-tourism`.

- Kiểm tra (phiên hiện tại):
  - `npm run lint`: **`Syntax OK (49 JS files checked)`** (pass, exit 0). Không sửa đầu vào Tailwind nên không cần `npm run build` lại; kiểm tra không phát sinh lớp `vm-*` mới thiếu trong `assets/css/tailwind.css` (chỉ còn `bg-vm-success-soft` sẵn có cũ ở `hero.js:69`).
  - HTTP check local (`http://127.0.0.1:3000`): **`200`** trên `/`, `/nhatrang`, `/danang`, `/hcm`, `/cart`, `/register`, `/assets/css/tailwind.css`.
  - Smoke test Node trên `hero.js`, `prep-checkin.js`, `ticket-pricing.js`, `article-modal.js`: xác nhận Nha Trang 2026 hiển thị `23/08/2026 (CN)`, không còn `24/08`, giữ `Mùa 4`, `prep-race` hiện `22–23/08`; đổi sang `danang` 2026 hiển thị `Đà Nẵng 2026`, `19/07/2026 (CN)`, ẩn `Mùa 4`/`Quảng trường 2/4`/`03:00 – 05:30`, hiện ghi chú `data-demo-fallback="nhatrang"`; Expo split tách sạch `Thứ Sáu 22/08` / `08:30 – 18:30` và `Thứ Bảy 23/08` / `08:30 – 18:00`; `ticket-pricing.js` dùng `hours: 14`; `article-modal.js` không còn `Nha Trang 2026`; `14/14` ảnh local tham chiếu tồn tại (`0` thiếu), `0` icon thiếu trong 4 tệp đã sửa.
  - Chưa kiểm thử trực quan trên trình duyệt thực tế desktop/mobile (môi trường FE headless, không có trình duyệt tự động).
- Bàn giao: DEV review toàn bộ mục này, xác nhận với chủ dự án các mâu thuẫn ở bảng §3 trước khi nạp dữ liệu chuẩn lên Supabase và nối lớp ánh xạ cho 10 chặng.

### 2026-12-29 | FE | Triển khai dropdown chọn nhiều mùa (2024–2027) và chế độ giao mùa 2026/2027 trên Header & Sticky Nav

- Trạng thái: Chờ kiểm tra
- Mục tiêu và phạm vi: Chuyển nhãn tĩnh `Mùa 2026` trong `assets/js/components/header.js` thành dropdown chọn mùa giải đa năm (`Đang mở`, `2027`, `2026`, `2025`, `2024`), hỗ trợ giai đoạn giao mùa khi giải 2026 chưa chạy xong nhưng một số chặng 2027 đã mở bán vé (không nhân đôi nút thành phố trên thanh ngang, kèm thanh chuyển mùa con Light-First theo từng chặng và cảnh báo đúng năm khi đặt vé), đồng bộ nhãn năm động sang `assets/js/components/sticky-nav.js` và biên dịch lại `assets/css/tailwind.css`.
- Phạm vi sửa: `assets/js/components/header.js`, `assets/js/components/sticky-nav.js`, biên dịch lại `assets/css/tailwind.css`.
- Giữ nguyên: `assets/js/data/events.data.js`, `assets/js/core/state.js`, `assets/js/core/*`, `assets/js/services/**`, `assets/js/components/register/reg-state.js`, `server.js`, `package.json`, `package-lock.json`, `kilo.json`, `.kilo/*`, `DESIGN_SYSTEM.md`, `OWNERSHIP.md`, `PROJECT_RULES.md` và toàn bộ selector/ID cũ (`.vm-city-btn`, `.vm-phase-btn`, `.vm-expo-btn`, `#vm-hide-completed-btn`, `#vm-grid-toggle`, `#vm-archive-toggle`, `.vm-lang-btn`, `#vm-auth-open-btn`, `#vm-auth-open-mobile`, `#vm-mobile-menu-btn`, `#vm-mobile-completed-toggle`, `.vm-jump-btn`).
- Ngoại lệ: Dữ liệu mẫu mùa `2027`, `2025`, `2024` và cờ xem thử `isOverlapDemo` được đặt cục bộ trong `header.js` (không sửa `events.data.js` / `state.js` vốn chỉ đọc với FE) để người dùng trải nghiệm trực quan trước khi DEV chuyển vào tầng dữ liệu và route.
- Thay đổi thực tế:
  - `assets/js/components/header.js`:
    - Bổ sung dropdown **`#vm-season-toggle`** đặt **ngoài** vùng `overflow-x-auto` (tránh cắt cụp menu) với 3 nhóm: *Đang mở* (`26–27` khi bật giao mùa), *Theo từng năm* (`Mùa 2027`, `Mùa 2026`), *Các mùa đã qua* (`Mùa 2025`, `Mùa 2024`), cùng bộ chọn mùa ngang trong mobile menu.
    - Thêm nút mô phỏng **`Giao mùa 26/27`** (`#vm-overlap-toggle-btn`, mobile `#vm-mobile-overlap-toggle`, mặc định bật) trên thanh xem trước vòng đời giải để thử trực tiếp kịch bản 2026 chưa chạy xong nhưng 2027 đã mở bán (`HCM '27`, `HUẾ '27` gắn `'27` xanh và sắp theo thời gian sau 2026; `ĐÀ NẴNG` chỉ xuất hiện **1 lần** kèm chấm xanh và dấu `26/27`).
    - Bổ sung thanh ngữ cảnh động ngay dưới thanh chặng: (1) banner lưu trữ nền tối kèm nút **`Về mùa đang mở bán`** & chip đổi năm khi xem giải đã xong / `2025` / `2024`; (2) thanh chọn mùa con Light-First (`bg-vm-subtle border-b border-vm-line-subtle`) khi chặng có nhiều mùa mở hoặc đang xem `2027`, nhắc kiểm tra đúng năm khi đặt vé và gắn `?season=2027` vào link `/register`.
    - Thay toàn bộ nhãn cứng `2026` / `2025` trong sub-nav thành động theo `activeYear` / `activeYear - 1`; tự đồng bộ `activeSeason` khi đổi năm qua chip `.vm-edition-switch`; giữ `#vm-hide-completed-btn` có phản hồi ngay cả khi đang ở chế độ `Đang mở`; export `VM.components.header.getViewContext()`.
  - `assets/js/components/sticky-nav.js`: đọc `VM.components.header.getViewContext()` (có fallback về `VM.data.EVENT_CITIES`) để hiển thị đúng năm chặng đang chọn (`ĐÀ NẴNG 2027`, `HUẾ 2025`...), đổi CTA `Đăng ký vé 2027` / `Kết quả 2025` và bỏ nhãn cứng `Kết quả 2025`.
  - Biên dịch lại `assets/css/tailwind.css` qua `npm run build`.
- Kiểm tra: `npm run build` thành công (`1038ms`). `npm run lint` đạt `Syntax OK (49 JS files checked)`. Audit & smoke test tự động xác nhận: `usedVmClasses: 41, missingCls: []`, `iconsUsed: 11, missingIcons: []`, `missingHooks: []`, `openCities: 9`, `danangCount: 1` (không trùng nút Đà Nẵng), `hcm27: true`, `hue27: true`, `danangMultiBar: true`, `ctx2027Year: 2027, hasReg2027: true` (`/danang/register?season=2027`), `ctx2025Year: 2025, ctx2025Archive: true, hasArchiveBanner2025: true, hasBackBtn: true, hasRes2025: true`. (Ghi nhận duy nhất `border-2` sẵn có ở chấm online avatar cũ.) HTTP `200` trên `/`, `/cart`, `/register`, `/nhatrang`, `/assets/css/tailwind.css`. Chưa kiểm thử trực quan trên trình duyệt thực tế và workspace FE không có `.git` repo.
- Bàn giao: Người dùng mở `/` thử dropdown `Đang mở 26–27 ▾`, bấm `ĐÀ NẴNG` để thử thanh chuyển `2027 · Mở bán` / `2026 · Sắp chạy` / `2025` / `2024`, bấm `HCM '27`, chuyển sang `Mùa 2025`/`Mùa 2024`, cuộn xuống xem Sticky Nav và thử nút `Giao mùa 26/27` ở thanh trên cùng.
- Rule đa mùa & giao mùa cần DEV xử lý khi tích hợp thật:
  1. **Mô hình dữ liệu theo từng chặng (`thành phố + năm`):** không dùng duy nhất cờ `isCompleted`. Mỗi bản ghi cần tối thiểu `{ id, name, year, date: 'DD/MM/YYYY', status }` với `status` theo **từng chặng**: `'selling'` (đang mở bán) | `'upcoming'` (chưa mở bán / sắp diễn ra) | `'live'` (đang chuẩn bị Expo / đang diễn ra) | `'completed'` (đã kết thúc).
  2. **Nhãn năm trên dropdown tự suy từ trạng thái thực tế của các chặng trong năm đó:**
     - Chế độ mặc định là **`Đang mở`** (gom mọi chặng chưa `completed`, xếp tăng dần theo ngày thi đấu).
     - Tất cả chặng `completed` → nhãn **`Lưu trữ`**, xếp vào nhóm *Các mùa đã qua* (vd `2025`, `2024`, và `2026` khi chạy xong hết).
     - Có chặng `live`, hoặc trộn cả `completed` với `selling`/`upcoming` → nhãn **`Đang diễn ra`** (vd `2027` khi vừa có chặng đã/đang diễn ra vừa có chặng mở bán vé).
     - Chỉ có `selling`/`upcoming` (chưa chặng nào chạy) → nhãn **`Mở bán sớm`** (như `2027` giai đoạn giao mùa cuối `2026`).
  3. **Thanh chặng ngang & chống trùng tên thành phố:**
     - Trong chế độ `Đang mở`, **mỗi thành phố chỉ xuất hiện 1 lần** (ưu tiên chặng chưa `completed` gần ngày chạy nhất). Nếu cùng thành phố có ≥ 2 mùa chưa kết thúc (vd Đà Nẵng `2026` & `2027`), đánh dấu `26/27` và hiển thị thanh chuyển mùa con phía dưới để chọn đúng năm.
     - Chặng thuộc năm khác năm hiện hành ở chế độ `Đang mở` phải gắn hậu tố năm (`'27`) và ghi đủ `DD/MM/YYYY`; khi đã lọc riêng 1 năm (vd `Mùa 2027`) thì bỏ hậu tố `'27`.
     - Phân biệt trạng thái trực tiếp trên nút chặng: **`selling`** (chấm/nhấn xanh lá — mở bán vé), **`live`** (chấm đỏ/cam — Expo / đang diễn ra), **`completed`** (tự thu gọn vào nút **`Đã kết thúc (N)`** bên phải, bấm vào vẫn xem lại được).
  4. **Đồng bộ CTA, sub-nav, banner & chống mua nhầm vé:**
     - Không ghi cứng năm `2026`/`2025`; sub-nav, banner và sticky nav lấy theo `year` và `status` của đúng chặng đang xem (`completed` → banner lưu trữ + `Kết quả [YYYY]` + `Về mùa đang mở bán`, ẩn nút mua vé; `live` → `Nhận Racekit` / `Tra cứu BIB [YYYY]`, không hiện nút mua vé; `selling` → `Bảng giá vé [YYYY]` / `Đăng ký vé [YYYY]`).
     - Giữ URL gọn cho mùa mặc định (`/:city`, `/:city/register`); với mùa cũ hoặc mùa sau truyền `?season=YYYY` (hoặc route `/:city/:year`) và **bắt buộc mang năm thi đấu xuyên suốt từ Trang chủ → `/register` → `/cart`**.
  5. **Dọn dữ liệu demo cục bộ:** khi DEV nối dữ liệu thật (`events.data.js` / `VM.services.api.*`) và đồng bộ `state.js`, xóa `DEMO_EDITIONS_2027`, `DEMO_ARCHIVE_EDITIONS` và cờ xem thử `isOverlapDemo` trong `assets/js/components/header.js`.

### 2026-12-29 | FE | Thử nghiệm hiển thị Quy tắc điều lệ tự tách mục lục & popup Accordion từ 1 bài HTML duy nhất

- Trạng thái: Chờ kiểm tra
- Mục tiêu và phạm vi: Thử nghiệm ngay tại tab `Quy tắc điều lệ` trong `assets/js/components/race-info.js` theo luồng giảm thao tác cho biên tập viên: chỉ dán 1 bài HTML duy nhất có tiêu đề `<h2>` → giao diện tự trích mục lục bấm nhanh trên trang chủ và tự gom từng chương thành Accordion có ô tìm kiếm không dấu + nút `Mở tất cả` / `Thu gọn` + `In / Lưu PDF` trong popup đọc chuẩn Light-First.
- Phạm vi sửa: `assets/js/components/race-info.js`, biên dịch lại `assets/css/tailwind.css`.
- Giữ nguyên: Toàn bộ các tab khác (`schedule`, `bib`, `registration-flow`, `operations`), API `VM.services.api.timeline.getSchedule()`, `assets/js/data/*.data.js`, `assets/js/services/**`, `assets/js/core/*` và các tệp quản trị dự án.
- Ngoại lệ: Không có.
- Thay đổi thực tế:
  - `assets/js/components/race-info.js`: thêm biến mẫu `RULES_RAW_HTML` (mô phỏng 1 bài Word/Docs duy nhất gồm 6 chương dùng thẻ `<h2>`), bộ tách tự động `parseSectionsFromHtml()` bằng jQuery (loại bỏ `<script>/<style>/<iframe>`), khung mục lục bấm nhanh 2 cột gọn gàng ngay trong tab `Quy tắc điều lệ` trên trang chủ (kèm nút `Xem toàn văn điều lệ` & `In / Lưu PDF`), và popup đọc toàn văn `#vm-modal-rules` chuẩn Light-First với Accordion tự động, ô tìm nhanh không dấu (không mất focus nhờ cập nhật `data-slot="rules-modal-body"`), nút `Mở tất cả`/`Thu gọn tất cả` và in/lưu PDF qua `window.print()`.
  - Biên dịch lại `assets/css/tailwind.css` qua `npm run build`.
- Kiểm tra: `npm run build` thành công (`1296ms`). `npm run lint` đạt `Syntax OK (49 JS files checked)`. Audit xác nhận `USED VM CLASSES: 35 MISSING: []`, `ICONS USED: 7 MISSING ICONS: []` (đã xác nhận `'file-text'` có trong `assets/js/core/icons.js`). HTTP `/ -> 200`. Chưa kiểm thử trực quan trên trình duyệt thực tế và workspace FE không có `.git` repo.
- Bàn giao: Người dùng mở Trang chủ → mục `Thông tin cuộc đua` → tab `Quy tắc điều lệ` → bấm thử từng mục lục nhanh, nút `Xem toàn văn điều lệ`, gõ từ khóa tìm kiếm (ví dụ `tuổi`, `COT`, `chuyển nhượng`) và `In / Lưu PDF`; rà soát `assets/js/components/race-info.js`, `assets/css/tailwind.css`, `HANDOVER.md` trước khi đồng bộ GitHub.

### 2026-12-29 | FE | Tối ưu trang Giỏ hàng cho đơn nhiều BIB (2 tab, dòng gọn, accordion, tìm & lọc)

- Trạng thái: Chờ kiểm tra
- Mục tiêu và phạm vi: Giải quyết tình trạng có 15–20 BIB khiến mục **BIB chưa thanh toán** bị đẩy xuống quá sâu trên `/cart`. Áp dụng phương án 1 đã duyệt: tách 2 tab (`Chờ thanh toán` mặc định / `Đã đăng ký`), chuyển danh sách BIB đã đăng ký sang bảng/dòng gọn có tìm kiếm theo tên/BIB, lọc cự ly và Xem thêm/Thu gọn (mặc định 5 dòng); thu gọn bảng phân rã phụ kiện của BIB chưa thanh toán thành accordion (mặc định mở nếu chỉ có 1 BIB, thu gọn khi >= 2 BIB) kèm tìm/lọc và Xem thêm/Thu gọn (mặc định 8 dòng).
- Phạm vi sửa: `assets/js/pages/cart.js`, `assets/js/components/cart/registered-bibs.js`, `assets/js/components/cart/unpaid-bibs.js`, biên dịch lại `assets/css/tailwind.css`.
- Giữ nguyên: `computeTotals`, `calcBibTotal`, logic voucher/checkout/API trong `cart.js`, `cart-summary.js`, `cart-items.js`, `cart-modals.js`, mọi `id`, `data-action` cũ (`open-add-bib`, `view-qr-bib`, `remove-unpaid-bib`, `remove-cart-item`, `qty-cart-item`, `set-pm`, `confirm-checkout`), `assets/js/services/**`, `assets/js/data/*.data.js`, `assets/js/core/*`.
- Ngoại lệ: Bổ sung state hiển thị thuần giao diện (`activeTab`, tìm/lọc, mở/thu gọn, xem thêm) trong `assets/js/pages/cart.js` theo yêu cầu người dùng.
- Thay đổi thực tế:
  - `assets/js/pages/cart.js`: bổ sung thanh chuyển 2 tab segmented (`Chờ thanh toán` mặc định / `Đã đăng ký`) ngay đầu cột trái (cột `Tổng kết thanh toán` giữ sticky bên phải), cho phép bấm chuyển tab từ cả số đếm trên thanh dính trắng trên cùng; tự chuyển sang tab `Đã đăng ký` sau khi thanh toán sạch đơn; lọc/tìm theo thời gian thực không mất focus ô input qua `data-slot="reg-list"` / `data-slot="unpaid-list"`.
  - `assets/js/components/cart/registered-bibs.js`: đổi card cao thành danh sách dòng bảng gọn 1 hàng (`#BIB | Cự ly & VĐV & size | Đã thanh toán | QR`), thêm hàm `renderList`, thanh tìm nhanh không dấu (`#vm-cart-reg-search`), lọc cự ly và phân trang mặc định 5 dòng kèm nút `Xem thêm X BIB` / `Thu gọn danh sách`.
  - `assets/js/components/cart/unpaid-bibs.js`: giữ nguyên `calcBibTotal`; thêm hàm `renderList`, đổi mỗi BIB chờ thanh toán thành dòng gọn có nút `Chi tiết ▾` / `Thu gọn ▴` (mặc định mở chi tiết khi đơn chỉ có 1 BIB, thu gọn khi có từ 2 BIB trở lên), kèm thanh tìm/lọc cự ly (khi > 2 BIB) và giới hạn mặc định 8 dòng kèm nút `Xem thêm` / `Thu gọn`.
  - Biên dịch lại `assets/css/tailwind.css` qua `npm run build`.
- Kiểm tra: `npm run build` thành công (`1682ms`). `npm run lint` đạt `Syntax OK (49 JS files checked)`. Audit xác nhận: `USED VM CLASSES: 36 MISSING: []`, `MISSING HOOKS: []`. Smoke test mô phỏng 20 BIB đã đăng ký + 18 BIB chờ thanh toán xác nhận: `regDefault: 5`, `regAll: 20`, `unpDefault: 8`, `unpCollapsedBreakdowns: 0`, `unpSingleAutoExpanded: 1`. HTTP `/cart -> 200`. Chưa kiểm thử trực quan trên trình duyệt thực tế và workspace FE không có `.git` repo.
- Bàn giao: Người dùng mở `/cart` kiểm tra chuyển 2 tab, thử mở/thu gọn chi tiết BIB chờ thanh toán, tìm kiếm/lọc và mở popup QR trên cả desktop và mobile; rà soát thủ công danh sách tệp (`assets/js/pages/cart.js`, `assets/js/components/cart/{registered-bibs,unpaid-bibs}.js`, `assets/css/tailwind.css`, `HANDOVER.md`) trước khi đồng bộ GitHub.

### 2026-12-29 | FE | Đồng bộ màu logo nền sáng sang màu nút chính `#9F1239`

- Trạng thái: Chờ kiểm tra
- Mục tiêu và phạm vi: Theo lựa chọn của người dùng (giữ màu nút bấm `--vm-brand` `#9F1239` làm chuẩn), đồng bộ toàn bộ logo và icon VnExpress Marathon trên nền sáng từ `#9F224E` sang `#9F1239`; giữ nguyên `#E11D48` cho icon trên nền tối Navy (`Header`, `Sticky Nav`, `Footer`) để đảm bảo độ tương phản.
- Giữ nguyên: Màu `--vm-brand` (`#9F1239`), logo nền tối `logo-vm-full-dark.svg`, hình học SVG, mọi logic/route/API và tài liệu phân quyền.
- Thay đổi thực tế: `assets/js/components/sponsor-logo.js` (`brandIcon`, `brandLogo` nhánh `theme: 'light'`), `assets/js/components/prep-checkin.js` (fallback SVG trong `renderCompactBrand`), `assets/images/logo-vm-icon.svg` (1 path), `assets/images/logo-vm-full-light.svg` (18 path) và dòng mô tả tương ứng trong `DESIGN_SYSTEM.md`.
- Kiểm tra: `npm run lint` đạt `Syntax OK (49 JS files checked)`. Không còn `#9F224E` nào ngoài lịch sử cũ trong `HANDOVER.md`. Không cần build lại Tailwind vì chỉ đổi giá trị hex SVG/JS/doc. Chưa kiểm thử trực quan trên trình duyệt thực tế và workspace FE không có `.git` repo.
- Bàn giao: Người dùng mở xem lại logo trên nền sáng (banner Giỏ hàng, Đăng ký, popup Đăng nhập/Chứng nhận/Đăng ký nhanh, phiếu Racekit trên Trang chủ) để xác nhận khớp màu với nút bấm chính `#9F1239`, và rà soát danh sách tệp trong mục này trước khi đồng bộ GitHub.

### 2026-12-29 | FE | Thiết kế lại toàn bộ popup dùng chung và toast từ wireframe sang chuẩn Light-First

- Trạng thái: Chờ kiểm tra
- Mục tiêu và phạm vi: Chuyển toàn bộ 5 popup dùng chung trong `assets/js/components/modals/` (`auth-modal.js`, `register-modal.js`, `result-modal.js`, `photo-modal.js`, `article-modal.js`) và thông báo nổi `assets/js/components/toast.js` từ bản wireframe cũ (`bg-zinc-*`, `border-2`, `//`, `wireframePlaceholder`, `font-mono` tràn lan, ảnh ngoài Unsplash) sang quy chuẩn Light-First Editorial Athletic trong `DESIGN_SYSTEM.md`; biên dịch lại `assets/css/tailwind.css`.
- Giữ nguyên: Toàn bộ `id`, selector class, `data-*`, event handler, hàm tính giá `calcPrice`, API `VM.services.api.*`, `VM.store.*`, `VM.modals.*`, `VM.components.toast`, `VM.utils.escapeHtml`, `assets/js/data/*.data.js`, `assets/js/services/**`, `assets/js/core/*`, `server.js`, `package.json`, `package-lock.json` và các tài liệu quy trình/phân quyền.
- Ngoại lệ: Không có.
- Thay đổi thực tế:
  - `assets/js/components/modals/auth-modal.js`: giao diện sáng nền trắng, viền hairline `border-vm-line-subtle`, lớp phủ dịu `bg-slate-900/45 backdrop-blur-xs`, header gắn `brandIcon({ theme: 'light' })`, tab phân đoạn sáng, nút chính Crimson, tài khoản mẫu và thẻ hồ sơ VĐV (BIB, cự ly, mã QR check-in) chuẩn Editorial Athletic; bỏ `bg-zinc-*`, `//`, icon trang trí `sparkles` và URL Unsplash mặc định (dùng `assets/images/avatar-male-1.jpg`).
  - `assets/js/components/modals/register-modal.js`: popup đăng ký nhanh sáng, nút chọn hình thức/cự ly nhấn soft-crimson, ô tạm tính nền `bg-vm-subtle`, nút chính Crimson và nút `Thêm giỏ` outline, màn hình giữ chỗ thành công sạch sẽ kèm nút mở Giỏ hàng; giữ nguyên `calcPrice` và API.
  - `assets/js/components/modals/result-modal.js`: popup giấy chứng nhận điện tử trang nhã (`border-t-[3px] border-t-vm-brand`, `brandIcon({ theme: 'light' })`, bỏ watermark chìm `opacity-5` và `border-2 border-dashed`), ô Chip Time / Pace TB / Thứ hạng và mốc split căn thẳng `font-mono vm-tabular`.
  - `assets/js/components/modals/photo-modal.js`: thay toàn bộ `wireframePlaceholder` bằng 8 ảnh thật nội bộ `assets/images/*.jpg`, header/toolbar sáng, banner tải ZIP xanh dịu `bg-vm-success-bg`, giữ nguyên lọc BIB và tải ảnh lẻ/ZIP.
  - `assets/js/components/modals/article-modal.js`: bỏ `// WIREFRAME ARTICLE` và `PRESS PHOTO WIREFRAME`, chuyển sang trình đọc bài viết Editorial sáng kèm ảnh báo chí nội bộ `assets/images/news-*.jpg` và thanh chân trang `Lưu`/`Chia sẻ`.
  - `assets/js/components/toast.js`: thay hộp đen `bg-zinc-950 border-2` bằng thông báo nổi nền trắng nhấn `border-t-2 border-t-vm-success`, bóng nổi `shadow-vm-raised` và icon xác nhận xanh dịu.
  - Biên dịch lại `assets/css/tailwind.css` qua `npm run build`.
- Kiểm tra: `npm run build` thành công (`1035ms`). `npm run lint` đạt `Syntax OK (49 JS files checked)`. Audit tự động xác nhận: `TOTAL VM UTILITY CLASSES: 44`, `MISSING VM UTILITY CLASSES: []`, `MISSING HOOKS/EXPORTS: []`, `IMAGES USED: 9 MISSING IMAGES: []`. Grep xác nhận **0** class wireframe cũ (`bg-zinc-*`, `border-zinc-*`, `text-zinc-*`, `bg-black/*`, `border-2`, `border-l-4`, `animate-pulse`, `rounded-lg`, `rounded-xl`, `WIREFRAME`, `wireframePlaceholder`, `rounded` rời) trên cả `modals/*`, `toast.js`, `cart/cart-modals.js` và `register/reg-modals.js`. HTTP trả về `/` -> `200`, `/cart` -> `200`, `/register` -> `200`, `/nhatrang/register` -> `200`, `/assets/css/tailwind.css` -> `200`. Chưa kiểm thử trực quan trên trình duyệt thực tế và workspace FE không có `.git` repo.
- Ghi chú ngoài phạm vi cho DEV: `assets/js/data/runners.data.js` (dòng 130–184) vẫn dùng URL ảnh ngoài `images.unsplash.com` cho `MOCK_USER_PROFILES`/`AVATAR_OPTIONS`; `assets/js/components/photo-gallery.js` (dòng 89) và `leaderboard.js` (dòng 166) có sẵn class cũ `bg-vm-success-soft` / `bg-vm-danger-soft`.
- Bàn giao: Người dùng mở lần lượt các popup (Đăng nhập/Tài khoản, Đăng ký nhanh từ bảng giá, Chứng nhận kết quả BXH, Album ảnh, Bài viết tin tức, cùng các popup giỏ hàng/đăng ký và thông báo Toast) để kiểm tra trực quan; rà soát thủ công danh sách tệp thay đổi (`assets/js/components/modals/*.js`, `assets/js/components/toast.js`, `assets/css/tailwind.css`, `HANDOVER.md`) trước khi đồng bộ GitHub.

### 2026-12-29 | FE | Tinh chỉnh quy chuẩn DESIGN_SYSTEM.md (Light-First, tiết chế Navy) và đồng bộ lại /cart, /register

- Trạng thái: Chờ kiểm tra
- Mục tiêu và phạm vi: Khắc phục tình trạng giao diện còn cục mịch do lạm dụng mảng Navy đặc (`#0B192C`) xếp chồng trên nền trắng, chữ in hoa nén dày, dấu `·` rớt dòng và lệch ngày thi đấu trên `/cart`. Cập nhật `DESIGN_SYSTEM.md` với quy chuẩn mới về ngân sách màu tối (Dark Anchor Budget), ưu tiên header/nền/bảng sáng với viền hairline `1px` tinh tế (`border-vm-line-subtle`), sau đó đồng bộ lại toàn bộ `assets/js/components/cart/*.js`, phần trình bày của `assets/js/pages/cart.js`, `assets/js/components/register/*.js` (trừ `reg-state.js`), `assets/js/pages/register.js` (nếu cần căn khung), và rà nhẹ các thanh header Navy thừa trên trang chủ (`race-info.js`, `prep-checkin.js`, `ticket-pricing.js`), rồi build lại `assets/css/tailwind.css`.
- Giữ nguyên: Header & Footer toàn cục, `assets/js/components/register/reg-state.js`, `computeTotals`, `calcBibTotal`, toàn bộ logic/API/event handler/state/route/`id`/`data-*`, `assets/js/services/**`, `assets/js/data/*.data.js`, `assets/js/core/*`, `server.js`, `package.json`, `package-lock.json` và các tài liệu phân quyền/quy trình.
- Ngoại lệ: Chỉnh tối thiểu lớp trình bày (nền sáng, viền hairline, ngày thi đấu `23/08/2026` khớp dữ liệu gốc, container `max-w-[1440px]`) trong `assets/js/pages/cart.js` và `assets/js/pages/register.js` theo `OWNERSHIP.md`.
- Thay đổi thực tế:
  - `DESIGN_SYSTEM.md`: bổ sung quy chuẩn **Dark Anchor Budget (Light-First)**, cho phép viền hairline `1px` `border-vm-line-subtle` trên trang giao dịch/bảng dữ liệu, quy tắc chống dấu `·` rớt dòng (anti-dangling-middot), tiết chế `font-display` in hoa cho nội dung tiếng Việt dài, giới hạn `max-w-[1440px]` cho trang giao dịch (`cart.html`, `register.html`) và chuẩn phân cấp nút phụ viền mảnh / tonal sáng.
  - Trang Giỏ hàng (`assets/js/pages/cart.js`, `assets/js/components/cart/{registered-bibs,unpaid-bibs,cart-items,cart-summary,cart-modals}.js`): thanh phụ dính trắng mờ (`bg-vm-surface/95 backdrop-blur-md border-b border-vm-line-subtle`) hiển thị số lượng BIB đã xác nhận/chờ thanh toán; banner sáng dùng `brandIcon({ theme: 'light' })` và sửa ngày thi đấu Nha Trang từ `12/12/2026` sang `23/08/2026`; container `max-w-[1440px]`; toàn bộ card, header, ô mã `#42089`, bảng phân rã, tổng tiền `Tổng phải trả` và modal chuyển sang nền sáng với viền hairline; bỏ hết dấu `·` rớt dòng và vàng chói `amber-300`; giữ nguyên `computeTotals`, `calcBibTotal` và toàn bộ nút/hành động.
  - Trang Đăng ký (`assets/js/pages/register.js`, `assets/js/components/register/{step-header,step1-distance,step2-runner,step3-addons,step4-checkout,step5-confirmation,reg-modals}.js`): container `max-w-[1440px]`; thanh phụ dính, thẻ giải, stepper, bảng chiết khấu nhóm, thẻ xem trước BIB (`brandIcon({ theme: 'light' })`), bảng size, thẻ khách sạn, ô tổng tiền, vé e-BIB xác nhận và 3 modal (PIN nhóm, OTP FPT, Leader Console) đều chuyển sang nền sáng/tonal nhấn Crimson tinh tế; đổi `border-amber-300` trong modal hộp thư OTP FPT sang token `border-vm-warning-border`.
  - Trang chủ (`assets/js/components/{race-info,prep-checkin,ticket-pricing}.js`): làm nhẹ 3 mảng header/badge Navy đặc thành nền sáng có viền hairline; đổi `renderCompactBrand()` trong `prep-checkin.js` sang `brandLogo({ theme: 'light' })` (fallback `#9F224E`) để khớp nền sáng; sửa 2 token badge không tồn tại trong `race-info.js` (`bg-vm-warning-soft`/`bg-vm-success-soft` → `bg-vm-warning-bg text-vm-warning-text` và `bg-vm-success-bg text-vm-success-text`).
  - Biên dịch lại `assets/css/tailwind.css` qua `npm run build`.
- Kiểm tra: `npm run build` thành công (`1038ms`). `npm run lint` đạt `Syntax OK (49 JS files checked)`. Audit tự động xác nhận: `TOTAL VM UTILITY CLASSES: 80`, `MISSING VM UTILITY CLASSES: []`, `LEGACY HITS: []`, `DATE 12/12/2026 HITS: []`, `CART BOUND ACTIONS: 7 MISSING: []`, `REG ACTION CASES: 54 MISSING: []`, `MISSING REQUIRED FILES: []`. HTTP trả về `/` -> `200`, `/cart` -> `200`, `/register` -> `200`, `/nhatrang/register` -> `200`, `/assets/css/tailwind.css` -> `200`. Ghi chú ngoài phạm vi: `leaderboard.js` vẫn có sẵn class `bg-vm-danger-soft` cũ chưa sửa. Chưa kiểm thử trực quan trên trình duyệt thực tế (desktop 1366/1440/1920px, mobile 390px) và workspace FE không có `.git` repo.
- Bàn giao: Người dùng mở trực tiếp `/cart`, `/register` (kèm `/nhatrang/register`) và `/` để kiểm tra độ dịu mắt, cân đối tỷ lệ sáng-tối, ngày `23/08/2026`, logo trên phiếu Racekit ở trang chủ, các modal và thao tác thanh toán/đăng ký; rà soát thủ công danh sách tệp thay đổi (`DESIGN_SYSTEM.md`, `assets/js/pages/{cart,register}.js`, `assets/js/components/cart/*.js`, `assets/js/components/register/*.js` trừ `reg-state.js`, `assets/js/components/{race-info,prep-checkin,ticket-pricing}.js`, `assets/css/tailwind.css`, `HANDOVER.md`) trước khi đồng bộ GitHub.

### 2026-12-29 | FE | Áp dụng Design System "Editorial Athletic — Sharp & Borderless" lên trang Giỏ hàng

- Trạng thái: Chờ kiểm tra
- Mục tiêu và phạm vi: Áp dụng bộ quy chuẩn `DESIGN_SYSTEM.md` (**Editorial Athletic — Sharp & Borderless**) lên giao diện trang Giỏ hàng (`/cart`, `cart.html`) đồng bộ với trang chủ và trang đăng ký BIB. Phạm vi sửa: `assets/js/components/cart/registered-bibs.js`, `assets/js/components/cart/unpaid-bibs.js`, `assets/js/components/cart/cart-items.js`, `assets/js/components/cart/cart-summary.js`, `assets/js/components/cart/cart-modals.js`, chỉnh tối thiểu phần trình bày giao diện trong `assets/js/pages/cart.js` (`renderTopBar`, `banner`, `rulesNotice`, lớp nền wrapper), và biên dịch lại `assets/css/tailwind.css` qua `npm run build`.
- Giữ nguyên: `computeTotals` và `calcBibTotal`, toàn bộ logic voucher/thanh toán/event handler/state/API trong `assets/js/pages/cart.js` (`pageState`, `getTotals`, `handleApplyVoucher`, `handleCheckout`, `bindEvents`, `applyWireframeGrid`, `init`), `cart.html`, Header/Footer dùng chung, mọi `id` (`#vm-cart-root`, `#vm-voucher-form`, `#vm-voucher-input`, `#vm-modal-cart`), thuộc tính `data-action`/`data-*`, `VM.utils.escapeHtml`, `assets/js/services/**`, `assets/js/data/*.data.js`, `assets/js/core/*`, `server.js`, `package.json`, `package-lock.json` và toàn bộ tài liệu quy chuẩn.
- Ngoại lệ: Chỉnh tối thiểu lớp trình bày (màu sắc, chữ, bo góc, bỏ viền mảnh wireframe) trong `renderTopBar`, `banner`, `rulesNotice` và wrapper của `assets/js/pages/cart.js` theo `OWNERSHIP.md`, giữ nguyên toàn bộ logic, dữ liệu, route và sự kiện.
- Thay đổi thực tế:
  - `assets/js/pages/cart.js`: thanh trên dính `bg-vm-navy/95 backdrop-blur-md shadow-vm-raised` (bỏ `// VNEXPRESS MARATHON`, giữ nút quay lại & tổng tiền `font-mono vm-tabular`), banner Deep Navy nhấn `border-t-[3px] border-t-vm-brand` dùng icon SVG chính thức (`VM.components.brandIcon`), khối lưu ý nhận Race-kit borderless tonal (`bg-vm-surface` + icon `bg-vm-info-bg text-vm-info-text`), wrapper `bg-vm-canvas` và sticky column `lg:top-20`.
  - `assets/js/components/cart/registered-bibs.js`: thẻ BIB đã đăng ký dạng tonal `bg-vm-subtle` nhấn `border-t-[3px]` theo cự ly, khối số BIB Navy, thông báo đã thanh toán `bg-vm-success-bg text-vm-success-text`, nút `QR Check-in` giữ `data-action="view-qr-bib"`.
  - `assets/js/components/cart/unpaid-bibs.js`: giữ nguyên `calcBibTotal`; thẻ BIB chờ thanh toán tonal nhấn `border-t-[3px]` theo cự ly, metadata ngăn cách bằng `&middot;` không pill rác, thẻ giữ chỗ `bg-vm-warning-bg text-vm-warning-text`, bảng chi tiết quyền lợi nền `bg-vm-surface` xen kẽ hàng `odd:bg-vm-subtle`, nút hủy `data-action="remove-unpaid-bib"`.
  - `assets/js/components/cart/cart-items.js`: thẻ dịch vụ/phụ kiện bổ sung tonal không viền, bộ đếm số lượng giữ viền chức năng `border-vm-line` (`data-action="qty-cart-item"`), giá `font-mono vm-tabular`, nút xóa `data-action="remove-cart-item"`.
  - `assets/js/components/cart/cart-summary.js`: giữ nguyên `computeTotals`; thẻ tổng kết dính `bg-vm-surface rounded-vm-lg`, thanh tổng phải trả Deep Navy, ô mã giảm giá (`#vm-voucher-form`, `#vm-voucher-input`) giữ viền chức năng `border-vm-line focus:border-vm-brand`, 3 nút phương thức thanh toán tonal (`ring-2 ring-vm-brand` khi chọn), khung VietQR viền nét đứt, nút thanh toán chính Crimson (`data-action="confirm-checkout"`), khối bảo đảm BTC riêng biệt.
  - `assets/js/components/cart/cart-modals.js`: giữ nguyên `ensureRoot`, `close`, `openQrBib`, `openPaymentSuccess` và `.vmCartModal`; lớp phủ `bg-vm-navy/75 backdrop-blur-xs`, modal thẻ QR check-in có header Deep Navy kèm `brandIcon`, modal thanh toán thành công nhấn `border-t-[3px] border-t-vm-success` kèm biên lai nét đứt.
  - Sửa tên 5 token màu sai hậu tố sang đúng `tailwind.config.js` (`vm-ink-subtle`, `vm-success-text`, `vm-warning-text`, `vm-danger-text`, `vm-info-text`, `border-t-vm-success`) và biên dịch lại `assets/css/tailwind.css` qua `npm run build`.
- Kiểm tra: `npm run build` thành công (`1563ms`). `npm run lint` đạt `Syntax OK (49 JS files checked)`. Kiểm tra tự động xác nhận: `MISSING ACTIONS: []`, `MISSING IDS: []`, `MISSING ATTRS/EXPORTS: []`, `LEGACY HITS: NONE`, `MISSING REQUIRED FILES: []`, `TOTAL VM UTILITY CLASSES USED: 41`, `MISSING VM CLASSES IN tailwind.css: []`. `vm-tabular` đã có trong `assets/css/custom.css`. HTTP trả về `/` -> `200`, `/cart` -> `200`, `/register` -> `200`, `/nhatrang/register` -> `200`, `/assets/css/tailwind.css` -> `200`. Chưa kiểm thử trực quan trên trình duyệt thực tế (desktop 1440/1920px, mobile 390px) và workspace FE không có Git repo.
- Bàn giao: Người dùng mở `/cart` kiểm tra trực quan các mục (BIB đã đăng ký + modal QR, BIB chờ thanh toán + bảng chi tiết, phụ kiện bổ sung, áp mã `VM2026`, đổi phương thức thanh toán, thanh toán thành công) trên desktop và mobile; rà soát thủ công danh sách tệp thay đổi (`assets/js/components/cart/*.js`, `assets/js/pages/cart.js`, `assets/css/tailwind.css`, `HANDOVER.md`) trước khi đồng bộ GitHub.

### 2026-12-28 | FE | Áp dụng Design System "Editorial Athletic — Sharp & Borderless" lên trang đăng ký BIB

- Trạng thái: Chờ kiểm tra
- Mục tiêu và phạm vi: Áp dụng toàn diện bộ quy chuẩn `DESIGN_SYSTEM.md` (**Editorial Athletic — Sharp & Borderless**) lên giao diện trang đăng ký BIB gồm: vỏ nền trong `assets/js/pages/register.js` (chỉnh tối thiểu 2 class trình bày), `assets/js/components/register/step-header.js`, `step1-distance.js`, `step2-runner.js`, `step3-addons.js`, `step4-checkout.js`, `step5-confirmation.js`, `reg-modals.js`; bổ sung 3 biến kênh RGB (`surface`, `muted`, `warning-bg`) trong `assets/css/custom.css` và `tailwind.config.js` để hỗ trợ đầy đủ opacity modifier Tailwind v3; biên dịch lại `assets/css/tailwind.css` qua `npm run build`.
- Giữ nguyên: `assets/js/components/register/reg-state.js` (chỉ đọc), `assets/js/services/**`, `assets/js/data/*.data.js`, `assets/js/core/*`, `register.html` (cấu trúc khung & thứ tự nạp script), Header/Footer dùng chung, mọi `id`, thuộc tính `data-reg-*`, `data-*`, khóa `localStorage`, logic tính giá/validation/API, `server.js`, `package.json`, `package-lock.json` và toàn bộ tài liệu quy chuẩn.
- Ngoại lệ: Chỉnh đúng 2 class trình bày nền/placeholder trong `assets/js/pages/register.js` (`bg-zinc-100` → `bg-vm-canvas`, `pt-6` → `pt-6 sm:pt-8`, `text-zinc-300` → `text-slate-300`) để đồng bộ nền tonal toàn trang, không đổi logic/route/sự kiện.
- Thay đổi thực tế:
  - `assets/js/components/register/step-header.js`: thanh phụ dính `bg-vm-navy/95 backdrop-blur-md shadow-vm-raised` (giữ chọn giải, điền mẫu, bật/tắt Spec, giỏ hàng), banner giải Deep Navy + tiến độ mở bán + stepper 4 bước sắc cạnh, bỏ `FORM WIREFRAME //`, bỏ chấm `animate-pulse`, panel ghi chú kỹ thuật & thông báo đã lưu giỏ chuẩn Deep Navy.
  - `assets/js/components/register/step1-distance.js`: 5 thẻ đối tượng tonal (`border-t-[3px]` khi active), bảng chiết khấu nhóm tonal (header Navy, hàng xen kẽ), banner Leader Console nền Navy, tab tìm/tạo nhóm dạng segmented, panel xác thực FPT/OTP và B2B chuẩn semantic, 4 thẻ cự ly `border-t-[3px]` đồng bộ bảng giá trang chủ và khối Kun Kids 1KM.
  - `assets/js/components/register/step2-runner.js`: thẻ xem trước BIB dùng icon SVG chính thức (`VM.components.brandIcon`), mã vạch SVG, màu nhấn theo cự ly; form VĐV người lớn & Kun Kids dùng nền `bg-vm-surface` + input giữ viền chức năng `border-vm-line focus:border-vm-brand`; bảng size tonal; khối liên hệ khẩn cấp nhấn `border-t-[3px]` crimson.
  - `assets/js/components/register/step3-addons.js`: 3 chế độ chọn BIB (`random`/`favorite`/`vip`) dạng tonal + `ring-2 ring-vm-brand` khi active, thẻ khách sạn đối tác, bộ đếm vé Shuttle Bus, lưới vật phẩm lưu niệm và gói quyền lợi Kun Marathon 0 VNĐ.
  - `assets/js/components/register/step4-checkout.js`: khu vực cam kết sức khỏe & điều khoản cuộn, hóa đơn GTGT điện tử và voucher 2 cột, bảng tóm tắt tiền căn cột `font-mono vm-tabular` kèm thanh tổng tiền Deep Navy, phương thức thanh toán tập trung tại Giỏ hàng và nút hành động giữ nguyên `data-reg-action="confirm-reservation"` cùng `s.isSubmitting`.
  - `assets/js/components/register/step5-confirmation.js`: banner xác nhận `border-t-[3px]` xanh lá kèm đồng hồ giữ chỗ `#vm-hold-timer` `font-mono vm-tabular`; thẻ vé điện tử e-BIB Deep Navy sắc nét dùng logo SVG chính thức và nút sao chép mã.
  - `assets/js/components/register/reg-modals.js`: đồng bộ 3 modal (mã PIN nhóm kín, hộp thư OTP FPT, Leader Console với bảng thành viên tonal và thanh quyết toán tổng Deep Navy) trên lớp phủ `bg-vm-navy/75`–`80`.
  - `assets/js/pages/register.js`: chỉnh nền wrapper sang `bg-vm-canvas` và màu số BIB mờ sang `text-slate-300`.
  - `assets/css/custom.css` & `tailwind.config.js`: bổ sung biến kênh RGB `--vm-bg-surface-rgb`, `--vm-bg-muted-rgb`, `--vm-status-warning-bg-rgb` (giữ nguyên biến hex cũ để tương thích ngược) và biên dịch lại `assets/css/tailwind.css` qua `npm run build`.
- Kiểm tra: `npm run build` thành công (`1251ms`). `npm run lint` đạt `Syntax OK (49 JS files checked)`. Kiểm tra tự động xác nhận: `MISSING ACTIONS: []`, `MISSING IDS: []`, `MISSING CHECKS: []`, `MISSING FIELDS: []`, `MISSING REQUIRED FILES: []`; không còn class wireframe cũ (`bg-zinc-*`, `border-zinc-*`, `text-zinc-*`, `border-l-4`, `animate-pulse`, `animate-ping`, `rounded-lg`, `rounded-xl`). Toàn bộ 15 class opacity (`bg-vm-navy/95`, `bg-vm-muted/65`, `bg-vm-surface/80`, `bg-vm-warning-bg/60`, ...) đã sinh đầy đủ trong `assets/css/tailwind.css`. HTTP trả về `/` -> `200`, `/cart` -> `200`, `/register` -> `200`, `/nhatrang/register` -> `200`, `/assets/css/tailwind.css` -> `200`. Chưa kiểm thử trực quan trên trình duyệt thực tế (desktop 1440/1920px, mobile 390px) và workspace FE không có Git repo.
- Bàn giao: Người dùng mở `/register` (và `/nhatrang/register`) kiểm tra trực quan đủ 5 bước (bao gồm luồng Cá nhân, Nhóm/CLB + Leader Console, FPT OTP, B2B và Kun Kids 1KM) trên desktop và mobile; rà soát thủ công danh sách tệp thay đổi (`assets/js/components/register/*.js` trừ `reg-state.js`, `assets/js/pages/register.js`, `assets/css/custom.css`, `tailwind.config.js`, `assets/css/tailwind.css`, `HANDOVER.md`) trước khi đồng bộ GitHub.

### 2026-12-28 | FE | Cập nhật DESIGN_SYSTEM.md và design-system.html theo quy chuẩn Sharp & Borderless

- Trạng thái: Chờ kiểm tra
- Mục tiêu và phạm vi: Chốt toàn bộ quy tắc của giao diện mới được duyệt vào tài liệu hệ thống thiết kế `DESIGN_SYSTEM.md` và đồng bộ trang xem thử tương tác `assets/design-system.html` để áp dụng nhất quán cho các trang tiếp theo (`cart.html`, `register.html` và trang mới).
- Giữ nguyên: Toàn bộ giao diện trang chủ `index.html`, `cart.html`, `register.html`, `assets/css/custom.css`, `tailwind.config.js`, `assets/js/**`, `server.js`, `package.json`, `package-lock.json` và các tài liệu phân quyền/quy trình.
- Ngoại lệ: Không có. Không sửa tay `assets/css/tailwind.css` (chỉ build lại qua `npm run build`).
- Thay đổi thực tế:
  - `DESIGN_SYSTEM.md`: viết lại theo chuẩn **Editorial Athletic — Sharp & Borderless**, bổ sung quy tắc token kênh RGB cho độ mờ Tailwind v3, bảng màu trung tính tinh chỉnh (`#F2F4F7`, `#F7F8FA`, `#ECEFF3`, `#12243D`, `#E6E9EF`, `#CFD6E0`, `#FBCFD6`), bo góc sắc cạnh (`0/2/2/4px`), độ nổi phẳng (`--vm-shadow-card: none`), phân tách bằng khoảng trắng/lớp nền tonal thay viền mảnh (liệt kê rõ các ngoại lệ viền được phép), khung `max-w-[1840px]`, nhịp `py-14 lg:py-16`, thanh nhấn `border-t-[3px]` theo cự ly, bộ logo SVG chính thức, tỷ lệ logo đối tác/Herbalife, menu zero-shift, quy tắc ẩn `1KM` trang chủ và checklist áp dụng cho các trang sau.
  - `assets/design-system.html`: đồng bộ bảng màu, bo góc, độ nổi, header `bg-vm-navy/95 backdrop-blur-md`, khung `max-w-[1840px]`, thẻ cự ly `border-t-[3px]`, bảng tonal xen kẽ, gỡ bỏ viền mảnh và `shadow-xs` trên các nút lọc/thẻ tĩnh, sửa lỗi thiếu dấu `+` ở chuỗi dựng bảng HTML.
  - Biên dịch lại `assets/css/tailwind.css` qua `npm run build`.
- Kiểm tra: `npm run build` thành công (`1056ms`). `npm run lint` đạt `Syntax OK (49 JS files checked)`. Kiểm tra cú pháp JS inline trong `assets/design-system.html` đạt (`INLINE SCRIPT 0 OK`, tổng `1`). HTTP trả về `/` -> `200`, `/cart` -> `200`, `/register` -> `200`, `/assets/design-system.html` -> `200`. Chưa kiểm thử trực quan trên trình duyệt thực tế và workspace FE chưa có Git repo.
- Bàn giao: Người dùng mở `/assets/design-system.html` để xem lại bộ quy chuẩn mới trước khi áp dụng cho các trang kế tiếp; rà soát thủ công danh sách tệp thay đổi (`DESIGN_SYSTEM.md`, `assets/design-system.html`, `assets/css/tailwind.css`, `HANDOVER.md`) trước khi đồng bộ GitHub.

### 2026-12-28 | FE | Xóa bản light và tinh chỉnh giao diện chính (góc sắc cạnh, bỏ đường kẻ mảnh, phân tách bằng khoảng trắng)

- Trạng thái: Chờ kiểm tra
- Mục tiêu và phạm vi: Xóa tệp xem thử `assets/home-light.html`; tinh chỉnh lại bản thiết kế chính hiện tại (giữ nguyên hệ màu Navy `#0B192C` + Crimson `#9F1239`) theo hướng biên tập tối giản: giảm bo góc (`0px–4px`), bỏ phần lớn đường viền mảnh (`border`, `border-b`, `divide-y`) giữa các section và bên trong thẻ, chuyển sang phân tách bằng khoảng trắng rộng rãi và lớp nền chuyển sắc nhẹ (`#F2F4F7` / `#F7F8FA` / `#FFFFFF` / `#ECEFF3`).
- Giữ nguyên: Toàn bộ bố cục và thứ tự section cả 3 giai đoạn (*Trước giải / Chuẩn bị & Expo / Sau giải*), bộ logo SVG chính thức VnExpress Marathon, **Herbalife Việt Nam** và kích thước logo đối tác, 6 ảnh avatar BXH, logic ẩn cự ly `1KM` trang chủ, nền đọc tốt của thanh menu cuộn (`#scroll-sticky-nav`), mọi `id`, `data-*`, class selector JS, `server.js`, `package.json`, `package-lock.json`, `assets/js/services/**`, `assets/js/data/*.data.js`, `assets/js/core/*` và các tài liệu quy chuẩn.
- Ngoại lệ: Không có. Không sửa tay `assets/css/tailwind.css` (chỉ build lại qua `npm run build`).
- Thay đổi thực tế:
  - Xóa `assets/home-light.html`.
  - `assets/css/custom.css`: sắc nét hóa biến bo góc (`--vm-radius-sm: 0px`, `--vm-radius-md: 2px`, `--vm-radius-lg: 2px`, `--vm-radius-xl: 4px`), phẳng hóa bóng thẻ (`--vm-shadow-card: none`, giữ `--vm-shadow-raised` cho dropdown/sticky nav/modal), tinh chỉnh token nền/viền trung tính (`#F2F4F7`, `#F7F8FA`, `#ECEFF3`, `#12243D`, `#E6E9EF`, `#CFD6E0`).
  - Rút gọn viền, bỏ gạch ngang section/tiêu đề, nới nhịp khoảng trắng (`py-14 lg:py-16`, `space-y-8`–`10`) và dùng nền tonal trên 15 component: `header.js`, `sticky-nav.js`, `footer.js`, `sponsor-logo.js`, `sponsor-sidebar.js`, `hero.js`, `ticket-pricing.js`, `prep-checkin.js`, `route-map.js`, `race-info.js`, `news-section.js`, `result-search.js`, `leaderboard.js`, `photo-gallery.js`, `sponsors-section.js` (chỉ giữ viền cho ô nhập liệu chức năng, dropzone tải ảnh và thanh nhấn màu trên cùng `border-t-[3px]` của cự ly).
  - Biên dịch lại `assets/css/tailwind.css` qua `npm run build`.
- Kiểm tra: `npm run build` thành công (1095ms). `npm run lint` đạt `Syntax OK (49 JS files checked)`. HTTP trả về `/` -> `200`, `/cart` -> `200`, `/register` -> `200`, `/assets/home-light.html` -> `404`. Chưa kiểm thử trực quan trên trình duyệt thực tế và workspace FE chưa có Git repo.
- Bàn giao: Người dùng tải lại `/` (và kiểm tra `/cart`, `/register`, đủ 3 giai đoạn + mobile) để nghiệm thu độ sắc nét góc cạnh, khoảng thở và sự liền mạch của nền tonal; rà soát thủ công danh sách tệp thay đổi (đặc biệt xác nhận xóa `assets/home-light.html`) trước khi đồng bộ GitHub.

### 2026-12-28 | FE | Phương án trang chủ B (Sáng & Tối giản) giữ nguyên 100% bố cục bản chính

- Trạng thái: Đã hủy (đã xóa `assets/home-light.html` theo yêu cầu người dùng)
- Mục tiêu và phạm vi: Cập nhật tệp độc lập `assets/home-light.html` để **giữ nguyên 100% bố cục, section, cột đối tác phải, thanh demo 3 giai đoạn, modal và dữ liệu sống** của `index.html`, chỉ phủ giao diện sáng, tinh tế và tối giản (**Daylight Minimalist**). Xóa đúng 1 tệp `assets/home-light.html` sẽ quay về nguyên trạng mã nguồn chính.
- Giữ nguyên: Toàn bộ `index.html`, `cart.html`, `register.html`, `server.js`, `tailwind.config.js`, `assets/css/*`, `assets/js/**`, `package.json`, `package-lock.json` và tài liệu quy chuẩn.
- Ngoại lệ: Không có (đặt trong `assets/` để `server.js` phục vụ trực tiếp tại `/assets/home-light.html`).
- Thay đổi thực tế:
  - Viết lại `assets/home-light.html`:
    - Đặt `<base href="/" />` + `window.VM_BASE_PATH = '/'` và nạp lại toàn bộ CSS/JS component + 5 modal giống hệt `index.html` (đảm bảo 100% đồng nhất bố cục cả 3 giai đoạn *Trước giải / Chuẩn bị & Expo / Sau giải*).
    - Bổ sung `<style id="vm-daylight-theme">` chuyển các khối tối Navy (`Header`, `Sticky Nav`, `Footer`, `Countdown`, `Prep Check-in`, `Bản đồ đường chạy SVG`, `Podium BXH`, `AI Scan`, `Race Info`) sang trắng `#FFFFFF` và xám đá nhạt `#F6F6F3`/`#F4F4F1` với đường kẻ mảnh `#E5E5E0`, giữ chữ trắng sắc nét trên nút `#9F224E` và ảnh Hero/Thư viện ảnh.
    - Ghi đè nhỏ `brandLogo`/`brandIcon` riêng trong trang này để ép `theme: 'light'` (logo SVG chính thức `#9F224E` trên nền sáng).
    - Thêm dải chuyển nhanh trên cùng để quay lại `/` so sánh trực tiếp.
- Kiểm tra: Cả 2 khối `<script>` inline parse hợp lệ (`SCRIPT 0 OK`, `SCRIPT 1 OK`), `npm run lint` đạt `Syntax OK (49 JS files checked)`, HTTP `200` trên `/assets/home-light.html`. Chưa kiểm tra trực quan trên trình duyệt thực tế và workspace FE chưa có Git repo.
- Bàn giao: Đã xóa `assets/home-light.html` ở mục mới nhất phía trên.

### 2026-12-28 | FE | Tăng cỡ logo Nhà tài trợ đồng hành và thêm Herbalife vào Đơn vị tổ chức

- Trạng thái: Chờ kiểm tra
- Mục tiêu và phạm vi: (1) Phóng to logo khối **Nhà tài trợ đồng hành** rõ hơn nhưng vẫn nhỏ hơn **Nhà tài trợ Vàng** và **Đơn vị tổ chức**; (2) bố trí lại khối **Đơn vị tổ chức & Điều hành** sang lưới 3 cột cân đối (sẵn sàng mở rộng 3–4 đơn vị) và thêm **Herbalife Việt Nam** ở cả section chính lẫn cột đối tác bên phải.
- Giữ nguyên: Dữ liệu gốc (`assets/js/data/*.data.js`), `assets/js/services/**`, `server.js`, `package.json`, `package-lock.json`, HTML các trang và toàn bộ tài liệu quy chuẩn.
- Ngoại lệ: Không có.
- Thay đổi thực tế:
  - `assets/js/components/sponsor-logo.js`: phân bậc kích thước khung và tỷ lệ logo rõ ràng qua `SIZE_CLASSES` + `INNER_SCALE_CLASSES`: `lg` (`h-20 sm:h-24`, scale `1.38`) cho Đơn vị tổ chức & Tài trợ Vàng, `md` (`h-16 sm:h-[70px]`, scale `1.18`) cho Tài trợ đồng hành, `sm` (`h-11`, scale `0.95`), `xs` (`h-9`, scale `0.88`). Bổ sung thêm `overflow-hidden` chống tràn và logo SVG **Herbalife** (`case 'herbalife'`).
  - `assets/js/components/sponsors-section.js`: đổi lưới **Đơn vị tổ chức & Điều hành** sang thẻ dọc 3 cột (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`, dễ mở rộng 4 đơn vị), cập nhật nhãn `3 đơn vị` và thêm thẻ **Herbalife Việt Nam**.
  - `assets/js/components/sponsor-sidebar.js`: thêm **Herbalife Việt Nam** dưới mục **Đơn vị tổ chức**.
  - Biên dịch lại `assets/css/tailwind.css` qua `npm run build`.
- Kiểm tra: `npm run build` thành công (971ms). `npm run lint` đạt `Syntax OK (49 JS files checked)`. Xác nhận HTTP `200` trên `/` và kiểm tra các class CSS scale mới trong `tailwind.css`. Chưa kiểm tra trực quan trên trình duyệt thực tế và workspace FE chưa có Git repo.
- Bàn giao: Người dùng tải lại trang chủ, kiểm tra tỷ lệ logo giữa Tài trợ Vàng / Tài trợ đồng hành và sự hiển thị của **Herbalife Việt Nam** trong cả section cuối trang lẫn cột đối tác phải.

### 2026-12-28 | FE | Gắn bộ logo SVG chính thức VnExpress Marathon (full + icon)

- Trạng thái: Chờ kiểm tra
- Mục tiêu và phạm vi: Thay toàn bộ logo demo cũ bằng bộ SVG chính thức do người dùng cung cấp (bản full `160x46` và bản icon lục giác `53x46`), tự đổi màu phù hợp nền tối Navy `#0B192C` và nền sáng theo Design System Editorial Athletic.
- Giữ nguyên: Toàn bộ bố cục, logic/dữ liệu (`assets/js/services/**`, `assets/js/data/*.data.js`), `server.js`, `package.json`, `package-lock.json`, HTML khung trang và tài liệu quy chuẩn.
- Ngoại lệ: Không có.
- Thay đổi thực tế:
  - Tạo 3 tệp logo chuẩn trong `assets/images/`: `logo-vm-full-dark.svg` (biểu tượng `#E11D48` + chữ `#FFFFFF` cho nền tối Navy), `logo-vm-full-light.svg` (giữ nguyên sắc đỏ `#9F224E` cho nền sáng), `logo-vm-icon.svg` (icon lục giác chuẩn `#9F224E`).
  - `assets/js/components/sponsor-logo.js`: bổ sung `VM.components.brandIcon(opts)` và cập nhật `VM.components.brandLogo(opts)` render trực tiếp SVG chính thức (chuyển đổi màu động theo `theme: 'dark' | 'light'`, kèm nhãn chặng hoặc phụ đề khi cần).
  - `assets/js/components/sticky-nav.js`: thay nút `"VM"` ở bản mobile bằng icon lục giác chính thức qua `brandIcon`, cập nhật SVG fallback.
  - `assets/js/components/header.js`, `footer.js`, `prep-checkin.js`: cập nhật SVG fallback về icon lục giác chính thức (bỏ biến `markSize` dư trong `header.js`).
  - Biên dịch lại `assets/css/tailwind.css` qua `npm run build`.
- Kiểm tra: `npm run build` thành công (1172ms). `npm run lint` đạt `Syntax OK (49 JS files checked)`. Xác nhận không còn stroke logo demo cũ (`M5 23L11.5`) trong `assets/js/`. HTTP `200` cho `/`, `/cart`, `/register` và cả 3 tệp SVG mới trong `assets/images/`. Chưa kiểm tra trực quan trên trình duyệt thực tế và chưa có Git repo trong workspace FE.
- Bàn giao: Người dùng mở trang chủ (và `/cart`, `/register`) kiểm tra logo mới ở Header, Sticky Nav (desktop + mobile), Footer và thẻ Check-in Racekit; rà soát thủ công danh sách tệp thay đổi (gồm 3 tệp `logo-vm-*.svg` mới) trước khi đồng bộ GitHub.

### 2026-12-28 | FE | Ẩn cự ly 1KM ở trang chủ và sửa nền thanh menu khi cuộn

- Trạng thái: Chờ kiểm tra
- Mục tiêu và phạm vi: (1) Ẩn cự ly `1KM` khỏi bảng giá vé trang chủ (`assets/js/components/ticket-pricing.js`), giữ lại đủ 4 cự ly `5KM`, `10KM`, `21KM`, `42KM` cân đối 4 cột; (2) sửa nguyên nhân thanh menu cuộn (`#scroll-sticky-nav`) bị trong suốt khó đọc (do token màu CSS dạng hex không sinh được class có độ mờ như `bg-vm-navy/95` trong Tailwind v3).
- Giữ nguyên: `assets/js/data/pricing.data.js`, `assets/js/services/**`, `server.js`, `package.json`, `package-lock.json`, `cart.html`, `register.html`, và toàn bộ tài liệu quy chuẩn. Các biến CSS hex `--vm-*` cũ vẫn giữ nguyên song song để tương thích ngược.
- Ngoại lệ: Không có.
- Thay đổi thực tế:
  - `assets/js/components/ticket-pricing.js`: lọc bỏ `tier.distance === '1KM'` khi render bảng giá trang chủ.
  - `assets/css/custom.css`: bổ sung các biến kênh màu RGB (`--vm-bg-subtle-rgb`, `--vm-bg-navy-rgb`, `--vm-bg-navy-soft-rgb`, `--vm-bg-navy-border-rgb`, `--vm-brand-rgb`, `--vm-brand-soft-rgb`).
  - `tailwind.config.js`: chuyển `subtle`, `navy`, `navy-soft`, `navy-border`, `brand`, `brand-soft` sang `rgb(var(--vm-*-rgb) / <alpha-value>)` để toàn bộ class có độ mờ (`bg-vm-navy/95`, `bg-vm-navy/85`, `bg-vm-brand/20`, `bg-vm-subtle/60`...) được biên dịch đầy đủ.
  - Biên dịch lại `assets/css/tailwind.css` qua `npm run build`.
- Kiểm tra: `npm run build` thành công (1024ms). `npm run lint` đạt `Syntax OK (49 JS files checked)`. Xác nhận trực tiếp trong `assets/css/tailwind.css` đã sinh `.bg-vm-navy\/95`, `.bg-vm-brand\/20`, `.bg-vm-navy\/85`, `.bg-vm-subtle\/60` đúng `rgb(var(--vm-*-rgb) / ...)`. Xác nhận `custom.css` được nạp trên cả 3 trang và chứa `--vm-bg-navy-rgb`, HTTP `200` cho `/` và `/assets/css/tailwind.css`. Chưa kiểm tra trực quan trên trình duyệt thực tế và chưa có Git repo trong workspace FE.
- Bàn giao: Người dùng mở trang chủ, kiểm tra bảng giá chỉ còn 4 cự ly (`5KM`, `10KM`, `21KM`, `42KM`) và cuộn trang để kiểm tra độ tương phản thanh menu sticky nền Navy tối.

### 2026-12-28 | FE | Mở rộng full-width 1920px, đồng bộ Header/Footer, chống nhảy menu và thêm avatar BXH

- Trạng thái: Chờ kiểm tra
- Mục tiêu và phạm vi: Xử lý 4 yêu cầu chỉnh sửa từ người dùng: (1) mở rộng giao diện tràn màn hình trên 1920px (`w-full max-w-[1840px]`), (2) đồng bộ Header & Footer giống nhau trên cả 3 trang (`index.html`, `cart.html`, `register.html`), (3) sửa lỗi menu nhảy khoảng cách khi bấm do thay đổi `font-weight` / `border`, và (4) bổ sung ảnh avatar demo cho phần Bảng xếp hạng (Rank).
- Giữ nguyên: Toàn bộ logic/dữ liệu (`assets/js/services/**`, `assets/js/core/state.js`, `storage.js`, `namespace.js`, `assets/js/data/*.data.js`), `server.js`, `package.json`, `package-lock.json`, toàn bộ tài liệu quy chuẩn và lịch sử cũ trong `HANDOVER.md`. Không sửa tay `assets/css/tailwind.css` (chỉ build lại qua `npm run build`).
- Ngoại lệ: Người dùng yêu cầu trực tiếp "Header và footer các trang đều chung nhau" và mở rộng 1920px toàn site, nên đã căn chỉnh tối thiểu vỏ ngoài/script tag trên `cart.html`, `register.html` và độ rộng container ở `assets/js/pages/cart.js`, `assets/js/pages/register.js`, `assets/js/components/register/step-header.js` (không đổi luồng đặt vé/đăng ký).
- Thay đổi thực tế:
  - Tạo 6 ảnh chân dung vận động viên demo trong `assets/images/`: `avatar-male-1.jpg`, `avatar-male-2.jpg`, `avatar-male-3.jpg`, `avatar-female-1.jpg`, `avatar-female-2.jpg`, `avatar-female-3.jpg`.
  - Mở rộng khung ngoài trong `index.html`, `cart.html`, `register.html`: bỏ giới hạn `max-w-[1600px] mx-auto border-x`, đồng bộ nền `bg-vm-canvas text-vm-ink` và `#vm-app-shell` `w-full bg-vm-surface min-h-screen flex flex-col`.
  - Đồng bộ Header & Footer: thêm `<script src="assets/js/components/sponsor-logo.js"></script>` vào `cart.html` và `register.html` trước `footer.js`/`header.js`; bỏ điều kiện ẩn thanh sub-nav theo `isPageMode` trong `assets/js/components/header.js`.
  - Mở rộng container bên trong từ `max-w-7xl`/`max-w-6xl` sang `w-full max-w-[1840px] mx-auto` kèm padding `px-4 lg:px-8 xl:px-10` trên: `header.js`, `sticky-nav.js`, `footer.js`, `hero.js`, `ticket-pricing.js`, `prep-checkin.js`, `route-map.js`, `race-info.js`, `news-section.js`, `result-search.js`, `leaderboard.js`, `photo-gallery.js`, `sponsors-section.js`, `pages/cart.js`, `pages/register.js`, `components/register/step-header.js`.
  - Chống nhảy menu khi click: cố định `font-semibold` (hoặc `font-bold` trên nút ngôn ngữ) và cố định `border-b-2` (`border-transparent` khi không active) / `border` trên các nút điều hướng, giai đoạn, expo, lọc chặng, ngôn ngữ (`header.js`, `sticky-nav.js`), tab BIB/AI (`photo-gallery.js`) và cố định `font-semibold` + chừa sẵn khung mũi tên `w-3` ở menu tab `race-info.js`.
  - Avatar Bảng xếp hạng (`assets/js/components/leaderboard.js`): thêm `MALE_AVATARS`, `FEMALE_AVATARS` và hàm `renderRunnerAvatar()` gắn 6 ảnh avatar demo cho bục Podium 1–3 (Nam/Nữ) và danh sách hạng 4–20 (bù crop bằng `scale-[1.12]` hoặc `object-[50%_20%] scale-[1.85] origin-[50%_20%]` trong khung `rounded-full overflow-hidden`).
  - Biên dịch lại `assets/css/tailwind.css` bằng `npm run build`.
- Kiểm tra: `npm run build` thành công (1292ms). `npm run lint` (`node scripts/check.mjs`) đạt `Syntax OK (49 JS files checked)`. Kiểm tra `grep` xác nhận không còn `max-w-7xl`, `max-w-6xl`, `max-w-[1600px]` trong HTML và các component/page JS. HTTP `200` trên `/`, `/cart`, `/register`, `/assets/css/tailwind.css` và cả 6 ảnh `assets/images/avatar-*.jpg` tại `127.0.0.1:3000`. Xác nhận đủ 12 tệp quy chuẩn/cấu hình vẫn nguyên vẹn. Chưa kiểm tra được Git diff (workspace FE không có `.git`) và chưa kiểm thử trực quan trên trình duyệt thực tế màn hình 1920px / mobile.
- Bàn giao: Người dùng mở trực tiếp `/`, `/cart`, `/register` ở màn hình 1920px để nghiệm thu độ rộng, Header/Footer dùng chung, độ ổn định của menu khi click và ảnh avatar phần BXH (Rank); rà soát thủ công danh sách tệp thay đổi (nhất là 6 ảnh `assets/images/avatar-*.jpg` mới) trước khi đồng bộ GitHub.

### 2026-12-28 | FE | Áp dụng Design System Editorial Athletic lên trang chủ (giữ bố cục wireframe)

- Trạng thái: Chờ kiểm tra
- Mục tiêu và phạm vi: Thiết kế hoàn chỉnh trang chủ (`index.html`, 15 tệp `assets/js/components/*.js` của trang chủ) theo bộ `DESIGN_SYSTEM.md` Editorial Athletic; giữ nguyên bố cục wireframe cả 3 giai đoạn (*Trước giải / Chuẩn bị / Sau giải*), thay logo thương hiệu chính & 18 logo đối tác bằng SVG demo, tạo 6 ảnh thật mới (+ 2 ảnh sẵn có) lấp kín các khung ảnh, dọn sạch chữ demo/wireframe thừa.
- Giữ nguyên: Bố cục/thứ tự section của wireframe, thanh bar demo vòng đời giải (`.vm-phase-btn`, `.vm-expo-btn`, `#vm-hide-completed-btn`, `#vm-grid-toggle`), toàn bộ `id`, `data-*`, class selector JS, `assets/js/services/**`, `assets/js/core/state.js`, `storage.js`, `namespace.js`, `assets/js/data/*.data.js`, `server.js`, `package.json`, `package-lock.json`, `cart.html`, `register.html`, và toàn bộ tài liệu quy chuẩn chung.
- Ngoại lệ: Không có. Đã bọc fallback inline cho `VM.components.brandLogo` trong `header.js`, `sticky-nav.js`, `footer.js`, `prep-checkin.js` để `cart.html` và `register.html` (không nạp `sponsor-logo.js`) vẫn hiển thị an toàn không lỗi runtime.
- Thay đổi thực tế:
  - Tạo mới 6 ảnh thật trong `assets/images/`: `hero-start-night.jpg`, `hero-finish-medal.jpg`, `hero-expo-festival.jpg`, `news-coastal-bridge.jpg`, `news-finisher-medal.jpg`, `news-postrace-social.jpg` (dùng cùng `ds-hero-marathon.jpg` và `ds-card-racekit.jpg` có sẵn = 8 ảnh đồng bộ).
  - Cập nhật `index.html`: đồng bộ `<title>`, `<meta name="description">`, `og:title`, `og:description` (bỏ chữ "Wireframe") và class nền/khung sang token `bg-vm-canvas`, `text-vm-ink`, `bg-vm-surface`, `shadow-vm-card`.
  - Cập nhật `assets/js/components/sponsor-logo.js`: thêm `VM.components.brandLogo(opts)` SVG cho **VnExpress Marathon**, nâng cấp 18 logo đối tác sang SVG có màu nhận diện, bỏ badge `LOGO` khi hover.
  - Cập nhật `assets/js/components/sponsors-section.js`, `sponsor-sidebar.js`: chuẩn hóa 4 hạng tài trợ và thanh đối tác cố định theo Editorial Athletic, bỏ ký hiệu `//` và chấm nhấp nháy.
  - Cập nhật `assets/js/components/header.js`, `sticky-nav.js`, `hero.js`, `footer.js`: khối tối Navy `#0B192C` + điểm nhấn Crimson `#9F1239`, logo SVG (kèm fallback an toàn cho trang con), đổi nhãn thanh demo thành `Xem trước vòng đời giải`, Hero slider/thumbnail/lightbox dùng 4 ảnh marathon thật (bỏ khung X, `PRINT READY`, `[KHUNG ẢNH WIREFRAME]`, `PAUSED`).
  - Cập nhật `assets/js/components/ticket-pricing.js`, `prep-checkin.js`, `route-map.js`, `race-info.js`: bảng giá phân màu cự ly + countdown Navy, thẻ Check-in Racekit + QR nền vững, bản đồ đường chạy Navy có gradient vịnh & màu tuyến theo cự ly, 5 ảnh địa điểm thật trong `race-info.js` và bỏ `border-l-4` ở menu tab.
  - Cập nhật `assets/js/components/news-section.js`, `result-search.js`, `leaderboard.js`, `photo-gallery.js`: 3 ảnh thật cho tin tức, form tra cứu gọn sạch, bục Podium Editorial với `font-display` & `vm-tabular`, toàn bộ album/kết quả tìm kiếm/lightbox thư viện ảnh dùng ảnh thật (bỏ `WIREFRAME`, `FRAME #`, `FOLDER #`, `animate-bounce`).
  - Biên dịch lại `assets/css/tailwind.css` qua `npm run build` (56KB).
- Kiểm tra: `npm run build` thành công (1164ms). `npm run lint` (`node scripts/check.mjs`) đạt `Syntax OK (49 JS files checked)`. Kiểm tra `grep` xác nhận không còn `wireframePlaceholder`, `[KHUNG`, `PRINT READY`, `ARTICLE #`, `FOLDER #`, `FRAME #`, `animate-pulse` trong các component trang chủ đã sửa. Xác nhận HTTP 200 cho `/`, `/nhatrang`, `/cart`, `/register`, `/assets/design-system.html`, `/assets/css/tailwind.css` và cả 8 ảnh trong `assets/images/*.jpg` trên `127.0.0.1:3000`. Xác nhận đủ 12 tệp quy chuẩn/cấu hình được bảo toàn. Chưa kiểm tra được Git diff (`fatal: not a git repository` trong workspace FE). Chưa kiểm thử hiển thị trực quan trên trình duyệt thực tế (desktop/mobile) và Apache/XAMPP.
- Bàn giao: Người dùng mở trang chủ kiểm tra trực quan cả 3 giai đoạn (*Trước giải / Chuẩn bị & Expo / Sau giải*) cùng thanh demo vòng đời giải, và rà soát danh sách tệp thay đổi (đặc biệt thư mục `assets/images/` và `assets/fonts/`) trước khi đồng bộ GitHub. Nếu cần áp dụng Editorial Athletic cho `cart.html` và `register.html`, giao nhiệm vụ tiếp theo cho **FE**.

### 2026-12-28 | FE | Xây dựng bộ UI Design System "Editorial Athletic"

- Trạng thái: Chờ kiểm tra
- Mục tiêu và phạm vi: Chuyển định hướng thiết kế từ wireframe sang **Editorial Athletic** (báo chí thể thao hiện đại, đỏ đô VnExpress `#9F1239` + Navy `#0B192C`, nền sáng chủ đạo, khối tối ở Header/Hero/Footer, font thể thao hỗ trợ tiếng Việt self-host offline, giữ nguyên thanh bar demo wireframe). Phạm vi gồm: `DESIGN_SYSTEM.md`, `tailwind.config.js`, `assets/css/custom.css`, `assets/css/fonts.css`, `assets/fonts/*.woff2`, `assets/images/ds-*.jpg`, trang kiểm duyệt `assets/design-system.html` và bản build `assets/css/tailwind.css`.
- Giữ nguyên: Toàn bộ `index.html`, `cart.html`, `register.html`, `assets/js/**` (component, data, core, services), `server.js`, `package.json`, `package-lock.json`, `OWNERSHIP.md`, `PROJECT_RULES.md`, `AISTUDIO.md`, `AGENTS.md`, `VSCODE.md`, `kilo.json`, `.gitignore`, `.gitattributes`, lịch sử cũ trong `HANDOVER.md` và các class wireframe hiện có trong `assets/css/custom.css`.
- Ngoại lệ: Không có. Trang duyệt đặt tại `assets/design-system.html` để chạy ngay trên `server.js` hiện có mà không sửa `server.js` (quyền DEV).
- Thay đổi thực tế:
  - Tạo mới `assets/fonts/*.woff2` (20 file subset `vietnamese` + `latin` cho `Barlow Condensed` 600/700/800, `Be Vietnam Pro` 400/500/600/700, `JetBrains Mono` 400/500/700 — 0 CDN ngoài).
  - Tạo mới `assets/css/fonts.css` khai báo `@font-face` cục bộ tương đối (`../fonts/*.woff2`).
  - Tạo mới `assets/images/ds-hero-marathon.jpg` và `assets/images/ds-card-racekit.jpg` phục vụ trang duyệt Design System.
  - Tạo mới `assets/design-system.html`: trang kiểm duyệt tương tác bằng jQuery 3.7.1 + `VM.icons` (Hero mẫu, thanh demo wireframe giữ nguyên, bảng màu click copy token + tương phản WCAG, thang chữ tiếng Việt, nút bấm/form/segmented control, card giá vé & bài viết Editorial, bảng xếp hạng lọc cự ly + trạng thái Loading/Empty/Error, bo góc/elevation, icon registry có ô tìm kiếm, bảng Do/Don't).
  - Cập nhật `assets/css/custom.css`: `@import url('./fonts.css')`, bộ token `:root` (`--vm-*`), helper `.vm-balance`, `.vm-tabular`, `.vm-focus` và `prefers-reduced-motion`; giữ nguyên toàn bộ class wireframe cũ.
  - Cập nhật `tailwind.config.js`: thêm `'./assets/design-system.html'` vào `content`, khai báo `fontFamily.display`/`sans`/`mono`, nhóm màu `vm-*`, `rounded-vm-*`, `shadow-vm-*`, giữ nguyên token mở rộng cũ.
  - Biên dịch `assets/css/tailwind.css` qua `npm run build` (56KB).
  - Cập nhật `DESIGN_SYSTEM.md` thành quy chuẩn Editorial Athletic đầy đủ (bảng token, tương phản, typography, hình khối, motion, mẫu component và checklist chuyển đổi).
- Kiểm tra: `npm run build` thành công (1224ms). `npm run lint` (`node scripts/check.mjs`) đạt `Syntax OK (49 JS files checked)`. Xác nhận HTTP 200 cho `/assets/design-system.html`, `/assets/images/ds-hero-marathon.jpg`, `/assets/fonts/barlow-condensed-800-vietnamese.woff2`, và `/` trên `127.0.0.1:3000`. Xác nhận đủ 12 tệp cấu hình/quy ước được bảo toàn. Chưa kiểm tra được Git diff (`fatal: not a git repository` trong workspace FE). Chưa kiểm thử hiển thị trên Apache/XAMPP và chưa mở trình duyệt trực quan trên mobile thực tế.
- Bàn giao: Người dùng duyệt trực quan tại `/assets/design-system.html` trước khi giao FE áp dụng lên `index.html`, `register.html`, `cart.html`. Nếu muốn truy cập bằng đường dẫn gốc `/design-system.html` trên Node preview, nhờ **DEV** bổ sung route tương ứng trong `server.js` (XAMPP đã phục vụ được tệp trực tiếp). Người dùng kiểm tra danh sách thay đổi trước khi đồng bộ GitHub (chú ý thêm thư mục `assets/fonts/` và `assets/images/`).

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
