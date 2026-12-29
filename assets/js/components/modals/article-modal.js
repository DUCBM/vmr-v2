(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;

  var $modalRoot = null;

  var NEWS_IMAGES = [
    'assets/images/news-coastal-bridge.jpg',
    'assets/images/news-finisher-medal.jpg',
    'assets/images/news-postrace-social.jpg',
  ];

  function pickArticleImage(article) {
    if (article && article.image && String(article.image).indexOf('assets/') === 0) {
      return article.image;
    }
    var seed = String((article && (article.id || article.title)) || '');
    var sum = 0;
    for (var i = 0; i < seed.length; i += 1) sum += seed.charCodeAt(i);
    return NEWS_IMAGES[sum % NEWS_IMAGES.length];
  }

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
      var imgUrl = pickArticleImage(article);

      $root.html(
        '<div class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/45 backdrop-blur-xs vm-art-backdrop vm-fade-in">' +
          '<div class="bg-vm-surface border border-vm-line-subtle rounded-vm-lg max-w-2xl w-full shadow-vm-raised relative overflow-hidden font-sans max-h-[90vh] flex flex-col" role="dialog" aria-modal="true">' +
            '<div class="flex items-center justify-between gap-3 border-b border-vm-line-subtle px-5 sm:px-6 py-3.5 bg-vm-surface shrink-0">' +
              '<div class="flex items-center gap-2.5 min-w-0">' +
                '<span class="text-xs font-semibold text-vm-brand whitespace-nowrap">Tin tức giải đấu</span>' +
                '<span class="text-xs text-vm-ink-subtle truncate hidden sm:inline">VnExpress Marathon</span>' +
              '</div>' +
              '<button type="button" class="vm-art-close w-8 h-8 flex items-center justify-center bg-vm-subtle hover:bg-vm-muted text-vm-ink-muted hover:text-vm-ink rounded-vm-md transition-colors cursor-pointer shrink-0 vm-focus" aria-label="Đóng">' +
                icon('x', 'w-4 h-4') +
              '</button>' +
            '</div>' +
            '<div class="p-5 sm:p-7 overflow-y-auto space-y-5">' +
              '<div class="space-y-2.5">' +
                '<div class="flex items-center flex-wrap gap-x-4 gap-y-1 text-xs text-vm-ink-subtle">' +
                  '<span class="inline-flex items-center gap-1.5 whitespace-nowrap">' + icon('calendar', 'w-3.5 h-3.5') + '<span>' + esc(article.date) + '</span></span>' +
                  '<span class="inline-flex items-center gap-1.5 whitespace-nowrap">' + icon('clock', 'w-3.5 h-3.5') + '<span>' + esc(article.readTime) + '</span></span>' +
                '</div>' +
                '<h2 class="text-xl sm:text-2xl font-sans font-bold text-vm-ink leading-snug">' + esc(article.title) + '</h2>' +
              '</div>' +
              '<div class="aspect-[16/9] w-full rounded-vm-md bg-vm-muted overflow-hidden">' +
                '<img src="' + esc(imgUrl) + '" alt="' + esc(article.title) + '" referrerpolicy="no-referrer" class="w-full h-full object-cover" />' +
              '</div>' +
              '<div class="space-y-3.5 text-sm sm:text-[15px] text-vm-ink-secondary leading-relaxed">' +
                '<p class="font-semibold text-vm-ink">' + esc(article.summary) + '</p>' +
                '<p>Đối với môn chạy bộ đường dài, việc xây dựng kỷ luật tập luyện và phân bổ sức hợp lý quan trọng hơn tốc độ ban đầu. Các chuyên gia điền kinh khuyến cáo runner nên lập kế hoạch tập luyện tuần tự (running plan), kết hợp các buổi chạy chậm tích lũy (long slow distance) và các bài tập bổ trợ cơ lõi.</p>' +
                '<p>Tại giải VnExpress Marathon Nha Trang 2026, ban tổ chức tiếp tục bố trí đội ngũ pacer (người dẫn tốc) chuyên nghiệp ở tất cả các mốc thời gian từ 3h30 đến 6h30 nhằm hỗ trợ tối đa cho các vận động viên đạt được mục tiêu cá nhân.</p>' +
              '</div>' +
            '</div>' +
            '<div class="px-5 sm:px-6 py-3.5 border-t border-vm-line-subtle bg-vm-subtle flex items-center justify-between gap-3 text-xs shrink-0">' +
              '<span class="text-vm-ink-muted">Nguồn: <strong class="font-semibold text-vm-ink">Ban Chuyên Môn VnExpress Marathon</strong></span>' +
              '<div class="flex items-center gap-2">' +
                '<button type="button" data-action="save-art" class="px-3.5 py-2 bg-vm-surface border border-vm-line hover:bg-vm-muted rounded-vm-md text-vm-ink font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap vm-focus" title="Lưu bài viết">' +
                  icon('bookmark', 'w-3.5 h-3.5') +
                  '<span>Lưu</span>' +
                '</button>' +
                '<button type="button" data-action="share-art" class="px-3.5 py-2 bg-vm-surface border border-vm-line hover:bg-vm-muted rounded-vm-md text-vm-ink font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap vm-focus" title="Chia sẻ">' +
                  icon('share-2', 'w-3.5 h-3.5') +
                  '<span>Chia sẻ</span>' +
                '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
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
