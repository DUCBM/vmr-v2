(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var fmt = VM.utils.formatVnd;
  var icon = VM.icons;

  VM.components.cartItems = {
    render: function (items) {
      var list = Array.isArray(items) ? items : [];
      if (!list.length) return '';

      var rows = list
        .map(function (item) {
          var lineTotal = Number(item.price || 0) * Number(item.quantity || 1);
          return (
            '<div class="border border-zinc-300 bg-zinc-50/70 hover:bg-zinc-50 rounded p-3 transition-colors font-mono flex flex-col sm:flex-row sm:items-center justify-between gap-3">' +
            '<div class="flex items-start gap-3 min-w-0">' +
            '<div class="w-10 h-10 rounded border border-zinc-300 bg-white flex items-center justify-center text-zinc-800 font-bold shrink-0">' +
            icon('package', 'w-5 h-5 text-zinc-700') +
            '</div>' +
            '<div class="min-w-0">' +
            '<div class="font-bold text-xs text-zinc-900 leading-tight">' + esc(item.title) + '</div>' +
            (item.subtitle
              ? '<div class="text-[10px] text-zinc-500 mt-0.5">' + esc(item.subtitle) + '</div>'
              : '') +
            '<div class="text-[11px] text-zinc-700 mt-1">Đơn giá: <strong>' + esc(fmt(item.price)) + ' đ</strong></div>' +
            '</div>' +
            '</div>' +
            '<div class="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-zinc-200 shrink-0">' +
            '<div class="flex items-center border border-zinc-300 rounded bg-white">' +
            '<button type="button" data-action="qty-cart-item" data-item-id="' + esc(item.id) + '" data-delta="-1" class="px-2 py-1 hover:bg-zinc-100 text-zinc-600 transition-colors cursor-pointer" aria-label="Giảm số lượng">' +
            icon('minus', 'w-3 h-3') +
            '</button>' +
            '<span class="px-2 text-xs font-bold text-zinc-900 min-w-[24px] text-center">' + esc(item.quantity) + '</span>' +
            '<button type="button" data-action="qty-cart-item" data-item-id="' + esc(item.id) + '" data-delta="1" class="px-2 py-1 hover:bg-zinc-100 text-zinc-600 transition-colors cursor-pointer" aria-label="Tăng số lượng">' +
            icon('plus', 'w-3 h-3') +
            '</button>' +
            '</div>' +
            '<div class="text-right min-w-[90px]">' +
            '<div class="font-bold text-xs text-zinc-900">' + esc(fmt(lineTotal)) + ' đ</div>' +
            '</div>' +
            '<button type="button" data-action="remove-cart-item" data-item-id="' + esc(item.id) + '" class="p-1.5 text-zinc-400 hover:text-red-600 transition-colors cursor-pointer" title="Xóa món này">' +
            icon('trash-2', 'w-4 h-4') +
            '</button>' +
            '</div>' +
            '</div>'
          );
        })
        .join('');

      return (
        '<div class="bg-white border-2 border-zinc-900 rounded shadow-sm overflow-hidden">' +
        '<div class="bg-zinc-950 text-white px-4 py-3 border-b border-zinc-800 flex items-center justify-between gap-2">' +
        '<div class="flex items-center gap-2">' +
        '<div class="w-2.5 h-2.5 rounded-full bg-zinc-400"></div>' +
        '<h2 class="font-mono text-xs font-black uppercase tracking-wider text-white">3. DỊCH VỤ / PHỤ KIỆN BỔ SUNG (' + list.length + ')</h2>' +
        '</div>' +
        '<span class="text-[10px] font-mono text-zinc-400">Đơn bổ sung</span>' +
        '</div>' +
        '<div class="p-4 space-y-3">' + rows + '</div>' +
        '</div>'
      );
    },
  };
})(window, jQuery);
