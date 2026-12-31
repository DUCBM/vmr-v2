(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var fmt = VM.utils.formatVnd;
  var icon = VM.icons;

  var DEFAULT_LIMIT = 5;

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
          (bib.bibNumber || '') + ' ' +
          (bib.qrCode || '') + ' ' +
          (bib.distance || '')
        );
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  function renderList(bibs, opts) {
    var list = Array.isArray(bibs) ? bibs : [];
    opts = opts || {};

    if (list.length === 0) {
      return (
        '<div class="py-10 px-5 sm:px-6 text-center space-y-1.5">' +
          '<p class="font-sans text-sm font-semibold text-vm-ink-secondary">Chưa có BIB nào được hoàn tất thanh toán.</p>' +
          '<p class="font-sans text-xs text-vm-ink-subtle">Khi bạn thanh toán các BIB ở tab Chờ thanh toán, vé chính thức sẽ xuất hiện tại đây.</p>' +
        '</div>'
      );
    }

    var filtered = filterList(list, opts);
    if (filtered.length === 0) {
      return (
        '<div class="py-10 px-5 sm:px-6 text-center space-y-3">' +
          '<p class="font-sans text-sm text-vm-ink-muted">Không tìm thấy BIB nào khớp với bộ lọc hiện tại.</p>' +
          '<button type="button" data-action="clear-reg-filter" class="px-4 py-2 bg-vm-muted hover:bg-vm-navy text-vm-navy hover:text-white rounded-vm-md text-xs font-sans font-semibold transition-colors cursor-pointer">Xóa bộ lọc</button>' +
        '</div>'
      );
    }

    var isFiltered = Boolean((opts.search && opts.search.trim()) || (opts.distance && opts.distance !== 'all'));
    var showAll = Boolean(opts.showAll) || isFiltered;
    var limit = opts.limit || DEFAULT_LIMIT;
    var visible = showAll ? filtered : filtered.slice(0, limit);
    var hiddenCount = filtered.length - visible.length;

    var desktopRowsHtml = visible
      .map(function (bib) {
        var color = getDistanceColor(bib.distance);
        return (
          '<tr class="even:bg-vm-subtle/60 hover:bg-vm-muted/60 transition-colors">' +
            '<td class="px-5 sm:px-6 py-4 w-28 align-middle whitespace-nowrap">' +
              '<span class="font-mono vm-tabular text-sm font-bold text-vm-ink bg-vm-muted px-2.5 py-1 rounded-vm-sm inline-block whitespace-nowrap">#' + esc(bib.bibNumber) + '</span>' +
            '</td>' +
            '<td class="px-3 py-4 align-middle">' +
              '<div class="space-y-1 min-w-0">' +
                '<div class="flex items-baseline gap-2 min-w-0">' +
                  '<span class="font-display text-sm font-extrabold uppercase tracking-tight shrink-0" style="color:' + color + ';">' + esc(bib.distance) + '</span>' +
                  '<span class="font-sans text-sm font-bold text-vm-ink truncate">' + esc(bib.runnerName) + '</span>' +
                '</div>' +
                '<div class="font-sans text-xs text-vm-ink-subtle flex flex-wrap items-center gap-x-2 gap-y-0.5">' +
                  '<span class="whitespace-nowrap">Áo: <strong class="text-vm-ink-secondary font-medium">' + esc(bib.shirtSize) + '</strong></span>' +
                  '<span aria-hidden="true">·</span>' +
                  '<span class="whitespace-nowrap font-mono vm-tabular">' + esc(bib.raceDate) + '</span>' +
                  (bib.raceName
                    ? '<span class="hidden md:inline" aria-hidden="true">·</span>' +
                      '<span class="hidden md:inline truncate">' + esc(bib.raceName) + '</span>'
                    : '') +
                '</div>' +
              '</div>' +
            '</td>' +
            '<td class="px-3 py-4 align-middle text-right whitespace-nowrap">' +
              '<div class="inline-flex flex-col items-end gap-1">' +
                '<span class="font-mono vm-tabular text-sm font-semibold text-vm-ink">' + esc(fmt(bib.pricePaid)) + ' đ</span>' +
                '<span class="inline-flex items-center gap-1 text-[11px] font-sans font-medium text-vm-success-text">' +
                  icon('check-circle', 'w-3 h-3 shrink-0') +
                  '<span>Đã xác nhận</span>' +
                '</span>' +
              '</div>' +
            '</td>' +
            '<td class="px-5 sm:px-6 py-4 w-28 align-middle text-right whitespace-nowrap">' +
              '<button type="button" data-action="view-qr-bib" data-bib-id="' + esc(bib.id) + '" class="px-3 py-1.5 bg-vm-muted hover:bg-vm-navy text-vm-navy hover:text-white rounded-vm-md font-sans text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap">' +
                icon('qr-code', 'w-3.5 h-3.5') +
                '<span>QR</span>' +
              '</button>' +
            '</td>' +
          '</tr>'
        );
      })
      .join('');

    var mobileRowsHtml = visible
      .map(function (bib) {
        var color = getDistanceColor(bib.distance);
        return (
          '<div class="px-5 py-4 even:bg-vm-subtle/60 space-y-3">' +
            '<div class="flex items-start justify-between gap-3">' +
              '<div class="flex items-center gap-2.5 min-w-0">' +
                '<span class="font-mono vm-tabular text-sm font-bold text-vm-ink bg-vm-muted px-2.5 py-1 rounded-vm-sm whitespace-nowrap">#' + esc(bib.bibNumber) + '</span>' +
                '<span class="font-display text-sm font-extrabold uppercase tracking-tight whitespace-nowrap" style="color:' + color + ';">' + esc(bib.distance) + '</span>' +
              '</div>' +
              '<div class="text-right shrink-0 space-y-0.5">' +
                '<div class="font-mono vm-tabular text-sm font-semibold text-vm-ink whitespace-nowrap">' + esc(fmt(bib.pricePaid)) + ' đ</div>' +
                '<div class="inline-flex items-center gap-1 text-[11px] font-sans font-medium text-vm-success-text whitespace-nowrap">' +
                  icon('check-circle', 'w-3 h-3 shrink-0') +
                  '<span>Đã xác nhận</span>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="space-y-1 min-w-0">' +
              '<div class="font-sans text-sm font-bold text-vm-ink">' + esc(bib.runnerName) + '</div>' +
              '<div class="font-sans text-xs text-vm-ink-subtle flex flex-wrap items-center gap-x-2 gap-y-0.5">' +
                '<span class="whitespace-nowrap">Áo: <strong class="text-vm-ink-secondary font-medium">' + esc(bib.shirtSize) + '</strong></span>' +
                '<span aria-hidden="true">·</span>' +
                '<span class="whitespace-nowrap font-mono vm-tabular">' + esc(bib.raceDate) + '</span>' +
              '</div>' +
              (bib.raceName
                ? '<div class="font-sans text-xs text-vm-ink-subtle truncate">' + esc(bib.raceName) + '</div>'
                : '') +
            '</div>' +
            '<button type="button" data-action="view-qr-bib" data-bib-id="' + esc(bib.id) + '" class="w-full px-3 py-2 bg-vm-muted hover:bg-vm-navy text-vm-navy hover:text-white rounded-vm-md font-sans text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap">' +
              icon('qr-code', 'w-3.5 h-3.5') +
              '<span>Xem mã QR check-in</span>' +
            '</button>' +
          '</div>'
        );
      })
      .join('');

    var footer = '';
    if (!isFiltered && filtered.length > limit) {
      footer =
        '<div class="px-5 sm:px-6 py-3.5 bg-vm-subtle flex items-center justify-between gap-3 flex-wrap text-xs font-sans">' +
          '<span class="text-vm-ink-subtle">Đang hiển thị <strong class="font-mono vm-tabular text-vm-ink">' + visible.length + '/' + filtered.length + '</strong> BIB</span>' +
          '<button type="button" data-action="toggle-reg-all" class="px-3.5 py-1.5 bg-vm-muted hover:bg-vm-navy text-vm-navy hover:text-white rounded-vm-md font-semibold transition-colors cursor-pointer whitespace-nowrap">' +
            (showAll ? 'Thu gọn danh sách' : 'Xem thêm ' + hiddenCount + ' BIB') +
          '</button>' +
        '</div>';
    } else if (isFiltered) {
      footer =
        '<div class="px-5 sm:px-6 py-3 bg-vm-subtle flex items-center justify-between gap-3 text-xs font-sans text-vm-ink-subtle">' +
          '<span>Tìm thấy <strong class="font-mono vm-tabular text-vm-ink">' + filtered.length + '</strong> / ' + list.length + ' BIB</span>' +
          '<button type="button" data-action="clear-reg-filter" class="font-semibold text-vm-brand hover:underline cursor-pointer whitespace-nowrap">Xóa lọc</button>' +
        '</div>';
    }

    return (
      '<div class="hidden sm:block overflow-x-auto">' +
        '<table class="w-full min-w-[680px] text-left border-collapse">' +
          '<thead class="bg-vm-subtle text-xs font-sans font-semibold text-vm-ink-muted">' +
            '<tr>' +
              '<th class="px-5 sm:px-6 py-3 w-28 whitespace-nowrap">Số BIB</th>' +
              '<th class="px-3 py-3">Vận động viên &amp; thông tin</th>' +
              '<th class="px-3 py-3 text-right whitespace-nowrap">Đã thanh toán</th>' +
              '<th class="px-5 sm:px-6 py-3 w-28 text-right whitespace-nowrap">Check-in</th>' +
            '</tr>' +
          '</thead>' +
          '<tbody>' + desktopRowsHtml + '</tbody>' +
        '</table>' +
      '</div>' +
      '<div class="sm:hidden">' + mobileRowsHtml + '</div>' +
      footer
    );
  }

  VM.components.cartRegisteredBibs = {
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
            '<button type="button" data-action="filter-reg-dist" data-dist="' + esc(d) + '" class="px-2.5 py-1.5 rounded-vm-sm text-xs font-sans font-semibold transition-colors cursor-pointer whitespace-nowrap ' +
              (isAct
                ? 'bg-vm-brand-soft text-vm-brand'
                : 'bg-vm-subtle text-vm-ink-muted hover:text-vm-ink hover:bg-vm-muted') +
            '">' + (d === 'all' ? 'Tất cả' : esc(d)) + '</button>'
          );
        }).join('');

        toolbar =
          '<div class="px-5 sm:px-6 pt-4 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">' +
            '<div class="relative flex-1 max-w-sm">' +
              '<span class="absolute left-3 top-2.5 text-vm-ink-subtle pointer-events-none">' + icon('search', 'w-3.5 h-3.5') + '</span>' +
              '<input id="vm-cart-reg-search" type="text" value="' + esc(opts.search || '') + '" placeholder="Tìm tên VĐV, số BIB..." class="w-full pl-8 pr-3 py-2 bg-vm-subtle border border-vm-line rounded-vm-md text-xs font-sans text-vm-ink placeholder:text-vm-ink-subtle focus:bg-white focus:border-vm-brand focus:ring-2 focus:ring-vm-brand/20 outline-none transition-colors" />' +
            '</div>' +
            '<div class="flex items-center gap-1.5 flex-wrap">' + distChips + '</div>' +
          '</div>';
      }

      return (
        '<section class="bg-vm-surface rounded-vm-lg overflow-hidden">' +
          '<div class="px-5 sm:px-6 py-4 bg-vm-subtle/60 flex items-center justify-between gap-3 flex-wrap">' +
            '<div class="flex items-center gap-2.5">' +
              '<span class="w-2 h-2 rounded-full bg-vm-success shrink-0"></span>' +
              '<h2 class="font-sans text-sm sm:text-[15px] font-bold text-vm-ink">BIB đã đăng ký <span class="font-mono vm-tabular text-vm-ink-subtle font-medium">(' + list.length + ')</span></h2>' +
            '</div>' +
            '<span class="inline-flex items-center gap-1.5 text-xs font-sans font-medium text-vm-success-text whitespace-nowrap">' +
              icon('check-circle', 'w-3.5 h-3.5') +
              '<span>Đã xác nhận &amp; hợp lệ</span>' +
            '</span>' +
          '</div>' +
          toolbar +
          '<div data-slot="reg-list">' + renderList(list, opts) + '</div>' +
        '</section>'
      );
    },
  };
})(window, jQuery);
