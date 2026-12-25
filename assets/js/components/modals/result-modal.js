(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;

  var $modalRoot = null;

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

      $root.html(
        '<div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs vm-res-backdrop vm-fade-in">' +
        '<div class="bg-white border-2 border-zinc-800 rounded max-w-xl w-full p-6 shadow-2xl relative overflow-hidden font-sans">' +
        '<div class="flex items-center justify-between border-b border-zinc-300 pb-3 mb-4">' +
        '<div class="flex items-center gap-2">' +
        icon('award', 'w-5 h-5 text-zinc-900') +
        '<span class="font-mono text-xs uppercase tracking-wider font-bold text-zinc-900">KẾT QUẢ THI ĐẤU &amp; CHỨNG NHẬN ĐIỆN TỬ</span>' +
        '</div>' +
        '<button type="button" class="vm-res-close p-1 border border-zinc-300 hover:border-zinc-800 text-zinc-500 hover:text-black rounded transition-colors cursor-pointer">' +
        icon('x', 'w-5 h-5') +
        '</button></div>' +
        '<div class="border-2 border-dashed border-zinc-500 bg-zinc-50 p-6 rounded text-center relative overflow-hidden">' +
        '<div class="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">' +
        icon('award', 'w-64 h-64 text-black') +
        '</div>' +
        '<div class="text-[10px] font-mono uppercase tracking-widest text-zinc-500">VNEXPRESS MARATHON NHA TRANG 2026</div>' +
        '<div class="text-sm font-black uppercase tracking-tight text-zinc-900 mt-0.5 font-mono">CERTIFICATE OF COMPLETION</div>' +
        '<div class="text-[11px] text-zinc-600 italic">Chứng nhận hoàn thành cự ly ' + esc(runner.distance) + '</div>' +
        '<div class="my-4 py-2 border-y border-zinc-300">' +
        '<div class="text-xl font-black text-zinc-950 uppercase tracking-tight font-serif">' + esc(runner.name) + '</div>' +
        '<div class="font-mono text-xs text-zinc-600 mt-0.5">BIB: <span class="font-bold text-black">' + esc(runner.bib) + '</span> | Giới tính: ' + (runner.gender === 'M' ? 'Nam' : 'Nữ') + '</div>' +
        '</div>' +
        '<div class="grid grid-cols-3 gap-2 text-center my-4 font-mono text-xs">' +
        '<div class="p-2 border border-zinc-300 bg-white rounded">' +
        '<div class="text-[10px] text-zinc-500 uppercase">CHIP TIME</div>' +
        '<div class="text-sm font-bold text-zinc-900 mt-0.5">' + esc(runner.finishTime) + '</div></div>' +
        '<div class="p-2 border border-zinc-300 bg-white rounded">' +
        '<div class="text-[10px] text-zinc-500 uppercase">AVG PACE</div>' +
        '<div class="text-sm font-bold text-zinc-900 mt-0.5">' + esc(runner.pace) + '/km</div></div>' +
        '<div class="p-2 border border-zinc-300 bg-white rounded">' +
        '<div class="text-[10px] text-zinc-500 uppercase">HẠNG (RANK)</div>' +
        '<div class="text-sm font-bold text-zinc-900 mt-0.5">#' + esc(runner.rank) + '</div></div>' +
        '</div>' +
        '<div class="border-t border-zinc-300 pt-3 text-[11px] font-mono text-zinc-600 flex items-center justify-around flex-wrap gap-1">' +
        '<span>KM 10: 00:58:12</span><span>•</span><span>KM 21: 02:04:45</span><span>•</span><span>KM 30: 03:01:22</span>' +
        '</div></div>' +
        '<div class="mt-4 pt-3 border-t border-zinc-200 flex items-center justify-between gap-2 flex-wrap text-xs">' +
        '<div class="text-[11px] text-zinc-500 font-mono">Xác thực bởi VnExpress Marathon Chiptime</div>' +
        '<div class="flex items-center gap-2">' +
        '<button type="button" data-action="share-cert" class="px-3 py-1.5 border border-zinc-300 hover:border-zinc-800 rounded flex items-center gap-1 text-zinc-700 transition-colors cursor-pointer">' +
        icon('share-2', 'w-3.5 h-3.5') +
        '<span>Chia sẻ</span></button>' +
        '<button type="button" data-action="dl-cert" class="px-4 py-1.5 bg-zinc-900 hover:bg-black text-white rounded font-semibold flex items-center gap-1.5 transition-colors cursor-pointer">' +
        icon('download', 'w-3.5 h-3.5') +
        '<span>Tải chứng nhận PDF</span></button>' +
        '</div></div></div></div>'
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
