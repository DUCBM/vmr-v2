(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var fmt = VM.utils.formatVnd;
  var icon = VM.icons;

  VM.components.cartRegisteredBibs = {
    render: function (bibs) {
      var list = Array.isArray(bibs) ? bibs : [];

      var body =
        list.length === 0
          ? '<div class="py-8 text-center font-mono text-xs text-zinc-500 space-y-2">' +
            '<p>Chưa có BIB nào được hoàn tất thanh toán.</p>' +
            '<p class="text-[11px] text-zinc-400">Khi bạn thanh toán các BIB ở danh sách bên dưới, vé sẽ xuất hiện tại đây.</p>' +
            '</div>'
          : list
              .map(function (bib) {
                return (
                  '<div class="border border-emerald-300 bg-emerald-50/40 hover:bg-emerald-50/70 rounded p-3.5 transition-colors font-mono relative flex flex-col sm:flex-row sm:items-center justify-between gap-3">' +
                  '<div class="flex items-start gap-3 min-w-0">' +
                  '<div class="bg-zinc-950 text-white border border-zinc-800 p-2 rounded text-center min-w-[70px] shrink-0">' +
                  '<span class="text-[9px] text-zinc-400 uppercase block font-mono">BIB CHÍNH THỨC</span>' +
                  '<span class="text-base font-black text-amber-400 tracking-wider">#' + esc(bib.bibNumber) + '</span>' +
                  '</div>' +
                  '<div class="min-w-0">' +
                  '<div class="flex items-center gap-2 flex-wrap">' +
                  '<span class="px-2 py-0.5 bg-zinc-900 text-white font-bold text-xs rounded">' + esc(bib.distance) + '</span>' +
                  '<span class="font-bold text-sm text-zinc-950">' + esc(bib.runnerName) + '</span>' +
                  '</div>' +
                  '<div class="text-zinc-600 mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px]">' +
                  '<span>Giải: <strong>' + esc(bib.raceName) + '</strong></span>' +
                  '<span>•</span>' +
                  '<span>Ngày chạy: <strong>' + esc(bib.raceDate) + '</strong></span>' +
                  '<span>•</span>' +
                  '<span>Size áo: <strong>' + esc(bib.shirtSize) + '</strong></span>' +
                  '</div>' +
                  '<div class="mt-1.5 text-[10px] text-emerald-800 flex items-center gap-1 font-bold flex-wrap">' +
                  icon('check-circle', 'w-3.5 h-3.5 text-emerald-600 shrink-0') +
                  '<span>Đã thanh toán: ' + esc(fmt(bib.pricePaid)) + ' đ • Mã QR: ' + esc(bib.qrCode) + '</span>' +
                  '</div>' +
                  '</div>' +
                  '</div>' +
                  '<div class="flex items-center gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-zinc-200">' +
                  '<button type="button" data-action="view-qr-bib" data-bib-id="' + esc(bib.id) + '" class="px-3 py-1.5 bg-zinc-900 hover:bg-black text-white rounded text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer">' +
                  icon('qr-code', 'w-3.5 h-3.5') +
                  '<span>QR Check-in</span>' +
                  '</button>' +
                  '</div>' +
                  '</div>'
                );
              })
              .join('');

      return (
        '<div class="bg-white border-2 border-zinc-900 rounded shadow-sm overflow-hidden">' +
        '<div class="bg-zinc-950 text-white px-4 py-3 border-b border-zinc-800 flex items-center justify-between gap-2 flex-wrap">' +
        '<div class="flex items-center gap-2">' +
        '<div class="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>' +
        '<h2 class="font-mono text-xs font-black uppercase tracking-wider text-white">1. BIB ĐÃ ĐĂNG KÝ (' + list.length + ')</h2>' +
        '</div>' +
        '<span class="text-[10px] font-mono bg-emerald-950 text-emerald-300 border border-emerald-700 px-2 py-0.5 rounded font-bold">ĐÃ XÁC NHẬN &amp; HỢP LỆ</span>' +
        '</div>' +
        '<div class="p-4 space-y-3">' + body + '</div>' +
        '</div>'
      );
    },
  };
})(window, jQuery);
