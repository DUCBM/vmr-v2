(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var pad2 = VM.utils.pad2;
  var icon = VM.icons;

  var $modalRoot = null;
  var currentPhoto = null;
  var bibFilter = '';
  var downloadSuccess = false;

  var PREVIEW_IMAGES = [
    'assets/images/hero-start-night.jpg',
    'assets/images/ds-hero-marathon.jpg',
    'assets/images/hero-finish-medal.jpg',
    'assets/images/hero-expo-festival.jpg',
    'assets/images/news-coastal-bridge.jpg',
    'assets/images/news-finisher-medal.jpg',
    'assets/images/news-postrace-social.jpg',
    'assets/images/ds-card-racekit.jpg',
  ];

  function ensureRoot() {
    if (!$modalRoot || !$modalRoot.length) {
      $modalRoot = $('#vm-modal-photo');
      if (!$modalRoot.length) {
        $modalRoot = $('<div id="vm-modal-photo"></div>').appendTo('body');
      }
    }
    return $modalRoot;
  }

  function close() {
    currentPhoto = null;
    bibFilter = '';
    downloadSuccess = false;
    if ($modalRoot) $modalRoot.empty();
  }

  function getSamples() {
    var bibs = ['98888', '12314', '90166', '81986', '42005', '50800', '61041', '72109'];
    return bibs.map(function (b, i) {
      return {
        id: currentPhoto.id + '-sub-' + (i + 1),
        frame: '#' + String(i + 1).padStart(3, '0'),
        time: '06:' + pad2(10 + i * 4) + ':' + pad2((20 + i * 5) % 60),
        bib: b,
        img: PREVIEW_IMAGES[i % PREVIEW_IMAGES.length],
      };
    });
  }

  function renderGridHtml() {
    var samples = getSamples();
    var q = bibFilter.trim();
    var filtered = q
      ? samples.filter(function (s) { return s.bib.indexOf(q) !== -1; })
      : samples;

    if (!filtered.length) {
      return (
        '<div class="text-center py-12 border border-dashed border-vm-line rounded-vm-md bg-vm-subtle text-sm text-vm-ink-muted">' +
          'Không tìm thấy ảnh chứa số BIB <strong class="font-mono vm-tabular text-vm-ink">#' + esc(q) + '</strong> trong thư mục này.' +
        '</div>'
      );
    }

    return (
      '<div class="grid grid-cols-2 sm:grid-cols-4 gap-3.5">' +
        filtered
          .map(function (sample) {
            return (
              '<div class="border border-vm-line-subtle rounded-vm-md overflow-hidden bg-vm-surface group hover:border-vm-line transition-colors">' +
                '<div class="aspect-[4/3] relative bg-vm-muted overflow-hidden">' +
                  '<img src="' + esc(sample.img) + '" alt="Ảnh ' + esc(sample.frame) + ' BIB ' + esc(sample.bib) + '" referrerpolicy="no-referrer" class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />' +
                  '<div class="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-transparent to-transparent"></div>' +
                  '<span class="absolute top-2 left-2 text-[10px] font-mono vm-tabular font-semibold text-white bg-slate-900/70 px-1.5 py-0.5 rounded-vm-sm">' + esc(sample.frame) + '</span>' +
                  '<span class="absolute bottom-2 right-2 bg-vm-surface/95 text-vm-ink text-[10px] font-mono vm-tabular font-bold px-1.5 py-0.5 rounded-vm-sm">BIB #' + esc(sample.bib) + '</span>' +
                '</div>' +
                '<div class="px-2.5 py-2 bg-vm-surface flex items-center justify-between gap-2 text-[11px]">' +
                  '<span class="font-mono vm-tabular text-vm-ink-subtle">' + esc(sample.time) + '</span>' +
                  '<button type="button" data-dl-bib="' + esc(sample.bib) + '" class="text-vm-brand font-semibold hover:underline cursor-pointer inline-flex items-center gap-1 whitespace-nowrap">' +
                    icon('download', 'w-3 h-3') +
                    '<span>Tải ảnh</span>' +
                  '</button>' +
                '</div>' +
              '</div>'
            );
          })
          .join('') +
      '</div>'
    );
  }

  function render() {
    if (!currentPhoto) return;
    var $root = ensureRoot();
    var totalCount = Number(currentPhoto.photoCount || 1200);
    var totalStr = totalCount.toLocaleString('vi-VN');

    var banner = downloadSuccess
      ? '<div class="bg-vm-success-bg border-b border-vm-success-border text-vm-success-text px-5 sm:px-6 py-2.5 text-xs flex items-center justify-between gap-3 flex-wrap">' +
          '<div class="flex items-center gap-2 font-medium">' +
            icon('check-circle', 'w-4 h-4 shrink-0') +
            '<span>Đang đóng gói và chuẩn bị liên kết tải xuống ' + totalStr + ' ảnh gốc (định dạng ZIP)...</span>' +
          '</div>' +
          '<span class="font-mono vm-tabular text-[11px] opacity-80">Ước tính ~4.2 GB</span>' +
        '</div>'
      : '';

    $root.html(
      '<div class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/45 backdrop-blur-xs vm-photo-backdrop vm-fade-in">' +
        '<div class="bg-vm-surface border border-vm-line-subtle rounded-vm-lg max-w-4xl w-full max-h-[90vh] flex flex-col shadow-vm-raised relative overflow-hidden font-sans" role="dialog" aria-modal="true">' +
          '<div class="flex items-center justify-between gap-3 border-b border-vm-line-subtle px-5 sm:px-6 py-4 bg-vm-surface shrink-0">' +
            '<div class="flex items-center gap-3 min-w-0">' +
              '<div class="w-9 h-9 bg-vm-brand-soft text-vm-brand rounded-vm-sm flex items-center justify-center shrink-0">' +
                icon('folder-open', 'w-4 h-4') +
              '</div>' +
              '<div class="min-w-0">' +
                '<div class="flex items-center flex-wrap gap-x-3 gap-y-0.5 text-xs text-vm-ink-subtle">' +
                  '<span class="font-mono font-semibold text-vm-ink-secondary whitespace-nowrap">' + esc(currentPhoto.folderCode || 'ALBUM-FOLDER') + '</span>' +
                  '<span class="whitespace-nowrap">' + esc(currentPhoto.category) + '</span>' +
                  '<span class="whitespace-nowrap">' + esc(currentPhoto.distance) + '</span>' +
                '</div>' +
                '<h3 class="font-sans font-bold text-vm-ink text-sm sm:text-base leading-snug truncate mt-0.5">' + esc(currentPhoto.title) + '</h3>' +
              '</div>' +
            '</div>' +
            '<button type="button" class="vm-photo-close w-8 h-8 flex items-center justify-center bg-vm-subtle hover:bg-vm-muted text-vm-ink-muted hover:text-vm-ink rounded-vm-md transition-colors cursor-pointer shrink-0 vm-focus" aria-label="Đóng">' +
              icon('x', 'w-4 h-4') +
            '</button>' +
          '</div>' +
          '<div class="px-5 sm:px-6 py-3 border-b border-vm-line-subtle bg-vm-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs shrink-0">' +
            '<div class="flex items-center flex-wrap gap-x-4 gap-y-1">' +
              '<span class="font-mono vm-tabular font-bold text-vm-ink text-sm whitespace-nowrap">' + totalStr + ' ảnh</span>' +
              '<span class="text-vm-ink-muted truncate">Vị trí: ' + esc(currentPhoto.location) + '</span>' +
            '</div>' +
            '<div class="flex items-center gap-2">' +
              '<div class="relative flex items-center flex-1 sm:flex-initial">' +
                '<span class="absolute left-3 text-vm-ink-subtle pointer-events-none">' + icon('search', 'w-3.5 h-3.5') + '</span>' +
                '<input id="vm-folder-bib-filter" type="text" value="' + esc(bibFilter) + '" placeholder="Lọc số BIB..." class="pl-8 pr-3 py-2 text-xs font-mono vm-tabular bg-vm-surface border border-vm-line rounded-vm-md focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 outline-none w-full sm:w-44" />' +
              '</div>' +
              '<button type="button" data-action="dl-folder-zip" class="px-3.5 py-2 bg-vm-brand hover:bg-vm-brand-hover text-white rounded-vm-md font-semibold text-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 whitespace-nowrap vm-focus">' +
                icon('file-archive', 'w-3.5 h-3.5') +
                '<span>Tải ZIP</span>' +
              '</button>' +
            '</div>' +
          '</div>' +
          '<div data-slot="folder-banner">' + banner + '</div>' +
          '<div class="p-5 sm:p-6 overflow-y-auto flex-1 space-y-4 bg-vm-surface">' +
            '<div class="flex items-center justify-between text-xs text-vm-ink-subtle flex-wrap gap-2">' +
              '<span>Ảnh xem trước trong thư mục (8 ảnh đại diện)</span>' +
              '<span class="font-mono vm-tabular">4000 × 2666 px · High-Res</span>' +
            '</div>' +
            '<div data-slot="folder-grid">' + renderGridHtml() + '</div>' +
          '</div>' +
          '<div class="px-5 sm:px-6 py-3.5 border-t border-vm-line-subtle bg-vm-subtle flex items-center justify-between gap-3 flex-wrap text-xs shrink-0">' +
            '<div class="text-vm-ink-muted">Dữ liệu ảnh được <strong class="font-semibold text-vm-ink">lưu giữ trong 90 ngày</strong> sau ngày thi đấu chính thức.</div>' +
            '<button type="button" class="vm-photo-close px-4 py-2 bg-vm-surface border border-vm-line hover:bg-vm-muted rounded-vm-md font-semibold text-vm-ink transition-colors cursor-pointer whitespace-nowrap vm-focus">Đóng</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );

    $root.off('.vmPhotoModal');
    $root.on('click.vmPhotoModal', '.vm-photo-close', close);
    $root.on('click.vmPhotoModal', '.vm-photo-backdrop', function (e) {
      if (e.target === this) close();
    });
    $root.on('input.vmPhotoModal', '#vm-folder-bib-filter', function () {
      bibFilter = String($(this).val() || '');
      $root.find('[data-slot="folder-grid"]').html(renderGridHtml());
    });
    $root.on('click.vmPhotoModal', '[data-action="dl-folder-zip"]', function () {
      downloadSuccess = true;
      render();
      setTimeout(function () {
        downloadSuccess = false;
        if (currentPhoto) render();
      }, 3000);
    });
    $root.on('click.vmPhotoModal', '[data-dl-bib]', function () {
      var b = String($(this).data('dl-bib'));
      if (VM.components.toast) {
        VM.components.toast.show('Đang tải ảnh độ phân giải cao cho BIB #' + b + '...');
      }
    });
  }

  VM.modals.photo = {
    open: function (photo) {
      if (!photo) return;
      currentPhoto = photo;
      bibFilter = '';
      downloadSuccess = false;
      render();
    },
    close: close,
  };
})(window, jQuery);
