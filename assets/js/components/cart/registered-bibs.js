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
        '<div class="py-10 px-4 text-center space-y-1.5 bg-vm-subtle rounded-vm-md">' +
          '<p class="font-sans text-sm font-semibold text-vm-ink-secondary">Chưa có BIB nào được hoàn tất thanh toán.</p>' +
          '<p class="font-sans text-xs text-vm-ink-subtle">Khi bạn thanh toán các BIB ở tab Chờ thanh toán, vé chính thức sẽ xuất hiện tại đây.</p>' +
        '</div>'
      );
    }

    var filtered = filterList(list, opts);
    if (filtered.length === 0) {
      return (
        '<div class="py-10 px-4 text-center space-y-3 bg-vm-subtle border border-dashed border-vm-line rounded-vm-md">' +
          '<p class="font-sans text-sm text-vm-ink-muted">Không tìm thấy BIB nào khớp với bộ lọc hiện tại.</p>' +
          '<button type="button" data-action="clear-reg-filter" class="px-4 py-2 bg-vm-surface border border-vm-line hover:bg-vm-muted text-vm-ink rounded-vm-md text-xs font-sans font-semibold transition-colors cursor-pointer">Xóa bộ lọc</button>' +
        '</div>'
      );
    }

    var isFiltered = Boolean((opts.search && opts.search.trim()) || (opts.distance && opts.distance !== 'all'));
    var showAll = Boolean(opts.showAll) || isFiltered;
    var limit = opts.limit || DEFAULT_LIMIT;
    var visible = showAll ? filtered : filtered.slice(0, limit);
    var hiddenCount = filtered.length - visible.length;

    var headerRow =
      '<div class="hidden sm:grid sm:grid-cols-12 gap-3 px-4 py-2.5 bg-vm-subtle border-b border-vm-line-subtle text-[11px] font-sans font-semibold text-vm-ink-subtle">' +
        '<div class="col-span-2">Số BIB</div>' +
        '<div class="col-span-5">Vận động viên &amp; thông tin</div>' +
        '<div class="col-span-3 text-right">Đã thanh toán</div>' +
        '<div class="col-span-2 text-right">Check-in</div>' +
      '</div>';

    var rowsHtml = visible
      .map(function (bib) {
        var color = getDistanceColor(bib.distance);
        return (
          '<div class="px-4 py-3 border-b border-vm-line-subtle last:border-b-0 hover:bg-vm-subtle/60 transition-colors flex flex-col sm:grid sm:grid-cols-12 sm:items-center gap-3">' +
            '<div class="sm:col-span-2 flex items-center gap-2.5">' +
              '<span class="font-mono vm-tabular text-sm font-bold text-vm-ink bg-vm-subtle border border-vm-line-subtle px-2 py-1 rounded-vm-sm whitespace-nowrap">#' + esc(bib.bibNumber) + '</span>' +
              '<span class="sm:hidden font-display text-sm font-extrabold uppercase tracking-tight" style="color:' + color + ';">' + esc(bib.distance) + '</span>' +
            '</div>' +
            '<div class="sm:col-span-5 min-w-0 space-y-0.5">' +
              '<div class="flex items-baseline gap-2 min-w-0">' +
                '<span class="hidden sm:inline font-display text-sm font-extrabold uppercase tracking-tight shrink-0" style="color:' + color + ';">' + esc(bib.distance) + '</span>' +
                '<span class="font-sans text-sm font-bold text-vm-ink truncate">' + esc(bib.runnerName) + '</span>' +
              '</div>' +
              '<div class="font-sans text-xs text-vm-ink-subtle flex flex-wrap items-center gap-x-3 gap-y-0.5">' +
                '<span class="whitespace-nowrap">Áo: <strong class="text-vm-ink-secondary font-medium">' + esc(bib.shirtSize) + '</strong></span>' +
                '<span class="whitespace-nowrap font-mono vm-tabular">' + esc(bib.raceDate) + '</span>' +
                '<span class="hidden md:inline truncate">' + esc(bib.raceName) + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="sm:col-span-3 flex sm:flex-col items-center sm:items-end justify-between gap-1">' +
              '<span class="font-mono vm-tabular text-sm font-semibold text-vm-ink whitespace-nowrap">' + esc(fmt(bib.pricePaid)) + ' đ</span>' +
              '<span class="inline-flex items-center gap-1 text-[11px] font-sans font-medium text-vm-success-text whitespace-nowrap">' +
                icon('check-circle', 'w-3 h-3 shrink-0') +
                '<span>Đã xác nhận</span>' +
              '</span>' +
            '</div>' +
            '<div class="sm:col-span-2 flex sm:justify-end">' +
              '<button type="button" data-action="view-qr-bib" data-bib-id="' + esc(bib.id) + '" class="w-full sm:w-auto px-3 py-1.5 bg-vm-surface border border-vm-line hover:border-vm-ink-subtle hover:bg-vm-subtle text-vm-ink rounded-vm-md font-sans text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap">' +
                icon('qr-code', 'w-3.5 h-3.5 text-vm-ink-secondary') +
                '<span>QR</span>' +
              '</button>' +
            '</div>' +
          '</div>'
        );
      })
      .join('');

    var footer = '';
    if (!isFiltered && filtered.length > limit) {
      footer =
        '<div class="px-4 py-3 bg-vm-subtle border-t border-vm-line-subtle flex items-center justify-between gap-3 flex-wrap text-xs font-sans">' +
          '<span class="text-vm-ink-subtle">Đang hiển thị <strong class="font-mono vm-tabular text-vm-ink">' + visible.length + '/' + filtered.length + '</strong> BIB</span>' +
          '<button type="button" data-action="toggle-reg-all" class="px-3.5 py-1.5 bg-vm-surface border border-vm-line hover:bg-vm-muted text-vm-ink rounded-vm-md font-semibold transition-colors cursor-pointer whitespace-nowrap">' +
            (showAll ? 'Thu gọn danh sách' : 'Xem thêm ' + hiddenCount + ' BIB') +
          '</button>' +
        '</div>';
    } else if (isFiltered) {
      footer =
        '<div class="px-4 py-2.5 bg-vm-subtle border-t border-vm-line-subtle flex items-center justify-between gap-3 text-xs font-sans text-vm-ink-subtle">' +
          '<span>Tìm thấy <strong class="font-mono vm-tabular text-vm-ink">' + filtered.length + '</strong> / ' + list.length + ' BIB</span>' +
          '<button type="button" data-action="clear-reg-filter" class="font-semibold text-vm-brand hover:underline cursor-pointer whitespace-nowrap">Xóa lọc</button>' +
        '</div>';
    }

    return (
      '<div class="border border-vm-line-subtle rounded-vm-md overflow-hidden bg-vm-surface">' +
        headerRow +
        '<div>' + rowsHtml + '</div>' +
        footer +
      '</div>'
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
                ? 'bg-vm-brand-soft text-vm-brand border border-vm-brand-border'
                : 'bg-vm-subtle text-vm-ink-muted hover:text-vm-ink hover:bg-vm-muted border border-transparent') +
            '">' + (d === 'all' ? 'Tất cả' : esc(d)) + '</button>'
          );
        }).join('');

        toolbar =
          '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3">' +
            '<div class="relative flex-1 max-w-sm">' +
              '<span class="absolute left-3 top-2.5 text-vm-ink-subtle pointer-events-none">' + icon('search', 'w-3.5 h-3.5') + '</span>' +
              '<input id="vm-cart-reg-search" type="text" value="' + esc(opts.search || '') + '" placeholder="Tìm tên VĐV, số BIB..." class="w-full pl-8 pr-3 py-2 bg-vm-surface border border-vm-line rounded-vm-md text-xs font-sans text-vm-ink placeholder:text-vm-ink-subtle focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 outline-none transition-colors" />' +
            '</div>' +
            '<div class="flex items-center gap-1.5 flex-wrap">' + distChips + '</div>' +
          '</div>';
      }

      return (
        '<section class="bg-vm-surface border border-vm-line-subtle rounded-vm-lg overflow-hidden">' +
          '<div class="px-5 sm:px-6 py-4 border-b border-vm-line-subtle flex items-center justify-between gap-3 flex-wrap">' +
            '<div class="flex items-center gap-2.5">' +
              '<span class="w-2 h-2 rounded-full bg-vm-success shrink-0"></span>' +
              '<h2 class="font-sans text-sm sm:text-[15px] font-bold text-vm-ink">BIB đã đăng ký <span class="font-mono vm-tabular text-vm-ink-subtle font-medium">(' + list.length + ')</span></h2>' +
            '</div>' +
            '<span class="inline-flex items-center gap-1.5 text-xs font-sans font-medium text-vm-success-text whitespace-nowrap">' +
              icon('check-circle', 'w-3.5 h-3.5') +
              '<span>Đã xác nhận &amp; hợp lệ</span>' +
            '</span>' +
          '</div>' +
          '<div class="p-4 sm:p-5">' +
            toolbar +
            '<div data-slot="reg-list">' + renderList(list, opts) + '</div>' +
          '</div>' +
        '</section>'
      );
    },
  };
})(window, jQuery);
