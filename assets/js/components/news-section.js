(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;

  var newsItems = [];
  var isLoading = true;
  var errorMsg = null;
  var currentSelector = null;

  var NEWS_IMAGES = [
    'assets/images/news-coastal-bridge.jpg',
    'assets/images/news-finisher-medal.jpg',
    'assets/images/news-postrace-social.jpg',
  ];

  function getNewsImage(index) {
    return NEWS_IMAGES[index % NEWS_IMAGES.length];
  }

  function renderBody() {
    if (isLoading) {
      return (
        '<div class="grid grid-cols-1 md:grid-cols-3 gap-6">' +
          [1, 2, 3]
            .map(function () {
              return (
                '<div class="border border-vm-line-subtle rounded-vm-lg overflow-hidden bg-vm-surface">' +
                  '<div class="aspect-[16/10] bg-vm-muted"></div>' +
                  '<div class="p-4 space-y-2.5">' +
                    '<div class="h-3 bg-vm-muted rounded w-1/3"></div>' +
                    '<div class="h-4 bg-vm-muted rounded w-4/5"></div>' +
                    '<div class="h-3 bg-vm-muted rounded w-full"></div>' +
                  '</div>' +
                '</div>'
              );
            })
            .join('') +
        '</div>'
      );
    }

    if (errorMsg) {
      return (
        '<div class="p-6 text-center border border-vm-line-subtle bg-vm-subtle rounded-vm-lg text-xs font-sans text-vm-ink-muted">' +
          esc(errorMsg) +
        '</div>'
      );
    }

    if (!newsItems.length) {
      return (
        '<div class="p-8 text-center border border-vm-line-subtle bg-vm-subtle rounded-vm-lg text-xs font-sans text-vm-ink-muted">' +
          'Chưa có tin tức mới nào được đăng tải.' +
        '</div>'
      );
    }

    return (
      '<div class="grid grid-cols-1 md:grid-cols-3 gap-6">' +
        newsItems
          .map(function (article, index) {
            var imgSrc = getNewsImage(index);
            return (
              '<article data-news-index="' + index + '" class="border border-vm-line hover:border-vm-navy bg-vm-surface rounded-vm-lg overflow-hidden flex flex-col transition-all cursor-pointer group shadow-xs hover:shadow-vm-card">' +
                '<div class="relative aspect-[16/10] bg-vm-navy border-b border-vm-line-subtle overflow-hidden">' +
                  '<img src="' + esc(imgSrc) + '" alt="' + esc(article.title) + '" referrerpolicy="no-referrer" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />' +
                '</div>' +
                '<div class="p-4 sm:p-5 flex-1 flex flex-col justify-between">' +
                  '<div>' +
                    '<div class="flex items-center gap-2 text-[11px] font-sans text-vm-ink-subtle mb-2">' +
                      '<span class="font-mono vm-tabular">' + esc(article.date) + '</span>' +
                      '<span>·</span>' +
                      '<span>' + esc(article.readTime) + '</span>' +
                    '</div>' +
                    '<h3 class="text-sm sm:text-[15px] font-sans font-bold text-vm-navy leading-snug group-hover:text-vm-brand transition-colors">' +
                      esc(article.title) +
                    '</h3>' +
                    '<p class="text-xs font-sans text-vm-ink-muted mt-2 line-clamp-2 leading-relaxed">' +
                      esc(article.summary) +
                    '</p>' +
                  '</div>' +
                  '<div class="mt-4 pt-3 border-t border-vm-line-subtle flex items-center justify-between text-xs font-sans font-semibold text-vm-brand">' +
                    '<span>Đọc tiếp</span>' +
                    icon('chevron-right', 'w-4 h-4 transition-transform group-hover:translate-x-0.5') +
                  '</div>' +
                '</div>' +
              '</article>'
            );
          })
          .join('') +
      '</div>'
    );
  }

  function renderHtml() {
    return (
      '<section id="news" class="w-full bg-vm-canvas border-b border-vm-line-subtle py-10 px-4 lg:px-8 xl:px-10 scroll-mt-24">' +
        '<div class="w-full max-w-[1840px] mx-auto space-y-6">' +
          '<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-vm-line-subtle pb-4">' +
            '<div>' +
              '<h2 class="text-2xl sm:text-3xl font-display font-extrabold uppercase tracking-tight text-vm-navy">Tin tức &amp; Cẩm nang</h2>' +
              '<p class="text-xs sm:text-sm font-sans text-vm-ink-muted mt-1">Cập nhật tin tức giải chạy, hướng dẫn tập luyện và câu chuyện vận động viên</p>' +
            '</div>' +
            '<div class="text-xs font-sans font-medium text-vm-ink-subtle">VnExpress Running</div>' +
          '</div>' +
          '<div data-slot="news-body">' + renderBody() + '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function bindEvents($root) {
    $root.off('.vmNews');
    $root.on('click.vmNews', '[data-news-index]', function () {
      var idx = Number($(this).data('news-index'));
      var article = newsItems[idx];
      if (article && VM.modals.article) {
        VM.modals.article.open(article);
      }
    });
  }

  VM.components.newsSection = {
    render: function (selector) {
      currentSelector = selector;
      var $root = $(selector);
      if (!$root.length) return;
      $root.html(renderHtml());
      bindEvents($root);

      VM.services.api.news
        .getAll()
        .then(function (res) {
          if (res.success) {
            newsItems = res.data;
            errorMsg = null;
          } else {
            errorMsg = 'Không thể tải tin tức';
          }
          isLoading = false;
          if (currentSelector) {
            $(currentSelector).find('[data-slot="news-body"]').html(renderBody());
          }
        })
        .catch(function () {
          errorMsg = 'Lỗi kết nối khi tải tin tức';
          isLoading = false;
          if (currentSelector) {
            $(currentSelector).find('[data-slot="news-body"]').html(renderBody());
          }
        });
    },
  };
})(window, jQuery);
