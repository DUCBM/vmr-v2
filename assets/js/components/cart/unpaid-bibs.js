(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var fmt = VM.utils.formatVnd;
  var icon = VM.icons;

  var DEFAULT_LIMIT = 8;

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

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .trim();
  }

  function getAvailableDistances(list) {
    var seen = {};
    var out = [];
    list.forEach(function (bib) {
      var d = String(bib.distance || '').trim();
      if (d && !seen[d]) {
        seen[d] = true;
        out.push(d);
      }
    });
    return out;
  }

  function filterList(list, opts) {
    var q = normalizeText(opts.search);
    var dist = String(opts.distance || 'all');
    return list.filter(function (bib) {
      if (dist !== 'all' && String(bib.distance || '') !== dist) return false;
      if (q) {
        var hay = normalizeText(
          (bib.runnerName || '') + ' ' +
          (bib.bibName || '') + ' ' +
          (bib.distance || '') + ' ' +
          getCategoryLabel(bib.category)
        );
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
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

  function countExtras(bib) {
    var count = 0;
    if (bib.selectedVipBib) count += 1;
    if (bib.selectedHotelName) count += 1;
    if (bib.shuttleBusQty && Number(bib.shuttleBusQty) > 0) count += 1;
    if (Array.isArray(bib.merchItems)) count += bib.merchItems.length;
    return count;
  }

  function renderBreakdown(bib) {
    var rows = [];

    // 1. Base ticket
    rows.push(
      '<div class="flex items-start sm:items-center justify-between gap-3 px-2 py-2 rounded-vm-sm even:bg-vm-subtle/60">' +
        '<span class="text-vm-ink-secondary font-sans text-xs">Vé thi đấu cự ly ' + esc(bib.distance) + ' (Bao gồm Race-kit tiêu chuẩn &amp; Chíp Timing AIMS)</span>' +
        '<span class="font-mono vm-tabular text-xs font-semibold text-vm-ink shrink-0">' + esc(fmt(bib.price)) + ' đ</span>' +
      '</div>'
    );

    // 2. VIP Bib
    if (bib.selectedVipBib) {
      rows.push(
        '<div class="flex items-start sm:items-center justify-between gap-3 px-2 py-2 rounded-vm-sm even:bg-vm-subtle/60">' +
          '<span class="text-vm-ink-secondary font-sans text-xs">Số BIB VIP tự chọn: <strong class="text-vm-ink font-mono vm-tabular">' + esc(bib.selectedVipBib) + '</strong></span>' +
          '<span class="font-mono vm-tabular text-xs font-semibold text-vm-ink shrink-0">+' + esc(fmt(bib.vipBibPrice || 0)) + ' đ</span>' +
        '</div>'
      );
    }

    // 3. Hotel
    if (bib.selectedHotelName) {
      rows.push(
        '<div class="flex items-start sm:items-center justify-between gap-3 px-2 py-2 rounded-vm-sm even:bg-vm-subtle/60">' +
          '<span class="text-vm-ink-secondary font-sans text-xs">Khách sạn liên kết: <strong class="text-vm-ink font-medium">' + esc(bib.selectedHotelName) + '</strong></span>' +
          '<span class="font-mono vm-tabular text-xs font-semibold text-vm-ink shrink-0">+' + esc(fmt(bib.hotelPrice || 0)) + ' đ</span>' +
        '</div>'
      );
    }

    // 4. Shuttle bus
    if (bib.shuttleBusQty && Number(bib.shuttleBusQty) > 0) {
      var shuttlePrice = Number(bib.shuttleBusPrice || Number(bib.shuttleBusQty) * 250000);
      rows.push(
        '<div class="flex items-start sm:items-center justify-between gap-3 px-2 py-2 rounded-vm-sm even:bg-vm-subtle/60">' +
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
          '<div class="flex items-start sm:items-center justify-between gap-3 px-2 py-2 rounded-vm-sm even:bg-vm-subtle/60">' +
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
        '<div class="font-sans text-xs text-vm-ink-subtle italic px-2 py-1.5">' +
          'Gói cơ bản tiêu chuẩn: chỉ gồm vé thi đấu và Race-kit chính thức.' +
        '</div>'
      );
    }

    return (
      '<div class="bg-vm-muted/60 px-2 py-3 space-y-1.5">' +
        '<div class="font-sans text-[11px] font-semibold text-vm-ink-subtle uppercase tracking-wide flex items-center gap-1.5 px-2 pb-1">' +
          icon('package', 'w-3.5 h-3.5 text-vm-ink-muted') +
          '<span>Chi tiết gói quyền lợi &amp; dịch vụ đính kèm</span>' +
        '</div>' +
        '<div class="space-y-0.5">' + rows.join('') + '</div>' +
      '</div>'
    );
  }

  function renderList(bibs, opts) {
    var list = Array.isArray(bibs) ? bibs : [];
    opts = opts || {};
    var expandedMap = opts.expandedMap || {};

    if (list.length === 0) {
      return (
        '<div class="py-10 px-4 text-center space-y-3 bg-vm-subtle rounded-vm-md">' +
          '<p class="font-sans text-sm font-semibold text-vm-ink-secondary">Không có BIB nào đang chờ thanh toán.</p>' +
          '<button type="button" data-action="open-add-bib" class="px-5 py-2.5 bg-vm-muted hover:bg-vm-navy text-vm-navy hover:text-white rounded-vm-md font-sans text-xs font-semibold transition-colors cursor-pointer inline-flex items-center gap-2">' +
            '<span>Đăng ký BIB mới ngay</span>' +
            icon('arrow-right', 'w-3.5 h-3.5') +
          '</button>' +
        '</div>'
      );
    }

    var filtered = filterList(list, opts);
    if (filtered.length === 0) {
      return (
        '<div class="py-10 px-4 text-center space-y-3 bg-vm-subtle rounded-vm-md">' +
          '<p class="font-sans text-sm text-vm-ink-muted">Không tìm thấy BIB chờ thanh toán nào khớp với bộ lọc.</p>' +
          '<button type="button" data-action="clear-unpaid-filter" class="px-4 py-2 bg-vm-muted hover:bg-vm-navy text-vm-navy hover:text-white rounded-vm-md text-xs font-sans font-semibold transition-colors cursor-pointer">Xóa bộ lọc</button>' +
        '</div>'
      );
    }

    var isFiltered = Boolean((opts.search && opts.search.trim()) || (opts.distance && opts.distance !== 'all'));
    var showAll = Boolean(opts.showAll) || isFiltered;
    var limit = opts.limit || DEFAULT_LIMIT;
    var visible = showAll ? filtered : filtered.slice(0, limit);
    var hiddenCount = filtered.length - visible.length;

    var cardsHtml = visible
      .map(function (bib) {
        var total = calcBibTotal(bib);
        var shirtLabel = bib.shirtType === 'singlet' ? 'Singlet' : 'T-Shirt';
        var color = getDistanceColor(bib.distance);
        var extrasCount = countExtras(bib);
        var isExpanded =
          typeof expandedMap[bib.id] === 'boolean'
            ? expandedMap[bib.id]
            : list.length === 1;

        return (
          '<div class="bg-vm-subtle border-t-2 rounded-vm-md overflow-hidden" style="border-top-color:' + color + ';">' +
            '<div class="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">' +
              '<div class="flex items-start sm:items-center gap-3.5 min-w-0">' +
                '<div class="bg-vm-surface px-2.5 py-1.5 rounded-vm-sm text-center shrink-0 min-w-[66px]">' +
                  '<span class="font-display text-lg font-extrabold leading-tight block" style="color:' + color + ';">' + esc(bib.distance) + '</span>' +
                '</div>' +
                '<div class="min-w-0 space-y-1">' +
                  '<div class="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">' +
                    '<span class="font-sans text-sm sm:text-[15px] font-bold text-vm-ink">' + esc(bib.runnerName) + '</span>' +
                    '<span class="font-sans text-xs text-vm-ink-subtle whitespace-nowrap">' + esc(getCategoryLabel(bib.category)) + '</span>' +
                    (bib.gender
                      ? '<span class="font-sans text-xs text-vm-ink-subtle" aria-hidden="true">·</span>' +
                        '<span class="font-sans text-xs text-vm-ink-subtle whitespace-nowrap">' + (bib.gender === 'M' ? 'Nam' : 'Nữ') + '</span>'
                      : '') +
                  '</div>' +
                  '<div class="font-sans text-xs text-vm-ink-muted flex flex-wrap items-center gap-x-2 gap-y-1">' +
                    '<span class="whitespace-nowrap">Áo: <strong class="text-vm-ink font-medium">' + esc(bib.shirtSize || 'L') + ' (' + shirtLabel + ')</strong></span>' +
                    (bib.bibName
                      ? '<span class="text-vm-ink-subtle" aria-hidden="true">·</span>' +
                        '<span class="whitespace-nowrap">In BIB: <strong class="text-vm-ink font-medium">' + esc(bib.bibName) + '</strong></span>'
                      : '') +
                    (extrasCount > 0
                      ? '<span class="text-vm-ink-subtle" aria-hidden="true">·</span>' +
                        '<span class="whitespace-nowrap text-vm-ink-secondary">+' + extrasCount + ' dịch vụ kèm</span>'
                      : '') +
                    '<span class="inline-flex items-center gap-1 bg-vm-warning-bg text-vm-warning-text px-2 py-0.5 rounded-vm-sm text-[11px] font-medium whitespace-nowrap">' +
                      icon('clock', 'w-3 h-3 shrink-0') +
                      '<span class="font-mono vm-tabular">' + esc(bib.expiresAt || '29:59') + '</span>' +
                    '</span>' +
                  '</div>' +
                '</div>' +
              '</div>' +
              '<div class="flex items-center justify-between sm:justify-end gap-2.5 shrink-0">' +
                '<div class="text-left sm:text-right">' +
                  '<span class="font-mono vm-tabular text-sm sm:text-base font-bold text-vm-ink whitespace-nowrap">' + esc(fmt(total)) + ' đ</span>' +
                '</div>' +
                '<button type="button" data-action="toggle-unpaid-detail" data-bib-id="' + esc(bib.id) + '" aria-expanded="' + (isExpanded ? 'true' : 'false') + '" class="px-2.5 py-1.5 bg-vm-surface hover:bg-vm-muted text-vm-ink-secondary hover:text-vm-ink rounded-vm-md font-sans text-xs font-semibold transition-colors inline-flex items-center gap-1 cursor-pointer whitespace-nowrap">' +
                  '<span>' + (isExpanded ? 'Thu gọn' : 'Chi tiết') + '</span>' +
                  icon(isExpanded ? 'chevron-up' : 'chevron-down', 'w-3.5 h-3.5') +
                '</button>' +
                '<button type="button" data-action="remove-unpaid-bib" data-bib-id="' + esc(bib.id) + '" class="p-1.5 bg-vm-surface hover:bg-vm-danger-bg text-vm-ink-subtle hover:text-vm-danger-text rounded-vm-md transition-colors inline-flex items-center justify-center cursor-pointer" title="Hủy đặt chỗ BIB này" aria-label="Hủy đặt chỗ BIB này">' +
                  icon('trash-2', 'w-4 h-4') +
                '</button>' +
              '</div>' +
            '</div>' +
            (isExpanded ? renderBreakdown(bib) : '') +
          '</div>'
        );
      })
      .join('');

    var footer = '';
    if (!isFiltered && filtered.length > limit) {
      footer =
        '<div class="pt-3.5 flex items-center justify-between gap-3 flex-wrap text-xs font-sans">' +
          '<span class="text-vm-ink-subtle">Đang hiển thị <strong class="font-mono vm-tabular text-vm-ink">' + visible.length + '/' + filtered.length + '</strong> BIB chờ thanh toán</span>' +
          '<button type="button" data-action="toggle-unpaid-all" class="px-3.5 py-1.5 bg-vm-muted hover:bg-vm-navy text-vm-navy hover:text-white rounded-vm-md font-semibold transition-colors cursor-pointer whitespace-nowrap">' +
            (showAll ? 'Thu gọn danh sách' : 'Xem thêm ' + hiddenCount + ' BIB') +
          '</button>' +
        '</div>';
    } else if (isFiltered) {
      footer =
        '<div class="pt-3.5 flex items-center justify-between gap-3 text-xs font-sans text-vm-ink-subtle">' +
          '<span>Tìm thấy <strong class="font-mono vm-tabular text-vm-ink">' + filtered.length + '</strong> / ' + list.length + ' BIB</span>' +
          '<button type="button" data-action="clear-unpaid-filter" class="font-semibold text-vm-brand hover:underline cursor-pointer whitespace-nowrap">Xóa lọc</button>' +
        '</div>';
    }

    return '<div class="space-y-3">' + cardsHtml + '</div>' + footer;
  }

  VM.components.cartUnpaidBibs = {
    calcBibTotal: calcBibTotal,
    renderList: renderList,
    render: function (bibs, opts) {
      var list = Array.isArray(bibs) ? bibs : [];
      opts = opts || {};
      var distances = getAvailableDistances(list);
      var activeDist = String(opts.distance || 'all');

      var toolbar = '';
      if (list.length > 2) {
        var distChips = ['all'].concat(distances).map(function (d) {
          var isAct = activeDist === d;
          return (
            '<button type="button" data-action="filter-unpaid-dist" data-dist="' + esc(d) + '" class="px-2.5 py-1.5 rounded-vm-sm text-xs font-sans font-semibold transition-colors cursor-pointer whitespace-nowrap ' +
              (isAct
                ? 'bg-vm-brand-soft text-vm-brand'
                : 'bg-vm-subtle text-vm-ink-muted hover:text-vm-ink hover:bg-vm-muted') +
            '">' + (d === 'all' ? 'Tất cả' : esc(d)) + '</button>'
          );
        }).join('');

        toolbar =
          '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3">' +
            '<div class="relative flex-1 max-w-sm">' +
              '<span class="absolute left-3 top-2.5 text-vm-ink-subtle pointer-events-none">' + icon('search', 'w-3.5 h-3.5') + '</span>' +
              '<input id="vm-cart-unpaid-search" type="text" value="' + esc(opts.search || '') + '" placeholder="Tìm tên VĐV..." class="w-full pl-8 pr-3 py-2 bg-vm-subtle border border-vm-line rounded-vm-md text-xs font-sans text-vm-ink placeholder:text-vm-ink-subtle focus:bg-white focus:border-vm-brand focus:ring-2 focus:ring-vm-brand/20 outline-none transition-colors" />' +
            '</div>' +
            '<div class="flex items-center gap-1.5 flex-wrap">' + distChips + '</div>' +
          '</div>';
      }

      return (
        '<section class="bg-vm-surface rounded-vm-lg overflow-hidden">' +
          '<div class="px-5 sm:px-6 py-4 bg-vm-subtle/60 flex items-center justify-between gap-3 flex-wrap">' +
            '<div class="flex items-center gap-2.5">' +
              '<span class="w-2 h-2 rounded-full bg-vm-warning shrink-0"></span>' +
              '<h2 class="font-sans text-sm sm:text-[15px] font-bold text-vm-ink">BIB chưa thanh toán <span class="font-mono vm-tabular text-vm-ink-subtle font-medium">(' + list.length + ')</span></h2>' +
            '</div>' +
            '<span class="inline-flex items-center gap-1.5 text-xs font-sans font-medium text-vm-warning-text whitespace-nowrap">' +
              icon('clock', 'w-3.5 h-3.5') +
              '<span>Đang giữ chỗ</span>' +
            '</span>' +
          '</div>' +
          '<div class="px-5 sm:px-6 py-5">' +
            toolbar +
            '<div data-slot="unpaid-list">' + renderList(list, opts) + '</div>' +
          '</div>' +
        '</section>'
      );
    },
  };
})(window, jQuery);
