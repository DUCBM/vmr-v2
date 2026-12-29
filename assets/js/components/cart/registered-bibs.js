(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var fmt = VM.utils.formatVnd;
  var icon = VM.icons;

  function getDistanceColor(distance) {
    var d = String(distance || '').toUpperCase();
    if (d.indexOf('42') !== -1) return '#9F1239';
    if (d.indexOf('21') !== -1) return '#0B192C';
    if (d.indexOf('10') !== -1) return '#0F766E';
    if (d.indexOf('5') !== -1) return '#334155';
    if (d.indexOf('1') !== -1) return '#B45309';
    return '#0B192C';
  }

  VM.components.cartRegisteredBibs = {
    render: function (bibs) {
      var list = Array.isArray(bibs) ? bibs : [];

      var body =
        list.length === 0
          ? '<div class="py-10 px-4 text-center space-y-1.5 bg-vm-subtle rounded-vm-md">' +
            '<p class="font-sans text-sm font-semibold text-vm-ink-secondary">Chưa có BIB nào được hoàn tất thanh toán.</p>' +
            '<p class="font-sans text-xs text-vm-ink-subtle">Khi bạn thanh toán các BIB ở danh sách bên dưới, vé chính thức sẽ xuất hiện tại đây.</p>' +
            '</div>'
          : list
              .map(function (bib) {
                var color = getDistanceColor(bib.distance);
                return (
                  '<div class="bg-vm-surface border border-vm-line-subtle border-t-2 rounded-vm-md p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4" style="border-top-color:' + color + ';">' +
                  '<div class="flex items-start gap-4 min-w-0">' +
                  '<div class="bg-vm-subtle border border-vm-line-subtle px-3.5 py-2.5 rounded-vm-md text-center min-w-[92px] shrink-0">' +
                  '<span class="text-[10px] text-vm-ink-subtle uppercase block font-sans font-semibold tracking-wide">Số BIB</span>' +
                  '<span class="font-mono vm-tabular text-base sm:text-lg font-bold text-vm-ink">#' + esc(bib.bibNumber) + '</span>' +
                  '</div>' +
                  '<div class="min-w-0 space-y-1.5">' +
                  '<div class="flex items-baseline gap-2.5 flex-wrap">' +
                  '<span class="font-display text-lg font-extrabold uppercase tracking-tight" style="color:' + color + ';">' + esc(bib.distance) + '</span>' +
                  '<span class="font-sans text-sm sm:text-base font-bold text-vm-ink">' + esc(bib.runnerName) + '</span>' +
                  '</div>' +
                  '<div class="font-sans text-xs text-vm-ink-muted flex flex-wrap items-center gap-x-4 gap-y-1">' +
                  '<span class="whitespace-nowrap">Giải: <strong class="text-vm-ink font-medium">' + esc(bib.raceName) + '</strong></span>' +
                  '<span class="whitespace-nowrap">Ngày chạy: <strong class="text-vm-ink font-mono vm-tabular font-medium">' + esc(bib.raceDate) + '</strong></span>' +
                  '<span class="whitespace-nowrap">Size áo: <strong class="text-vm-ink font-medium">' + esc(bib.shirtSize) + '</strong></span>' +
                  '</div>' +
                  '<div class="pt-0.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-sans text-vm-success-text">' +
                  '<span class="inline-flex items-center gap-1.5 font-medium whitespace-nowrap">' +
                  icon('check-circle', 'w-3.5 h-3.5 shrink-0') +
                  '<span>Đã thanh toán <strong class="font-mono vm-tabular">' + esc(fmt(bib.pricePaid)) + ' đ</strong></span>' +
                  '</span>' +
                  '<span class="text-vm-ink-subtle whitespace-nowrap">Mã QR: <strong class="font-mono vm-tabular text-vm-ink-secondary">' + esc(bib.qrCode) + '</strong></span>' +
                  '</div>' +
                  '</div>' +
                  '</div>' +
                  '<div class="flex items-center shrink-0">' +
                  '<button type="button" data-action="view-qr-bib" data-bib-id="' + esc(bib.id) + '" class="w-full sm:w-auto px-4 py-2 bg-vm-surface border border-vm-line hover:border-vm-ink-subtle hover:bg-vm-subtle text-vm-ink rounded-vm-md font-sans text-xs font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap">' +
                  icon('qr-code', 'w-3.5 h-3.5 text-vm-ink-secondary') +
                  '<span>QR Check-in</span>' +
                  '</button>' +
                  '</div>' +
                  '</div>'
                );
              })
              .join('');

      return (
        '<section class="bg-vm-surface border border-vm-line-subtle rounded-vm-lg overflow-hidden">' +
        '<div class="px-5 sm:px-6 py-4 border-b border-vm-line-subtle flex items-center justify-between gap-3 flex-wrap">' +
        '<div class="flex items-center gap-2.5">' +
        '<span class="w-2 h-2 rounded-full bg-vm-success shrink-0"></span>' +
        '<h2 class="font-sans text-sm sm:text-[15px] font-bold text-vm-ink">1. BIB đã đăng ký <span class="font-mono vm-tabular text-vm-ink-subtle font-medium">(' + list.length + ')</span></h2>' +
        '</div>' +
        '<span class="inline-flex items-center gap-1.5 text-xs font-sans font-medium text-vm-success-text whitespace-nowrap">' +
        icon('check-circle', 'w-3.5 h-3.5') +
        '<span>Đã xác nhận &amp; hợp lệ</span>' +
        '</span>' +
        '</div>' +
        '<div class="p-4 sm:p-5 space-y-3">' + body + '</div>' +
        '</section>'
      );
    },
  };
})(window, jQuery);
