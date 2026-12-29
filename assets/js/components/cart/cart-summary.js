(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var fmt = VM.utils.formatVnd;
  var icon = VM.icons;

  function computeTotals(unpaidBibs, cartItems, discountAmount) {
    var unpaid = Array.isArray(unpaidBibs) ? unpaidBibs : [];
    var items = Array.isArray(cartItems) ? cartItems : [];

    var ticketsSubtotal = unpaid.reduce(function (s, b) { return s + Number(b.price || 0); }, 0);
    var vipBibsSubtotal = unpaid.reduce(function (s, b) { return s + Number(b.vipBibPrice || 0); }, 0);
    var hotelsSubtotal = unpaid.reduce(function (s, b) { return s + Number(b.hotelPrice || 0); }, 0);
    var shuttleSubtotal = unpaid.reduce(function (s, b) {
      return s + Number(b.shuttleBusPrice || Number(b.shuttleBusQty || 0) * 250000);
    }, 0);
    var attachedMerchSubtotal = unpaid.reduce(function (s, b) {
      var mList = Array.isArray(b.merchItems) ? b.merchItems : [];
      return s + mList.reduce(function (ms, m) {
        return ms + Number(m.totalPrice || Number(m.unitPrice || 0) * Number(m.qty || 1));
      }, 0);
    }, 0);

    var unpaidBibsTotal = unpaid.reduce(function (s, b) {
      return s + VM.components.cartUnpaidBibs.calcBibTotal(b);
    }, 0);
    var cartItemsTotal = items.reduce(function (s, item) {
      return s + Number(item.price || 0) * Number(item.quantity || 1);
    }, 0);

    var totalBeforeDiscount = unpaidBibsTotal + cartItemsTotal;
    var discount = Math.min(Number(discountAmount || 0), totalBeforeDiscount);
    var finalTotalToPay = Math.max(0, totalBeforeDiscount - discount);

    return {
      ticketsSubtotal: ticketsSubtotal,
      vipBibsSubtotal: vipBibsSubtotal,
      hotelsSubtotal: hotelsSubtotal,
      shuttleSubtotal: shuttleSubtotal,
      attachedMerchSubtotal: attachedMerchSubtotal,
      cartItemsTotal: cartItemsTotal,
      totalBeforeDiscount: totalBeforeDiscount,
      discountAmount: discount,
      finalTotalToPay: finalTotalToPay,
      hasItemsToPay: unpaid.length > 0 || items.length > 0,
    };
  }

  VM.components.cartSummary = {
    computeTotals: computeTotals,
    render: function (opts) {
      var unpaidCount = (opts.unpaidBibs || []).length;
      var cartCount = (opts.cartItems || []).length;
      var totals = computeTotals(opts.unpaidBibs, opts.cartItems, opts.discountAmount);
      var pm = opts.paymentMethod || 'vietqr';
      var busy = !!opts.isProcessingPayment;
      var disabled = !totals.hasItemsToPay || busy;

      function pmBtnClass(id) {
        return (
          'py-3 px-2 rounded-vm-md border transition-colors cursor-pointer flex flex-col items-center gap-1.5 font-sans ' +
          (pm === id
            ? 'border-vm-brand bg-vm-brand-soft/45 text-vm-brand font-semibold'
            : 'border-vm-line-subtle bg-vm-surface hover:bg-vm-subtle text-vm-ink-muted hover:text-vm-ink font-medium')
        );
      }

      var qrBox =
        pm === 'vietqr' && totals.hasItemsToPay
          ? '<div class="p-4 bg-vm-subtle border border-vm-line-subtle rounded-vm-md text-center space-y-2.5">' +
            '<div class="w-28 h-28 bg-vm-surface border border-dashed border-vm-line rounded-vm-md mx-auto p-2 flex flex-col items-center justify-center">' +
            icon('qr-code', 'w-16 h-16 text-vm-ink') +
            '<span class="text-[9px] font-sans text-vm-ink-subtle font-semibold uppercase tracking-wide mt-1">VietQR Marathon</span>' +
            '</div>' +
            '<div class="font-sans text-xs text-vm-ink-muted space-y-0.5">' +
            '<div>Bắc Á Bank <strong class="font-mono vm-tabular text-vm-ink ml-1">0088.1900.2026</strong></div>' +
            '<div class="text-[11px] text-vm-ink-subtle uppercase font-medium">CTCP Dịch vụ Trực tuyến FPT</div>' +
            '</div>' +
            '</div>'
          : '';

      return (
        '<div class="space-y-4 font-sans">' +
        '<div class="bg-vm-surface border border-vm-line-subtle rounded-vm-lg p-5 sm:p-6 space-y-5">' +
        '<div class="flex items-center justify-between gap-2 pb-3.5 border-b border-vm-line-subtle">' +
        '<h3 class="font-sans text-sm sm:text-[15px] font-bold text-vm-ink">Tổng kết thanh toán</h3>' +
        '<span class="text-vm-ink-subtle shrink-0">' + icon('shopping-bag', 'w-4 h-4') + '</span>' +
        '</div>' +
        '<div class="space-y-2.5 text-xs sm:text-[13px]">' +
        '<div class="flex items-center justify-between gap-3 text-vm-ink-muted">' +
        '<span>Vé thi đấu (<span class="font-mono vm-tabular">' + unpaidCount + '</span> BIB)</span>' +
        '<span class="font-mono vm-tabular font-medium text-vm-ink">' + esc(fmt(totals.ticketsSubtotal)) + ' đ</span>' +
        '</div>' +
        (totals.vipBibsSubtotal > 0
          ? '<div class="flex items-center justify-between gap-3 text-vm-ink-muted"><span>Số BIB VIP / Tự chọn</span><span class="font-mono vm-tabular font-medium text-vm-ink">+' + esc(fmt(totals.vipBibsSubtotal)) + ' đ</span></div>'
          : '') +
        (totals.hotelsSubtotal + totals.shuttleSubtotal > 0
          ? '<div class="flex items-center justify-between gap-3 text-vm-ink-muted"><span>Khách sạn &amp; Xe đưa đón</span><span class="font-mono vm-tabular font-medium text-vm-ink">+' + esc(fmt(totals.hotelsSubtotal + totals.shuttleSubtotal)) + ' đ</span></div>'
          : '') +
        (totals.attachedMerchSubtotal > 0
          ? '<div class="flex items-center justify-between gap-3 text-vm-ink-muted"><span>Vật phẩm lưu niệm đính kèm</span><span class="font-mono vm-tabular font-medium text-vm-ink">+' + esc(fmt(totals.attachedMerchSubtotal)) + ' đ</span></div>'
          : '') +
        (cartCount > 0
          ? '<div class="flex items-center justify-between gap-3 text-vm-ink-muted"><span>Mặt hàng khác (<span class="font-mono vm-tabular">' + cartCount + '</span>)</span><span class="font-mono vm-tabular font-medium text-vm-ink">' + esc(fmt(totals.cartItemsTotal)) + ' đ</span></div>'
          : '') +
        (totals.discountAmount > 0
          ? '<div class="flex items-center justify-between gap-3 text-vm-success-text font-medium bg-vm-success-bg px-2.5 py-1.5 rounded-vm-md"><span>Ưu đãi (' + esc(opts.appliedVoucher || '') + ')</span><span class="font-mono vm-tabular font-semibold">-' + esc(fmt(totals.discountAmount)) + ' đ</span></div>'
          : '') +
        '<div class="flex items-center justify-between gap-3 text-vm-ink-muted">' +
        '<span>Bảo hiểm giải đấu</span>' +
        '<span class="text-vm-ink-subtle font-medium">Đã bao gồm</span>' +
        '</div>' +
        '</div>' +
        '<div class="pt-4 border-t border-vm-line-subtle flex items-baseline justify-between gap-3">' +
        '<span class="font-sans text-sm font-semibold text-vm-ink">Tổng phải trả</span>' +
        '<span class="font-mono vm-tabular font-bold text-xl text-vm-ink text-right">' + esc(fmt(totals.finalTotalToPay)) + ' <span class="text-xs font-sans font-medium text-vm-ink-subtle">VNĐ</span></span>' +
        '</div>' +
        '<div class="space-y-2 pt-1">' +
        '<label for="vm-voucher-input" class="block text-xs font-semibold text-vm-ink-secondary">Mã giảm giá</label>' +
        '<form id="vm-voucher-form" class="flex gap-2">' +
        '<div class="relative flex-1">' +
        '<input id="vm-voucher-input" type="text" placeholder="Nhập mã (VD: VM2026)" value="' + esc(opts.voucherCode || '') + '" class="w-full px-3 py-2 pr-9 bg-vm-surface border border-vm-line rounded-vm-md text-xs font-mono uppercase text-vm-ink placeholder:font-sans placeholder:normal-case placeholder:text-vm-ink-subtle focus:outline-none focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20" />' +
        '<span class="text-vm-ink-subtle absolute right-3 top-2.5 pointer-events-none">' + icon('tag', 'w-3.5 h-3.5') + '</span>' +
        '</div>' +
        '<button type="submit" class="px-4 py-2 bg-vm-muted hover:bg-slate-200 text-vm-ink text-xs font-semibold rounded-vm-md cursor-pointer shrink-0 transition-colors">Áp dụng</button>' +
        '</form>' +
        (opts.appliedVoucher
          ? '<div class="bg-vm-success-bg text-vm-success-text px-3 py-2 rounded-vm-md text-xs flex items-center gap-2 font-medium">' + icon('check-circle', 'w-3.5 h-3.5 shrink-0') + '<span>Đã áp dụng mã: <span class="font-mono vm-tabular font-semibold">' + esc(opts.appliedVoucher) + '</span></span></div>'
          : '') +
        '</div>' +
        '<div class="space-y-2 pt-1">' +
        '<div class="text-xs font-semibold text-vm-ink-secondary">Phương thức thanh toán</div>' +
        '<div class="grid grid-cols-3 gap-2 text-center">' +
        '<button type="button" data-action="set-pm" data-pm="vietqr" class="' + pmBtnClass('vietqr') + '">' + icon('qr-code', 'w-4 h-4') + '<span class="text-[11px]">VietQR</span></button>' +
        '<button type="button" data-action="set-pm" data-pm="vnpay" class="' + pmBtnClass('vnpay') + '">' + icon('credit-card', 'w-4 h-4') + '<span class="text-[11px]">VNPAY</span></button>' +
        '<button type="button" data-action="set-pm" data-pm="card" class="' + pmBtnClass('card') + '">' + icon('shield-check', 'w-4 h-4') + '<span class="text-[11px]">Visa/Master</span></button>' +
        '</div>' +
        '</div>' +
        qrBox +
        '<button type="button" data-action="confirm-checkout" ' + (disabled ? 'disabled' : '') + ' class="w-full py-3.5 px-4 rounded-vm-md font-sans text-sm font-semibold transition-colors flex items-center justify-center gap-2 ' +
        (!disabled
          ? 'bg-vm-brand hover:bg-vm-brand-hover active:bg-vm-brand-active text-white cursor-pointer'
          : 'bg-vm-muted text-vm-ink-subtle cursor-not-allowed') +
        '">' +
        (busy
          ? icon('refresh-cw', 'w-4 h-4 animate-spin') + '<span>Đang kết nối thanh toán...</span>'
          : icon('check', 'w-4 h-4') + '<span>Thanh toán ngay (<span class="font-mono vm-tabular">' + esc(fmt(totals.finalTotalToPay)) + '</span> đ)</span>') +
        '</button>' +
        '</div>' +
        '<div class="bg-vm-subtle border border-vm-line-subtle rounded-vm-lg p-5 space-y-2">' +
        '<div class="font-sans text-xs font-bold text-vm-ink flex items-center gap-2">' +
        icon('shield-check', 'w-4 h-4 text-vm-success shrink-0') +
        '<span>Bảo đảm từ Ban Tổ Chức</span>' +
        '</div>' +
        '<p class="font-sans text-xs text-vm-ink-muted leading-relaxed">Mã BIB và email xác nhận được tự động kích hoạt ngay khi ngân hàng báo có giao dịch thành công.</p>' +
        '<div class="font-sans text-xs text-vm-ink-subtle pt-0.5">Hotline hỗ trợ VĐV 24/7: <strong class="font-mono vm-tabular text-vm-ink font-semibold">0966.559.155</strong></div>' +
        '</div>' +
        '</div>'
      );
    },
  };
})(window, jQuery);
