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
      '<div class="fixed inset-0 z-50 bg-slate-900/45 flex items-center justify-center p-4 backdrop-blur-xs">' +
        '<div class="bg-vm-surface border border-vm-line-subtle rounded-vm-lg max-w-md w-full overflow-hidden shadow-vm-raised font-sans text-xs">' +
          '<div class="bg-vm-surface border-b border-vm-line-subtle px-5 py-4 flex items-center justify-between gap-3">' +
            '<div class="flex items-center gap-3">' +
              '<div class="w-8 h-8 bg-vm-subtle border border-vm-line-subtle rounded-vm-md flex items-center justify-center text-vm-brand shrink-0">' + icon('lock', 'w-4 h-4') + '</div>' +
              '<div>' +
                '<h3 class="font-sans font-bold text-sm text-vm-ink leading-tight">Xác thực mã PIN nhóm kín</h3>' +
                '<span class="text-[11px] font-mono text-vm-ink-subtle">Mã nhóm: #' + esc(g.code) + '</span>' +
              '</div>' +
            '</div>' +
            '<button type="button" data-reg-action="close-group-pin" class="w-8 h-8 rounded-vm-md hover:bg-vm-subtle text-vm-ink-subtle hover:text-vm-ink flex items-center justify-center cursor-pointer transition-colors" aria-label="Đóng">✕</button>' +
          '</div>' +
          '<div class="p-5 sm:p-6 space-y-5">' +
            '<div class="p-4 bg-vm-subtle rounded-vm-md space-y-1.5">' +
              '<div class="font-display font-bold text-lg text-vm-navy uppercase leading-snug">' + esc(g.name) + '</div>' +
              '<div class="text-xs text-vm-ink-muted flex flex-wrap items-center gap-x-2">' +
                '<span>Đội trưởng: <strong class="text-vm-ink font-semibold">' + esc(g.leaderName) + '</strong></span>' +
                '<span aria-hidden="true">·</span>' +
                '<span class="text-vm-brand font-mono vm-tabular font-semibold">Ưu đãi -' + esc(g.discountPercent) + '%</span>' +
              '</div>' +
              (g.description ? '<p class="text-xs text-vm-ink-subtle pt-0.5">' + esc(g.description) + '</p>' : '') +
            '</div>' +
            '<div class="space-y-2">' +
              '<label class="block text-xs font-semibold text-vm-ink">Mã PIN bảo mật do Đội trưởng hoặc BTC cung cấp *</label>' +
              '<input type="password" maxlength="10" data-reg-field="groupPasscodeInput" value="' + esc(s.groupPasscodeInput) + '" placeholder="Nhập mã PIN (vd: ' + esc(g.passcode || '1234') + ')" class="w-full px-3.5 py-2.5 bg-vm-surface border border-vm-line rounded-vm-md text-base font-mono vm-tabular tracking-widest text-center focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 outline-none" />' +
              (s.groupPasscodeError ? '<p class="text-vm-danger-text text-xs font-medium">' + esc(s.groupPasscodeError) + '</p>' : '') +
              '<p class="text-[11px] text-vm-ink-subtle">Mã PIN mẫu: <strong class="font-mono text-vm-ink">' + esc(g.passcode || '1234') + '</strong> (liên hệ ' + esc(g.leaderName) + (g.leaderPhone ? ' - ' + esc(g.leaderPhone) : '') + ').</p>' +
            '</div>' +
          '</div>' +
          '<div class="px-5 sm:px-6 py-4 bg-vm-subtle flex items-center justify-end gap-2.5">' +
            '<button type="button" data-reg-action="close-group-pin" class="px-4 py-2 bg-vm-muted hover:bg-vm-navy hover:text-white text-vm-navy rounded-vm-md font-semibold text-xs cursor-pointer transition-colors vm-focus">Hủy bỏ</button>' +
            '<button type="button" data-reg-action="submit-group-pin" class="px-5 py-2 bg-vm-brand hover:bg-vm-brand-hover text-white rounded-vm-md font-semibold text-xs cursor-pointer transition-colors vm-focus">Xác nhận gia nhập</button>' +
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
      '<div class="fixed inset-0 z-50 bg-slate-900/45 flex items-center justify-center p-4 backdrop-blur-xs">' +
        '<div class="bg-vm-surface border border-vm-line-subtle rounded-vm-lg max-w-lg w-full overflow-hidden shadow-vm-raised font-sans text-xs">' +
          '<div class="bg-vm-surface border-b border-vm-line-subtle px-5 py-4 flex items-center justify-between gap-3">' +
            '<div class="flex items-center gap-3 min-w-0">' +
              '<div class="w-8 h-8 bg-orange-600 text-white font-display font-extrabold flex items-center justify-center text-base rounded-vm-md shrink-0">F</div>' +
              '<div class="min-w-0">' +
                '<div class="font-sans font-bold text-sm text-vm-ink flex items-center gap-1.5">' + icon('inbox', 'w-4 h-4 text-orange-600') + '<span>FPT Corporate Webmail</span></div>' +
                '<div class="text-[11px] font-mono text-vm-ink-subtle truncate">mail.fpt.com.vn</div>' +
              '</div>' +
            '</div>' +
            '<button type="button" data-reg-action="close-fpt-inbox" class="w-8 h-8 rounded-vm-md hover:bg-vm-subtle text-vm-ink-subtle hover:text-vm-ink flex items-center justify-center cursor-pointer transition-colors" aria-label="Đóng">✕</button>' +
          '</div>' +
          '<div class="p-5 bg-vm-subtle space-y-1.5">' +
            '<div class="text-vm-navy font-semibold text-sm">[XÁC THỰC FPT] Mã OTP đăng ký vé VnExpress Marathon ' + esc(city.name) + ' ' + city.year + '</div>' +
            '<div class="text-xs text-vm-ink-muted space-y-0.5">' +
              '<div>Từ: <strong class="text-vm-ink">no-reply.marathon@fpt.com</strong></div>' +
              '<div>Tới: <strong class="text-vm-ink">' + esc(m.email) + '</strong></div>' +
              '<div>Thời gian: <strong>Vừa xong · Hiệu lực 5 phút</strong></div>' +
            '</div>' +
          '</div>' +
          '<div class="p-5 sm:p-6 space-y-4 bg-vm-surface">' +
            '<div class="text-xs sm:text-sm text-vm-ink-secondary space-y-1">' +
              '<p>Kính gửi Cán bộ nhân viên <strong class="text-vm-ink">' + esc(m.fullName) + '</strong>,</p>' +
              '<p class="text-xs text-vm-ink-muted">Đơn vị: <strong class="text-vm-ink">' + esc(m.unit) + '</strong> · Mã nhân viên: <strong class="font-mono text-vm-ink">' + esc(m.staffCode) + '</strong></p>' +
            '</div>' +
            '<div class="p-5 bg-vm-warning-bg border border-dashed border-vm-warning-border rounded-vm-md text-center space-y-1">' +
              '<div class="text-[11px] font-semibold text-vm-warning-text">Mã xác thực OTP của bạn</div>' +
              '<div class="text-4xl font-mono vm-tabular font-bold tracking-widest text-orange-600">' + esc(m.otp) + '</div>' +
              '<div class="text-[11px] text-vm-ink-subtle">Sử dụng 1 lần trong vòng 5 phút</div>' +
            '</div>' +
            '<div class="p-3.5 bg-vm-subtle rounded-vm-md text-xs text-vm-ink-secondary space-y-1">' +
              '<div class="font-semibold text-vm-navy flex items-center gap-1.5">' + icon('shield-alert', 'w-3.5 h-3.5 text-vm-brand') + '<span>Quy định suất chạy nội bộ FPT</span></div>' +
              '<p class="leading-relaxed">Vé sau khi xác thực sẽ khóa cố định theo hồ sơ nhân sự. BTC từ chối sang nhượng suất ưu đãi.</p>' +
            '</div>' +
          '</div>' +
          '<div class="px-5 sm:px-6 py-4 bg-vm-subtle flex items-center justify-between gap-3">' +
            '<button type="button" data-reg-action="close-fpt-inbox" class="px-4 py-2 bg-vm-muted hover:bg-vm-navy hover:text-white text-vm-navy rounded-vm-md font-semibold text-xs cursor-pointer transition-colors vm-focus">Đóng hộp thư</button>' +
            '<button type="button" data-reg-action="autofill-fpt-otp" class="px-5 py-2 bg-vm-brand hover:bg-vm-brand-hover text-white rounded-vm-md font-semibold text-xs cursor-pointer inline-flex items-center gap-1.5 transition-colors vm-focus">' +
              icon('check', 'w-3.5 h-3.5') + '<span>Tự động điền OTP (' + esc(m.otp) + ')</span>' +
            '</button>' +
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
        '<div class="p-6 sm:p-10 space-y-6 overflow-y-auto font-sans">' +
          '<div class="max-w-md mx-auto text-center space-y-2.5">' +
            '<div class="w-12 h-12 bg-vm-brand-soft rounded-vm-md flex items-center justify-center text-vm-brand mx-auto">' + icon('lock', 'w-6 h-6') + '</div>' +
            '<h3 class="font-display font-extrabold text-2xl text-vm-navy uppercase tracking-tight">Xác thực quyền Đội trưởng</h3>' +
            '<p class="text-xs sm:text-sm text-vm-ink-muted leading-relaxed">Khu vực quản trị dành riêng cho Đội trưởng <strong class="text-vm-ink">' + esc(g.leaderName) + '</strong>.</p>' +
          '</div>' +
          '<div class="max-w-sm mx-auto space-y-3.5 bg-vm-subtle p-6 rounded-vm-lg">' +
            '<div>' +
              '<label class="block text-xs font-semibold text-vm-ink mb-1.5">Nhập mã PIN quản trị nhóm</label>' +
              '<input type="password" maxlength="10" data-reg-field="leaderConsolePasscode" value="' + esc(s.leaderConsolePasscode) + '" placeholder="Nhập mã PIN..." class="w-full px-3.5 py-2.5 bg-vm-surface border border-vm-line rounded-vm-md text-center font-mono vm-tabular text-base font-bold tracking-widest focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 outline-none" />' +
            '</div>' +
            (s.leaderConsoleError ? '<div class="text-vm-danger-text text-xs font-medium">' + esc(s.leaderConsoleError) + '</div>' : '') +
            '<button type="button" data-reg-action="leader-login" class="w-full py-2.5 bg-vm-brand hover:bg-vm-brand-hover text-white rounded-vm-md font-semibold text-sm cursor-pointer transition-colors vm-focus">Đăng nhập quản trị</button>' +
            '<div class="pt-1 text-center">' +
              '<button type="button" data-reg-action="leader-quick-login" class="text-xs text-vm-ink-muted hover:text-vm-brand underline cursor-pointer">Đăng nhập nhanh bằng PIN mẫu (' + esc(g.passcode || '2026') + ')</button>' +
            '</div>' +
          '</div>' +
        '</div>';
    } else if (s.leaderBulkCheckoutSuccess) {
      bodyHtml =
        '<div class="p-6 sm:p-10 space-y-6 overflow-y-auto text-center font-sans">' +
          '<div class="w-14 h-14 bg-vm-success-bg rounded-vm-md flex items-center justify-center text-vm-success mx-auto">' + icon('check-circle', 'w-8 h-8') + '</div>' +
          '<div class="space-y-2">' +
            '<span class="inline-block text-xs bg-vm-success-bg text-vm-success-text px-3 py-1 rounded-vm-sm font-semibold">Giao dịch Bulk Checkout hoàn tất</span>' +
            '<h3 class="font-display font-extrabold text-2xl sm:text-3xl text-vm-navy uppercase tracking-tight">Chốt danh sách &amp; thanh toán tổng thành công</h3>' +
            '<p class="text-xs sm:text-sm text-vm-ink-muted max-w-lg mx-auto">Mã đơn tổng <strong class="font-mono text-vm-ink">BULK-VM-2026-' + esc(g.code) + '</strong> cho <strong class="font-mono vm-tabular text-vm-ink">' + approvedMembers.length + ' VĐV</strong> đã được ghi nhận.</p>' +
          '</div>' +
          '<div class="max-w-md mx-auto bg-vm-subtle rounded-vm-lg p-5 text-left space-y-3 text-xs sm:text-sm">' +
            '<div class="flex justify-between gap-3"><span class="text-vm-ink-muted">CLB / Đội nhóm</span><strong class="text-vm-ink text-right">' + esc(g.name) + '</strong></div>' +
            '<div class="flex justify-between gap-3"><span class="text-vm-ink-muted">Số VĐV đã duyệt</span><strong class="font-mono vm-tabular text-vm-ink">' + approvedMembers.length + ' VĐV</strong></div>' +
            '<div class="flex justify-between gap-3"><span class="text-vm-ink-muted">Chiết khấu áp dụng</span><strong class="font-mono vm-tabular text-vm-success-text">-' + esc(g.discountPercent) + '%</strong></div>' +
            '<div class="pt-3 flex justify-between items-baseline gap-3 border-t border-vm-line-subtle">' +
              '<span class="text-xs font-semibold text-vm-ink-secondary">Tổng thanh toán</span>' +
              '<span class="font-mono vm-tabular text-lg font-bold text-vm-ink">' + R.formatVnd(bulkTotal) + ' VNĐ</span>' +
            '</div>' +
          '</div>' +
          '<div class="flex flex-wrap items-center justify-center gap-3">' +
            '<button type="button" data-reg-action="leader-export-csv" class="px-5 py-2.5 bg-vm-navy hover:bg-vm-navy-soft text-white rounded-vm-md font-semibold text-xs sm:text-sm cursor-pointer inline-flex items-center gap-2 transition-colors vm-focus">' + icon('file-spreadsheet', 'w-4 h-4 text-emerald-300') + '<span>Xuất danh sách (CSV)</span></button>' +
            '<button type="button" data-reg-action="leader-back-console" class="px-5 py-2.5 bg-vm-muted hover:bg-vm-navy hover:text-white text-vm-navy rounded-vm-md font-semibold text-xs sm:text-sm cursor-pointer transition-colors vm-focus">Quay lại bảng điều hành</button>' +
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
            '<tr class="' + (isPending ? 'bg-vm-warning-bg/60' : 'even:bg-vm-subtle/60 hover:bg-vm-muted/60') + ' transition-colors">' +
              '<td class="py-2.5 px-3 text-center font-mono vm-tabular text-vm-ink-subtle">' + (idx + 1) + '</td>' +
              '<td class="py-2.5 px-3 font-semibold text-vm-navy"><div>' + esc(m.runnerName) + '</div><div class="text-[11px] font-mono text-vm-ink-subtle font-normal">#' + esc(m.id) + '</div></td>' +
              '<td class="py-2.5 px-3 text-vm-ink-secondary"><div class="font-mono vm-tabular">' + esc(m.phone) + '</div><div class="text-[11px] text-vm-ink-subtle truncate max-w-[160px]">' + esc(m.email) + '</div></td>' +
              '<td class="py-2.5 px-3 text-center"><span class="font-mono vm-tabular font-bold text-vm-navy">' + esc(m.distance) + '</span></td>' +
              '<td class="py-2.5 px-3 text-center font-mono font-semibold text-vm-ink-secondary">' + esc(m.shirtSize) + '</td>' +
              '<td class="py-2.5 px-3 text-center">' +
                (isPending
                  ? '<span class="inline-block px-2 py-0.5 rounded-vm-sm font-semibold text-[11px] bg-vm-warning-bg text-vm-warning-text">Chờ duyệt</span>'
                  : '<span class="inline-block px-2 py-0.5 rounded-vm-sm font-semibold text-[11px] bg-vm-success-bg text-vm-success-text">Đã duyệt</span>') +
              '</td>' +
              '<td class="py-2.5 px-3 text-right">' +
                (isPending
                  ? '<div class="flex items-center justify-end gap-1.5">' +
                      '<button type="button" data-reg-action="leader-approve" data-member-id="' + esc(m.id) + '" class="px-2.5 py-1.5 bg-vm-success hover:opacity-90 text-white rounded-vm-sm text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1">' + icon('user-check', 'w-3 h-3') + '<span>Duyệt</span></button>' +
                      '<button type="button" data-reg-action="leader-reject" data-member-id="' + esc(m.id) + '" class="px-2.5 py-1.5 bg-vm-danger-bg hover:bg-red-100 text-vm-danger-text rounded-vm-sm text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1">' + icon('user-x', 'w-3 h-3') + '<span>Loại</span></button>' +
                    '</div>'
                  : '<button type="button" data-reg-action="leader-reject" data-member-id="' + esc(m.id) + '" class="text-[11px] text-vm-ink-subtle hover:text-vm-danger-text underline cursor-pointer">Xóa khỏi nhóm</button>') +
              '</td>' +
            '</tr>'
          );
        })
        .join('');

      bodyHtml =
        '<div class="p-5 sm:p-6 space-y-5 overflow-y-auto flex-1 font-sans">' +
          '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-vm-subtle p-4 rounded-vm-md">' +
            '<div class="flex flex-wrap items-center gap-3">' +
              '<span class="px-2.5 py-1 rounded-vm-sm text-xs font-semibold inline-flex items-center gap-1.5 ' + (g.isLocked ? 'bg-vm-danger-bg text-vm-danger-text' : 'bg-vm-success-bg text-vm-success-text') + '">' +
                icon(g.isLocked ? 'lock' : 'unlock', 'w-3.5 h-3.5') + '<span>' + (g.isLocked ? 'Cổng gia nhập: Đã khóa sổ' : 'Cổng gia nhập: Đang mở') + '</span></span>' +
              '<span class="text-xs text-vm-ink-muted">Mã PIN: <strong class="font-mono text-vm-navy">' + esc(g.passcode || '2026') + '</strong></span>' +
            '</div>' +
            '<button type="button" data-reg-action="leader-toggle-lock" class="px-3.5 py-2 rounded-vm-md text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5 transition-colors vm-focus ' + (g.isLocked ? 'bg-vm-navy text-white hover:bg-vm-navy-soft' : 'bg-vm-danger-bg text-vm-danger-text hover:bg-red-100') + '">' +
              icon(g.isLocked ? 'unlock' : 'lock', 'w-3.5 h-3.5') + '<span>' + (g.isLocked ? 'Mở lại cổng' : 'Khóa cổng ngay') + '</span>' +
            '</button>' +
          '</div>' +
          '<div class="grid grid-cols-2 sm:grid-cols-4 gap-3.5">' +
            '<div class="bg-vm-subtle p-4 rounded-vm-md"><span class="text-xs text-vm-ink-subtle block">Đã duyệt</span><div class="font-mono vm-tabular text-2xl font-bold text-vm-success-text mt-1">' + approvedMembers.length + ' <span class="text-xs font-sans font-normal text-vm-ink-subtle">VĐV</span></div></div>' +
            '<div class="bg-vm-subtle p-4 rounded-vm-md"><span class="text-xs text-vm-ink-subtle block">Chờ duyệt</span><div class="font-mono vm-tabular text-2xl font-bold text-vm-warning-text mt-1">' + pendingMembers.length + ' <span class="text-xs font-sans font-normal text-vm-ink-subtle">VĐV</span></div></div>' +
            '<div class="bg-vm-subtle p-4 rounded-vm-md"><span class="text-xs text-vm-ink-subtle block">Chiết khấu</span><div class="font-mono vm-tabular text-2xl font-bold text-vm-brand mt-1">-' + esc(g.discountPercent) + '%</div></div>' +
            '<div class="bg-vm-subtle p-4 rounded-vm-md"><span class="text-xs text-vm-ink-subtle block">Bậc tiếp theo</span><div class="font-mono vm-tabular text-2xl font-bold text-vm-navy mt-1">' + (g.discountPercent >= 25 ? 'Tối đa' : '-' + (g.discountPercent + 5) + '%') + '</div></div>' +
          '</div>' +
          '<div class="space-y-3">' +
            '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">' +
              '<h4 class="font-display font-bold text-lg uppercase tracking-tight text-vm-navy flex items-center gap-2">' + icon('users', 'w-4 h-4 text-vm-brand') + '<span>Danh sách VĐV trong nhóm (' + s.leaderGroupMembers.length + ')</span></h4>' +
              '<div class="flex flex-wrap items-center gap-2">' +
                (pendingMembers.length ? '<button type="button" data-reg-action="leader-approve-all" class="px-3.5 py-2 bg-vm-success hover:opacity-90 text-white rounded-vm-md font-semibold text-xs cursor-pointer inline-flex items-center gap-1.5">' + icon('check-square', 'w-3.5 h-3.5') + '<span>Duyệt tất cả (' + pendingMembers.length + ')</span></button>' : '') +
                '<input type="text" data-reg-field="leaderMemberSearch" value="' + esc(s.leaderMemberSearch) + '" placeholder="Lọc tên, cự ly, SĐT..." class="px-3 py-2 bg-vm-surface border border-vm-line rounded-vm-md text-xs focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 outline-none w-48" />' +
              '</div>' +
            '</div>' +
            '<div class="rounded-vm-md overflow-x-auto bg-vm-surface border border-vm-line-subtle max-h-72 scrollbar-thin">' +
              '<table class="w-full text-left text-xs border-collapse">' +
                '<thead class="bg-vm-subtle text-vm-ink border-b border-vm-line-subtle font-semibold sticky top-0 z-10 text-[11px]"><tr>' +
                  '<th class="py-2.5 px-3 w-12 text-center">STT</th>' +
                  '<th class="py-2.5 px-3">Họ và tên VĐV</th>' +
                  '<th class="py-2.5 px-3">Liên hệ</th>' +
                  '<th class="py-2.5 px-3 text-center">Cự ly</th>' +
                  '<th class="py-2.5 px-3 text-center">Size</th>' +
                  '<th class="py-2.5 px-3 text-center">Trạng thái</th>' +
                  '<th class="py-2.5 px-3 text-right">Thao tác</th>' +
                '</tr></thead>' +
                '<tbody class="text-xs">' + (rows || '<tr><td colspan="7" class="p-8 text-center text-vm-ink-subtle">Chưa có thành viên nào trong danh sách.</td></tr>') + '</tbody>' +
              '</table>' +
            '</div>' +
          '</div>' +
          '<div class="bg-vm-subtle border border-vm-line-subtle p-5 rounded-vm-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">' +
            '<div class="space-y-1">' +
              '<div class="font-sans font-bold text-sm text-vm-ink">Quyết toán tổng nhóm (Bulk Checkout)</div>' +
              '<div class="text-xs text-vm-ink-muted">Áp dụng chiết khấu <strong class="text-vm-ink font-mono vm-tabular">-' + esc(g.discountPercent) + '%</strong> cho <strong class="text-vm-ink font-mono vm-tabular">' + approvedMembers.length + ' VĐV</strong> đã duyệt.</div>' +
            '</div>' +
            '<div class="flex flex-col sm:flex-row sm:items-center gap-4 shrink-0">' +
              '<div class="text-left sm:text-right">' +
                '<div class="text-[11px] text-vm-ink-subtle">Tổng thanh toán</div>' +
                '<div class="font-mono vm-tabular text-xl sm:text-2xl font-bold text-vm-ink">' + R.formatVnd(bulkTotal) + ' <span class="text-xs font-sans font-medium text-vm-ink-subtle">VNĐ</span></div>' +
              '</div>' +
              '<button type="button" data-reg-action="leader-bulk-checkout" ' + (approvedMembers.length === 0 ? 'disabled ' : '') + 'class="px-5 py-2.5 bg-vm-brand hover:bg-vm-brand-hover text-white font-semibold text-xs sm:text-sm rounded-vm-md transition-colors cursor-pointer inline-flex items-center justify-center gap-2 disabled:opacity-50 whitespace-nowrap vm-focus">' +
                icon('credit-card', 'w-4 h-4') + '<span>Chốt &amp; thanh toán (' + approvedMembers.length + ')</span>' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    return (
      '<div class="fixed inset-0 z-50 bg-slate-900/45 flex items-center justify-center p-3 sm:p-5 backdrop-blur-xs overflow-y-auto">' +
        '<div class="bg-vm-surface border border-vm-line-subtle rounded-vm-lg max-w-4xl w-full overflow-hidden shadow-vm-raised font-sans text-xs my-auto max-h-[92vh] flex flex-col">' +
          '<div class="bg-vm-surface border-b border-vm-line-subtle px-5 sm:px-6 py-4 flex items-center justify-between gap-3 shrink-0">' +
            '<div class="flex items-center gap-3 min-w-0">' +
              '<div class="w-9 h-9 bg-vm-brand-soft text-vm-brand rounded-vm-md flex items-center justify-center shrink-0">' + icon('sliders', 'w-4 h-4') + '</div>' +
              '<div class="min-w-0">' +
                '<div class="font-sans font-bold text-sm sm:text-base text-vm-ink flex flex-wrap items-center gap-2">' +
                  '<span class="truncate">Leader Console · ' + esc(g.name) + '</span>' +
                  '<span class="text-xs font-mono text-vm-ink-subtle font-normal">#' + esc(g.code) + '</span>' +
                '</div>' +
                '<div class="text-xs text-vm-ink-muted">Bảng điều hành duyệt danh sách &amp; thanh toán tập trung của Đội trưởng</div>' +
              '</div>' +
            '</div>' +
            '<button type="button" data-reg-action="close-leader-console" class="w-8 h-8 rounded-vm-md hover:bg-vm-subtle text-vm-ink-subtle hover:text-vm-ink flex items-center justify-center cursor-pointer transition-colors shrink-0" aria-label="Đóng">✕</button>' +
          '</div>' +
          bodyHtml +
          '<div class="bg-vm-subtle px-5 sm:px-6 py-3 flex items-center justify-between text-vm-ink-muted text-xs shrink-0">' +
            '<span>Hệ thống quản lý nhóm VnExpress Marathon 2026</span>' +
            '<button type="button" data-reg-action="close-leader-console" class="px-4 py-1.5 bg-vm-surface hover:bg-vm-navy hover:text-white text-vm-navy rounded-vm-md font-semibold text-xs cursor-pointer transition-colors vm-focus">Đóng</button>' +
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
