(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var fmt = VM.utils.formatVnd;
  var icon = VM.icons;

  var $modalRoot = null;

  function ensureRoot() {
    if (!$modalRoot || !$modalRoot.length) {
      $modalRoot = $('#vm-modal-cart');
      if (!$modalRoot.length) {
        $modalRoot = $('<div id="vm-modal-cart"></div>').appendTo('body');
      }
    }
    return $modalRoot;
  }

  function close() {
    if ($modalRoot) $modalRoot.empty();
  }

  VM.modals.cart = {
    openQrBib: function (bib) {
      if (!bib) return;
      var $root = ensureRoot();
      var brandMark =
        VM.components && typeof VM.components.brandIcon === 'function'
          ? VM.components.brandIcon({ theme: 'light', className: 'h-6 w-auto shrink-0' })
          : '';

      $root.html(
        '<div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-xs font-sans vm-cart-modal-backdrop vm-fade-in">' +
        '<div class="bg-vm-surface border border-vm-line-subtle rounded-vm-lg max-w-sm w-full shadow-vm-raised overflow-hidden">' +
        '<div class="bg-vm-surface border-b border-vm-line-subtle px-5 py-4 flex items-center justify-between gap-3">' +
        '<div class="flex items-center gap-2.5 min-w-0">' +
        brandMark +
        '<div class="min-w-0">' +
        '<div class="font-sans text-[10px] font-semibold uppercase tracking-wide text-vm-ink-subtle">Thẻ check-in Racekit</div>' +
        '<div class="font-sans text-sm font-bold text-vm-ink truncate">' + esc(bib.runnerName) + '</div>' +
        '</div>' +
        '</div>' +
        '<button type="button" class="vm-cart-modal-close p-1.5 rounded-vm-md text-vm-ink-subtle hover:text-vm-ink hover:bg-vm-subtle transition-colors cursor-pointer" aria-label="Đóng">' +
        icon('x', 'w-4 h-4') +
        '</button>' +
        '</div>' +
        '<div class="p-6 space-y-5">' +
        '<div class="flex items-center justify-center gap-4 text-xs font-sans text-vm-ink-muted">' +
        '<span class="whitespace-nowrap">BIB: <strong class="font-mono vm-tabular text-sm text-vm-ink">#' + esc(bib.bibNumber) + '</strong></span>' +
        '<span class="whitespace-nowrap">Cự ly: <strong class="font-display text-base font-extrabold text-vm-brand uppercase">' + esc(bib.distance) + '</strong></span>' +
        '</div>' +
        '<div class="w-52 h-52 border border-dashed border-vm-line bg-vm-subtle rounded-vm-md mx-auto p-4 flex flex-col items-center justify-center">' +
        icon('qr-code', 'w-32 h-32 text-vm-ink') +
        '<span class="font-mono vm-tabular text-[11px] text-vm-ink-muted font-medium mt-2.5 break-all text-center">' + esc(bib.qrCode) + '</span>' +
        '</div>' +
        '<div class="p-3.5 bg-vm-success-bg rounded-vm-md text-center text-xs font-sans text-vm-success-text space-y-1">' +
        '<div class="font-semibold inline-flex items-center justify-center gap-1.5">' +
        icon('check-circle', 'w-4 h-4 shrink-0') +
        '<span>Đã xác thực vé hợp lệ</span>' +
        '</div>' +
        '<div class="text-vm-ink-muted">Xuất trình mã này tại quầy nhận Racekit (Quảng trường 2/4)</div>' +
        '</div>' +
        '<button type="button" class="vm-cart-modal-close w-full py-2.5 bg-vm-muted hover:bg-slate-200 text-vm-ink text-xs font-semibold rounded-vm-md cursor-pointer transition-colors">Đóng</button>' +
        '</div>' +
        '</div>' +
        '</div>'
      );

      $root.off('.vmCartModal');
      $root.on('click.vmCartModal', '.vm-cart-modal-close', close);
      $root.on('click.vmCartModal', '.vm-cart-modal-backdrop', function (e) {
        if (e.target === this) close();
      });
    },

    openPaymentSuccess: function (orderInfo) {
      var info = orderInfo || {};
      var $root = ensureRoot();
      $root.html(
        '<div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-xs font-sans vm-cart-modal-backdrop vm-fade-in">' +
        '<div class="bg-vm-surface border border-vm-line-subtle rounded-vm-lg max-w-md w-full shadow-vm-raised overflow-hidden border-t-2 border-t-vm-success">' +
        '<div class="p-6 sm:p-7 text-center space-y-5">' +
        '<div class="w-12 h-12 rounded-full bg-vm-success-bg flex items-center justify-center mx-auto text-vm-success-text">' +
        icon('check-circle', 'w-7 h-7') +
        '</div>' +
        '<div class="space-y-1.5">' +
        '<h3 class="font-sans text-lg font-bold text-vm-ink">Thanh toán thành công</h3>' +
        '<p class="font-sans text-xs sm:text-sm text-vm-ink-muted leading-relaxed">Đơn hàng <strong class="font-mono vm-tabular text-vm-ink">' + esc(info.orderId || 'VMNT') + '</strong> đã hoàn tất. Các BIB chưa thanh toán đã được chuyển chính thức sang mục <strong class="text-vm-ink">&quot;BIB đã đăng ký&quot;</strong>.</p>' +
        '</div>' +
        '<div class="p-4 bg-vm-subtle border border-vm-line-subtle rounded-vm-md text-xs sm:text-sm text-left space-y-2 font-sans">' +
        '<div class="flex items-center justify-between gap-2"><span class="text-vm-ink-muted">Mã đơn hàng</span><strong class="font-mono vm-tabular text-vm-ink">' + esc(info.orderId || 'VMNT') + '</strong></div>' +
        '<div class="flex items-center justify-between gap-2"><span class="text-vm-ink-muted">Tổng tiền</span><strong class="font-mono vm-tabular text-vm-ink">' + esc(fmt(info.total || 0)) + ' VNĐ</strong></div>' +
        '<div class="flex items-center justify-between gap-2"><span class="text-vm-ink-muted">Trạng thái</span><span class="text-vm-success-text font-semibold inline-flex items-center gap-1">' + icon('check', 'w-3.5 h-3.5') + '<span>Đã kích hoạt BIB</span></span></div>' +
        '</div>' +
        '<button type="button" class="vm-cart-modal-close w-full py-3 bg-vm-brand hover:bg-vm-brand-hover active:bg-vm-brand-active text-white font-semibold text-sm rounded-vm-md transition-colors cursor-pointer">Xem danh sách BIB đã đăng ký</button>' +
        '</div>' +
        '</div>' +
        '</div>'
      );

      $root.off('.vmCartModal');
      $root.on('click.vmCartModal', '.vm-cart-modal-close', close);
      $root.on('click.vmCartModal', '.vm-cart-modal-backdrop', function (e) {
        if (e.target === this) close();
      });
    },

    close: close,
  };
})(window, jQuery);
