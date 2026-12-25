(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;

  var newsItems = [];
  var isLoading = true;
  var errorMsg = null;
  var currentSelector = null;

  function renderBody() {
    if (isLoading) {
      return (
        '<div class="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">' +
        [1, 2, 3]
          .map(function () {
            return (
              '<div class="border border-zinc-200 rounded overflow-hidden">' +
              '<div class="aspect-[16/10] bg-zinc-200"></div>' +
              '<div class="p-4 space-y-2">' +
              '<div class="h-3 bg-zinc-200 rounded w-1/3"></div>' +
              '<div class="h-4 bg-zinc-300 rounded w-4/5"></div>' +
              '<div class="h-3 bg-zinc-200 rounded w-full"></div>' +
              '</div></div>'
            );
          })
          .join('') +
        '</div>'
      );
    }

    if (errorMsg) {
      return (
        '<div class="p-6 text-center border border-zinc-200 bg-zinc-50 rounded text-xs text-zinc-500">' +
        esc(errorMsg) +
        '</div>'
      );
    }

    if (!newsItems.length) {
      return (
        '<div class="p-8 text-center border border-zinc-200 bg-zinc-50 rounded text-xs text-zinc-500">' +
        'Chưa có tin tức mới nào được đăng tải.' +
        '</div>'
      );
    }

    return (
      '<div class="grid grid-cols-1 md:grid-cols-3 gap-6">' +
      newsItems
        .map(function (article, index) {
          return (
            '<article data-news-index="' + index + '" class="border border-zinc-300 hover:border-zinc-800 bg-white rounded overflow-hidden flex flex-col transition-all cursor-pointer group">' +
            '<div class="relative aspect-[16/10] bg-zinc-100 border-b border-zinc-300 overflow-hidden">' +
            VM.components.wireframePlaceholder({
              className: 'w-full h-full border-0',
              showDiagonal: true,
              iconHtml: icon('newspaper', 'w-6 h-6 text-zinc-400 group-hover:text-zinc-700 transition-colors'),
              label: 'ARTICLE #' + (index + 1),
              sublabel: 'VM NEWS WIRE',
            }) +
            '</div>' +
            '<div class="p-4 flex-1 flex flex-col justify-between">' +
            '<div>' +
            '<div class="flex items-center gap-2 text-[10px] font-mono text-zinc-500 mb-1.5">' +
            '<span>' + esc(article.date) + '</span>' +
            '<span>•</span>' +
            '<span>' + esc(article.readTime) + '</span>' +
            '</div>' +
            '<h3 class="text-sm font-bold text-zinc-900 leading-snug group-hover:text-zinc-600 transition-colors">' +
            esc(article.title) +
            '</h3>' +
            '<p class="text-xs text-zinc-600 mt-2 line-clamp-2 leading-relaxed">' +
            esc(article.summary) +
            '</p>' +
            '</div>' +
            '<div class="mt-4 pt-3 border-t border-zinc-100 flex items-center justify-between text-xs font-semibold text-zinc-900 group-hover:translate-x-0.5 transition-transform">' +
            '<span>Đọc tiếp</span>' +
            icon('chevron-right', 'w-4 h-4 text-zinc-400 group-hover:text-zinc-900') +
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
      '<section id="news" class="w-full bg-white border-b border-zinc-300 py-8 px-4 lg:px-8 scroll-mt-24">' +
      '<div class="max-w-7xl mx-auto space-y-6">' +
      '<div class="flex items-center justify-between border-b border-zinc-200 pb-3">' +
      '<div>' +
      '<h2 class="text-xl sm:text-2xl font-black uppercase tracking-tight text-zinc-900 font-mono">TIN TỨC</h2>' +
      '<p class="text-xs text-zinc-600 mt-0.5">Cập nhật tin tức giải chạy, cẩm nang tập luyện &amp; câu chuyện runner</p>' +
      '</div>' +
      '<div class="text-xs font-mono text-zinc-500">VNEXPRESS RUNNING</div>' +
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
