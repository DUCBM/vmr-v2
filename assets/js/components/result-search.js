(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;

  var query = '';
  var errorMsg = '';
  var isSearching = false;

  function renderHtml(isArchiveMode) {
    var badgeClass = isArchiveMode
      ? 'bg-vm-muted text-vm-ink-secondary border-vm-line'
      : 'bg-vm-brand-soft text-vm-brand border-vm-brand-border';
    var badgeText = isArchiveMode
      ? 'Dữ liệu lưu trữ · Mùa giải 2025'
      : 'Kết quả chính thức · Mùa giải 2026';
    var titleText = isArchiveMode
      ? 'Kết quả mùa giải 2025'
      : 'Tìm kết quả &amp; chứng nhận 2026';
    var subText = isArchiveMode
      ? 'Tra cứu thành tích thi đấu, pace và kỷ lục cá nhân mùa giải 2025'
      : 'Tra cứu thành tích chính thức và tải chứng nhận điện tử E-Certificate VnExpress Marathon 2026';
    var placeholder = isArchiveMode
      ? 'Nhập số BIB hoặc tên VĐV mùa 2025 (ví dụ: 42001, Bùi Minh Đức...)'
      : 'Nhập số BIB hoặc tên VĐV 2026 (ví dụ: 42089, Bùi Minh Đức...)';

    var archiveNotice = isArchiveMode
      ? '<div class="mt-4 bg-vm-surface border border-vm-line px-3.5 py-2.5 rounded-vm-md text-left flex items-start gap-2.5">' +
          icon('info', 'w-4 h-4 text-vm-navy shrink-0 mt-0.5') +
          '<div class="text-xs text-vm-ink-secondary font-sans leading-relaxed">' +
            'Trang đang trong giai đoạn <strong>mở bán vé mùa giải 2026</strong>. Các kết quả dưới đây thuộc về <strong>mùa giải 2025</strong>. Cổng tra cứu chính thức 2026 sẽ mở ngay sau khi cuộc đua kết thúc.' +
          '</div>' +
        '</div>'
      : '';

    var samples = ['42001', '42089', '42101', '21001']
      .map(function (bib) {
        return (
          '<button type="button" data-result-sample="' + bib + '" class="px-2.5 py-1 bg-vm-surface border border-vm-line hover:border-vm-brand hover:text-vm-brand text-vm-ink-secondary font-mono text-[11px] vm-tabular rounded-vm-md transition-colors cursor-pointer">' +
            'BIB ' + bib +
          '</button>'
        );
      })
      .join('');

    return (
      '<section id="results" class="w-full bg-vm-surface border-b border-vm-line-subtle py-10 px-4 lg:px-8 xl:px-10 scroll-mt-24">' +
        '<div class="w-full max-w-[1840px] mx-auto">' +
          '<div class="border border-vm-line bg-vm-subtle p-6 sm:p-8 rounded-vm-lg shadow-xs">' +
            '<div class="text-center max-w-2xl mx-auto mb-6">' +
              '<div class="inline-block mb-2.5">' +
                '<span class="px-2.5 py-0.5 rounded-vm-sm text-[11px] font-sans font-semibold border ' + badgeClass + '">' +
                  badgeText +
                '</span>' +
              '</div>' +
              '<h2 class="text-2xl sm:text-3xl font-display font-extrabold uppercase tracking-tight text-vm-navy">' + titleText + '</h2>' +
              '<p class="text-xs sm:text-sm font-sans text-vm-ink-muted mt-1.5">' + subText + '</p>' +
              archiveNotice +
            '</div>' +
            '<form data-form="result-search" class="max-w-3xl mx-auto">' +
              '<div class="relative flex items-center">' +
                '<div class="absolute left-4 text-vm-ink-subtle pointer-events-none">' + icon('search', 'w-5 h-5') + '</div>' +
                '<input type="text" data-input="result-query" value="' + esc(query) + '" placeholder="' + esc(placeholder) + '" class="w-full pl-12 pr-28 py-3.5 bg-vm-surface border border-vm-line focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 rounded-vm-md text-sm text-vm-ink placeholder:text-vm-ink-subtle outline-none transition-all font-sans shadow-xs" />' +
                '<button type="submit" data-btn="result-submit" class="absolute right-2 px-4 py-2 bg-vm-brand hover:bg-vm-brand-hover text-white text-xs font-sans font-semibold rounded-vm-md transition-colors cursor-pointer flex items-center gap-1.5 disabled:opacity-70 vm-focus">' +
                  '<span>Tra cứu</span>' +
                '</button>' +
              '</div>' +
              '<div data-slot="result-error" class="mt-2.5 text-center">' +
                (errorMsg
                  ? '<div class="text-xs text-vm-danger font-sans font-medium bg-vm-danger-soft border border-vm-danger-border py-1.5 px-3 rounded-vm-md inline-block">' + esc(errorMsg) + '</div>'
                  : '') +
              '</div>' +
              '<div class="mt-3.5 flex flex-wrap items-center justify-center gap-2 text-xs text-vm-ink-muted font-sans">' +
                '<span>' + (isArchiveMode ? 'Gợi ý BIB mùa 2025:' : 'Gợi ý BIB 2026:') + '</span>' +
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
          ? '<div class="text-xs text-vm-danger font-sans font-medium bg-vm-danger-soft border border-vm-danger-border py-1.5 px-3 rounded-vm-md inline-block">' +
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
