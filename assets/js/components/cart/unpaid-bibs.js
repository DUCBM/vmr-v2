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
      '<div class="flex items-center justify-between gap-2 py-0.5 border-b border-zinc-200/70">' +
        '<span class="flex items-center gap-1.5 text-zinc-800">' +
        '<span class="w-1.5 h-1.5 rounded-full bg-zinc-900 shrink-0"></span>' +
        '<span>Vé thi đấu cự ly ' + esc(bib.distance) + ' (Bao gồm Race-kit tiêu chuẩn &amp; Chíp Timing AIMS)</span>' +
        '</span>' +
        '<span class="font-bold text-zinc-900 shrink-0">' + esc(fmt(bib.price)) + ' đ</span>' +
      '</div>'
    );

    // 2. VIP Bib
    if (bib.selectedVipBib) {
      rows.push(
        '<div class="flex items-center justify-between gap-2 py-0.5 border-b border-zinc-200/70">' +
          '<span class="flex items-center gap-1.5 text-zinc-800">' +
          '<span class="w-1.5 h-1.5 rounded-full bg-zinc-700 shrink-0"></span>' +
          '<span>Số BIB VIP tự chọn: <strong>' + esc(bib.selectedVipBib) + '</strong></span>' +
          '</span>' +
          '<span class="font-bold text-zinc-900 shrink-0">+' + esc(fmt(bib.vipBibPrice || 0)) + ' đ</span>' +
        '</div>'
      );
    }

    // 3. Hotel
    if (bib.selectedHotelName) {
      rows.push(
        '<div class="flex items-center justify-between gap-2 py-0.5 border-b border-zinc-200/70">' +
          '<span class="flex items-center gap-1.5 text-zinc-800">' +
          '<span class="w-1.5 h-1.5 rounded-full bg-zinc-700 shrink-0"></span>' +
          '<span>Khách sạn liên kết: <strong>' + esc(bib.selectedHotelName) + '</strong></span>' +
          '</span>' +
          '<span class="font-bold text-zinc-900 shrink-0">+' + esc(fmt(bib.hotelPrice || 0)) + ' đ</span>' +
        '</div>'
      );
    }

    // 4. Shuttle bus
    if (bib.shuttleBusQty && Number(bib.shuttleBusQty) > 0) {
      var shuttlePrice = Number(bib.shuttleBusPrice || Number(bib.shuttleBusQty) * 250000);
      rows.push(
        '<div class="flex items-center justify-between gap-2 py-0.5 border-b border-zinc-200/70">' +
          '<span class="flex items-center gap-1.5 text-zinc-800">' +
          '<span class="w-1.5 h-1.5 rounded-full bg-zinc-700 shrink-0"></span>' +
          '<span>Xe Shuttle Bus đưa đón xuất phát lúc 03:00 (x' + esc(bib.shuttleBusQty) + ' vé)</span>' +
          '</span>' +
          '<span class="font-bold text-zinc-900 shrink-0">+' + esc(fmt(shuttlePrice)) + ' đ</span>' +
        '</div>'
      );
    }

    // 5. Attached merch items
    var hasMerch = Array.isArray(bib.merchItems) && bib.merchItems.length > 0;
    if (hasMerch) {
      bib.merchItems.forEach(function (m) {
        var mTotal = Number(m.totalPrice || Number(m.unitPrice || 0) * Number(m.qty || 1));
        rows.push(
          '<div class="flex items-center justify-between gap-2 py-0.5 border-b border-zinc-200/70 last:border-b-0">' +
            '<span class="flex items-center gap-1.5 text-zinc-800">' +
            '<span class="w-1.5 h-1.5 rounded-full bg-zinc-700 shrink-0"></span>' +
            '<span>' + esc(m.name) + ' (x' + esc(m.qty) + ')</span>' +
            '</span>' +
            '<span class="font-bold text-zinc-900 shrink-0">+' + esc(fmt(mTotal)) + ' đ</span>' +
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
        '<div class="text-[11px] text-zinc-400 italic py-0.5">' +
          '(Gói cơ bản tiêu chuẩn: chỉ gồm vé thi đấu và Race-kit chính thức)' +
        '</div>'
      );
    }

    return (
      '<div class="bg-zinc-50 border border-zinc-200 rounded p-3 text-xs space-y-1.5">' +
      '<div class="text-[10px] uppercase font-bold text-zinc-500 tracking-wider mb-1 flex items-center gap-1.5">' +
      icon('package', 'w-3.5 h-3.5 text-zinc-700') +
      '<span>Chi tiết gói quyền lợi &amp; dịch vụ đính kèm VĐV:</span>' +
      '</div>' +
      rows.join('') +
      '</div>'
    );
  }

  VM.components.cartUnpaidBibs = {
    calcBibTotal: calcBibTotal,
    render: function (bibs) {
      var list = Array.isArray(bibs) ? bibs : [];

      var body =
        list.length === 0
          ? '<div class="py-8 text-center font-mono text-xs text-zinc-500 space-y-3">' +
            '<p>Không có BIB nào đang chờ thanh toán.</p>' +
            '<button type="button" data-action="open-add-bib" class="px-4 py-1.5 bg-zinc-900 text-white rounded text-xs font-bold hover:bg-black transition-colors cursor-pointer">Đăng ký BIB mới ngay →</button>' +
            '</div>'
          : list
              .map(function (bib) {
                var total = calcBibTotal(bib);
                var shirtLabel = bib.shirtType === 'singlet' ? '(Singlet)' : '(T-Shirt)';
                return (
                  '<div class="border-2 border-zinc-900 bg-white rounded-lg p-4 font-mono relative transition-colors shadow-xs space-y-3">' +
                  '<div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-zinc-200 pb-3">' +
                  '<div class="flex items-start gap-3 min-w-0">' +
                  '<div class="bg-zinc-950 text-white px-2.5 py-1.5 rounded text-center shrink-0 font-bold min-w-[64px]">' +
                  '<span class="text-[9px] uppercase tracking-wider block text-zinc-400">CỰ LY</span>' +
                  '<span class="text-sm font-black">' + esc(bib.distance) + '</span>' +
                  '</div>' +
                  '<div class="min-w-0">' +
                  '<div class="flex flex-wrap items-center gap-2">' +
                  '<span class="font-black text-sm text-zinc-950">' + esc(bib.runnerName) + '</span>' +
                  '<span class="text-[10px] px-2 py-0.5 bg-zinc-100 border border-zinc-300 text-zinc-800 rounded font-bold">' + esc(getCategoryLabel(bib.category)) + '</span>' +
                  (bib.gender
                    ? '<span class="text-[10px] px-1.5 py-0.5 bg-zinc-200 rounded text-zinc-800 font-bold">' + (bib.gender === 'M' ? 'NAM' : 'NỮ') + '</span>'
                    : '') +
                  (bib.bibName
                    ? '<span class="text-[10px] px-2 py-0.5 bg-zinc-100 border border-zinc-300 rounded text-zinc-900 font-bold">Tên in BIB: ' + esc(bib.bibName) + '</span>'
                    : '') +
                  '</div>' +
                  '<div class="text-zinc-600 mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]">' +
                  '<span>Áo thi đấu: <strong>' + esc(bib.shirtSize || 'L') + '</strong> ' + shirtLabel + '</span>' +
                  (bib.finisherShirtSize
                    ? '<span>•</span><span>Áo Finisher: <strong>' + esc(bib.finisherShirtSize) + '</strong></span>'
                    : '') +
                  '<span>•</span>' +
                  '<span class="text-zinc-700 font-bold inline-flex items-center gap-1">' +
                  icon('clock', 'w-3 h-3 text-zinc-500') +
                  'Thời hạn giữ chỗ: ' + esc(bib.expiresAt || '29:59') +
                  '</span>' +
                  '</div>' +
                  '</div>' +
                  '</div>' +
                  '<div class="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0">' +
                  '<div class="text-left sm:text-right">' +
                  '<span class="text-[9px] text-zinc-500 block uppercase font-bold">TỔNG GÓI BIB NÀY</span>' +
                  '<span class="text-base font-black text-zinc-950">' + esc(fmt(total)) + ' đ</span>' +
                  '</div>' +
                  '<button type="button" data-action="remove-unpaid-bib" data-bib-id="' + esc(bib.id) + '" class="px-2.5 py-1.5 border border-zinc-300 hover:border-red-600 hover:text-red-600 rounded text-xs transition-colors flex items-center gap-1 cursor-pointer text-zinc-600" title="Hủy đặt chỗ BIB này">' +
                  icon('trash-2', 'w-3.5 h-3.5') +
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
        '<div class="bg-white border-2 border-zinc-900 rounded shadow-sm overflow-hidden">' +
        '<div class="bg-zinc-950 text-white px-4 py-3 border-b border-zinc-800 flex items-center justify-between gap-2 flex-wrap">' +
        '<div class="flex items-center gap-2">' +
        '<div class="w-2.5 h-2.5 rounded-full bg-amber-400"></div>' +
        '<h2 class="font-mono text-xs font-black uppercase tracking-wider text-white">2. BIB CHƯA THANH TOÁN (' + list.length + ')</h2>' +
        '</div>' +
        '<span class="text-[10px] font-mono bg-amber-950 text-amber-300 border border-amber-700 px-2 py-0.5 rounded font-bold flex items-center gap-1">' +
        icon('clock', 'w-3 h-3') +
        'ĐANG GIỮ CHỖ' +
        '</span>' +
        '</div>' +
        '<div class="p-4 space-y-3">' + body + '</div>' +
        '</div>'
      );
    },
  };
})(window, jQuery);
