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
          'p-2 border rounded transition-all cursor-pointer flex flex-col items-center gap-1 ' +
          (pm === id
            ? 'border-zinc-900 bg-zinc-900 text-white font-bold'
            : 'border-zinc-300 bg-zinc-50 hover:bg-white text-zinc-800')
        );
      }

      var qrBox =
        pm === 'vietqr' && totals.hasItemsToPay
          ? '<div class="p-3 bg-zinc-50 border border-zinc-200 rounded text-center space-y-2">' +
            '<div class="w-28 h-28 bg-white border border-zinc-800 mx-auto p-1.5 flex flex-col items-center justify-center">' +
            icon('qr-code', 'w-16 h-16 text-zinc-900') +
            '<span class="text-[7px] text-zinc-500 font-bold uppercase mt-1">VIETQR MARATHON</span>' +
            '</div>' +
            '<div class="text-[10px] text-zinc-600 space-y-0.5">' +
            '<div>BẮC Á BANK • STK: <strong>0088.1900.2026</strong></div>' +
            '<div>CTCP DỊCH VỤ TRỰC TUYẾN FPT</div>' +
            '</div>' +
            '</div>'
          : '';

      return (
        '<div class="space-y-4 font-mono">' +
        '<div class="bg-white border-2 border-zinc-900 rounded p-4 shadow-sm space-y-4">' +
        '<div class="border-b border-zinc-200 pb-2">' +
        '<h3 class="font-bold text-xs uppercase tracking-wider text-zinc-950 flex items-center justify-between">' +
        '<span>TỔNG KẾT THANH TOÁN</span>' +
        icon('shopping-bag', 'w-4 h-4 text-zinc-700') +
        '</h3>' +
        '</div>' +
        '<div class="space-y-2 text-xs">' +
        '<div class="flex items-center justify-between text-zinc-700">' +
        '<span>Vé thi đấu (' + unpaidCount + ' BIB):</span>' +
        '<span class="font-bold text-zinc-900">' + esc(fmt(totals.ticketsSubtotal)) + ' đ</span>' +
        '</div>' +
        (totals.vipBibsSubtotal > 0
          ? '<div class="flex items-center justify-between text-zinc-700"><span>Số BIB VIP / Tự chọn:</span><span class="font-bold text-zinc-900">+' + esc(fmt(totals.vipBibsSubtotal)) + ' đ</span></div>'
          : '') +
        (totals.hotelsSubtotal + totals.shuttleSubtotal > 0
          ? '<div class="flex items-center justify-between text-zinc-700"><span>Khách sạn &amp; Xe đưa đón:</span><span class="font-bold text-zinc-900">+' + esc(fmt(totals.hotelsSubtotal + totals.shuttleSubtotal)) + ' đ</span></div>'
          : '') +
        (totals.attachedMerchSubtotal > 0
          ? '<div class="flex items-center justify-between text-zinc-700"><span>Vật phẩm lưu niệm đính kèm:</span><span class="font-bold text-zinc-900">+' + esc(fmt(totals.attachedMerchSubtotal)) + ' đ</span></div>'
          : '') +
        (cartCount > 0
          ? '<div class="flex items-center justify-between text-zinc-600"><span>Mặt hàng khác (' + cartCount + '):</span><span class="font-bold text-zinc-900">' + esc(fmt(totals.cartItemsTotal)) + ' đ</span></div>'
          : '') +
        (totals.discountAmount > 0
          ? '<div class="flex items-center justify-between text-zinc-900 font-bold"><span>Ưu đãi (' + esc(opts.appliedVoucher || '') + '):</span><span>-' + esc(fmt(totals.discountAmount)) + ' đ</span></div>'
          : '') +
        '<div class="flex items-center justify-between text-zinc-600">' +
        '<span>Bảo hiểm giải đấu:</span>' +
        '<span class="text-zinc-500">Đã bao gồm</span>' +
        '</div>' +
        '<div class="pt-2 border-t border-zinc-200 flex items-center justify-between gap-2">' +
        '<span class="font-black text-xs text-zinc-900">TỔNG TIỀN PHẢI TRẢ:</span>' +
        '<span class="font-black text-base text-zinc-950">' + esc(fmt(totals.finalTotalToPay)) + ' VNĐ</span>' +
        '</div>' +
        '</div>' +
        '<form id="vm-voucher-form" class="pt-2 border-t border-zinc-200 flex gap-1.5">' +
        '<div class="relative flex-1">' +
        '<input id="vm-voucher-input" type="text" placeholder="MÃ GIẢM GIÁ (VM2026)" value="' + esc(opts.voucherCode || '') + '" class="w-full px-2.5 py-1.5 pr-8 bg-zinc-50 border border-zinc-300 rounded text-xs font-mono uppercase focus:outline-none focus:border-zinc-900" />' +
        '<span class="text-zinc-400 absolute right-2.5 top-2 pointer-events-none">' + icon('tag', 'w-3 h-3') + '</span>' +
        '</div>' +
        '<button type="submit" class="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-900 text-white text-xs font-bold rounded cursor-pointer shrink-0">Áp dụng</button>' +
        '</form>' +
        (opts.appliedVoucher
          ? '<div class="text-[11px] text-emerald-700 flex items-center gap-1 font-bold">' + icon('check', 'w-3 h-3') + '<span>Đã áp dụng mã: ' + esc(opts.appliedVoucher) + '</span></div>'
          : '') +
        '<div class="pt-2 border-t border-zinc-200 space-y-2">' +
        '<label class="block text-[11px] font-bold text-zinc-700 uppercase">PHƯƠNG THỨC THANH TOÁN:</label>' +
        '<div class="grid grid-cols-3 gap-1.5 text-center text-xs">' +
        '<button type="button" data-action="set-pm" data-pm="vietqr" class="' + pmBtnClass('vietqr') + '">' + icon('qr-code', 'w-4 h-4') + '<span class="text-[10px]">VietQR</span></button>' +
        '<button type="button" data-action="set-pm" data-pm="vnpay" class="' + pmBtnClass('vnpay') + '">' + icon('credit-card', 'w-4 h-4') + '<span class="text-[10px]">VNPAY</span></button>' +
        '<button type="button" data-action="set-pm" data-pm="card" class="' + pmBtnClass('card') + '">' + icon('shield-check', 'w-4 h-4') + '<span class="text-[10px]">Visa/Master</span></button>' +
        '</div>' +
        '</div>' +
        qrBox +
        '<button type="button" data-action="confirm-checkout" ' + (disabled ? 'disabled' : '') + ' class="w-full py-3 rounded text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm ' +
        (!disabled
          ? 'bg-zinc-900 hover:bg-black text-white cursor-pointer'
          : 'bg-zinc-200 text-zinc-400 border border-zinc-300 cursor-not-allowed') +
        '">' +
        (busy
          ? icon('refresh-cw', 'w-3.5 h-3.5 animate-spin') + '<span>Đang kết nối thanh toán...</span>'
          : icon('check', 'w-4 h-4') + '<span>Thanh toán ngay (' + esc(fmt(totals.finalTotalToPay)) + ' đ)</span>') +
        '</button>' +
        '</div>' +
        '<div class="border border-zinc-300 bg-white rounded p-3 text-[11px] text-zinc-600 space-y-1">' +
        '<div class="font-bold text-zinc-900 flex items-center gap-1.5">' +
        icon('shield-check', 'w-3.5 h-3.5 text-zinc-800') +
        '<span>BẢO ĐẢM TỪ BAN TỔ CHỨC:</span>' +
        '</div>' +
        '<p>Mã BIB và email xác nhận được tự động kích hoạt ngay khi ngân hàng báo có giao dịch thành công.</p>' +
        '<div class="text-[10px] text-zinc-500">Hotline hỗ trợ VĐV 24/7: 0966.559.155</div>' +
        '</div>' +
        '</div>'
      );
    },
  };
})(window, jQuery);
