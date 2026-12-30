(function (window) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;
  var R = VM.register;

  function renderBrandMark(isKun) {
    if (isKun) {
      return '<span class="w-8 h-8 bg-vm-warning text-white font-display font-extrabold text-sm flex items-center justify-center rounded-vm-sm shrink-0">KUN</span>';
    }
    if (VM.components && typeof VM.components.brandIcon === 'function') {
      return VM.components.brandIcon({ theme: 'light', className: 'h-6 w-auto shrink-0' });
    }
    return '<span class="w-8 h-8 bg-vm-brand text-white font-display font-extrabold text-xs flex items-center justify-center rounded-vm-sm shrink-0">VM</span>';
  }

  R.step5 = {
    render: function () {
      var s = R.state;
      var city = R.getCurrentCity();
      var p = R.getPricing();
      var prefix = R.getBibPrefix(s.selectedDistance);
      var codeSuffix = String((s.createdHoldBib && s.createdHoldBib.id) || 'HOLD12345').slice(-6);
      var refCode = (p.isKun ? '#KUN-' : '#VM-') + city.id.toUpperCase() + '-' + codeSuffix;

      var bibDisplay = p.isKun
        ? 'KUN-889'
        : s.selectedVipBib
        ? esc(s.selectedVipBib)
        : s.favoriteBibInput && s.bibSelectionMode === 'favorite'
        ? esc(prefix + s.favoriteBibInput)
        : esc(prefix) + '<span class="text-slate-300">8889</span>';

      var runnerDisplay = p.isKun
        ? s.kunKidBibName.trim() ? s.kunKidBibName.toUpperCase() : s.kunKidName
        : s.bibCustomName.trim() ? s.bibCustomName.toUpperCase() : s.runnerName;

      var detailsHtml = p.isKun
        ? '<div><span class="text-[11px] text-vm-ink-subtle block">VĐV Nhí</span><strong class="text-vm-ink font-semibold">' + esc(s.kunKidName) + '</strong></div>' +
          '<div><span class="text-[11px] text-vm-ink-subtle block">Ngày sinh</span><strong class="font-mono vm-tabular text-vm-ink font-semibold">' + esc(s.kunKidDob || '2018-05-15') + '</strong></div>' +
          '<div><span class="text-[11px] text-vm-ink-subtle block">Phụ huynh / Giám hộ</span><strong class="text-vm-ink font-semibold">' + esc(s.kunParentName + ' (' + s.kunParentRelationship + ')') + '</strong></div>' +
          '<div><span class="text-[11px] text-vm-ink-subtle block">SĐT Phụ huynh</span><strong class="font-mono vm-tabular text-vm-ink font-semibold">' + esc(s.kunParentPhone || '0912 345 678') + '</strong></div>' +
          '<div><span class="text-[11px] text-vm-ink-subtle block">CCCD Phụ huynh</span><strong class="font-mono vm-tabular text-vm-ink font-semibold">' + esc(s.kunParentIdCard || '079091008899') + '</strong></div>' +
          '<div><span class="text-[11px] text-vm-ink-subtle block">Đơn vị tài trợ</span><strong class="text-vm-success-text font-semibold">Lof Kun · Miễn phí</strong></div>'
        : '<div><span class="text-[11px] text-vm-ink-subtle block">Vận động viên</span><strong class="text-vm-ink font-semibold">' + esc(s.runnerName) + '</strong></div>' +
          '<div><span class="text-[11px] text-vm-ink-subtle block">CCCD / Hộ chiếu</span><strong class="font-mono vm-tabular text-vm-ink font-semibold">' + esc(s.idCardNumber || '079092008899') + '</strong></div>' +
          '<div><span class="text-[11px] text-vm-ink-subtle block">Số điện thoại</span><strong class="font-mono vm-tabular text-vm-ink font-semibold">' + esc(s.phone || '0912 345 678') + '</strong></div>' +
          '<div><span class="text-[11px] text-vm-ink-subtle block">Email xác nhận</span><strong class="text-vm-ink font-semibold truncate block">' + esc(s.email || 'runner@vnexpress.vn') + '</strong></div>' +
          '<div><span class="text-[11px] text-vm-ink-subtle block">Nhóm / Câu lạc bộ</span><strong class="text-vm-ink font-semibold">' + esc(s.selectedGroup ? s.selectedGroup.name + ' (#' + s.selectedGroup.code + ')' : s.runningClub || 'VĐV Tự do') + '</strong></div>' +
          '<div><span class="text-[11px] text-vm-ink-subtle block">Nhóm máu / Cấp cứu</span><strong class="font-mono vm-tabular text-vm-ink font-semibold">' + esc((s.bloodType || '--') + ' · ' + (s.emergencyPhone || '09xx')) + '</strong></div>';

      return (
        '<div class="space-y-6 font-sans">' +
          '<section class="bg-vm-surface rounded-vm-lg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 border-t-[3px]" style="border-top-color:#15803D;">' +
            '<div class="flex items-start sm:items-center gap-4">' +
              '<div class="w-11 h-11 rounded-vm-md bg-vm-success text-white flex items-center justify-center shrink-0">' + icon('check', 'w-6 h-6') + '</div>' +
              '<div>' +
                '<h2 class="font-display font-extrabold text-xl sm:text-2xl uppercase tracking-tight text-vm-navy">' +
                  (p.isKun ? 'Đăng ký vé Kun Marathon (1KM) thành công' : 'Đã tạo phiếu giữ chỗ BIB thành công') +
                '</h2>' +
                '<p class="text-xs sm:text-sm text-vm-ink-secondary mt-1">' +
                  (p.isKun
                    ? 'Suất chạy 1KM miễn phí đã xác nhận cho bé <strong class="text-vm-ink">' + esc(s.kunKidName) + '</strong>. Mã QR check-in đã gửi về <strong class="text-vm-ink">' + esc(s.kunParentEmail) + '</strong>.'
                    : 'Suất chạy cự ly <strong class="text-vm-ink">' + esc(s.selectedDistance) + '</strong> cho VĐV <strong class="text-vm-ink">' + esc(s.runnerName) + '</strong> được giữ chỗ trong 30 phút.') +
                '</p>' +
              '</div>' +
            '</div>' +
            '<div class="bg-vm-warning-bg border border-vm-warning-border px-5 py-3.5 rounded-vm-md text-center shrink-0 min-w-[160px]">' +
              '<span class="text-[11px] text-vm-warning-text font-medium block">' + (p.isKun ? 'Trạng thái vé' : 'Thời gian giữ chỗ') + '</span>' +
              '<span id="vm-hold-timer" class="font-mono vm-tabular text-xl sm:text-2xl font-bold text-vm-warning-text leading-tight">' + (p.isKun ? 'MIỄN PHÍ' : R.formatTimer(s.holdTimer)) + '</span>' +
            '</div>' +
          '</section>' +

          '<article class="max-w-xl mx-auto bg-vm-surface border border-vm-line-subtle border-t-2 border-t-vm-brand rounded-vm-lg overflow-hidden shadow-vm-raised">' +
            '<div class="bg-vm-subtle border-b border-vm-line-subtle p-5 flex items-center justify-between gap-3">' +
              '<div class="flex items-center gap-3 min-w-0">' +
                renderBrandMark(p.isKun) +
                '<div class="min-w-0">' +
                  '<div class="font-sans font-bold text-sm sm:text-base text-vm-ink truncate">' + (p.isKun ? 'Kun Marathon ' : 'VnExpress Marathon ') + esc(city.name) + ' ' + city.year + '</div>' +
                  '<div class="text-xs text-vm-ink-muted">' + (p.isKun ? 'Phiếu vé điện tử dành cho bé' : 'Phiếu xác nhận giữ chỗ trực tuyến') + '</div>' +
                '</div>' +
              '</div>' +
              '<span class="px-2.5 py-1 rounded-vm-sm text-xs font-semibold shrink-0 ' + (p.isKun ? 'bg-vm-success-bg text-vm-success-text' : 'bg-vm-warning-bg text-vm-warning-text') + '">' + (p.isKun ? 'Vé chính thức' : 'Đang giữ chỗ') + '</span>' +
            '</div>' +
            '<div class="p-6 sm:p-7 space-y-5">' +
              '<div class="border border-dashed border-vm-line p-5 rounded-vm-md text-center bg-vm-subtle">' +
                '<div class="text-xs text-vm-ink-subtle">' + (p.isKun ? 'Số BIB thi đấu của bé (1KM)' : 'Số BIB dự kiến (Chip AIMS)') + '</div>' +
                '<div class="text-4xl sm:text-5xl font-mono vm-tabular font-bold tracking-wider text-vm-brand mt-1.5">' + bibDisplay + '</div>' +
                '<div class="font-display font-extrabold text-xl text-vm-navy uppercase mt-1">' + esc(runnerDisplay) + '</div>' +
                '<div class="mt-2.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs text-vm-ink-muted">' +
                  '<span class="font-semibold text-vm-navy">' + (p.isKun ? '1KM Kun Kids' : esc(s.selectedDistance)) + '</span>' +
                  '<span aria-hidden="true">·</span>' +
                  '<span>' + esc(p.isKun ? (s.kunKidGender === 'M' ? 'Nam' : s.kunKidGender === 'F' ? 'Nữ' : '--') : (s.gender === 'M' ? 'Nam' : s.gender === 'F' ? 'Nữ' : '--')) + '</span>' +
                  '<span aria-hidden="true">·</span>' +
                  '<span>Áo: <strong class="text-vm-ink">' + esc(p.isKun ? (s.kunKidShirtSize || '--') : (s.shirtSize ? (s.shirtType === 'singlet' ? 'Singlet ' : 'T-Shirt ') + s.shirtSize : '--')) + '</strong></span>' +
                '</div>' +
              '</div>' +
              '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-vm-subtle p-5 rounded-vm-md">' + detailsHtml + '</div>' +
              '<div class="bg-vm-subtle p-4 rounded-vm-md flex items-center justify-between gap-3">' +
                '<div>' +
                  '<span class="text-[11px] text-vm-ink-subtle block">' + (p.isKun ? 'Mã vé Kun Marathon' : 'Mã giữ chỗ') + '</span>' +
                  '<span class="text-sm font-mono vm-tabular font-bold text-vm-navy">' + esc(refCode) + '</span>' +
                '</div>' +
                '<div class="flex items-center gap-2.5">' +
                  '<button type="button" data-reg-action="copy-code" data-code="' + esc(refCode) + '" class="px-3.5 py-2 bg-vm-surface hover:bg-vm-navy hover:text-white text-vm-navy rounded-vm-md text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap vm-focus">' + (s.copiedCode ? 'Đã sao chép ✓' : 'Sao chép mã') + '</button>' +
                  '<div class="w-10 h-10 bg-vm-surface border border-vm-line text-vm-ink flex items-center justify-center rounded-vm-md shrink-0">' + icon('qr-code', 'w-6 h-6') + '</div>' +
                '</div>' +
              '</div>' +
              '<div class="p-4 sm:p-5 bg-vm-subtle border border-vm-line-subtle rounded-vm-md flex items-center justify-between gap-3">' +
                '<div>' +
                  '<span class="text-xs text-vm-ink-muted block">' + (p.isKun ? 'Chi phí vé' : 'Tổng tiền cần thanh toán') + '</span>' +
                  '<span class="font-mono vm-tabular text-xl font-bold text-vm-ink">' + R.formatVnd(p.finalTotalAmount) + ' <span class="text-xs font-sans font-medium text-vm-ink-subtle">VNĐ' + (p.isKun ? ' · Miễn phí' : '') + '</span></span>' +
                '</div>' +
                '<span class="text-xs bg-vm-surface border border-vm-line-subtle px-3 py-1.5 rounded-vm-sm text-vm-ink-secondary font-medium shrink-0">' + (p.isKun ? 'Lof Kun' : 'VietQR') + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="p-5 bg-vm-subtle flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">' +
              '<button type="button" data-reg-action="register-another" class="px-5 py-2.5 bg-vm-surface hover:bg-vm-navy hover:text-white text-vm-navy rounded-vm-md text-xs sm:text-sm font-semibold cursor-pointer text-center transition-colors whitespace-nowrap vm-focus">Đăng ký thêm BIB khác</button>' +
              '<a href="' + esc(VM.utils.url('cart')) + '" class="px-6 py-2.5 bg-vm-brand hover:bg-vm-brand-hover active:bg-vm-brand-active text-white rounded-vm-md text-xs sm:text-sm font-semibold transition-colors text-center inline-flex items-center justify-center gap-2 whitespace-nowrap vm-focus">' +
                icon('shopping-bag', 'w-4 h-4') + '<span>Xem giỏ hàng &amp; thanh toán</span>' +
              '</a>' +
            '</div>' +
          '</article>' +
        '</div>'
      );
    },
  };
})(window);
