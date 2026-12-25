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
        '<div class="text-center py-10 border border-dashed border-zinc-300 rounded bg-zinc-50 text-xs font-mono text-zinc-500">' +
        'Không tìm thấy ảnh chứa số BIB #' + esc(q) + ' trong folder này.' +
        '</div>'
      );
    }

    return (
      '<div class="grid grid-cols-2 sm:grid-cols-4 gap-3">' +
      filtered
        .map(function (sample) {
          return (
            '<div class="border border-zinc-300 rounded overflow-hidden bg-zinc-50 group hover:border-zinc-800 transition-colors">' +
            '<div class="aspect-[4/3] relative bg-zinc-100 border-b border-zinc-200">' +
            VM.components.wireframePlaceholder({
              className: 'w-full h-full border-0',
              showDiagonal: true,
              iconHtml: icon('camera', 'w-5 h-5 text-zinc-400'),
              label: sample.frame,
              sublabel: sample.time,
            }) +
            '<div class="absolute bottom-1 right-1 bg-zinc-900 text-white text-[9px] font-mono px-1 py-[1px] rounded">BIB #' + esc(sample.bib) + '</div>' +
            '</div>' +
            '<div class="p-2 bg-white flex items-center justify-between text-[10px] font-mono">' +
            '<span class="text-zinc-600">' + esc(sample.time) + '</span>' +
            '<button type="button" data-dl-bib="' + esc(sample.bib) + '" class="text-zinc-900 font-bold hover:underline cursor-pointer flex items-center gap-0.5">' +
            icon('download', 'w-2.5 h-2.5') +
            '<span>Tải ảnh</span>' +
            '</button></div></div>'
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
      ? '<div class="bg-zinc-900 text-white px-4 py-2 text-xs font-mono flex items-center justify-between gap-2 flex-wrap">' +
        '<div class="flex items-center gap-2">' +
        icon('check', 'w-4 h-4 text-white') +
        '<span>Đang đóng gói và chuẩn bị liên kết tải xuống ' + totalStr + ' ảnh gốc (định dạng ZIP)...</span>' +
        '</div>' +
        '<span class="text-zinc-400 text-[10px]">Ước tính ~4.2 GB</span></div>'
      : '';

    $root.html(
      '<div class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-xs vm-photo-backdrop vm-fade-in">' +
      '<div class="bg-white border-2 border-zinc-800 rounded max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl relative overflow-hidden font-sans">' +
      '<div class="flex items-center justify-between border-b border-zinc-300 px-6 py-3.5 bg-zinc-50">' +
      '<div class="flex items-center gap-2.5 min-w-0">' +
      '<div class="w-8 h-8 bg-zinc-900 text-white rounded flex items-center justify-center shrink-0">' +
      icon('folder-open', 'w-4 h-4') +
      '</div>' +
      '<div class="min-w-0">' +
      '<div class="flex items-center gap-2 flex-wrap">' +
      '<span class="font-mono text-[10px] uppercase tracking-wider font-bold bg-zinc-200 text-zinc-800 px-1.5 py-0.5 rounded">' + esc(currentPhoto.folderCode || 'ALBUM-FOLDER') + '</span>' +
      '<span class="font-mono text-xs text-zinc-500">' + esc(currentPhoto.category) + ' • ' + esc(currentPhoto.distance) + '</span>' +
      '</div>' +
      '<h3 class="font-bold text-zinc-900 text-sm sm:text-base leading-tight truncate">' + esc(currentPhoto.title) + '</h3>' +
      '</div></div>' +
      '<button type="button" class="vm-photo-close p-1.5 border border-zinc-300 hover:border-zinc-800 text-zinc-500 hover:text-black rounded transition-colors cursor-pointer shrink-0">' +
      icon('x', 'w-5 h-5') +
      '</button></div>' +
      '<div class="px-6 py-3 border-b border-zinc-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">' +
      '<div class="flex items-center gap-2">' +
      '<span class="font-mono font-bold text-zinc-900 text-sm">' + totalStr + ' ảnh</span>' +
      '<span class="text-zinc-400">•</span>' +
      '<span class="text-zinc-600 font-mono text-[11px] truncate">Vị trí: ' + esc(currentPhoto.location) + '</span>' +
      '</div>' +
      '<div class="flex items-center gap-2">' +
      '<div class="relative flex items-center">' +
      '<span class="absolute left-2.5 text-zinc-400 pointer-events-none">' + icon('search', 'w-3.5 h-3.5') + '</span>' +
      '<input id="vm-folder-bib-filter" type="text" value="' + esc(bibFilter) + '" placeholder="Lọc số BIB trong folder..." class="pl-8 pr-2.5 py-1 text-xs font-mono border border-zinc-300 rounded focus:border-zinc-800 outline-none w-48 bg-zinc-50" />' +
      '</div>' +
      '<button type="button" data-action="dl-folder-zip" class="px-3 py-1 bg-zinc-900 hover:bg-black text-white rounded font-mono font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shrink-0">' +
      icon('file-archive', 'w-3.5 h-3.5') +
      '<span>Tải ZIP Folder</span>' +
      '</button></div></div>' +
      '<div data-slot="folder-banner">' + banner + '</div>' +
      '<div class="p-6 overflow-y-auto flex-1 space-y-4">' +
      '<div class="flex items-center justify-between text-xs text-zinc-500 font-mono flex-wrap gap-1">' +
      '<span>Hiển thị mẫu ảnh trong folder (8 ảnh đại diện):</span>' +
      '<span>Chất lượng ảnh: 4000x2666px (High-Res)</span>' +
      '</div>' +
      '<div data-slot="folder-grid">' + renderGridHtml() + '</div>' +
      '</div>' +
      '<div class="p-4 border-t border-zinc-200 bg-zinc-50 flex items-center justify-between gap-2 flex-wrap text-xs">' +
      '<div class="text-[11px] font-mono text-zinc-500">Dữ liệu ảnh lưu trữ máy chủ: <strong>Lưu giữ trong vòng 90 ngày</strong> sau ngày thi đấu chính thức.</div>' +
      '<button type="button" class="vm-photo-close px-4 py-1.5 border border-zinc-400 hover:border-zinc-900 rounded font-mono font-bold text-zinc-800 transition-colors cursor-pointer">Đóng</button>' +
      '</div></div></div>'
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
