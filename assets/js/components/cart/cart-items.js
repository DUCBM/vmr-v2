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
            '<div class="bg-vm-subtle border border-vm-line-subtle rounded-vm-md p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors">' +
            '<div class="flex items-start gap-3.5 min-w-0">' +
            '<div class="w-10 h-10 rounded-vm-md bg-vm-surface border border-vm-line-subtle flex items-center justify-center text-vm-ink-muted shrink-0">' +
            icon('package', 'w-5 h-5') +
            '</div>' +
            '<div class="min-w-0 space-y-0.5">' +
            '<div class="font-sans font-semibold text-sm text-vm-ink leading-snug">' + esc(item.title) + '</div>' +
            (item.subtitle
              ? '<div class="font-sans text-xs text-vm-ink-subtle">' + esc(item.subtitle) + '</div>'
              : '') +
            '<div class="font-sans text-xs text-vm-ink-muted pt-0.5">Đơn giá: <strong class="font-mono vm-tabular text-vm-ink font-medium">' + esc(fmt(item.price)) + ' đ</strong></div>' +
            '</div>' +
            '</div>' +
            '<div class="flex items-center justify-between sm:justify-end gap-3.5 shrink-0">' +
            '<div class="inline-flex items-center border border-vm-line rounded-vm-md bg-vm-surface overflow-hidden">' +
            '<button type="button" data-action="qty-cart-item" data-item-id="' + esc(item.id) + '" data-delta="-1" class="px-2.5 py-1.5 hover:bg-vm-muted text-vm-ink-muted hover:text-vm-ink transition-colors cursor-pointer" aria-label="Giảm số lượng">' +
            icon('minus', 'w-3.5 h-3.5') +
            '</button>' +
            '<span class="px-3 font-mono vm-tabular text-xs font-bold text-vm-ink min-w-[30px] text-center">' + esc(item.quantity) + '</span>' +
            '<button type="button" data-action="qty-cart-item" data-item-id="' + esc(item.id) + '" data-delta="1" class="px-2.5 py-1.5 hover:bg-vm-muted text-vm-ink-muted hover:text-vm-ink transition-colors cursor-pointer" aria-label="Tăng số lượng">' +
            icon('plus', 'w-3.5 h-3.5') +
            '</button>' +
            '</div>' +
            '<div class="text-right min-w-[100px]">' +
            '<div class="font-mono vm-tabular font-bold text-sm text-vm-ink">' + esc(fmt(lineTotal)) + ' đ</div>' +
            '</div>' +
            '<button type="button" data-action="remove-cart-item" data-item-id="' + esc(item.id) + '" class="p-2 rounded-vm-md text-vm-ink-subtle hover:bg-vm-danger-bg hover:text-vm-danger-text transition-colors cursor-pointer" title="Xóa món này">' +
            icon('trash-2', 'w-4 h-4') +
            '</button>' +
            '</div>' +
            '</div>'
          );
        })
        .join('');

      return (
        '<section class="bg-vm-surface border border-vm-line-subtle rounded-vm-lg overflow-hidden">' +
        '<div class="px-5 sm:px-6 py-4 border-b border-vm-line-subtle flex items-center justify-between gap-3">' +
        '<div class="flex items-center gap-2.5">' +
        '<span class="w-2 h-2 rounded-full bg-slate-400 shrink-0"></span>' +
        '<h2 class="font-sans text-sm sm:text-[15px] font-bold text-vm-ink">3. Dịch vụ / Phụ kiện bổ sung <span class="font-mono vm-tabular text-vm-ink-subtle font-medium">(' + list.length + ')</span></h2>' +
        '</div>' +
        '<span class="text-xs font-sans text-vm-ink-subtle font-medium">Đơn bổ sung</span>' +
        '</div>' +
        '<div class="p-4 sm:p-5 space-y-3">' + rows + '</div>' +
        '</section>'
      );
    },
  };
})(window, jQuery);
