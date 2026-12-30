(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;

  var $modalRoot = null;

  function renderBrandMark() {
    if (VM.components && typeof VM.components.brandIcon === 'function') {
      return VM.components.brandIcon({ theme: 'light', className: 'h-7 w-auto mx-auto' });
    }
    return '';
  }

  function ensureRoot() {
    if (!$modalRoot || !$modalRoot.length) {
      $modalRoot = $('#vm-modal-result');
      if (!$modalRoot.length) {
        $modalRoot = $('<div id="vm-modal-result"></div>').appendTo('body');
      }
    }
    return $modalRoot;
  }

  function close() {
    if ($modalRoot) $modalRoot.empty();
  }

  VM.modals.result = {
    open: function (runner) {
      if (!runner) return;
      var $root = ensureRoot();
      var ctx = VM.components.header && typeof VM.components.header.getViewContext === 'function'
        ? VM.components.header.getViewContext()
        : null;
      var cityName = (ctx && ctx.exists !== false && ctx.cityName) ? ctx.cityName : 'NHA TRANG';
      var activeYear = (ctx && ctx.exists !== false && ctx.year) ? ctx.year : 2026;
      var isNtDemo = !ctx || (ctx.exists !== false && ctx.cityId === 'nhatrang' && Number(ctx.year) === 2026);
      var eventLabel = 'VnExpress Marathon ' + cityName + ' ' + activeYear + (isNtDemo ? '' : ' (Minh họa)');

      $root.html(
        '<div class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/45 backdrop-blur-xs vm-res-backdrop vm-fade-in">' +
          '<div class="bg-vm-surface border border-vm-line-subtle rounded-vm-lg max-w-xl w-full shadow-vm-raised relative overflow-hidden font-sans flex flex-col max-h-[92vh]" role="dialog" aria-modal="true">' +
            '<div class="bg-vm-surface border-b border-vm-line-subtle px-5 sm:px-6 py-4 flex items-center justify-between gap-3 shrink-0">' +
              '<div class="flex items-center gap-2.5 min-w-0">' +
                '<div class="w-8 h-8 rounded-vm-sm bg-vm-brand-soft text-vm-brand flex items-center justify-center shrink-0">' +
                  icon('award', 'w-4 h-4') +
                '</div>' +
                '<div class="min-w-0">' +
                  '<h3 class="font-sans text-sm font-bold text-vm-ink truncate">Kết quả thi đấu &amp; Chứng nhận điện tử</h3>' +
                  '<div class="text-xs text-vm-ink-subtle truncate">' + esc(eventLabel) + '</div>' +
                '</div>' +
              '</div>' +
              '<button type="button" class="vm-res-close w-8 h-8 flex items-center justify-center bg-vm-subtle hover:bg-vm-muted text-vm-ink-muted hover:text-vm-ink rounded-vm-md transition-colors cursor-pointer shrink-0 vm-focus" aria-label="Đóng">' +
                icon('x', 'w-4 h-4') +
              '</button>' +
            '</div>' +
            '<div class="p-5 sm:p-6 overflow-y-auto">' +
              '<div class="bg-vm-subtle border border-vm-line border-t-[3px] border-t-vm-brand p-6 sm:p-7 rounded-vm-md text-center space-y-5">' +
                '<div class="space-y-2">' +
                  renderBrandMark() +
                  '<div class="text-[11px] font-semibold tracking-wider uppercase text-vm-ink-subtle">' + esc(eventLabel) + '</div>' +
                  '<div class="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-vm-navy">Giấy chứng nhận hoàn thành</div>' +
                  '<div class="text-xs text-vm-ink-muted">Chứng nhận vận động viên hoàn thành cự ly <strong class="font-semibold text-vm-ink">' + esc(runner.distance) + '</strong></div>' +
                '</div>' +
                '<div class="py-4 border-y border-vm-line-subtle space-y-1.5">' +
                  '<div class="font-display text-2xl sm:text-3xl font-extrabold text-vm-ink uppercase tracking-tight">' + esc(runner.name) + '</div>' +
                  '<div class="text-xs text-vm-ink-muted flex flex-wrap items-center justify-center gap-x-4 gap-y-1">' +
                    '<span class="whitespace-nowrap">Số BIB: <strong class="font-mono vm-tabular font-bold text-vm-ink">#' + esc(runner.bib) + '</strong></span>' +
                    '<span class="whitespace-nowrap">Giới tính: <strong class="font-semibold text-vm-ink">' + (runner.gender === 'M' ? 'Nam' : 'Nữ') + '</strong></span>' +
                  '</div>' +
                '</div>' +
                '<div class="grid grid-cols-3 gap-2.5 sm:gap-3 text-center">' +
                  '<div class="p-3 bg-vm-surface border border-vm-line-subtle rounded-vm-md">' +
                    '<div class="text-[11px] text-vm-ink-subtle">Chip Time</div>' +
                    '<div class="font-mono vm-tabular text-sm sm:text-base font-bold text-vm-ink mt-1">' + esc(runner.finishTime) + '</div>' +
                  '</div>' +
                  '<div class="p-3 bg-vm-surface border border-vm-line-subtle rounded-vm-md">' +
                    '<div class="text-[11px] text-vm-ink-subtle">Pace TB</div>' +
                    '<div class="font-mono vm-tabular text-sm sm:text-base font-bold text-vm-ink mt-1">' + esc(runner.pace) + '/km</div>' +
                  '</div>' +
                  '<div class="p-3 bg-vm-surface border border-vm-line-subtle rounded-vm-md">' +
                    '<div class="text-[11px] text-vm-ink-subtle">Thứ hạng</div>' +
                    '<div class="font-mono vm-tabular text-sm sm:text-base font-bold text-vm-brand mt-1">#' + esc(runner.rank) + '</div>' +
                  '</div>' +
                '</div>' +
                '<div class="pt-3 border-t border-vm-line-subtle text-xs text-vm-ink-muted flex items-center justify-center flex-wrap gap-x-5 gap-y-1.5 font-mono vm-tabular">' +
                  '<span class="whitespace-nowrap"><span class="font-sans text-vm-ink-subtle">KM 10:</span> 00:58:12</span>' +
                  '<span class="whitespace-nowrap"><span class="font-sans text-vm-ink-subtle">KM 21:</span> 02:04:45</span>' +
                  '<span class="whitespace-nowrap"><span class="font-sans text-vm-ink-subtle">KM 30:</span> 03:01:22</span>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="px-5 sm:px-6 py-4 bg-vm-surface border-t border-vm-line-subtle flex items-center justify-between gap-3 flex-wrap shrink-0">' +
              '<div class="text-xs text-vm-ink-subtle flex items-center gap-1.5">' +
                icon('shield-check', 'w-3.5 h-3.5 text-vm-success shrink-0') +
                '<span>Xác thực bởi VnExpress Marathon Chiptime</span>' +
              '</div>' +
              '<div class="flex items-center gap-2">' +
                '<button type="button" data-action="share-cert" class="px-4 py-2 bg-vm-surface border border-vm-line hover:bg-vm-subtle rounded-vm-md text-xs font-semibold text-vm-ink inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap vm-focus">' +
                  icon('share-2', 'w-3.5 h-3.5') +
                  '<span>Chia sẻ</span>' +
                '</button>' +
                '<button type="button" data-action="dl-cert" class="px-4 py-2 bg-vm-brand hover:bg-vm-brand-hover text-white rounded-vm-md text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap vm-focus">' +
                  icon('download', 'w-3.5 h-3.5') +
                  '<span>Tải chứng nhận PDF</span>' +
                '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );

      $root.off('.vmRes');
      $root.on('click.vmRes', '.vm-res-close', close);
      $root.on('click.vmRes', '.vm-res-backdrop', function (e) {
        if (e.target === this) close();
      });
      $root.on('click.vmRes', '[data-action="share-cert"]', function () {
        if (VM.components.toast) VM.components.toast.show('Đã sao chép liên kết chứng nhận!');
      });
      $root.on('click.vmRes', '[data-action="dl-cert"]', function () {
        if (VM.components.toast) VM.components.toast.show('Đang tạo file tải xuống bản in chứng nhận (PDF)...');
      });
    },
    close: close,
  };
})(window, jQuery);
