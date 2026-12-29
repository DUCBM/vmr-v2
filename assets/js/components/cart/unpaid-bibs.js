(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var fmt = VM.utils.formatVnd;
  var icon = VM.icons;

  function getCategoryLabel(cat) {
    if (cat === 'group') return 'Nhóm CLB';
    if (cat === 'fpt') return 'FPT';
    if (cat === 'kun') return 'Kun Kids';
    return 'Cá nhân';
  }

  function getDistanceColor(distance) {
    var d = String(distance || '').toUpperCase();
    if (d.indexOf('42') !== -1) return '#9F1239';
    if (d.indexOf('21') !== -1) return '#0B192C';
    if (d.indexOf('10') !== -1) return '#0F766E';
    if (d.indexOf('5') !== -1) return '#334155';
    if (d.indexOf('1') !== -1) return '#B45309';
    return '#0B192C';
  }

  function calcBibTotal(bib) {
    var merchSum = 0;
    if (Array.isArray(bib.merchItems)) {
      merchSum = bib.merchItems.reduce(function (s, m) {
        return s + Number(m.totalPrice || Number(m.unitPrice || 0) * Number(m.qty || 1));
      }, 0);
    }
    var shuttle = Number(bib.shuttleBusPrice || (Number(bib.shuttleBusQty || 0) * 250000));
    return Number(
      bib.totalAmount ||
        Number(bib.price || 0) +
          Number(bib.vipBibPrice || 0) +
          Number(bib.hotelPrice || 0) +
          shuttle +
          merchSum
    );
  }

  function renderBreakdown(bib) {
    var rows = [];

    // 1. Base ticket
    rows.push(
      '<div class="flex items-start sm:items-center justify-between gap-3 py-2 border-b border-vm-line-subtle last:border-b-0">' +
        '<span class="text-vm-ink-secondary font-sans text-xs">Vé thi đấu cự ly ' + esc(bib.distance) + ' (Bao gồm Race-kit tiêu chuẩn &amp; Chíp Timing AIMS)</span>' +
        '<span class="font-mono vm-tabular text-xs font-semibold text-vm-ink shrink-0">' + esc(fmt(bib.price)) + ' đ</span>' +
      '</div>'
    );

    // 2. VIP Bib
    if (bib.selectedVipBib) {
      rows.push(
        '<div class="flex items-start sm:items-center justify-between gap-3 py-2 border-b border-vm-line-subtle last:border-b-0">' +
          '<span class="text-vm-ink-secondary font-sans text-xs">Số BIB VIP tự chọn: <strong class="text-vm-ink font-mono vm-tabular">' + esc(bib.selectedVipBib) + '</strong></span>' +
          '<span class="font-mono vm-tabular text-xs font-semibold text-vm-ink shrink-0">+' + esc(fmt(bib.vipBibPrice || 0)) + ' đ</span>' +
        '</div>'
      );
    }

    // 3. Hotel
    if (bib.selectedHotelName) {
      rows.push(
        '<div class="flex items-start sm:items-center justify-between gap-3 py-2 border-b border-vm-line-subtle last:border-b-0">' +
          '<span class="text-vm-ink-secondary font-sans text-xs">Khách sạn liên kết: <strong class="text-vm-ink font-medium">' + esc(bib.selectedHotelName) + '</strong></span>' +
          '<span class="font-mono vm-tabular text-xs font-semibold text-vm-ink shrink-0">+' + esc(fmt(bib.hotelPrice || 0)) + ' đ</span>' +
        '</div>'
      );
    }

    // 4. Shuttle bus
    if (bib.shuttleBusQty && Number(bib.shuttleBusQty) > 0) {
      var shuttlePrice = Number(bib.shuttleBusPrice || Number(bib.shuttleBusQty) * 250000);
      rows.push(
        '<div class="flex items-start sm:items-center justify-between gap-3 py-2 border-b border-vm-line-subtle last:border-b-0">' +
          '<span class="text-vm-ink-secondary font-sans text-xs">Xe Shuttle Bus đưa đón xuất phát lúc 03:00 (x' + esc(bib.shuttleBusQty) + ' vé)</span>' +
          '<span class="font-mono vm-tabular text-xs font-semibold text-vm-ink shrink-0">+' + esc(fmt(shuttlePrice)) + ' đ</span>' +
        '</div>'
      );
    }

    // 5. Attached merch items
    var hasMerch = Array.isArray(bib.merchItems) && bib.merchItems.length > 0;
    if (hasMerch) {
      bib.merchItems.forEach(function (m) {
        var mTotal = Number(m.totalPrice || Number(m.unitPrice || 0) * Number(m.qty || 1));
        rows.push(
          '<div class="flex items-start sm:items-center justify-between gap-3 py-2 border-b border-vm-line-subtle last:border-b-0">' +
            '<span class="text-vm-ink-secondary font-sans text-xs">' + esc(m.name) + ' (x' + esc(m.qty) + ')</span>' +
            '<span class="font-mono vm-tabular text-xs font-semibold text-vm-ink shrink-0">+' + esc(fmt(mTotal)) + ' đ</span>' +
          '</div>'
        );
      });
    }

    if (
      !bib.selectedVipBib &&
      !bib.selectedHotelName &&
      (!bib.shuttleBusQty || Number(bib.shuttleBusQty) === 0) &&
      !hasMerch
    ) {
      rows.push(
        '<div class="font-sans text-xs text-vm-ink-subtle italic py-1.5">' +
          'Gói cơ bản tiêu chuẩn: chỉ gồm vé thi đấu và Race-kit chính thức.' +
        '</div>'
      );
    }

    return (
      '<div class="bg-vm-subtle border border-vm-line-subtle rounded-vm-md px-4 py-3 space-y-1">' +
      '<div class="font-sans text-[11px] font-semibold text-vm-ink-subtle uppercase tracking-wide flex items-center gap-1.5 pb-1">' +
      icon('package', 'w-3.5 h-3.5 text-vm-ink-muted') +
      '<span>Chi tiết gói quyền lợi &amp; dịch vụ đính kèm</span>' +
      '</div>' +
      '<div>' + rows.join('') + '</div>' +
      '</div>'
    );
  }

  VM.components.cartUnpaidBibs = {
    calcBibTotal: calcBibTotal,
    render: function (bibs) {
      var list = Array.isArray(bibs) ? bibs : [];

      var body =
        list.length === 0
          ? '<div class="py-10 px-4 text-center space-y-3 bg-vm-subtle rounded-vm-md">' +
            '<p class="font-sans text-sm font-semibold text-vm-ink-secondary">Không có BIB nào đang chờ thanh toán.</p>' +
            '<button type="button" data-action="open-add-bib" class="px-5 py-2.5 bg-vm-surface border border-vm-line hover:bg-vm-muted text-vm-ink rounded-vm-md font-sans text-xs font-semibold transition-colors cursor-pointer inline-flex items-center gap-2">' +
            '<span>Đăng ký BIB mới ngay</span>' +
            icon('arrow-right', 'w-3.5 h-3.5') +
            '</button>' +
            '</div>'
          : list
              .map(function (bib) {
                var total = calcBibTotal(bib);
                var shirtLabel = bib.shirtType === 'singlet' ? 'Singlet' : 'T-Shirt';
                var color = getDistanceColor(bib.distance);

                return (
                  '<div class="bg-vm-surface border border-vm-line-subtle border-t-2 rounded-vm-md p-4 sm:p-5 space-y-4" style="border-top-color:' + color + ';">' +
                  '<div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4">' +
                  '<div class="flex items-start gap-4 min-w-0">' +
                  '<div class="bg-vm-subtle border border-vm-line-subtle px-3 py-2 rounded-vm-md text-center shrink-0 min-w-[78px]">' +
                  '<span class="text-[10px] uppercase tracking-wide block font-sans font-semibold text-vm-ink-subtle">Cự ly</span>' +
                  '<span class="font-display text-xl font-extrabold leading-tight" style="color:' + color + ';">' + esc(bib.distance) + '</span>' +
                  '</div>' +
                  '<div class="min-w-0 space-y-1.5">' +
                  '<div class="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">' +
                  '<span class="font-sans text-base font-bold text-vm-ink">' + esc(bib.runnerName) + '</span>' +
                  '<span class="font-sans text-xs text-vm-ink-subtle whitespace-nowrap">' + esc(getCategoryLabel(bib.category)) + '</span>' +
                  (bib.gender
                    ? '<span class="font-sans text-xs text-vm-ink-subtle whitespace-nowrap">' + (bib.gender === 'M' ? 'Nam' : 'Nữ') + '</span>'
                    : '') +
                  (bib.bibName
                    ? '<span class="font-sans text-xs text-vm-ink-muted whitespace-nowrap">In BIB: <strong class="text-vm-ink font-medium">' + esc(bib.bibName) + '</strong></span>'
                    : '') +
                  '</div>' +
                  '<div class="font-sans text-xs text-vm-ink-muted flex flex-wrap items-center gap-x-4 gap-y-1">' +
                  '<span class="whitespace-nowrap">Áo thi đấu: <strong class="text-vm-ink font-medium">' + esc(bib.shirtSize || 'L') + ' (' + shirtLabel + ')</strong></span>' +
                  (bib.finisherShirtSize
                    ? '<span class="whitespace-nowrap">Áo Finisher: <strong class="text-vm-ink font-medium">' + esc(bib.finisherShirtSize) + '</strong></span>'
                    : '') +
                  '<span class="inline-flex items-center gap-1 bg-vm-warning-bg text-vm-warning-text px-2 py-0.5 rounded-vm-sm font-medium whitespace-nowrap">' +
                  icon('clock', 'w-3 h-3 shrink-0') +
                  '<span>Giữ chỗ: <strong class="font-mono vm-tabular">' + esc(bib.expiresAt || '29:59') + '</strong></span>' +
                  '</span>' +
                  '</div>' +
                  '</div>' +
                  '</div>' +
                  '<div class="flex items-center justify-between sm:justify-end gap-3 shrink-0">' +
                  '<div class="text-left sm:text-right">' +
                  '<span class="text-[11px] font-sans text-vm-ink-subtle block">Tổng gói BIB này</span>' +
                  '<span class="font-mono vm-tabular text-base sm:text-lg font-bold text-vm-ink">' + esc(fmt(total)) + ' đ</span>' +
                  '</div>' +
                  '<button type="button" data-action="remove-unpaid-bib" data-bib-id="' + esc(bib.id) + '" class="p-2 sm:px-3 sm:py-2 bg-vm-surface hover:bg-vm-danger-bg text-vm-ink-subtle hover:text-vm-danger-text rounded-vm-md font-sans text-xs font-medium transition-colors inline-flex items-center gap-1.5 cursor-pointer" title="Hủy đặt chỗ BIB này">' +
                  icon('trash-2', 'w-4 h-4') +
                  '<span class="hidden sm:inline">Hủy</span>' +
                  '</button>' +
                  '</div>' +
                  '</div>' +
                  renderBreakdown(bib) +
                  '</div>'
                );
              })
              .join('');

      return (
        '<section class="bg-vm-surface border border-vm-line-subtle rounded-vm-lg overflow-hidden">' +
        '<div class="px-5 sm:px-6 py-4 border-b border-vm-line-subtle flex items-center justify-between gap-3 flex-wrap">' +
        '<div class="flex items-center gap-2.5">' +
        '<span class="w-2 h-2 rounded-full bg-vm-warning shrink-0"></span>' +
        '<h2 class="font-sans text-sm sm:text-[15px] font-bold text-vm-ink">2. BIB chưa thanh toán <span class="font-mono vm-tabular text-vm-ink-subtle font-medium">(' + list.length + ')</span></h2>' +
        '</div>' +
        '<span class="inline-flex items-center gap-1.5 text-xs font-sans font-medium text-vm-warning-text whitespace-nowrap">' +
        icon('clock', 'w-3.5 h-3.5') +
        '<span>Đang giữ chỗ</span>' +
        '</span>' +
        '</div>' +
        '<div class="p-4 sm:p-5 space-y-4">' + body + '</div>' +
        '</section>'
      );
    },
  };
})(window, jQuery);
