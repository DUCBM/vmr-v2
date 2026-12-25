(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;

  var $modalRoot = null;

  function ensureRoot() {
    if (!$modalRoot || !$modalRoot.length) {
      $modalRoot = $('#vm-modal-article');
      if (!$modalRoot.length) {
        $modalRoot = $('<div id="vm-modal-article"></div>').appendTo('body');
      }
    }
    return $modalRoot;
  }

  function close() {
    if ($modalRoot) $modalRoot.empty();
  }

  VM.modals.article = {
    open: function (article) {
      if (!article) return;
      var $root = ensureRoot();

      $root.html(
        '<div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs vm-art-backdrop vm-fade-in">' +
        '<div class="bg-white border-2 border-zinc-800 rounded max-w-2xl w-full p-6 shadow-2xl relative overflow-hidden font-sans max-h-[90vh] overflow-y-auto">' +
        '<div class="flex items-center justify-between border-b border-zinc-300 pb-3 mb-4 sticky top-0 bg-white z-10">' +
        '<div class="text-[10px] font-mono uppercase tracking-widest text-zinc-500">BẢN TIN MARATHON // WIREFRAME ARTICLE</div>' +
        '<button type="button" class="vm-art-close p-1 border border-zinc-300 hover:border-zinc-800 text-zinc-500 hover:text-black rounded transition-colors cursor-pointer">' +
        icon('x', 'w-5 h-5') +
        '</button></div>' +
        '<div class="space-y-3">' +
        '<div class="flex items-center gap-3 text-xs text-zinc-500 font-mono">' +
        '<span class="flex items-center gap-1">' + icon('calendar', 'w-3.5 h-3.5') + '<span>' + esc(article.date) + '</span></span>' +
        '<span>•</span>' +
        '<span class="flex items-center gap-1">' + icon('clock', 'w-3.5 h-3.5') + '<span>' + esc(article.readTime) + '</span></span>' +
        '</div>' +
        '<h2 class="text-xl sm:text-2xl font-black text-zinc-900 leading-snug uppercase font-mono">' + esc(article.title) + '</h2>' +
        '<div class="aspect-[16/9] w-full rounded border border-zinc-300 overflow-hidden my-4">' +
        VM.components.wireframePlaceholder({
          className: 'w-full h-full border-0',
          showDiagonal: true,
          label: 'HÌNH ẢNH MINH HỌA BÀI BÁO',
          sublabel: 'PRESS PHOTO WIREFRAME',
        }) +
        '</div>' +
        '<div class="space-y-3 text-xs sm:text-sm text-zinc-700 leading-relaxed font-sans">' +
        '<p class="font-semibold text-zinc-900 italic">' + esc(article.summary) + '</p>' +
        '<p>Đối với môn chạy bộ đường dài, việc xây dựng kỷ luật tập luyện và phân bổ sức hợp lý quan trọng hơn tốc độ ban đầu. Các chuyên gia điền kinh khuyến cáo runner nên lập kế hoạch tập luyện tuần tự (running plan), kết hợp các buổi chạy chậm tích lũy (long slow distance) và các bài tập bổ trợ cơ lõi.</p>' +
        '<p>Tại giải VnExpress Marathon Nha Trang 2026, ban tổ chức tiếp tục bố trí đội ngũ pacer (người dẫn tốc) chuyên nghiệp ở tất cả các mốc thời gian từ 3h30 đến 6h30 nhằm hỗ trợ tối đa cho các vận động viên đạt được mục tiêu cá nhân.</p>' +
        '</div>' +
        '<div class="pt-4 border-t border-zinc-200 flex items-center justify-between text-xs">' +
        '<span class="text-zinc-500 font-mono text-[11px]">Nguồn: Ban Chuyên Môn VnExpress Marathon</span>' +
        '<div class="flex items-center gap-2">' +
        '<button type="button" data-action="save-art" class="p-2 border border-zinc-300 hover:border-zinc-800 rounded text-zinc-700 hover:text-black transition-colors cursor-pointer" title="Lưu bài viết">' +
        icon('bookmark', 'w-4 h-4') +
        '</button>' +
        '<button type="button" data-action="share-art" class="p-2 border border-zinc-300 hover:border-zinc-800 rounded text-zinc-700 hover:text-black transition-colors cursor-pointer" title="Chia sẻ">' +
        icon('share-2', 'w-4 h-4') +
        '</button>' +
        '</div></div></div></div></div>'
      );

      $root.off('.vmArt');
      $root.on('click.vmArt', '.vm-art-close', close);
      $root.on('click.vmArt', '.vm-art-backdrop', function (e) {
        if (e.target === this) close();
      });
      $root.on('click.vmArt', '[data-action="save-art"]', function () {
        if (VM.components.toast) VM.components.toast.show('Đã lưu bài viết!');
      });
      $root.on('click.vmArt', '[data-action="share-art"]', function () {
        if (VM.components.toast) VM.components.toast.show('Đã sao chép liên kết bài viết!');
      });
    },
    close: close,
  };
})(window, jQuery);
