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
      $root.html(
        '<div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs font-sans vm-cart-modal-backdrop vm-fade-in">' +
        '<div class="bg-white border-2 border-zinc-900 rounded max-w-sm w-full p-5 shadow-2xl font-mono relative space-y-4">' +
        '<div class="text-center space-y-1">' +
        '<div class="inline-block px-2.5 py-0.5 bg-zinc-900 text-white text-[10px] font-bold uppercase rounded">THẺ CHECK-IN RACEKIT CHÍNH THỨC</div>' +
        '<h4 class="text-base font-black text-zinc-950">' + esc(bib.runnerName) + '</h4>' +
        '<div class="text-xs text-zinc-600">BIB: <strong>#' + esc(bib.bibNumber) + '</strong> • Cự ly: <strong>' + esc(bib.distance) + '</strong></div>' +
        '</div>' +
        '<div class="w-48 h-48 border-2 border-zinc-900 bg-zinc-50 mx-auto p-3 flex flex-col items-center justify-center shadow-inner">' +
        icon('qr-code', 'w-32 h-32 text-zinc-950') +
        '<span class="text-[9px] text-zinc-600 font-bold mt-2 break-all text-center">' + esc(bib.qrCode) + '</span>' +
        '</div>' +
        '<div class="p-2.5 bg-emerald-50 border border-emerald-300 rounded text-center text-[11px] text-emerald-800 space-y-0.5">' +
        '<div class="font-bold">Trạng thái: ĐÃ XÁC THỰC VÉ HỢP LỆ</div>' +
        '<div>Xuất trình mã này tại quầy nhận Racekit (Quảng trường 2/4)</div>' +
        '</div>' +
        '<div class="flex gap-2">' +
        '<button type="button" class="vm-cart-modal-close w-full py-2 bg-zinc-900 hover:bg-black text-white text-xs font-bold uppercase rounded cursor-pointer transition-colors">Đóng</button>' +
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
        '<div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs font-sans vm-cart-modal-backdrop vm-fade-in">' +
        '<div class="bg-white border-2 border-zinc-900 rounded max-w-md w-full p-6 shadow-2xl font-mono text-center space-y-4">' +
        '<div class="w-14 h-14 rounded-full bg-emerald-100 border-2 border-emerald-600 flex items-center justify-center mx-auto text-emerald-700">' +
        icon('check', 'w-7 h-7') +
        '</div>' +
        '<div>' +
        '<h3 class="text-base font-black text-zinc-900 uppercase">XÁC THỰC THANH TOÁN THÀNH CÔNG!</h3>' +
        '<p class="text-xs text-zinc-600 mt-1">Đơn hàng <strong>' + esc(info.orderId || 'VMNT') + '</strong> đã hoàn tất. Các BIB chưa thanh toán đã được chuyển chính thức sang mục <strong>&quot;BIB đã đăng ký&quot;</strong>.</p>' +
        '</div>' +
        '<div class="p-3 bg-zinc-50 border border-dashed border-zinc-400 rounded text-xs text-left space-y-1">' +
        '<div class="flex justify-between"><span class="text-zinc-500">MÃ ĐƠN HÀNG:</span><strong class="text-zinc-900">' + esc(info.orderId || 'VMNT') + '</strong></div>' +
        '<div class="flex justify-between"><span class="text-zinc-500">TỔNG TIỀN:</span><strong class="text-zinc-900">' + esc(fmt(info.total || 0)) + ' VNĐ</strong></div>' +
        '<div class="flex justify-between"><span class="text-zinc-500">TRẠNG THÁI:</span><span class="text-emerald-700 font-bold">ĐÃ KÍCH HOẠT BIB</span></div>' +
        '</div>' +
        '<button type="button" class="vm-cart-modal-close w-full py-2.5 bg-zinc-900 hover:bg-black text-white font-bold text-xs uppercase rounded transition-colors cursor-pointer">Xem danh sách BIB đã đăng ký ngay</button>' +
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
