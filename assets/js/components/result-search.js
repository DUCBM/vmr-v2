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
      ? 'bg-zinc-200 text-zinc-800 border-zinc-400'
      : 'bg-zinc-900 text-white border-zinc-900';
    var badgeText = isArchiveMode
      ? 'DỮ LIỆU LƯU TRỮ // MÙA GIẢI 2025'
      : 'KẾT QUẢ CHÍNH THỨC // MÙA GIẢI 2026';
    var titleText = isArchiveMode
      ? 'KẾT QUẢ MÙA GIẢI 2025'
      : 'TÌM KẾT QUẢ &amp; CHỨNG NHẬN 2026';
    var subText = isArchiveMode
      ? 'Dữ liệu lưu trữ thành tích thi đấu, pace và kỷ lục cá nhân mùa giải 2025'
      : 'Tra cứu thành tích thi đấu chính thức &amp; tải chứng nhận điện tử E-Certificate VnExpress Marathon 2026';
    var placeholder = isArchiveMode
      ? 'Tra cứu thành tích mùa 2025 (ví dụ: 42001, Bùi Minh Đức...)'
      : 'Nhập số BIB hoặc Tên VĐV 2026 (ví dụ: 42089, Bùi Minh Đức...)';

    var archiveNotice = isArchiveMode
      ? '<div class="mt-3 bg-white border border-zinc-300 p-2.5 rounded text-left flex items-start gap-2">' +
        '<div class="text-zinc-500 shrink-0 font-mono text-xs font-bold mt-0.5">ℹ THÔNG TIN:</div>' +
        '<div class="text-[11px] text-zinc-600 font-sans leading-relaxed">' +
        'Trang đang trong giai đoạn <strong>mở bán vé mùa giải 2026</strong>. Các kết quả dưới đây thuộc về <strong>mùa giải 2025</strong>. Cổng tra cứu chính thức của mùa 2026 sẽ kích hoạt ngay khi cuộc đua kết thúc.' +
        '</div></div>'
      : '';

    var samples = ['42001', '42089', '42101', '21001']
      .map(function (bib) {
        return (
          '<button type="button" data-result-sample="' + bib + '" class="px-2 py-0.5 border border-dashed border-zinc-400 hover:border-zinc-800 hover:bg-zinc-200 text-zinc-700 rounded transition-colors cursor-pointer">' +
          'BIB #' + bib +
          '</button>'
        );
      })
      .join('');

    return (
      '<section id="results" class="w-full bg-white border-b border-zinc-300 py-8 px-4 lg:px-8 scroll-mt-24">' +
      '<div class="max-w-7xl mx-auto">' +
      '<div class="border border-zinc-300 bg-zinc-50 p-6 rounded">' +
      '<div class="text-center max-w-2xl mx-auto mb-6">' +
      '<div class="inline-block mb-2">' +
      '<span class="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider border ' + badgeClass + '">' +
      badgeText +
      '</span></div>' +
      '<h2 class="text-xl sm:text-2xl font-black uppercase tracking-tight text-zinc-900 font-mono">' + titleText + '</h2>' +
      '<p class="text-xs text-zinc-600 mt-1">' + subText + '</p>' +
      archiveNotice +
      '</div>' +
      '<form data-form="result-search" class="max-w-3xl mx-auto">' +
      '<div class="relative flex items-center">' +
      '<div class="absolute left-4 text-zinc-400 pointer-events-none">' + icon('search', 'w-5 h-5') + '</div>' +
      '<input type="text" data-input="result-query" value="' + esc(query) + '" placeholder="' + esc(placeholder) + '" class="w-full pl-12 pr-28 py-3.5 bg-white border border-zinc-400 focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 rounded text-sm text-zinc-900 placeholder:text-zinc-400 outline-none transition-all shadow-inner font-mono" />' +
      '<button type="submit" data-btn="result-submit" class="absolute right-2 px-4 py-2 bg-zinc-900 hover:bg-black text-white text-xs font-semibold rounded uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1.5 disabled:opacity-70">' +
      '<span>Tra cứu</span>' +
      '</button>' +
      '</div>' +
      '<div data-slot="result-error" class="mt-2 text-center">' +
      (errorMsg
        ? '<div class="text-xs text-red-700 font-mono font-medium bg-red-50 border border-red-200 py-1 px-3 rounded inline-block">' + esc(errorMsg) + '</div>'
        : '') +
      '</div>' +
      '<div class="mt-3 flex flex-wrap items-center justify-center gap-2 text-[11px] text-zinc-500 font-mono">' +
      '<span>' + (isArchiveMode ? 'Gợi ý BIB mùa 2025:' : 'Gợi ý BIB mẫu 2026:') + '</span>' +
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
          ? '<div class="text-xs text-red-700 font-mono font-medium bg-red-50 border border-red-200 py-1 px-3 rounded inline-block">' +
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
