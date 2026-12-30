(function (window) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;
  var R = VM.register;

  var DIST_COLORS = {
    '42KM': '#9F1239',
    '21KM': '#0B192C',
    '10KM': '#0F766E',
    '5KM': '#334155',
  };

  function renderCategoryCards() {
    var s = R.state;
    var cats = VM.data.REG_CATEGORIES || [];
    return cats
      .map(function (cat) {
        var isSel = s.selectedCategory === cat.id;
        var cardCls = isSel
          ? 'bg-vm-brand-soft/45 border border-vm-brand-border text-vm-ink border-t-2 border-t-vm-brand'
          : 'bg-vm-subtle border border-transparent hover:bg-vm-muted/75 text-vm-ink border-t-2 border-t-transparent';
        var tagCls = isSel
          ? 'bg-vm-brand text-white'
          : 'bg-vm-surface text-vm-brand border border-vm-brand-border';
        var descCls = 'text-vm-ink-muted';
        var footCls = isSel ? 'text-vm-brand' : 'text-vm-ink-subtle';

        return (
          '<button type="button" data-reg-action="select-category" data-category="' + esc(cat.id) + '" class="p-4 sm:p-5 rounded-vm-md text-left transition-colors cursor-pointer flex flex-col justify-between vm-focus ' + cardCls + '">' +
            '<div class="space-y-2.5">' +
              '<div class="flex items-start justify-between gap-2">' +
                '<span class="font-display font-bold text-base uppercase tracking-tight leading-snug">' + esc(cat.title) + '</span>' +
                '<span class="text-[10px] font-mono vm-tabular px-2 py-0.5 rounded-vm-sm font-bold shrink-0 whitespace-nowrap ' + tagCls + '">' + esc(cat.discount) + '</span>' +
              '</div>' +
              '<p class="text-xs font-sans leading-relaxed ' + descCls + '">' + esc(cat.desc) + '</p>' +
            '</div>' +
            '<div class="mt-4 pt-2 flex items-center justify-between text-xs font-sans font-semibold ' + footCls + '">' +
              '<span>' + (isSel ? 'Đang chọn' : 'Chọn gói này') + '</span>' +
              icon(isSel ? 'check' : 'chevron-right', 'w-3.5 h-3.5') +
            '</div>' +
          '</button>'
        );
      })
      .join('');
  }

  function renderGroupPanel() {
    var s = R.state;
    var filteredGroups = R.getFilteredGroups();

    var policyTable =
      '<div class="bg-vm-surface border border-vm-line-subtle rounded-vm-md overflow-hidden">' +
        '<div class="bg-vm-subtle border-b border-vm-line-subtle text-vm-ink px-4 py-3 flex flex-wrap items-center justify-between gap-2">' +
          '<div class="flex items-center gap-2 font-sans font-bold text-sm">' +
            icon('file-spreadsheet', 'w-4 h-4 text-vm-brand') +
            '<span>Bảng chính sách chiết khấu nhóm &amp; quy định giao dịch</span>' +
          '</div>' +
          '<span class="text-[11px] font-sans text-vm-ink-subtle">BTC VnExpress Marathon</span>' +
        '</div>' +
        '<div class="overflow-x-auto">' +
          '<table class="w-full text-left text-xs font-sans border-collapse">' +
            '<thead><tr class="bg-vm-muted text-vm-navy font-semibold">' +
              '<th class="py-3 px-4 w-1/4">Số lượng thành viên</th>' +
              '<th class="py-3 px-4 w-1/6 text-right">Chiết khấu</th>' +
              '<th class="py-3 px-4">Ghi chú &amp; quy chế thanh toán</th>' +
            '</tr></thead>' +
            '<tbody class="text-vm-ink-secondary">' +
              '<tr class="hover:bg-vm-subtle/80">' +
                '<td class="py-2.5 px-4 font-semibold text-vm-ink">Từ 20 đến 50 thành viên</td>' +
                '<td class="py-2.5 px-4 text-right font-mono vm-tabular font-bold text-vm-success-text">-5%</td>' +
                '<td class="py-3 px-4 align-top" rowspan="5">' +
                  '<div class="space-y-2 text-xs leading-relaxed">' +
                    '<p><strong class="text-vm-ink">1.</strong> Giá vé áp dụng theo mức vé bán tại từng giai đoạn.</p>' +
                    '<p class="text-vm-warning-text bg-vm-warning-bg p-3 rounded-vm-md"><strong>Quan trọng:</strong> Chiết khấu nhóm áp dụng trên <strong>mỗi giao dịch thanh toán</strong> (không cộng dồn). Danh sách thành viên do Đội trưởng chốt và thanh toán 1 lần duy nhất (Bulk Checkout).</p>' +
                    '<p><strong class="text-vm-ink">3.</strong> Thời hạn đăng ký theo từng giai đoạn cho tới ngày đóng cổng bán vé.</p>' +
                    '<p><strong class="text-vm-ink">4.</strong> Trưởng nhóm hoàn tất thanh toán sớm; BTC ngừng nhận đăng ký khi đủ số lượng.</p>' +
                  '</div>' +
                '</td>' +
              '</tr>' +
              '<tr class="bg-vm-subtle/60 hover:bg-vm-muted/60"><td class="py-2.5 px-4 font-semibold text-vm-ink">Từ 51 đến 100 thành viên</td><td class="py-2.5 px-4 text-right font-mono vm-tabular font-bold text-vm-success-text">-10%</td></tr>' +
              '<tr class="hover:bg-vm-subtle/80"><td class="py-2.5 px-4 font-semibold text-vm-ink">Từ 101 đến 500 thành viên</td><td class="py-2.5 px-4 text-right font-mono vm-tabular font-bold text-vm-success-text">-15%</td></tr>' +
              '<tr class="bg-vm-subtle/60 hover:bg-vm-muted/60"><td class="py-2.5 px-4 font-semibold text-vm-ink">Từ 501 đến 1.000 thành viên</td><td class="py-2.5 px-4 text-right font-mono vm-tabular font-bold text-vm-success-text">-20%</td></tr>' +
              '<tr class="hover:bg-vm-subtle/80"><td class="py-2.5 px-4 font-semibold text-vm-ink">Từ 1.001 đến 10.000 thành viên</td><td class="py-2.5 px-4 text-right font-mono vm-tabular font-bold text-vm-success-text">-25%</td></tr>' +
              '<tr class="bg-vm-brand-soft/45 font-semibold">' +
                '<td class="py-3 px-4 text-vm-brand">Nhóm doanh nghiệp thuộc Tập đoàn FPT</td>' +
                '<td class="py-3 px-4 text-right font-mono vm-tabular font-bold text-vm-brand">-20%</td>' +
                '<td class="py-3 px-4 text-vm-ink-secondary font-normal">Đăng ký qua Tổng hội/VP các công ty của Tập đoàn hoặc liên hệ <strong class="text-vm-ink">vmarathon@vnexpress.net</strong>.</td>' +
              '</tr>' +
            '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>';

    var leaderBanner =
      '<div class="bg-vm-surface border border-vm-line-subtle rounded-vm-md p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">' +
        '<div class="space-y-1.5">' +
          '<div class="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs font-sans">' +
            '<span class="font-bold text-vm-ink">Dành cho Đội trưởng (Leader Console)</span>' +
            '<span class="text-vm-ink-subtle">Quản trị bảo mật bằng mã PIN</span>' +
          '</div>' +
          '<p class="text-xs sm:text-sm text-vm-ink-muted font-sans leading-relaxed max-w-2xl">Đội trưởng có quyền <strong class="text-vm-ink">Duyệt (Approve)</strong> hoặc <strong class="text-vm-ink">Loại bỏ (Reject)</strong> thành viên, khóa cổng gia nhập và chốt đơn thanh toán tập trung một lần.</p>' +
        '</div>' +
        '<button type="button" data-reg-action="open-leader-console" data-group-id="' + esc((s.selectedGroup && s.selectedGroup.id) || (s.groups[0] && s.groups[0].id) || '') + '" class="px-5 py-2.5 bg-vm-surface border border-vm-line hover:bg-vm-subtle text-vm-ink font-sans font-semibold text-xs sm:text-sm rounded-vm-md transition-colors cursor-pointer shrink-0 inline-flex items-center justify-center gap-2 whitespace-nowrap vm-focus">' +
          icon('sliders', 'w-4 h-4 text-vm-brand') + '<span>Mở Leader Console</span>' +
        '</button>' +
      '</div>';

    var bodyHtml = '';
    if (s.selectedGroup) {
      var g = s.selectedGroup;
      var pct = Math.min(100, Math.round(((g.approvedCount || g.memberCount) / Math.max(1, g.targetCount)) * 100));
      bodyHtml =
        '<div class="bg-vm-surface rounded-vm-md p-5 sm:p-6 space-y-4">' +
          '<div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4">' +
            '<div class="space-y-1.5">' +
              '<div class="flex flex-wrap items-center gap-2 text-xs font-sans">' +
                '<span class="inline-flex items-center gap-1.5 bg-vm-success-bg text-vm-success-text px-2 py-0.5 rounded-vm-sm font-semibold">' + icon('check-circle', 'w-3.5 h-3.5') + '<span>Đã gửi yêu cầu gia nhập</span></span>' +
                '<span class="font-mono vm-tabular bg-vm-navy text-white px-2 py-0.5 rounded-vm-sm font-bold text-[11px]">-' + esc(g.discountPercent) + '%</span>' +
                (g.isLocked ? '<span class="inline-flex items-center gap-1 bg-vm-danger-bg text-vm-danger-text px-2 py-0.5 rounded-vm-sm font-semibold">' + icon('lock', 'w-3 h-3') + '<span>Đã khóa sổ</span></span>' : '') +
              '</div>' +
              '<h5 class="font-display font-bold text-xl uppercase text-vm-navy">' + esc(g.name) + '</h5>' +
              '<div class="text-xs font-sans text-vm-ink-muted flex flex-wrap items-center gap-x-2 gap-y-1">' +
                '<span>Mã nhóm: <strong class="font-mono text-vm-ink">#' + esc(g.code) + '</strong></span>' +
                '<span aria-hidden="true">·</span>' +
                '<span>Đội trưởng: <strong class="text-vm-ink">' + esc(g.leaderName) + '</strong></span>' +
                (g.leaderPhone ? '<span aria-hidden="true">·</span><span>Liên hệ: <strong class="font-mono vm-tabular text-vm-ink">' + esc(g.leaderPhone) + '</strong></span>' : '') +
              '</div>' +
            '</div>' +
            '<div class="flex flex-wrap items-center gap-2 shrink-0">' +
              '<button type="button" data-reg-action="open-leader-console" data-group-id="' + esc(g.id) + '" class="px-4 py-2 bg-vm-surface border border-vm-line hover:bg-vm-subtle text-vm-ink rounded-vm-md text-xs font-sans font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap vm-focus">' +
                icon('sliders', 'w-3.5 h-3.5 text-vm-brand') + '<span>Bảng Đội trưởng</span>' +
              '</button>' +
              '<button type="button" data-reg-action="clear-selected-group" class="px-4 py-2 bg-vm-muted hover:bg-slate-200 text-vm-ink rounded-vm-md text-xs font-sans font-semibold transition-colors cursor-pointer whitespace-nowrap vm-focus">Đổi nhóm khác</button>' +
            '</div>' +
          '</div>' +
          '<div class="p-4 bg-vm-warning-bg rounded-vm-md text-xs font-sans space-y-1">' +
            '<div class="flex items-center gap-2 text-vm-warning-text font-semibold">' + icon('clock', 'w-4 h-4') + '<span>Trạng thái thành viên: Chờ Đội trưởng duyệt</span></div>' +
            '<p class="text-vm-ink-secondary leading-relaxed">Đội trưởng <strong class="text-vm-ink">' + esc(g.leaderName) + '</strong> sẽ duyệt bạn vào danh sách chính thức và thanh toán tổng cho cả đoàn.</p>' +
          '</div>' +
          '<div class="space-y-2 text-xs font-sans">' +
            '<div class="flex items-center justify-between text-vm-ink-muted">' +
              '<span>Quy mô hiện tại</span>' +
              '<span class="font-semibold text-vm-ink font-mono vm-tabular">' + esc(g.approvedCount || g.memberCount) + ' / ' + esc(g.targetCount) + ' VĐV</span>' +
            '</div>' +
            '<div class="w-full bg-vm-muted h-2 rounded-vm-sm overflow-hidden"><div class="bg-vm-brand h-full" style="width:' + pct + '%"></div></div>' +
          '</div>' +
        '</div>';
    } else {
      var tabs =
        '<div class="inline-flex flex-wrap items-center gap-1 p-1 bg-vm-muted rounded-vm-md font-sans text-xs">' +
          '<button type="button" data-reg-action="group-tab" data-tab="search" class="px-4 py-2 rounded-vm-sm font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap vm-focus ' +
            (s.groupActiveTab === 'search' ? 'bg-vm-surface text-vm-navy' : 'text-vm-ink-muted hover:text-vm-navy') + '">' +
            icon('search', 'w-3.5 h-3.5') + '<span>Tìm &amp; gia nhập nhóm (' + s.groups.length + ')</span>' +
          '</button>' +
          '<button type="button" data-reg-action="group-tab" data-tab="create" class="px-4 py-2 rounded-vm-sm font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap vm-focus ' +
            (s.groupActiveTab === 'create' ? 'bg-vm-surface text-vm-navy' : 'text-vm-ink-muted hover:text-vm-navy') + '">' +
            icon('plus-circle', 'w-3.5 h-3.5') + '<span>Đăng ký mở nhóm mới</span>' +
          '</button>' +
        '</div>';

      if (s.groupActiveTab === 'search') {
        var listHtml = filteredGroups.length
          ? filteredGroups
              .map(function (grp) {
                return (
                  '<div class="p-4 bg-vm-surface hover:bg-vm-muted/45 rounded-vm-md transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs font-sans">' +
                    '<div class="space-y-1.5">' +
                      '<div class="flex flex-wrap items-center gap-2">' +
                        '<span class="font-display font-bold text-base text-vm-navy uppercase">' + esc(grp.name) + '</span>' +
                        '<span class="font-mono text-[11px] text-vm-ink-muted">#' + esc(grp.code) + '</span>' +
                        '<span aria-hidden="true" class="text-slate-300">·</span>' +
                        (grp.isLocked
                          ? '<span class="inline-flex items-center gap-1 bg-vm-danger-bg text-vm-danger-text px-2 py-0.5 rounded-vm-sm text-[11px] font-semibold">' + icon('lock', 'w-3 h-3') + '<span>Đã khóa sổ</span></span>'
                          : '<span class="inline-flex items-center gap-1 bg-vm-warning-bg text-vm-warning-text px-2 py-0.5 rounded-vm-sm text-[11px] font-semibold">' + icon('lock', 'w-3 h-3') + '<span>Bảo vệ bằng PIN</span></span>') +
                      '</div>' +
                      '<div class="text-xs text-vm-ink-muted flex flex-wrap items-center gap-x-2 gap-y-0.5">' +
                        '<span>Đội trưởng: <strong class="text-vm-ink font-semibold">' + esc(grp.leaderName) + '</strong></span>' +
                        '<span aria-hidden="true">·</span>' +
                        '<span>Quy mô: <strong class="font-mono vm-tabular text-vm-ink">' + esc(grp.approvedCount || grp.memberCount) + '/' + esc(grp.targetCount) + ' VĐV</strong></span>' +
                        '<span aria-hidden="true">·</span>' +
                        '<span class="text-vm-brand font-semibold font-mono vm-tabular">Ưu đãi -' + esc(grp.discountPercent) + '%</span>' +
                      '</div>' +
                      '<div class="text-[11px] text-vm-ink-subtle flex items-center gap-1.5">' + icon('key', 'w-3 h-3') + '<span>Liên hệ PIN: <strong class="text-vm-ink-secondary">' + esc(grp.leaderPhone || 'Hotline BTC') + '</strong></span></div>' +
                      (grp.description ? '<p class="text-[11px] text-vm-ink-subtle">' + esc(grp.description) + '</p>' : '') +
                    '</div>' +
                    '<div class="flex flex-wrap items-center gap-2 shrink-0">' +
                      '<button type="button" data-reg-action="open-leader-console" data-group-id="' + esc(grp.id) + '" class="px-3.5 py-2 bg-vm-muted hover:bg-slate-200 text-vm-ink font-semibold text-xs rounded-vm-md transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap vm-focus">' +
                        icon('sliders', 'w-3.5 h-3.5') + '<span>Bảng Đội trưởng</span>' +
                      '</button>' +
                      '<button type="button" ' + (grp.isLocked ? 'disabled ' : '') + 'data-reg-action="open-group-pin" data-group-id="' + esc(grp.id) + '" class="px-4 py-2 bg-vm-brand hover:bg-vm-brand-hover text-white font-semibold text-xs rounded-vm-md transition-colors cursor-pointer shrink-0 inline-flex items-center justify-center gap-1.5 disabled:opacity-50 whitespace-nowrap vm-focus">' +
                        icon('lock', 'w-3.5 h-3.5') + '<span>' + (grp.isLocked ? 'Đã khóa sổ' : 'Gia nhập nhóm') + '</span>' +
                      '</button>' +
                    '</div>' +
                  '</div>'
                );
              })
              .join('')
          : '<div class="p-8 bg-vm-surface rounded-vm-md text-center space-y-3">' +
              '<div class="w-10 h-10 mx-auto rounded-vm-md bg-vm-muted flex items-center justify-center text-vm-ink-subtle">' + icon('users', 'w-5 h-5') + '</div>' +
              '<div class="text-sm font-semibold text-vm-ink">Không tìm thấy nhóm phù hợp với từ khóa "' + esc(s.groupSearchQuery) + '"</div>' +
              '<div class="pt-1 flex flex-wrap items-center justify-center gap-2">' +
                '<button type="button" data-reg-action="clear-group-search" class="px-4 py-2 bg-vm-muted hover:bg-vm-navy hover:text-white text-vm-navy rounded-vm-md text-xs font-semibold cursor-pointer transition-colors vm-focus">Xem tất cả nhóm</button>' +
                '<button type="button" data-reg-action="group-tab" data-tab="create" class="px-4 py-2 bg-vm-brand hover:bg-vm-brand-hover text-white rounded-vm-md text-xs font-semibold cursor-pointer transition-colors vm-focus">Mở nhóm mới</button>' +
              '</div>' +
            '</div>';

        bodyHtml =
          '<div class="space-y-4">' +
            tabs +
            '<div class="space-y-3 font-sans">' +
              '<div class="relative">' +
                '<span class="absolute left-3.5 top-3 text-vm-ink-subtle pointer-events-none">' + icon('search', 'w-4 h-4') + '</span>' +
                '<input type="text" data-reg-field="groupSearchQuery" value="' + esc(s.groupSearchQuery) + '" placeholder="Tìm tên CLB (vd: VnExpress, Nha Trang, HRC), tên Đội trưởng hoặc mã nhóm..." class="w-full pl-10 pr-24 py-2.5 bg-vm-surface border border-vm-line rounded-vm-md text-sm text-vm-ink placeholder:text-vm-ink-subtle focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 outline-none transition-colors" />' +
                (s.groupSearchQuery ? '<button type="button" data-reg-action="clear-group-search" class="absolute right-3 top-2 text-xs font-medium text-vm-ink-muted hover:text-vm-brand px-2 py-1 cursor-pointer">Xóa tìm</button>' : '') +
              '</div>' +
              '<div class="space-y-2.5 max-h-80 overflow-y-auto scrollbar-thin pr-1">' + listHtml + '</div>' +
              (s.validationErrors.groupClubName ? '<span class="text-xs font-sans font-medium text-vm-danger-text block">' + esc(s.validationErrors.groupClubName) + '</span>' : '') +
            '</div>' +
          '</div>';
      } else {
        var canCreate = s.newGroupName.trim() && s.newGroupLeader.trim() && s.newGroupPasscode.length >= 4 && !s.isCreatingGroup;
        bodyHtml =
          '<div class="space-y-4">' +
            tabs +
            '<div class="bg-vm-surface p-5 sm:p-6 rounded-vm-md space-y-4 font-sans text-xs">' +
              '<div class="p-3.5 bg-vm-info-bg text-vm-info-text rounded-vm-md text-xs leading-relaxed">' +
                '<strong>Chính sách nhóm chạy chính thức:</strong> Đội nhóm từ 20 thành viên trở lên được cấp mã nhóm riêng và tự động áp dụng bậc chiết khấu từ 5% đến 25%.' +
              '</div>' +
              '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">' +
                '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">Tên Câu lạc bộ / Đội nhóm *</label>' +
                  '<input type="text" data-reg-field="newGroupName" value="' + esc(s.newGroupName) + '" placeholder="VD: CLB CHẠY BỘ NHA TRANG" class="w-full px-3.5 py-2.5 bg-vm-surface border border-vm-line rounded-vm-md text-sm text-vm-ink uppercase focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 outline-none transition-colors" /></div>' +
                '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">Họ tên Đội trưởng / Người đại diện *</label>' +
                  '<input type="text" data-reg-field="newGroupLeader" value="' + esc(s.newGroupLeader) + '" placeholder="NGUYỄN VĂN A" class="w-full px-3.5 py-2.5 bg-vm-surface border border-vm-line rounded-vm-md text-sm text-vm-ink uppercase focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 outline-none transition-colors" /></div>' +
                '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">Số điện thoại Đội trưởng *</label>' +
                  '<input type="tel" data-reg-field="newGroupPhone" value="' + esc(s.newGroupPhone) + '" placeholder="0912 345 678" class="w-full px-3.5 py-2.5 bg-vm-surface border border-vm-line rounded-vm-md text-sm text-vm-ink font-mono vm-tabular focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 outline-none transition-colors" /></div>' +
                '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">Quy mô dự kiến (bậc chiết khấu)</label>' +
                  '<select data-reg-field="newGroupTarget" class="w-full px-3.5 py-2.5 bg-vm-surface border border-vm-line rounded-vm-md text-sm text-vm-ink focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 outline-none cursor-pointer transition-colors">' +
                    [
                      [50, 'Từ 20 - 50 VĐV (Chiết khấu -5%)'],
                      [100, 'Từ 51 - 100 VĐV (Chiết khấu -10%)'],
                      [500, 'Từ 101 - 500 VĐV (Chiết khấu -15%)'],
                      [1000, 'Từ 501 - 1.000 VĐV (Chiết khấu -20%)'],
                      [2000, 'Từ 1.001 VĐV trở lên (Chiết khấu -25%)'],
                    ]
                      .map(function (o) {
                        return '<option value="' + o[0] + '"' + (Number(s.newGroupTarget) === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
                      })
                      .join('') +
                  '</select></div>' +
              '</div>' +
              '<div class="pt-2">' +
                '<label class="block text-xs font-semibold text-vm-ink mb-1.5">Mã PIN bảo mật nhóm (4 - 6 chữ số) *</label>' +
                '<div class="max-w-xs">' +
                  '<input type="text" maxlength="6" data-reg-field="newGroupPasscode" value="' + esc(s.newGroupPasscode) + '" placeholder="Ví dụ: 1234 hoặc 8888" class="w-full px-3.5 py-2.5 bg-vm-surface border border-vm-line rounded-vm-md text-sm font-mono vm-tabular font-bold tracking-widest focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 outline-none transition-colors" />' +
                  '<p class="text-[11px] text-vm-ink-subtle mt-1.5">Đội trưởng dùng mã PIN này để đăng nhập Leader Console.</p>' +
                '</div>' +
              '</div>' +
              '<div class="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">' +
                '<span class="text-xs text-vm-ink-subtle">Doanh nghiệp cần xuất hóa đơn VAT toàn đoàn vui lòng liên hệ Hotline BTC: <strong class="font-mono vm-tabular text-vm-ink-secondary">0966.559.155</strong></span>' +
                '<button type="button" data-reg-action="create-group" ' + (canCreate ? '' : 'disabled ') + 'class="px-5 py-2.5 bg-vm-brand hover:bg-vm-brand-hover active:bg-vm-brand-active text-white font-sans font-semibold text-sm rounded-vm-md transition-colors cursor-pointer inline-flex items-center justify-center gap-2 disabled:opacity-50 shrink-0 whitespace-nowrap vm-focus">' +
                  (s.isCreatingGroup ? icon('loader-2', 'w-4 h-4 animate-spin') + '<span>Đang tạo nhóm...</span>' : icon('check', 'w-4 h-4') + '<span>Tạo &amp; gia nhập nhóm</span>') +
                '</button>' +
              '</div>' +
            '</div>' +
          '</div>';
      }
    }

    return (
      '<div class="mt-6 p-5 sm:p-6 bg-vm-subtle rounded-vm-lg space-y-5">' +
        '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">' +
          '<div class="flex items-center gap-2">' +
            icon('users', 'w-5 h-5 text-vm-brand') +
            '<h4 class="font-display font-bold text-lg uppercase tracking-tight text-vm-navy">Hệ thống đăng ký theo nhóm &amp; câu lạc bộ</h4>' +
          '</div>' +
          '<span class="text-xs font-mono vm-tabular font-semibold text-vm-brand">Ưu đãi từ -5% đến -25%</span>' +
        '</div>' +
        policyTable +
        leaderBanner +
        bodyHtml +
      '</div>'
    );
  }

  function renderFptPanel() {
    var s = R.state;
    var units = VM.data.REG_FPT_UNITS || [];
    var content = '';

    if (s.fptVerifiedData && s.fptVerifiedData.isVerified) {
      var v = s.fptVerifiedData;
      content =
        '<div class="p-5 bg-vm-success-bg rounded-vm-md space-y-4 font-sans">' +
          '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">' +
            '<div class="flex items-center gap-3">' +
              '<span class="w-9 h-9 rounded-vm-md bg-vm-success text-white flex items-center justify-center shrink-0">' + icon('check-circle', 'w-5 h-5') + '</span>' +
              '<div>' +
                '<span class="font-display font-bold text-lg text-vm-success-text block leading-tight">Xác thực nhân viên FPT thành công</span>' +
                '<span class="text-xs text-vm-success-text">Mã kích hoạt ưu đãi: <strong class="font-mono">' + esc(v.verificationCode) + '</strong></span>' +
              '</div>' +
            '</div>' +
            '<button type="button" data-reg-action="fpt-reset" class="px-4 py-2 bg-vm-surface hover:bg-vm-navy hover:text-white text-vm-navy rounded-vm-md text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap vm-focus">Đổi tài khoản khác</button>' +
          '</div>' +
          '<div class="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs bg-vm-surface/80 p-4 rounded-vm-md">' +
            '<div><span class="text-vm-ink-subtle block mb-0.5">Họ và tên</span><strong class="text-vm-ink">' + esc(v.fullName) + '</strong></div>' +
            '<div><span class="text-vm-ink-subtle block mb-0.5">Đơn vị công tác</span><strong class="text-vm-ink">' + esc(v.unit) + '</strong></div>' +
            '<div><span class="text-vm-ink-subtle block mb-0.5">Mã nhân viên</span><strong class="font-mono text-vm-ink">' + esc(v.staffCode) + '</strong></div>' +
            '<div><span class="text-vm-ink-subtle block mb-0.5">Email công vụ</span><strong class="text-vm-ink truncate block">' + esc(v.email) + '</strong></div>' +
          '</div>' +
          '<div class="flex items-center gap-2 text-xs text-vm-success-text">' +
            icon('lock', 'w-3.5 h-3.5 shrink-0') +
            '<span>Thông tin Họ tên, SĐT và Email của VĐV ở Bước 2 đã được khóa theo hồ sơ nhân sự.</span>' +
          '</div>' +
        '</div>';
    } else {
      var sendDisabled = s.fptIsSubmitting || s.fptOtpCountdown > 0 || !s.fptEmail || !s.fptFullName || !s.fptStaffCode;
      content =
        '<div class="space-y-4 font-sans">' +
          '<div class="p-3.5 bg-vm-info-bg text-vm-info-text rounded-vm-md text-xs leading-relaxed">' +
            '<strong>Quy trình xác thực nội bộ:</strong> Ưu đãi 20% chỉ áp dụng cho CBNV Tập đoàn FPT. Nhập đầy đủ thông tin và xác nhận mã OTP gửi về email công vụ.' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">' +
            '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">Họ và tên nhân viên *</label>' +
              '<input type="text" data-reg-field="fptFullName" value="' + esc(s.fptFullName) + '" placeholder="VD: LÊ QUỐC TUẤN" class="w-full px-3.5 py-2.5 bg-vm-surface border border-vm-line rounded-vm-md text-sm text-vm-ink uppercase focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 outline-none transition-colors" /></div>' +
            '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">Số điện thoại cá nhân *</label>' +
              '<input type="tel" data-reg-field="fptPhone" value="' + esc(s.fptPhone) + '" placeholder="0903 889 911" class="w-full px-3.5 py-2.5 bg-vm-surface border border-vm-line rounded-vm-md text-sm font-mono vm-tabular text-vm-ink focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 outline-none transition-colors" /></div>' +
            '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">Đơn vị công tác (CTTV) *</label>' +
              '<select data-reg-field="fptUnit" class="w-full px-3.5 py-2.5 bg-vm-surface border border-vm-line rounded-vm-md text-sm text-vm-ink focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 outline-none cursor-pointer transition-colors">' +
                units.map(function (u) { return '<option value="' + esc(u.value) + '"' + (s.fptUnit === u.value ? ' selected' : '') + '>' + esc(u.label) + '</option>'; }).join('') +
              '</select></div>' +
            '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">Mã nhân viên (Staff ID) *</label>' +
              '<input type="text" data-reg-field="fptStaffCode" value="' + esc(s.fptStaffCode) + '" placeholder="Ví dụ: TUANLQ2" class="w-full px-3.5 py-2.5 bg-vm-surface border border-vm-line rounded-vm-md text-sm font-mono uppercase text-vm-ink focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 outline-none transition-colors" /></div>' +
            '<div class="sm:col-span-2"><label class="block text-xs font-semibold text-vm-ink mb-1.5">Email công vụ FPT (@fpt.com, @fsoft, @vnexpress, @ftel...) *</label>' +
              '<div class="flex flex-col sm:flex-row gap-2">' +
                '<input type="email" data-reg-field="fptEmail" value="' + esc(s.fptEmail) + '" placeholder="tuan.le@fpt.com" class="flex-1 px-3.5 py-2.5 bg-vm-surface border border-vm-line rounded-vm-md text-sm text-vm-ink focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 outline-none transition-colors" />' +
                '<button type="button" data-reg-action="fpt-send-otp" ' + (sendDisabled ? 'disabled ' : '') + 'class="px-5 py-2.5 bg-vm-muted hover:bg-slate-200 text-vm-ink rounded-vm-md font-semibold text-xs sm:text-sm transition-colors cursor-pointer shrink-0 disabled:opacity-50 inline-flex items-center justify-center gap-1.5 whitespace-nowrap vm-focus">' +
                  (s.fptIsSubmitting
                    ? icon('loader-2', 'w-4 h-4 animate-spin') + '<span>Đang gửi...</span>'
                    : s.fptOtpCountdown > 0
                    ? '<span id="vm-fpt-countdown" class="font-mono vm-tabular">Gửi lại (' + s.fptOtpCountdown + 's)</span>'
                    : icon('send', 'w-4 h-4') + '<span>' + (s.fptIsOtpSent ? 'Gửi lại OTP' : 'Gửi mã OTP') + '</span>') +
                '</button>' +
              '</div></div>' +
          '</div>' +
          (s.fptOtpError ? '<div class="p-3 bg-vm-danger-bg text-vm-danger-text rounded-vm-md text-xs font-medium flex items-center gap-2">' + icon('alert-triangle', 'w-4 h-4 shrink-0') + '<span>' + esc(s.fptOtpError) + '</span></div>' : '') +
          (s.fptIsOtpSent
            ? '<div class="p-5 bg-vm-surface border-2 border-dashed border-vm-line rounded-vm-md space-y-3">' +
                '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">' +
                  '<div><span class="font-semibold text-vm-navy text-sm block">Nhập mã xác thực OTP 6 chữ số</span>' +
                  '<span class="text-xs text-vm-ink-muted">Mã đã được gửi tới <strong class="text-vm-ink">' + esc(s.fptEmail) + '</strong>.</span></div>' +
                  '<button type="button" data-reg-action="fpt-open-inbox" class="text-xs font-semibold text-vm-brand hover:underline inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap">' + icon('inbox', 'w-3.5 h-3.5') + '<span>Mở hộp thư mẫu</span></button>' +
                '</div>' +
                '<div class="flex flex-wrap items-center gap-2.5 max-w-md">' +
                  '<input type="text" maxlength="6" data-reg-field="fptInputOtp" value="' + esc(s.fptInputOtp) + '" placeholder="000000" class="flex-1 min-w-[150px] px-3.5 py-2.5 bg-vm-subtle border border-vm-line rounded-vm-md font-mono vm-tabular text-center text-base font-bold tracking-widest focus:bg-vm-surface focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 outline-none" />' +
                  '<button type="button" data-reg-action="fpt-verify-otp" ' + (s.fptIsSubmitting || s.fptInputOtp.length !== 6 ? 'disabled ' : '') + 'class="px-5 py-2.5 bg-vm-success hover:opacity-95 text-white rounded-vm-md font-semibold text-xs sm:text-sm cursor-pointer disabled:opacity-50 inline-flex items-center gap-1.5 whitespace-nowrap vm-focus">' +
                    icon('check', 'w-4 h-4') + '<span>Xác nhận &amp; giảm 20%</span>' +
                  '</button>' +
                '</div>' +
              '</div>'
            : '') +
          (s.validationErrors.fpt ? '<div class="text-xs font-medium text-vm-danger-text flex items-center gap-1.5">' + icon('alert-triangle', 'w-3.5 h-3.5 shrink-0') + '<span>' + esc(s.validationErrors.fpt) + '</span></div>' : '') +
        '</div>';
    }

    return (
      '<div class="mt-6 p-5 sm:p-6 bg-vm-subtle rounded-vm-lg space-y-4">' +
        '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">' +
          '<div class="flex items-center gap-2">' +
            icon('building', 'w-5 h-5 text-vm-navy') +
            '<h4 class="font-display font-bold text-lg uppercase tracking-tight text-vm-navy">Xác thực cán bộ nhân viên FPT</h4>' +
          '</div>' +
          '<span class="text-xs font-mono vm-tabular font-semibold text-vm-navy">Ưu đãi đặc quyền -20%</span>' +
        '</div>' +
        content +
      '</div>'
    );
  }

  function renderB2bPanel() {
    var s = R.state;
    var badges = VM.data.REG_B2B_SAMPLE_BADGES || [];
    var content = '';

    if (s.corporateVerifiedData) {
      var c = s.corporateVerifiedData;
      content =
        '<div class="p-5 bg-vm-success-bg rounded-vm-md space-y-4 font-sans">' +
          '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">' +
            '<div class="flex items-center gap-3">' +
              '<span class="w-9 h-9 rounded-vm-md bg-vm-success text-white flex items-center justify-center shrink-0">' + icon('check-circle', 'w-5 h-5') + '</span>' +
              '<div>' +
                '<span class="font-display font-bold text-lg text-vm-success-text block leading-tight">Xác thực nhân sự doanh nghiệp: ' + esc(c.staffCode || c.code) + '</span>' +
                '<span class="text-xs text-vm-success-text">Hợp đồng <strong class="font-mono">#' + esc(c.contractCode) + '</strong> · Quyền lợi: <strong>' + (c.discountPercent === 100 ? 'Miễn phí 100%' : 'Giảm -' + esc(c.discountPercent) + '%') + '</strong></span>' +
              '</div>' +
            '</div>' +
            '<button type="button" data-reg-action="b2b-reset" class="px-4 py-2 bg-vm-surface hover:bg-vm-navy hover:text-white text-vm-navy rounded-vm-md text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap vm-focus">Đổi mã khác</button>' +
          '</div>' +
          '<div class="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs bg-vm-surface/85 p-4 rounded-vm-md">' +
            '<div><span class="text-vm-ink-subtle block mb-0.5">Họ và tên nhân sự</span><strong class="text-vm-ink">' + esc(c.employeeName) + '</strong></div>' +
            '<div><span class="text-vm-ink-subtle block mb-0.5">Mã nhân viên</span><strong class="font-mono text-vm-ink">' + esc(c.staffCode || c.code) + '</strong></div>' +
            '<div><span class="text-vm-ink-subtle block mb-0.5">Phòng ban / Đơn vị</span><strong class="text-vm-ink">' + esc(c.department) + '</strong></div>' +
            '<div><span class="text-vm-ink-subtle block mb-0.5">Email công vụ</span><strong class="text-vm-ink truncate block">' + esc(c.workEmail) + '</strong></div>' +
            '<div><span class="text-vm-ink-subtle block mb-0.5">Doanh nghiệp bảo trợ</span><strong class="text-vm-ink">' + esc(c.companyName) + '</strong></div>' +
            '<div><span class="text-vm-ink-subtle block mb-0.5">Hạn mức hợp đồng</span><strong class="font-mono vm-tabular text-vm-ink">' + esc(c.usedSlots) + ' / ' + esc(c.totalSlots) + ' VĐV</strong></div>' +
            '<div><span class="text-vm-ink-subtle block mb-0.5">Chính sách thanh toán</span><strong class="text-vm-ink">' + esc(c.sponsorNote) + '</strong></div>' +
            '<div><span class="text-vm-ink-subtle block mb-0.5">Hiệu lực hợp đồng</span><strong class="font-mono vm-tabular text-vm-ink">' + esc(c.expiryDate) + '</strong></div>' +
          '</div>' +
          '<div class="flex items-center gap-2 text-xs text-vm-success-text">' +
            icon('shield-alert', 'w-4 h-4 shrink-0') +
            '<span>Thông tin Họ tên, SĐT, Email và CCCD ở Bước 2 đã được khóa cố định theo hồ sơ của <strong>' + esc(c.employeeName) + '</strong>.</span>' +
          '</div>' +
        '</div>';
    } else {
      content =
        '<div class="space-y-4 font-sans">' +
          '<div class="p-3.5 bg-vm-info-bg text-vm-info-text rounded-vm-md text-xs leading-relaxed">' +
            '<strong>Xác thực suất chạy Doanh nghiệp:</strong> Nhập <strong>Mã nhân viên (Staff ID)</strong> hoặc <strong>Mã Gift Code cá nhân</strong> do doanh nghiệp bảo trợ cấp.' +
          '</div>' +
          '<div>' +
            '<label class="block text-xs font-semibold text-vm-ink mb-1.5">Mã nhân viên (Staff ID) hoặc mã Gift Code *</label>' +
            '<div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 max-w-xl">' +
              '<input type="text" data-reg-field="corporateGiftCodeInput" value="' + esc(s.corporateGiftCodeInput) + '" placeholder="Ví dụ: VCB-10829 hoặc GIFT-VCB-8819A..." class="flex-1 px-3.5 py-2.5 bg-vm-surface border border-vm-line rounded-vm-md font-mono uppercase text-sm font-semibold tracking-wider focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 outline-none transition-colors" />' +
              '<button type="button" data-reg-action="b2b-verify" ' + (s.corporateIsChecking || !s.corporateGiftCodeInput.trim() ? 'disabled ' : '') + 'class="px-5 py-2.5 bg-vm-muted hover:bg-slate-200 text-vm-ink rounded-vm-md font-semibold text-xs sm:text-sm cursor-pointer disabled:opacity-50 inline-flex items-center justify-center gap-2 shrink-0 whitespace-nowrap vm-focus">' +
                (s.corporateIsChecking ? icon('loader-2', 'w-4 h-4 animate-spin') + '<span>Đang xác thực...</span>' : icon('check', 'w-4 h-4') + '<span>Xác thực nhân sự</span>') +
              '</button>' +
            '</div>' +
          '</div>' +
          (s.corporateError ? '<div class="p-3 bg-vm-danger-bg text-vm-danger-text rounded-vm-md text-xs font-medium flex items-start gap-2">' + icon('alert-triangle', 'w-4 h-4 shrink-0 mt-0.5') + '<span>' + esc(s.corporateError) + '</span></div>' : '') +
          '<div class="pt-1 space-y-2">' +
            '<span class="text-[11px] font-medium text-vm-ink-subtle block">Mã mẫu dùng thử</span>' +
            '<div class="flex flex-wrap gap-2">' +
              badges
                .map(function (b) {
                  var isUsed = b.code === 'VCB-ALREADY-USED';
                  return '<button type="button" data-reg-action="b2b-quick" data-code="' + esc(b.code) + '" class="px-3 py-1.5 rounded-vm-md text-xs font-mono font-medium cursor-pointer transition-colors vm-focus ' +
                    (isUsed ? 'bg-vm-danger-bg hover:bg-red-100 text-vm-danger-text' : 'bg-vm-surface hover:bg-vm-navy hover:text-white text-vm-navy') + '">' + esc(b.label) + '</button>';
                })
                .join('') +
            '</div>' +
          '</div>' +
          (s.validationErrors.b2b ? '<div class="text-xs font-medium text-vm-danger-text flex items-center gap-1.5">' + icon('alert-triangle', 'w-3.5 h-3.5 shrink-0') + '<span>' + esc(s.validationErrors.b2b) + '</span></div>' : '') +
        '</div>';
    }

    return (
      '<div class="mt-6 p-5 sm:p-6 bg-vm-subtle rounded-vm-lg space-y-4">' +
        '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">' +
          '<div class="flex items-center gap-2">' +
            icon('building', 'w-5 h-5 text-vm-navy') +
            '<h4 class="font-display font-bold text-lg uppercase tracking-tight text-vm-navy">Cổng đăng ký doanh nghiệp &amp; đối tác B2B</h4>' +
          '</div>' +
          '<span class="text-xs font-mono vm-tabular font-semibold text-vm-navy">Ưu đãi từ -20% đến 100%</span>' +
        '</div>' +
        content +
      '</div>'
    );
  }

  function renderDistanceSection(pricing) {
    var s = R.state;
    if (pricing.isKun) {
      var city = R.getCurrentCity();
      var kunDateText = 'Trước ngày race 1 ngày';
      var dm = String(city.date || '').match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
      if (dm) {
        var raceDt = new Date(Number(dm[3]), Number(dm[2]) - 1, Number(dm[1]));
        raceDt.setDate(raceDt.getDate() - 1);
        var dayNames = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
        kunDateText =
          dayNames[raceDt.getDay()] +
          ' ' +
          String(raceDt.getDate()).padStart(2, '0') +
          '/' +
          String(raceDt.getMonth() + 1).padStart(2, '0');
      }
      return (
        '<div class="p-6 bg-vm-warning-bg rounded-vm-lg border-t-[3px] space-y-4" style="border-top-color:#B45309;">' +
          '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">' +
            '<div class="flex items-center gap-2 font-display font-bold text-lg uppercase tracking-tight text-vm-warning-text">' +
              icon('baby', 'w-5 h-5') +
              '<span>Đường chạy nhí Kun Marathon (1KM)</span>' +
            '</div>' +
            '<span class="text-xs font-mono vm-tabular bg-vm-warning text-white font-bold px-3 py-1 rounded-vm-sm self-start sm:self-auto">0 VNĐ · Miễn phí 100%</span>' +
          '</div>' +
          '<div class="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-vm-surface p-5 rounded-vm-md">' +
            '<div class="space-y-2">' +
              '<div class="font-display font-extrabold text-2xl sm:text-3xl text-vm-navy uppercase tracking-tight flex flex-wrap items-center gap-2.5">' +
                '<span>1KM Kun Marathon Kids ' + R.state.editionYear + '</span>' +
                '<span class="text-xs font-sans bg-vm-success-bg text-vm-success-text px-2 py-0.5 rounded-vm-sm font-semibold">Miễn phí</span>' +
              '</div>' +
              '<p class="text-xs sm:text-sm font-sans text-vm-ink-secondary max-w-2xl leading-relaxed">Cung đường chạy phao hơi và chướng ngại vật mềm an toàn dành riêng cho các bé từ 6 đến 10 tuổi (sinh năm 2016 - 2020).</p>' +
              '<div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-sans text-vm-ink-muted">' +
                '<span>Xuất phát: <strong class="font-mono vm-tabular text-vm-ink">07:00 (' + esc(kunDateText) + ')</strong></span>' +
                '<span aria-hidden="true">·</span>' +
                '<span>Độ tuổi: <strong class="text-vm-ink">6 - 10 tuổi</strong></span>' +
                '<span aria-hidden="true">·</span>' +
                '<span>Tài trợ: <strong class="text-vm-ink">Thương hiệu Lof Kun</strong></span>' +
              '</div>' +
            '</div>' +
            '<div class="shrink-0"><div class="px-4 py-2.5 bg-vm-success-bg text-vm-success-text rounded-vm-md text-xs font-sans font-semibold inline-flex items-center gap-1.5">' + icon('check-circle', 'w-4 h-4') + '<span>Suất chạy 0 VNĐ sẵn sàng</span></div></div>' +
          '</div>' +
          '<p class="text-xs font-sans text-vm-warning-text leading-relaxed">Toàn bộ chi phí vé và gói Racekit VĐV nhí được tài trợ 100%. Phụ huynh nhập thông tin cho bé ở <strong>Bước 2</strong>.</p>' +
        '</div>'
      );
    }

    var cards = (VM.data.REG_DISTANCE_CARDS || [])
      .map(function (item) {
        var isSelected = s.selectedDistance === item.distance;
        var accentColor = DIST_COLORS[item.distance] || '#0B192C';
        var itemDiscounted = Math.round(item.priceNum * (1 - pricing.discountRate));
        var cardSurface = isSelected
          ? 'bg-vm-brand-soft/45 ring-2 ring-vm-brand'
          : 'bg-vm-subtle hover:bg-vm-muted/65';
        var btnCls = isSelected
          ? 'bg-vm-brand hover:bg-vm-brand-hover text-white'
          : 'bg-vm-surface border border-vm-line hover:bg-vm-muted text-vm-ink';

        return (
          '<div data-reg-action="select-distance" data-distance="' + esc(item.distance) + '" class="rounded-vm-lg p-6 flex flex-col justify-between transition-all cursor-pointer border-t-[3px] ' + cardSurface + '" style="border-top-color:' + accentColor + ';">' +
            '<div>' +
              '<div class="flex items-start justify-between gap-2">' +
                '<div>' +
                  '<span class="font-display text-4xl font-extrabold leading-none tracking-tight block" style="color:' + accentColor + ';">' + esc(item.distance) + '</span>' +
                  '<span class="text-xs font-sans text-vm-ink-subtle mt-1 block">' + esc(item.name) + '</span>' +
                '</div>' +
                (isSelected
                  ? '<span class="w-6 h-6 rounded-full bg-vm-brand text-white flex items-center justify-center shrink-0">' + icon('check', 'w-3.5 h-3.5') + '</span>'
                  : item.badge
                  ? '<span class="text-[11px] font-sans font-semibold text-vm-brand shrink-0">' + esc(item.badge) + '</span>'
                  : '') +
              '</div>' +
              '<div class="mt-5">' +
                '<div class="flex items-baseline gap-1.5">' +
                  '<span class="font-mono vm-tabular text-2xl font-bold text-vm-ink">' + R.formatVnd(itemDiscounted) + '</span>' +
                  '<span class="text-xs font-sans text-vm-ink-subtle">VNĐ</span>' +
                '</div>' +
                (pricing.discountRate > 0
                  ? '<div class="flex items-center gap-2 mt-1 text-xs font-sans"><span class="line-through font-mono vm-tabular text-vm-ink-subtle">' + esc(item.priceOriginal) + ' đ</span><span class="bg-vm-success-bg text-vm-success-text font-semibold px-1.5 py-0.5 rounded-vm-sm text-[11px]">-' + Math.round(pricing.discountRate * 100) + '%</span></div>'
                  : '<div class="text-[11px] font-sans text-vm-ink-subtle mt-1">Đã bao gồm VAT và bộ Racekit</div>') +
              '</div>' +
              '<div class="mt-5 space-y-2 text-xs font-sans text-vm-ink-secondary bg-vm-surface/80 p-3.5 rounded-vm-md">' +
                '<div class="flex justify-between gap-2"><span class="text-vm-ink-subtle">Xuất phát</span><span class="font-mono vm-tabular font-semibold text-vm-ink">' + esc(item.start) + '</span></div>' +
                '<div class="flex justify-between gap-2"><span class="text-vm-ink-subtle">Giới hạn COT</span><span class="font-mono vm-tabular font-semibold text-vm-ink">' + esc(item.cot) + '</span></div>' +
                '<div class="flex justify-between gap-2"><span class="text-vm-ink-subtle">Độ tuổi</span><span class="font-semibold text-vm-ink">' + esc(item.age) + '</span></div>' +
              '</div>' +
              '<div class="mt-5 space-y-2 text-xs font-sans text-vm-ink-secondary">' +
                item.benefits.map(function (b) {
                  return '<div class="flex items-start gap-2">' + icon('check', 'w-3.5 h-3.5 text-vm-brand shrink-0 mt-0.5') + '<span class="leading-snug">' + esc(b) + '</span></div>';
                }).join('') +
              '</div>' +
            '</div>' +
            '<div class="mt-6">' +
              '<button type="button" class="w-full py-2.5 rounded-vm-md text-xs sm:text-sm font-sans font-semibold transition-colors cursor-pointer whitespace-nowrap vm-focus ' + btnCls + '">' +
                (isSelected ? 'Đang chọn cự ly này' : 'Chọn cự ly này') +
              '</button>' +
            '</div>' +
          '</div>'
        );
      })
      .join('');

    return '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">' + cards + '</div>';
  }

  R.step1 = {
    render: function () {
      var s = R.state;
      var city = R.getCurrentCity();
      var pricing = R.getPricing();
      var conditionalPanel = '';
      if (s.selectedCategory === 'group') conditionalPanel = renderGroupPanel();
      else if (s.selectedCategory === 'fpt') conditionalPanel = renderFptPanel();
      else if (s.selectedCategory === 'b2b') conditionalPanel = renderB2bPanel();

      return (
        '<div class="space-y-6">' +
          '<section class="bg-vm-surface rounded-vm-lg p-6 sm:p-8 space-y-6">' +
            '<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">' +
              '<div>' +
                '<h2 class="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight text-vm-navy">01. Hình thức tham gia &amp; ưu đãi</h2>' +
                '<p class="text-xs sm:text-sm font-sans text-vm-ink-muted mt-1">Chọn nhóm đối tượng để áp dụng mức chiết khấu giá vé phù hợp</p>' +
              '</div>' +
              '<span class="text-xs font-sans text-vm-ink-subtle">5 nhóm đối tượng</span>' +
            '</div>' +
            '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">' + renderCategoryCards() + '</div>' +
            conditionalPanel +
          '</section>' +
          '<section class="bg-vm-surface rounded-vm-lg p-6 sm:p-8 space-y-6">' +
            '<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">' +
              '<div>' +
                '<h2 class="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight text-vm-navy">02. Chọn cự ly thi đấu</h2>' +
                '<p class="text-xs sm:text-sm font-sans text-vm-ink-muted mt-1">' + (pricing.isKun ? 'Cự ly đặc quyền dành riêng cho giải thiếu nhi Kun Marathon' : 'Mỗi cự ly có yêu cầu độ tuổi tối thiểu và thời gian giới hạn (COT) riêng') + '</p>' +
              '</div>' +
              '<span class="text-xs font-sans text-vm-ink-subtle">' + (pricing.isKun ? '1 cự ly duy nhất' : '4 cự ly chuẩn AIMS') + '</span>' +
            '</div>' +
            renderDistanceSection(pricing) +
          '</section>' +
          '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 bg-vm-surface rounded-vm-lg">' +
            '<a href="' + esc(VM.utils.editionUrl(city.id, city.year)) + '" class="px-5 py-2.5 bg-vm-muted hover:bg-vm-navy hover:text-white text-vm-navy rounded-vm-md font-sans font-semibold text-xs sm:text-sm text-center transition-colors whitespace-nowrap vm-focus inline-flex items-center justify-center gap-2">' +
              icon('arrow-left', 'w-4 h-4') + '<span>Quay lại trang giải</span>' +
            '</a>' +
            '<div class="flex flex-wrap items-center justify-end gap-4">' +
              '<div class="text-right">' +
                '<span class="text-[11px] font-sans text-vm-ink-subtle block">Tạm tính bước 1</span>' +
                '<span class="font-mono vm-tabular text-lg font-bold text-vm-navy">' + R.formatVnd(pricing.discountedTicketPrice) + ' <span class="text-xs font-sans font-normal text-vm-ink-subtle">VNĐ</span></span>' +
              '</div>' +
              '<button type="button" data-reg-action="autofill" class="px-3.5 py-2.5 bg-vm-subtle hover:bg-vm-muted text-vm-ink-secondary font-sans font-medium text-xs rounded-vm-md transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap vm-focus">' +
                icon('zap', 'w-3.5 h-3.5 text-vm-warning') + '<span>Điền mẫu</span>' +
              '</button>' +
              '<button type="button" data-reg-action="next-step" class="px-6 py-2.5 bg-vm-brand hover:bg-vm-brand-hover active:bg-vm-brand-active text-white font-sans font-semibold text-sm rounded-vm-md transition-colors cursor-pointer inline-flex items-center gap-2 whitespace-nowrap vm-focus">' +
                '<span>Tiếp tục: Thông tin VĐV</span>' + icon('chevron-right', 'w-4 h-4') +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    },
  };
})(window);
