(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;

  var query = '';
  var errorMsg = '';
  var isSearching = false;

  function getViewCtx() {
    var ctx = VM.components.header && typeof VM.components.header.getViewContext === 'function'
      ? VM.components.header.getViewContext()
      : null;
    if (ctx) return ctx;
    return {
      cityId: VM.state.activeCity || 'nhatrang',
      cityName: 'NHA TRANG',
      year: 2026,
      exists: true,
      isCompleted: false,
      isArchiveSeason: false,
    };
  }

  function renderHtml(isArchiveMode) {
    var ctx = getViewCtx();
    if (ctx.exists === false) {
      return (
        '<section id="results" class="w-full bg-vm-surface py-12 px-4 lg:px-8 xl:px-10 scroll-mt-24">' +
          '<div class="w-full max-w-[1840px] mx-auto bg-vm-subtle rounded-vm-lg p-6 text-center text-xs sm:text-sm font-sans text-vm-ink-muted">' +
            'Chưa có dữ liệu kết quả cho chặng/mùa đã chọn.' +
          '</div>' +
        '</section>'
      );
    }

    var isArchiveEdition = !!(ctx.isCompleted || ctx.isArchiveSeason || (ctx.year && Number(ctx.year) < 2026));
    var effectiveArchive = isArchiveMode || isArchiveEdition;
    var activeYear = Number(ctx.year) || 2026;
    var displayYear = isArchiveEdition ? activeYear : (isArchiveMode ? activeYear - 1 : activeYear);
    var isNtDemo = ctx.cityId === 'nhatrang' && displayYear === 2026;

    var badgeClass = effectiveArchive
      ? 'text-vm-ink-muted'
      : 'text-vm-brand';
    var badgeText = effectiveArchive
      ? 'Dữ liệu lưu trữ' + (isNtDemo ? '' : ' (minh họa)') + ' · ' + esc(ctx.cityName) + ' ' + displayYear
      : 'Kết quả chính thức' + (isNtDemo ? '' : ' (minh họa)') + ' · ' + esc(ctx.cityName) + ' ' + displayYear;
    var titleText = effectiveArchive
      ? 'Kết quả mùa giải ' + displayYear
      : 'Tìm kết quả &amp; chứng nhận ' + displayYear;
    var subText = effectiveArchive
      ? 'Tra cứu thành tích thi đấu, pace và kỷ lục cá nhân mùa giải ' + esc(ctx.cityName) + ' ' + displayYear
      : 'Tra cứu thành tích chính thức và tải chứng nhận điện tử E-Certificate VnExpress Marathon ' + esc(ctx.cityName) + ' ' + displayYear;
    var placeholder = effectiveArchive
      ? 'Nhập số BIB hoặc tên VĐV mùa ' + displayYear + ' (ví dụ: 42001, Bùi Minh Đức...)'
      : 'Nhập số BIB hoặc tên VĐV ' + displayYear + ' (ví dụ: 42089, Bùi Minh Đức...)';

    var archiveNotice = (effectiveArchive || !isNtDemo)
      ? '<div class="mt-5 bg-vm-surface px-4 py-3 rounded-vm-md text-left flex items-start gap-2.5">' +
          icon('info', 'w-4 h-4 text-vm-navy shrink-0 mt-0.5') +
          '<div class="text-xs text-vm-ink-secondary font-sans leading-relaxed">' +
            (isArchiveEdition
              ? 'Bạn đang xem mục tra cứu cho <strong>' + esc(ctx.cityName + ' ' + displayYear) + '</strong>. '
              : 'Trang đang xem mùa <strong>' + esc(ctx.cityName + ' ' + activeYear) + '</strong> — khu vực dưới đây tham chiếu <strong>mùa giải ' + displayYear + '</strong>. ') +
            (!isNtDemo ? 'Danh sách VĐV mẫu hiện là dữ liệu <strong>minh họa</strong> (chưa phải kết quả thật của mùa này).' : '') +
          '</div>' +
        '</div>'
      : '';

    var samples = ['42001', '42089', '42101', '21001']
      .map(function (bib) {
        return (
          '<button type="button" data-result-sample="' + bib + '" class="px-2.5 py-1 bg-vm-surface hover:bg-vm-navy hover:text-white text-vm-ink-secondary font-mono text-[11px] vm-tabular rounded-vm-sm transition-colors cursor-pointer">' +
            'BIB ' + bib +
          '</button>'
        );
      })
      .join('');

    return (
      '<section id="results" class="w-full bg-vm-surface py-14 lg:py-16 px-4 lg:px-8 xl:px-10 scroll-mt-24">' +
        '<div class="w-full max-w-[1840px] mx-auto">' +
          '<div class="bg-vm-subtle p-8 sm:p-10 rounded-vm-lg">' +
            '<div class="text-center max-w-2xl mx-auto mb-7">' +
              '<div class="mb-2 text-xs font-sans font-semibold tracking-wide ' + badgeClass + '">' +
                badgeText +
              '</div>' +
              '<h2 class="text-2xl sm:text-3xl font-display font-extrabold uppercase tracking-tight text-vm-navy">' + titleText + '</h2>' +
              '<p class="text-xs sm:text-sm font-sans text-vm-ink-muted mt-1.5">' + subText + '</p>' +
              archiveNotice +
            '</div>' +
            '<form data-form="result-search" class="max-w-3xl mx-auto">' +
              '<div class="relative flex items-center">' +
                '<div class="absolute left-4 text-vm-ink-subtle pointer-events-none">' + icon('search', 'w-5 h-5') + '</div>' +
                '<input type="text" data-input="result-query" value="' + esc(query) + '" placeholder="' + esc(placeholder) + '" class="w-full pl-12 pr-28 py-3.5 bg-vm-surface border border-vm-line focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 rounded-vm-md text-sm text-vm-ink placeholder:text-vm-ink-subtle outline-none transition-all font-sans" />' +
                '<button type="submit" data-btn="result-submit" class="absolute right-2 px-4 py-2 bg-vm-brand hover:bg-vm-brand-hover text-white text-xs font-sans font-semibold rounded-vm-md transition-colors cursor-pointer flex items-center gap-1.5 disabled:opacity-70 vm-focus">' +
                  '<span>Tra cứu</span>' +
                '</button>' +
              '</div>' +
              '<div data-slot="result-error" class="mt-2.5 text-center">' +
                (errorMsg
                  ? '<div class="text-xs text-vm-danger font-sans font-medium bg-vm-danger-soft py-1.5 px-3 rounded-vm-sm inline-block">' + esc(errorMsg) + '</div>'
                  : '') +
              '</div>' +
              '<div class="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-vm-ink-muted font-sans">' +
                '<span>Gợi ý BIB mẫu (' + displayYear + '):</span>' +
                samples +
              '</div>' +
            '</form>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function setBusy($root, busy) {
    isSearching = busy;
    var $btn = $root.find('[data-btn="result-submit"]');
    $btn.prop('disabled', busy);
    $btn.html(
      busy
        ? icon('loader-2', 'w-3.5 h-3.5 animate-spin') + '<span>Đang tìm...</span>'
        : '<span>Tra cứu</span>'
    );
  }

  function showError($root, msg) {
    errorMsg = msg;
    $root
      .find('[data-slot="result-error"]')
      .html(
        msg
          ? '<div class="text-xs text-vm-danger font-sans font-medium bg-vm-danger-soft py-1.5 px-3 rounded-vm-sm inline-block">' +
            esc(msg) +
            '</div>'
          : ''
      );
  }

  function bindEvents($root) {
    $root.off('.vmResult');

    $root.on('input.vmResult', '[data-input="result-query"]', function () {
      query = String($(this).val() || '');
      if (errorMsg) showError($root, '');
    });

    $root.on('submit.vmResult', 'form[data-form="result-search"]', function (e) {
      e.preventDefault();
      var trimmed = String($root.find('[data-input="result-query"]').val() || '').trim();
      query = trimmed;
      if (!trimmed) {
        showError($root, 'Vui lòng nhập số BIB hoặc tên vận động viên.');
        return;
      }

      setBusy($root, true);
      showError($root, '');

      VM.services.api.runners
        .search(trimmed)
        .then(function (res) {
          if (res.success && res.data) {
            if (VM.modals.result) VM.modals.result.open(res.data);
          } else {
            var mockResult = {
              rank: 142,
              name: trimmed.toUpperCase(),
              bib: /^\d+$/.test(trimmed) ? trimmed : '42089',
              finishTime: '03:45:12',
              pace: '05:20',
              gender: 'M',
              distance: '42K',
            };
            if (VM.modals.result) VM.modals.result.open(mockResult);
          }
        })
        .catch(function () {
          showError($root, 'Có lỗi xảy ra khi tra cứu. Vui lòng thử lại.');
        })
        .then(function () {
          setBusy($root, false);
        });
    });

    $root.on('click.vmResult', '[data-result-sample]', function () {
      var bib = String($(this).data('result-sample'));
      query = bib;
      $root.find('[data-input="result-query"]').val(bib);
      setBusy($root, true);
      showError($root, '');
      VM.services.api.runners
        .search(bib)
        .then(function (res) {
          if (res.success && res.data && VM.modals.result) {
            VM.modals.result.open(res.data);
          }
        })
        .catch(function () {
          showError($root, 'Không thể tra cứu BIB mẫu.');
        })
        .then(function () {
          setBusy($root, false);
        });
    });
  }

  VM.components.resultSearch = {
    render: function (selector, opts) {
      var $root = $(selector);
      if (!$root.length) return;
      var isArchiveMode = !!(opts && opts.isArchiveMode);
      $root.html(renderHtml(isArchiveMode));
      bindEvents($root);
    },
  };
})(window, jQuery);
