(function (window) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;
  var R = VM.register;

  function renderPrivateGroupModal() {
    var s = R.state;
    var g = s.privateGroupModal;
    if (!g) return '';

    return (
      '<div class="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs">' +
        '<div class="bg-white border-2 border-zinc-900 rounded-lg max-w-md w-full p-5 sm:p-6 shadow-2xl font-mono text-xs space-y-4 relative">' +
          '<div class="flex items-center justify-between border-b border-zinc-200 pb-3">' +
            '<div class="flex items-center gap-2">' +
              '<div class="w-7 h-7 bg-amber-100 border border-amber-300 rounded flex items-center justify-center text-amber-800">' + icon('lock', 'w-4 h-4') + '</div>' +
              '<div><h3 class="font-bold uppercase text-zinc-950 text-sm">XÁC THỰC MÃ PIN NHÓM KÍN</h3><span class="text-[10px] text-zinc-500">MÃ NHÓM: #' + esc(g.code) + '</span></div>' +
            '</div>' +
            '<button type="button" data-reg-action="close-group-pin" class="text-zinc-400 hover:text-zinc-900 text-base font-bold cursor-pointer px-1">✕</button>' +
          '</div>' +
          '<div class="p-3 bg-zinc-50 border border-zinc-200 rounded space-y-1">' +
            '<div class="font-bold text-zinc-900 text-sm uppercase">' + esc(g.name) + '</div>' +
            '<div class="text-[11px] text-zinc-600 flex flex-wrap gap-x-3"><span>Đội trưởng: <strong>' + esc(g.leaderName) + '</strong></span><span>•</span><span>Chiết khấu: <strong>-' + esc(g.discountPercent) + '%</strong></span></div>' +
            (g.description ? '<p class="text-[10px] text-zinc-500 font-sans mt-1">' + esc(g.description) + '</p>' : '') +
          '</div>' +
          '<div class="space-y-2">' +
            '<label class="block text-zinc-800 font-bold uppercase text-[11px]">Mã PIN bảo mật do Đội trưởng hoặc BTC cung cấp *</label>' +
            '<input type="password" maxlength="10" data-reg-field="groupPasscodeInput" value="' + esc(s.groupPasscodeInput) + '" placeholder="Nhập mã PIN (vd: ' + esc(g.passcode || '1234') + ')..." class="w-full p-2.5 bg-zinc-50 border-2 border-zinc-300 rounded text-sm font-mono tracking-widest text-center focus:bg-white focus:border-zinc-900 outline-none" />' +
            (s.groupPasscodeError ? '<p class="text-red-600 text-[11px] font-bold">⚠ ' + esc(s.groupPasscodeError) + '</p>' : '') +
            '<p class="text-[10px] text-zinc-500">* Mã PIN mẫu của nhóm này là <strong>' + esc(g.passcode || '1234') + '</strong> (liên hệ ' + esc(g.leaderName) + (g.leaderPhone ? ' - ' + esc(g.leaderPhone) : '') + ').</p>' +
          '</div>' +
          '<div class="pt-2 flex items-center justify-end gap-2 border-t border-zinc-200">' +
            '<button type="button" data-reg-action="close-group-pin" class="px-4 py-2 border border-zinc-300 hover:border-zinc-800 text-zinc-700 rounded font-bold uppercase text-xs cursor-pointer">Hủy bỏ</button>' +
            '<button type="button" data-reg-action="submit-group-pin" class="px-5 py-2 bg-zinc-900 hover:bg-black text-white rounded font-bold uppercase text-xs cursor-pointer shadow-sm">Xác nhận gia nhập</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderFptInboxModal() {
    var s = R.state;
    var m = s.fptSimulatedEmailModal;
    if (!m || !m.show) return '';
    var city = R.getCurrentCity();

    return (
      '<div class="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs">' +
        '<div class="bg-white border-2 border-zinc-900 rounded-lg max-w-lg w-full p-0 overflow-hidden shadow-2xl font-mono text-xs">' +
          '<div class="bg-zinc-950 text-white px-4 py-3 flex items-center justify-between border-b border-zinc-800">' +
            '<div class="flex items-center gap-2">' +
              '<div class="w-6 h-6 bg-orange-600 text-white font-black flex items-center justify-center text-xs rounded">F</div>' +
              '<div><div class="font-bold text-xs uppercase tracking-tight flex items-center gap-1.5">' + icon('inbox', 'w-3.5 h-3.5 text-orange-400') + '<span>FPT CORPORATE WEBMAIL (HỘP THƯ CÔNG VỤ)</span></div>' +
              '<div class="text-[10px] text-zinc-400">mail.fpt.com.vn // outlook.office.com</div></div>' +
            '</div>' +
            '<button type="button" data-reg-action="close-fpt-inbox" class="text-zinc-400 hover:text-white text-base font-bold cursor-pointer px-1">✕</button>' +
          '</div>' +
          '<div class="p-4 bg-zinc-50 border-b border-zinc-200 space-y-1.5">' +
            '<div class="text-zinc-900 font-bold text-sm">[XÁC THỰC FPT] Mã OTP đăng ký vé VnExpress Marathon ' + esc(city.name) + ' 2026</div>' +
            '<div class="text-[11px] text-zinc-600 space-y-0.5"><div>Từ: <strong class="text-zinc-900">no-reply.marathon@fpt.com</strong></div><div>Tới: <strong class="text-zinc-900">' + esc(m.email) + '</strong></div><div>Thời gian: <strong>Vừa xong (Hiệu lực: 5 phút)</strong></div></div>' +
          '</div>' +
          '<div class="p-5 space-y-4 bg-white">' +
            '<div class="text-xs text-zinc-800 space-y-2"><p>Kính gửi Cán bộ nhân viên: <strong>' + esc(m.fullName) + '</strong></p><p class="text-[11px] text-zinc-600">Đơn vị: <strong>' + esc(m.unit) + '</strong> | Mã nhân viên: <strong>' + esc(m.staffCode) + '</strong></p></div>' +
            '<div class="p-4 bg-orange-50 border-2 border-dashed border-orange-300 rounded text-center space-y-1">' +
              '<div class="text-[10px] uppercase tracking-widest text-orange-800 font-bold">MÃ XÁC THỰC OTP CỦA BẠN LÀ</div>' +
              '<div class="text-3xl font-black tracking-widest text-orange-600 font-mono">' + esc(m.otp) + '</div>' +
              '<div class="text-[10px] text-zinc-500">Mã OTP có giá trị sử dụng 1 lần trong vòng 5 phút</div>' +
            '</div>' +
            '<div class="p-3 bg-zinc-100 border border-zinc-200 rounded text-[10px] text-zinc-600 space-y-1">' +
              '<div class="font-bold text-zinc-800 uppercase flex items-center gap-1">' + icon('shield-alert', 'w-3 h-3 text-red-600') + '<span>Quy định chống gian lận suất chạy FPT:</span></div>' +
              '<p>Vé sau khi xác thực sẽ khóa cố định theo hồ sơ nhân sự. BTC từ chối sang nhượng suất ưu đãi FPT.</p>' +
            '</div>' +
          '</div>' +
          '<div class="p-4 bg-zinc-50 border-t border-zinc-200 flex items-center justify-between gap-3">' +
            '<button type="button" data-reg-action="close-fpt-inbox" class="px-4 py-2 border border-zinc-300 hover:border-zinc-800 text-zinc-700 rounded font-bold uppercase text-xs cursor-pointer">Đóng hộp thư</button>' +
            '<button type="button" data-reg-action="autofill-fpt-otp" class="px-5 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded font-bold uppercase text-xs cursor-pointer flex items-center gap-1.5 shadow-sm">' + icon('check', 'w-3.5 h-3.5') + '<span>Tự động điền mã OTP (' + esc(m.otp) + ')</span></button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderLeaderConsoleModal() {
    var s = R.state;
    var g = s.leaderConsoleGroup;
    if (!g) return '';

    var approvedMembers = s.leaderGroupMembers.filter(function (m) { return m.status === 'approved'; });
    var pendingMembers = s.leaderGroupMembers.filter(function (m) { return m.status === 'pending'; });
    var bulkTotal = Math.round(
      approvedMembers.reduce(function (sum, m) { return sum + (m.price || 990000); }, 0) *
      (1 - (g.discountPercent || 10) / 100)
    );

    var bodyHtml = '';
    if (!s.leaderConsoleAuthenticated) {
      bodyHtml =
        '<div class="p-6 sm:p-8 space-y-6 overflow-y-auto">' +
          '<div class="max-w-md mx-auto text-center space-y-3">' +
            '<div class="w-14 h-14 bg-amber-100 border border-amber-300 rounded-full flex items-center justify-center text-amber-800 mx-auto">' + icon('lock', 'w-7 h-7') + '</div>' +
            '<h3 class="text-base font-black text-zinc-950 uppercase">XÁC THỰC QUYỀN ĐỘI TRƯỞNG / ADMIN NHÓM</h3>' +
            '<p class="text-xs text-zinc-600 font-sans leading-relaxed">Khu vực bảo mật dành riêng cho Đội trưởng <strong>' + esc(g.leaderName) + '</strong>.</p>' +
          '</div>' +
          '<div class="max-w-sm mx-auto space-y-3 bg-zinc-50 border border-zinc-300 p-5 rounded-lg">' +
            '<div><label class="block text-[11px] font-bold text-zinc-800 uppercase mb-1">Nhập mã PIN Quản trị của Đội trưởng:</label>' +
              '<input type="password" maxlength="10" data-reg-field="leaderConsolePasscode" value="' + esc(s.leaderConsolePasscode) + '" placeholder="Nhập mã PIN nhóm..." class="w-full p-2.5 bg-white border-2 border-zinc-300 rounded text-center text-sm font-bold tracking-widest focus:border-zinc-900 outline-none" /></div>' +
            (s.leaderConsoleError ? '<div class="text-red-600 text-[11px] font-bold">⚠ ' + esc(s.leaderConsoleError) + '</div>' : '') +
            '<button type="button" data-reg-action="leader-login" class="w-full py-2.5 bg-zinc-900 hover:bg-black text-white rounded font-bold uppercase text-xs tracking-wider cursor-pointer shadow-sm">Đăng nhập Quản trị Đội trưởng</button>' +
            '<div class="pt-2 border-t border-zinc-200 text-center">' +
              '<button type="button" data-reg-action="leader-quick-login" class="text-[11px] text-zinc-600 hover:text-black underline cursor-pointer">⚡ Đăng nhập nhanh bằng PIN mẫu (' + esc(g.passcode || '2026') + ')</button>' +
            '</div>' +
          '</div>' +
        '</div>';
    } else if (s.leaderBulkCheckoutSuccess) {
      bodyHtml =
        '<div class="p-6 sm:p-8 space-y-6 overflow-y-auto text-center font-mono">' +
          '<div class="w-16 h-16 bg-emerald-100 border-2 border-emerald-500 rounded-full flex items-center justify-center text-emerald-700 mx-auto">' + icon('check-circle', 'w-10 h-10') + '</div>' +
          '<div class="space-y-1"><span class="text-[11px] bg-emerald-100 text-emerald-800 border border-emerald-300 px-3 py-1 rounded font-bold uppercase">GIAO DỊCH BULK CHECKOUT ĐÃ HOÀN TẤT</span>' +
            '<h3 class="text-xl sm:text-2xl font-black text-zinc-950 uppercase pt-2">CHỐT DANH SÁCH &amp; THANH TOÁN TỔNG THÀNH CÔNG!</h3>' +
            '<p class="text-xs text-zinc-600 font-sans max-w-lg mx-auto">Mã đơn tổng nhóm <strong>BULK-VM-2026-' + esc(g.code) + '</strong> cho <strong>' + approvedMembers.length + ' VĐV</strong> đã được ghi nhận.</p></div>' +
          '<div class="max-w-md mx-auto bg-zinc-50 border border-zinc-300 rounded-lg p-5 text-left space-y-3 text-xs">' +
            '<div class="flex justify-between border-b border-zinc-200 pb-2"><span class="text-zinc-500">CLB / Đội nhóm:</span><strong>' + esc(g.name) + '</strong></div>' +
            '<div class="flex justify-between border-b border-zinc-200 pb-2"><span class="text-zinc-500">Số VĐV đã duyệt:</span><strong>' + approvedMembers.length + ' VĐV</strong></div>' +
            '<div class="flex justify-between border-b border-zinc-200 pb-2"><span class="text-zinc-500">Chiết khấu áp dụng:</span><strong class="text-emerald-700">-' + esc(g.discountPercent) + '%</strong></div>' +
            '<div class="flex justify-between pt-1 text-sm font-bold"><span>Tổng thanh toán:</span><span class="text-base text-zinc-950 font-black">' + R.formatVnd(bulkTotal) + ' VNĐ</span></div>' +
          '</div>' +
          '<div class="flex flex-wrap items-center justify-center gap-3">' +
            '<button type="button" data-reg-action="leader-export-csv" class="px-5 py-2.5 bg-zinc-900 hover:bg-black text-white rounded font-bold uppercase text-xs cursor-pointer flex items-center gap-2">' + icon('file-spreadsheet', 'w-4 h-4 text-emerald-400') + '<span>Xuất danh sách VĐV (CSV)</span></button>' +
            '<button type="button" data-reg-action="leader-back-console" class="px-4 py-2.5 border border-zinc-300 hover:border-zinc-800 text-zinc-800 rounded font-bold uppercase text-xs cursor-pointer">Quay lại bảng điều hành</button>' +
          '</div>' +
        '</div>';
    } else {
      var q = (s.leaderMemberSearch || '').toLowerCase().trim();
      var rows = s.leaderGroupMembers
        .filter(function (m) {
          if (!q) return true;
          return (
            m.runnerName.toLowerCase().indexOf(q) !== -1 ||
            m.distance.toLowerCase().indexOf(q) !== -1 ||
            m.phone.indexOf(q) !== -1 ||
            (m.bibName && m.bibName.toLowerCase().indexOf(q) !== -1)
          );
        })
        .map(function (m, idx) {
          var isPending = m.status === 'pending';
          return (
            '<tr class="' + (isPending ? 'bg-amber-50/60' : 'hover:bg-zinc-50') + '">' +
              '<td class="py-2 px-2.5 border-r border-zinc-200 text-center text-zinc-400">' + (idx + 1) + '</td>' +
              '<td class="py-2 px-3 border-r border-zinc-200 font-bold text-zinc-950"><div>' + esc(m.runnerName) + '</div><div class="text-[10px] text-zinc-400 font-normal">#' + esc(m.id) + '</div></td>' +
              '<td class="py-2 px-3 border-r border-zinc-200 text-zinc-600"><div>' + esc(m.phone) + '</div><div class="text-[10px] text-zinc-400 truncate max-w-[150px]">' + esc(m.email) + '</div></td>' +
              '<td class="py-2 px-2.5 border-r border-zinc-200 text-center"><span class="bg-zinc-900 text-white px-1.5 py-0.5 rounded text-[10px] font-bold">' + esc(m.distance) + '</span></td>' +
              '<td class="py-2 px-2.5 border-r border-zinc-200 text-center font-bold text-zinc-700">' + esc(m.shirtSize) + '</td>' +
              '<td class="py-2 px-2.5 border-r border-zinc-200 text-center">' +
                (isPending ? '<span class="px-2 py-0.5 rounded font-bold text-[10px] bg-amber-100 text-amber-900 border border-amber-300">CHỜ DUYỆT</span>' : '<span class="px-2 py-0.5 rounded font-bold text-[10px] bg-emerald-100 text-emerald-800 border border-emerald-300">ĐÃ DUYỆT ✓</span>') +
              '</td>' +
              '<td class="py-2 px-3 text-right">' +
                (isPending
                  ? '<div class="flex items-center justify-end gap-1.5">' +
                      '<button type="button" data-reg-action="leader-approve" data-member-id="' + esc(m.id) + '" class="px-2 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-[10px] font-bold uppercase cursor-pointer flex items-center gap-1">' + icon('user-check', 'w-3 h-3') + '<span>Duyệt</span></button>' +
                      '<button type="button" data-reg-action="leader-reject" data-member-id="' + esc(m.id) + '" class="px-2 py-1 bg-red-100 hover:bg-red-200 text-red-800 border border-red-300 rounded text-[10px] font-bold uppercase cursor-pointer flex items-center gap-1">' + icon('user-x', 'w-3 h-3') + '<span>Loại</span></button>' +
                    '</div>'
                  : '<button type="button" data-reg-action="leader-reject" data-member-id="' + esc(m.id) + '" class="text-[10px] text-zinc-400 hover:text-red-700 underline cursor-pointer">Xóa khỏi nhóm</button>') +
              '</td>' +
            '</tr>'
          );
        })
        .join('');

      bodyHtml =
        '<div class="p-5 sm:p-6 space-y-5 overflow-y-auto flex-1">' +
          '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-zinc-50 border border-zinc-300 p-3.5 rounded-lg">' +
            '<div class="flex flex-wrap items-center gap-3">' +
              '<span class="px-2.5 py-1 rounded text-[11px] font-bold uppercase flex items-center gap-1.5 ' + (g.isLocked ? 'bg-red-100 text-red-800 border border-red-300' : 'bg-emerald-100 text-emerald-800 border border-emerald-300') + '">' +
                icon(g.isLocked ? 'lock' : 'unlock', 'w-3.5 h-3.5') + '<span>' + (g.isLocked ? 'CỔNG GIA NHẬP: ĐÃ KHÓA SỔ' : 'CỔNG GIA NHẬP: ĐANG MỞ NHẬN') + '</span></span>' +
              '<span class="text-[11px] text-zinc-600">Mã PIN: <strong>' + esc(g.passcode || '2026') + '</strong></span>' +
            '</div>' +
            '<button type="button" data-reg-action="leader-toggle-lock" class="px-3 py-1.5 rounded text-xs font-bold uppercase cursor-pointer flex items-center gap-1.5 ' + (g.isLocked ? 'bg-zinc-800 text-white hover:bg-zinc-900' : 'bg-white border border-red-300 text-red-700 hover:bg-red-50') + '">' +
              icon(g.isLocked ? 'unlock' : 'lock', 'w-3.5 h-3.5') + '<span>' + (g.isLocked ? 'Mở lại cổng' : 'Khóa cổng ngay') + '</span>' +
            '</button>' +
          '</div>' +
          '<div class="grid grid-cols-2 sm:grid-cols-4 gap-3">' +
            '<div class="bg-white border border-zinc-300 p-3.5 rounded-lg"><span class="text-[10px] text-zinc-500 uppercase block">Đã duyệt:</span><div class="text-2xl font-black text-emerald-700">' + approvedMembers.length + ' <span class="text-xs text-zinc-500 font-normal">VĐV</span></div></div>' +
            '<div class="bg-white border border-zinc-300 p-3.5 rounded-lg"><span class="text-[10px] text-zinc-500 uppercase block">Chờ duyệt:</span><div class="text-2xl font-black text-amber-600">' + pendingMembers.length + ' <span class="text-xs text-zinc-500 font-normal">VĐV</span></div></div>' +
            '<div class="bg-white border border-zinc-300 p-3.5 rounded-lg"><span class="text-[10px] text-zinc-500 uppercase block">Chiết khấu:</span><div class="text-2xl font-black text-zinc-950">-' + esc(g.discountPercent) + '%</div></div>' +
            '<div class="bg-white border border-zinc-300 p-3.5 rounded-lg"><span class="text-[10px] text-zinc-500 uppercase block">Bậc tiếp theo:</span><div class="text-2xl font-black text-zinc-950">' + (g.discountPercent >= 25 ? 'TỐI ĐA' : '-' + (g.discountPercent + 5) + '%') + '</div></div>' +
          '</div>' +
          '<div class="space-y-3">' +
            '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">' +
              '<h4 class="font-bold text-xs uppercase tracking-wider text-zinc-950 flex items-center gap-1.5">' + icon('users', 'w-4 h-4 text-zinc-700') + '<span>DANH SÁCH VĐV TRONG NHÓM (' + s.leaderGroupMembers.length + ')</span></h4>' +
              '<div class="flex flex-wrap items-center gap-2">' +
                (pendingMembers.length ? '<button type="button" data-reg-action="leader-approve-all" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-bold text-xs uppercase cursor-pointer flex items-center gap-1">' + icon('check-square', 'w-3.5 h-3.5') + '<span>Duyệt tất cả (' + pendingMembers.length + ')</span></button>' : '') +
                '<input type="text" data-reg-field="leaderMemberSearch" value="' + esc(s.leaderMemberSearch) + '" placeholder="Lọc tên, cự ly, SĐT..." class="px-3 py-1.5 bg-white border border-zinc-300 rounded text-xs focus:border-zinc-900 outline-none w-44" />' +
              '</div>' +
            '</div>' +
            '<div class="border border-zinc-300 rounded-lg overflow-x-auto bg-white max-h-72">' +
              '<table class="w-full text-left text-xs border-collapse">' +
                '<thead class="bg-zinc-100 border-b border-zinc-200 text-zinc-700 uppercase font-bold sticky top-0 z-10 text-[10px]"><tr>' +
                  '<th class="py-2 px-2.5 border-r border-zinc-200 w-10 text-center">STT</th>' +
                  '<th class="py-2 px-3 border-r border-zinc-200">Họ và tên VĐV</th>' +
                  '<th class="py-2 px-3 border-r border-zinc-200">Liên hệ</th>' +
                  '<th class="py-2 px-2.5 border-r border-zinc-200 text-center">Cự ly</th>' +
                  '<th class="py-2 px-2.5 border-r border-zinc-200 text-center">Size</th>' +
                  '<th class="py-2 px-2.5 border-r border-zinc-200 text-center">Trạng thái</th>' +
                  '<th class="py-2 px-3 text-right">Thao tác</th>' +
                '</tr></thead>' +
                '<tbody class="divide-y divide-zinc-200 text-[11px]">' + (rows || '<tr><td colspan="7" class="p-6 text-center text-zinc-400">Chưa có thành viên nào trong danh sách.</td></tr>') + '</tbody>' +
              '</table>' +
            '</div>' +
          '</div>' +
          '<div class="bg-zinc-950 text-white p-4 sm:p-5 rounded-lg space-y-3 font-mono">' +
            '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800 pb-3">' +
              '<div><div class="text-xs font-bold text-amber-400 uppercase tracking-wider">QUYẾT TOÁN TỔNG CHO TOÀN BỘ NHÓM (BULK CHECKOUT)</div><div class="text-[11px] text-zinc-400 font-sans mt-0.5">Áp dụng chiết khấu <strong>-' + esc(g.discountPercent) + '%</strong> cho <strong>' + approvedMembers.length + ' VĐV đã duyệt</strong>.</div></div>' +
              '<div class="text-right shrink-0"><div class="text-[10px] text-zinc-400 uppercase">Tổng thanh toán:</div><div class="text-2xl font-black text-amber-400">' + R.formatVnd(bulkTotal) + ' VNĐ</div></div>' +
            '</div>' +
            '<div class="flex justify-end"><button type="button" data-reg-action="leader-bulk-checkout" ' + (approvedMembers.length === 0 ? 'disabled ' : '') + 'class="px-6 py-2.5 bg-amber-400 hover:bg-amber-300 text-zinc-950 font-black uppercase text-xs rounded transition-all cursor-pointer flex items-center gap-2 disabled:opacity-50">' + icon('credit-card', 'w-4 h-4') + '<span>XÁC NHẬN CHỐT &amp; THANH TOÁN TỔNG (' + approvedMembers.length + ' VĐV)</span></button></div>' +
          '</div>' +
        '</div>';
    }

    return (
      '<div class="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-3 sm:p-5 backdrop-blur-xs overflow-y-auto">' +
        '<div class="bg-white border-2 border-zinc-900 rounded-xl max-w-4xl w-full p-0 overflow-hidden shadow-2xl font-mono text-xs my-auto max-h-[92vh] flex flex-col">' +
          '<div class="bg-zinc-950 text-white px-5 py-3.5 flex items-center justify-between border-b border-zinc-800 shrink-0">' +
            '<div class="flex items-center gap-2.5">' +
              '<div class="w-8 h-8 bg-amber-400 text-zinc-950 rounded flex items-center justify-center font-bold">' + icon('sliders', 'w-4 h-4') + '</div>' +
              '<div><div class="font-bold text-sm uppercase tracking-wide flex flex-wrap items-center gap-2"><span>LEADER CONSOLE // ' + esc(g.name) + '</span><span class="text-[10px] bg-zinc-800 text-amber-300 border border-zinc-700 px-2 py-0.5 rounded">#' + esc(g.code) + '</span></div>' +
              '<div class="text-[11px] text-zinc-400">Bảng điều hành duyệt danh sách &amp; thanh toán tập trung của Đội trưởng</div></div>' +
            '</div>' +
            '<button type="button" data-reg-action="close-leader-console" class="text-zinc-400 hover:text-white text-lg font-bold cursor-pointer p-1">✕</button>' +
          '</div>' +
          bodyHtml +
          '<div class="bg-zinc-100 border-t border-zinc-300 px-5 py-3 flex items-center justify-between text-zinc-600 text-[11px] shrink-0">' +
            '<span>Hệ thống quản lý nhóm VnExpress Marathon 2026</span>' +
            '<button type="button" data-reg-action="close-leader-console" class="px-3 py-1 bg-white border border-zinc-300 hover:border-zinc-800 text-zinc-800 rounded font-bold uppercase text-[10px] cursor-pointer">Đóng</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  R.modals = {
    renderAll: function () {
      return renderPrivateGroupModal() + renderFptInboxModal() + renderLeaderConsoleModal();
    },
  };
})(window);
