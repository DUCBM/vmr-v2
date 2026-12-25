(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;

  var scanTimer = null;
  var currentSelector = null;

  var state = {
    searchType: 'bib',
    searchQuery: '',
    isScanning: false,
    scanProgress: 0,
    personalResult: null,
    selectedPersonalPhoto: null,
    downloadAllSuccess: false,
    showAllAlbums: false,
    albums: [],
    isLoadingAlbums: true,
  };

  function clearScanTimer() {
    if (scanTimer) {
      clearInterval(scanTimer);
      scanTimer = null;
    }
  }

  function renderPersonalModal() {
    var p = state.selectedPersonalPhoto;
    if (!p) return '';
    return (
      '<div data-action="close-personal-modal" class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-xs">' +
      '<div data-personal-dialog="true" class="relative max-w-3xl w-full bg-zinc-950 border-2 border-zinc-700 rounded-lg overflow-hidden shadow-2xl flex flex-col font-mono">' +
      '<div class="flex items-center justify-between px-4 py-3 border-b border-zinc-800 bg-zinc-900 text-white text-xs">' +
      '<div class="flex items-center gap-2">' +
      '<span class="px-2 py-0.5 bg-white text-zinc-950 font-bold rounded text-[10px]">' + esc(p.tag) + '</span>' +
      '<span class="text-zinc-300">' + esc(p.checkpoint) + '</span>' +
      '</div>' +
      '<button type="button" data-action="close-personal-modal" class="p-1 border border-zinc-700 hover:border-white rounded text-zinc-400 hover:text-white cursor-pointer transition-colors">' +
      icon('x', 'w-4 h-4') +
      '</button></div>' +
      '<div class="relative aspect-[16/10] sm:aspect-[16/9] max-h-[60vh] bg-zinc-900 flex items-center justify-center overflow-hidden border-b border-zinc-800 p-6 select-none">' +
      '<svg class="absolute inset-0 w-full h-full pointer-events-none text-zinc-800" xmlns="http://www.w3.org/2000/svg">' +
      '<line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" stroke-width="1" stroke-dasharray="6 6" />' +
      '<line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" stroke-width="1" stroke-dasharray="6 6" />' +
      '<circle cx="50%" cy="50%" r="80" stroke="currentColor" stroke-width="1" fill="none" stroke-dasharray="4 4" />' +
      '<line x1="50%" y1="20%" x2="50%" y2="80%" stroke="currentColor" stroke-width="0.75" stroke-dasharray="2 4" />' +
      '<line x1="20%" y1="50%" x2="80%" y2="50%" stroke="currentColor" stroke-width="0.75" stroke-dasharray="2 4" />' +
      '</svg>' +
      '<div class="absolute top-5 left-5 w-6 h-6 border-t-2 border-l-2 border-zinc-600"></div>' +
      '<div class="absolute top-5 right-5 w-6 h-6 border-t-2 border-r-2 border-zinc-600"></div>' +
      '<div class="absolute bottom-5 left-5 w-6 h-6 border-b-2 border-l-2 border-zinc-600"></div>' +
      '<div class="absolute bottom-5 right-5 w-6 h-6 border-b-2 border-r-2 border-zinc-600"></div>' +
      '<div class="relative z-10 text-center text-zinc-300 space-y-2 max-w-md">' +
      '<div class="w-14 h-14 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center mx-auto text-zinc-400">' +
      icon('camera', 'w-7 h-7') +
      '</div>' +
      '<div class="text-sm font-bold tracking-wider text-white uppercase">' + esc(p.tag) + ' // ' + esc(p.checkpoint) + '</div>' +
      '<div class="text-xs text-zinc-400">KÍCH THƯỚC: 4000 x 2666 PX (3:2) • DUNG LƯỢNG: ' + esc(p.fileSize) + '</div>' +
      '<div class="text-[11px] text-zinc-500">EXIF: ' + esc(p.exifInfo || '70-200mm f/2.8 // 1/2000s // ISO 200') + '</div>' +
      '<div class="inline-block mt-2 px-3 py-1 bg-zinc-800 text-zinc-300 border border-zinc-700 rounded text-[10px] font-bold">[KHUNG HÌNH WIREFRAME // BẢN GỐC SẼ ĐƯỢC CHÈN WATERMARK KHI TẢI VỀ]</div>' +
      '</div></div>' +
      '<div class="p-4 bg-zinc-950 border-t border-zinc-800 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">' +
      '<div>' +
      '<h4 class="text-sm font-bold text-white">' + esc(p.checkpoint) + '</h4>' +
      '<div class="text-zinc-400 mt-0.5">Thời gian ghi nhận: ' + esc(p.time) + ' • Độ khớp: ' + esc(p.matchScore || 99) + '%</div>' +
      '</div>' +
      '<div class="flex items-center gap-2">' +
      '<button type="button" data-action="dl-personal-modal" class="px-4 py-2 bg-white hover:bg-zinc-200 text-zinc-950 font-bold uppercase rounded flex items-center gap-1.5 cursor-pointer transition-colors">' +
      icon('download', 'w-3.5 h-3.5') +
      '<span>TẢI FILE GỐC HD</span>' +
      '</button>' +
      '<button type="button" data-action="close-personal-modal" class="px-3 py-2 border border-zinc-700 hover:border-zinc-400 text-zinc-300 rounded cursor-pointer transition-colors">Đóng</button>' +
      '</div></div></div></div>'
    );
  }

  function renderPersonalResult() {
    var pr = state.personalResult;
    if (!pr) return '';

    var zipBanner = state.downloadAllSuccess
      ? '<div class="p-3 bg-zinc-100 border border-zinc-400 text-zinc-900 rounded text-xs font-mono flex items-center justify-between flex-wrap gap-2">' +
        '<span class="flex items-center gap-1.5 font-bold">' +
        icon('check-circle', 'w-4 h-4 text-zinc-900') +
        'Mô phỏng nén và tạo gói tải về (' + pr.photos.length + ' ảnh gốc HD kèm watermark chính thức)...' +
        '</span>' +
        '<span class="text-[11px] text-zinc-600">Dung lượng: ~42.5 MB</span></div>'
      : '';

    var gridHtml = pr.photos
      .map(function (photo, idx) {
        return (
          '<div data-personal-idx="' + idx + '" class="group border border-zinc-300 hover:border-zinc-950 bg-white rounded overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col">' +
          '<div class="relative aspect-[4/3] bg-zinc-100 border-b border-zinc-300 overflow-hidden flex items-center justify-center">' +
          VM.components.wireframePlaceholder({
            className: 'w-full h-full border-0',
            showDiagonal: true,
            iconHtml: icon('camera', 'w-8 h-8 text-zinc-400 group-hover:text-zinc-700 transition-colors'),
            label: photo.tag,
            sublabel: 'FRAME #' + photo.id.toUpperCase(),
          }) +
          '<div class="absolute top-2 left-2 bg-white/95 text-zinc-900 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border border-zinc-300 shadow-xs flex items-center gap-1"><span>' + esc(photo.tag) + '</span></div>' +
          (photo.matchScore
            ? '<div class="absolute top-2 right-2 bg-zinc-900 text-white text-[9px] font-mono px-1.5 py-0.5 rounded shadow-xs">' + photo.matchScore + '% KHỚP</div>'
            : '') +
          '<div class="absolute bottom-2 left-2 bg-zinc-900/90 text-white text-[9px] font-mono px-1.5 py-0.5 rounded flex items-center gap-1">' +
          icon('clock', 'w-2.5 h-2.5 text-zinc-300') +
          '<span>' + esc(photo.time) + '</span></div>' +
          '<div class="absolute bottom-2 right-2 bg-white/95 text-zinc-600 text-[9px] font-mono px-1.5 py-0.5 rounded border border-zinc-300">4000x2666 PX</div>' +
          '<div class="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">' +
          '<div class="px-2.5 py-1 bg-white text-zinc-950 rounded text-[11px] font-mono font-bold shadow-md flex items-center gap-1.5 border border-zinc-400">' +
          icon('maximize-2', 'w-3 h-3') +
          '<span>Xem chi tiết</span></div></div></div>' +
          '<div class="p-3 flex flex-col justify-between flex-1 bg-white">' +
          '<div>' +
          '<div class="text-xs font-bold text-zinc-900 line-clamp-1 group-hover:text-zinc-600 font-mono">' + esc(photo.checkpoint) + '</div>' +
          '<div class="text-[10px] text-zinc-500 font-mono mt-0.5">' + esc(photo.exifInfo || 'Sony A7IV // 70-200mm') + ' • ' + esc(photo.fileSize) + '</div>' +
          '</div>' +
          '<div class="flex items-center justify-between mt-3 pt-2 border-t border-zinc-100">' +
          '<button type="button" data-personal-idx="' + idx + '" class="text-[11px] font-mono text-zinc-700 hover:text-black font-semibold flex items-center gap-1 cursor-pointer">' +
          icon('eye', 'w-3 h-3') +
          '<span>Xem thông số</span></button>' +
          '<button type="button" data-dl-photo-idx="' + idx + '" class="p-1 border border-zinc-300 hover:border-zinc-800 rounded text-zinc-700 hover:text-black cursor-pointer" title="Tải ảnh này về máy">' +
          icon('download', 'w-3.5 h-3.5') +
          '</button></div></div></div>'
        );
      })
      .join('');

    return (
      '<div class="border border-zinc-900 bg-white rounded-lg p-5 sm:p-6 shadow-sm space-y-5 vm-fade-in">' +
      '<div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-200 pb-4">' +
      '<div class="flex items-start gap-3.5">' +
      '<div class="w-12 h-12 rounded bg-zinc-100 border border-zinc-300 text-zinc-900 flex items-center justify-center font-mono font-black text-lg shrink-0">' +
      icon('user', 'w-6 h-6') +
      '</div>' +
      '<div>' +
      '<div class="flex items-center gap-2 flex-wrap">' +
      '<span class="text-base sm:text-lg font-black font-mono text-zinc-950 uppercase tracking-tight">' + esc(pr.runnerName) + '</span>' +
      '<span class="px-2 py-0.5 bg-zinc-900 text-white rounded text-xs font-mono font-bold">BIB #' + esc(pr.bib) + '</span>' +
      '<span class="px-2 py-0.5 bg-zinc-100 text-zinc-800 border border-zinc-300 rounded text-xs font-mono font-bold flex items-center gap-1">' +
      icon('check-circle', 'w-3 h-3 text-zinc-700') +
      'Độ khớp AI: 99%</span></div>' +
      '<div class="text-xs font-mono text-zinc-500 mt-1 flex items-center gap-3 flex-wrap">' +
      '<span>Cự ly: <strong>' + esc(pr.distance) + '</strong></span><span>•</span>' +
      '<span>Thành tích về đích: <strong>' + esc(pr.finishTime) + '</strong></span><span>•</span>' +
      '<span>Pace: <strong>' + esc(pr.pace) + '</strong></span>' +
      '</div></div></div>' +
      '<div class="flex items-center gap-2 shrink-0">' +
      '<button type="button" data-action="dl-all-zip" class="px-4 py-2.5 bg-zinc-950 hover:bg-zinc-800 text-white rounded font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-colors shadow-xs">' +
      icon('download', 'w-4 h-4') +
      '<span>TẢI TẤT CẢ KHUNG HÌNH (ZIP)</span></button>' +
      '<button type="button" data-action="reset-photo-search" class="p-2.5 border border-zinc-300 hover:border-zinc-950 text-zinc-600 hover:text-black rounded font-mono text-xs transition-colors cursor-pointer" title="Tìm kiếm vận động viên khác">' +
      icon('rotate-ccw', 'w-4 h-4') +
      '</button></div></div>' +
      zipBanner +
      '<div class="flex items-center justify-between text-xs font-mono text-zinc-600">' +
      '<span>Tìm thấy <strong class="text-zinc-900">' + pr.photos.length + '</strong> khung hình của VĐV trên đường đua (Dạng Wireframe):</span>' +
      '<span class="text-zinc-500 hidden sm:inline">Độ phân giải chuẩn: 4000x2666 PX (3:2)</span></div>' +
      '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">' + gridHtml + '</div>' +
      '</div>'
    );
  }

  function renderAlbums() {
    var displayed = state.showAllAlbums ? state.albums : state.albums.slice(0, 8);
    var cards = displayed
      .map(function (photo, index) {
        return (
          '<div data-album-id="' + esc(photo.id) + '" class="group border border-zinc-200 bg-white rounded overflow-hidden hover:border-zinc-800 transition-all cursor-pointer flex flex-col">' +
          '<div class="relative aspect-[4/3] bg-zinc-50 border-b border-zinc-200 overflow-hidden flex items-center justify-center">' +
          VM.components.wireframePlaceholder({
            className: 'w-full h-full border-0',
            showDiagonal: true,
            iconHtml: icon('folder', 'w-7 h-7 text-zinc-400 group-hover:text-zinc-700 transition-colors'),
            label: photo.folderCode || 'FOLDER #' + (index + 1),
            sublabel: photo.tag,
          }) +
          '<div class="absolute top-2 left-2 bg-white/95 text-zinc-800 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border border-zinc-200 shadow-xs flex items-center gap-1">' +
          icon('folder-open', 'w-2.5 h-2.5 text-zinc-500') +
          '<span>ALBUM</span></div>' +
          '<div class="absolute bottom-2 right-2 bg-zinc-900/90 text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded flex items-center gap-1 border border-zinc-700 shadow-xs">' +
          icon('camera', 'w-3 h-3 text-zinc-300') +
          '<span>' + Number(photo.photoCount || 1200).toLocaleString('vi-VN') + ' ảnh</span>' +
          '</div></div>' +
          '<div class="p-2.5 bg-white flex flex-col justify-between flex-1">' +
          '<div>' +
          '<div class="text-xs font-bold text-zinc-900 truncate group-hover:text-zinc-600 font-mono">' + esc(photo.title) + '</div>' +
          '<div class="text-[10px] text-zinc-500 font-mono mt-0.5 truncate">' + esc(photo.location) + '</div>' +
          '</div>' +
          '<div class="flex items-center justify-between mt-2 pt-1.5 border-t border-zinc-100 text-[10px] text-zinc-500 font-mono">' +
          '<span class="bg-zinc-100 px-1.5 py-[1px] rounded border border-zinc-200">' + esc(photo.category) + '</span>' +
          '<span class="font-bold text-zinc-700">' + esc(photo.distance) + '</span>' +
          '</div></div></div>'
        );
      })
      .join('');

    var remaining = Math.max(0, state.albums.length - displayed.length);

    return (
      '<div class="pt-4 border-t border-zinc-200 space-y-4">' +
      '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">' +
      '<div>' +
      '<div class="flex items-center gap-2">' +
      icon('folder-open', 'w-4 h-4 text-zinc-700') +
      '<h3 class="text-sm font-bold uppercase tracking-wider text-zinc-800 font-mono">ALBUM TỔNG HỢP THEO CHẶNG &amp; KHU VỰC (THAM KHẢO)</h3>' +
      '</div>' +
      '<p class="text-[11px] text-zinc-500 mt-0.5">Kho ảnh lưu trữ chung dành cho khán giả và người thân muốn duyệt xem toàn bộ không khí giải đấu</p>' +
      '</div>' +
      '<div class="text-xs font-mono text-zinc-500">Tổng số: <strong class="text-zinc-900">' + state.albums.length + '</strong> folder album</div>' +
      '</div>' +
      '<div class="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4">' + cards + '</div>' +
      '<div class="text-center pt-2">' +
      '<button type="button" data-action="toggle-albums" class="px-5 py-2 border border-zinc-300 hover:border-zinc-800 bg-zinc-50 hover:bg-zinc-100 rounded text-xs font-mono font-semibold uppercase tracking-wider text-zinc-700 transition-colors cursor-pointer">' +
      (state.showAllAlbums
        ? 'Thu gọn danh sách album'
        : 'Xem thêm album khác (' + remaining + ' folder)') +
      '</button></div></div>'
    );
  }

  function renderHtml() {
    var tabBibActive = state.searchType === 'bib';
    var searchTabBody = tabBibActive
      ? '<div class="space-y-3">' +
        '<form data-form="photo-bib" class="flex flex-col sm:flex-row items-stretch gap-2.5">' +
        '<div class="relative flex-1">' +
        '<input type="text" data-input="photo-query" value="' + esc(state.searchQuery) + '" placeholder="Nhập số BIB (ví dụ: 42001, 21088, 98888) hoặc Họ tên đăng ký..." class="w-full px-4 py-3 border-2 border-zinc-400 focus:border-zinc-950 rounded text-sm text-zinc-900 placeholder:text-zinc-400 outline-none bg-white font-mono shadow-xs transition-colors" />' +
        (state.searchQuery
          ? '<button type="button" data-action="clear-photo-query" class="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-zinc-400 hover:text-zinc-700 px-1 py-0.5 rounded cursor-pointer">Xóa</button>'
          : '') +
        '</div>' +
        '<button type="submit" class="px-6 py-3 bg-zinc-950 hover:bg-zinc-800 text-white font-mono text-xs font-bold uppercase tracking-wider rounded transition-colors cursor-pointer flex items-center justify-center gap-2 shrink-0 shadow-sm">' +
        icon('search', 'w-4 h-4') +
        '<span>TÌM ẢNH NGAY</span></button></form>' +
        '<div class="flex flex-wrap items-center gap-2 pt-1 text-xs font-mono text-zinc-600">' +
        '<span class="text-[11px] text-zinc-500 font-semibold">Gợi ý thử nhanh:</span>' +
        '<button type="button" data-photo-chip="42001" class="px-2.5 py-1 bg-white hover:bg-zinc-100 border border-zinc-300 rounded text-[11px] text-zinc-800 transition-colors cursor-pointer">BIB 42001 (Bùi Minh Đức)</button>' +
        '<button type="button" data-photo-chip="42101" class="px-2.5 py-1 bg-white hover:bg-zinc-100 border border-zinc-300 rounded text-[11px] text-zinc-800 transition-colors cursor-pointer">BIB 42101 (Phạm Thu Hà)</button>' +
        '<button type="button" data-photo-chip="98888" class="px-2.5 py-1 bg-white hover:bg-zinc-100 border border-zinc-300 rounded text-[11px] text-zinc-800 transition-colors cursor-pointer">BIB 98888 (Nguyễn Minh Khôi)</button>' +
        '</div></div>'
      : '<div class="space-y-4">' +
        '<input type="file" data-input="face-file" accept="image/*" class="hidden" />' +
        '<div data-action="pick-face-file" class="border-2 border-dashed border-zinc-400 hover:border-zinc-800 bg-white p-6 sm:p-8 rounded-lg text-center cursor-pointer transition-all hover:bg-zinc-50/50 group relative overflow-hidden">' +
        '<div class="w-12 h-12 rounded-full bg-zinc-100 group-hover:bg-zinc-200 border border-zinc-300 flex items-center justify-center mx-auto mb-3 transition-colors">' +
        icon('upload', 'w-5 h-5 text-zinc-800') +
        '</div>' +
        '<div class="text-sm font-bold text-zinc-900 font-mono">BẤM HOẶC KÉO THẢ ẢNH CHÂN DUNG / SELFIE VÀO ĐÂY</div>' +
        '<p class="text-xs text-zinc-500 max-w-md mx-auto mt-1 leading-relaxed">Tải ảnh selfie rõ khuôn mặt để AI quét và trích xuất tất cả các góc máy chụp được bạn trên đường chạy Nha Trang</p>' +
        '<div class="mt-3 inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900 text-white rounded text-xs font-mono font-medium">' +
        icon('camera', 'w-3.5 h-3.5') +
        '<span>Chọn ảnh từ thiết bị</span></div></div>' +
        '<div class="flex flex-wrap items-center justify-between gap-2 p-3 bg-white border border-zinc-300 rounded text-xs font-mono">' +
        '<span class="text-zinc-600">Hoặc thử nhanh mô phỏng quét AI:</span>' +
        '<div class="flex items-center gap-2">' +
        '<button type="button" data-ai-scan="male" class="px-3 py-1 bg-zinc-100 hover:bg-zinc-900 hover:text-white border border-zinc-300 rounded text-zinc-800 font-medium transition-colors cursor-pointer">Mô phỏng Runner Nam (42K)</button>' +
        '<button type="button" data-ai-scan="female" class="px-3 py-1 bg-zinc-100 hover:bg-zinc-900 hover:text-white border border-zinc-300 rounded text-zinc-800 font-medium transition-colors cursor-pointer">Mô phỏng Runner Nữ (21K)</button>' +
        '</div></div>' +
        (state.isScanning
          ? '<div class="p-4 bg-zinc-950 text-white rounded-lg border border-zinc-800 space-y-2 font-mono text-xs vm-fade-in">' +
            '<div class="flex items-center justify-between">' +
            '<span class="flex items-center gap-2 font-bold text-zinc-200">' +
            icon('zap', 'w-4 h-4 text-amber-400 animate-bounce') +
            'AI ĐANG ĐỐI SOÁT VECTOR KHUÔN MẶT TRÊN 250.000+ KHUNG HÌNH WIREFRAME...</span>' +
            '<span data-scan-pct>' + state.scanProgress + '%</span></div>' +
            '<div class="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">' +
            '<div data-scan-bar class="h-full bg-zinc-200 transition-all duration-200 w-0"></div>' +
            '</div></div>'
          : '') +
        '</div>';

    return (
      '<section id="photos" class="w-full bg-white border-b border-zinc-300 py-8 px-4 lg:px-8 scroll-mt-24">' +
      '<div class="max-w-7xl mx-auto space-y-7">' +
      '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-200 pb-3">' +
      '<div>' +
      '<div class="flex items-center gap-2">' +
      icon('camera', 'w-5 h-5 text-zinc-900') +
      '<h2 class="text-xl sm:text-2xl font-black uppercase tracking-tight text-zinc-900 font-mono">TÌM KIẾM ẢNH ĐƯỜNG ĐUA // AI &amp; SỐ BIB</h2>' +
      '</div>' +
      '<p class="text-xs text-zinc-600 mt-0.5">Hệ thống nhận diện thông minh tự động tìm kiếm toàn bộ khoảnh khắc cá nhân của bạn qua số BIB hoặc khuôn mặt</p>' +
      '</div>' +
      '<div class="text-xs font-mono text-zinc-500">MÙA GIẢI 2026 // NHA TRANG</div>' +
      '</div>' +
      '<div class="border-2 border-zinc-900 bg-zinc-50 p-4 sm:p-6 rounded-lg shadow-sm">' +
      '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 pb-4 mb-4">' +
      '<div>' +
      '<div class="text-xs font-mono font-bold uppercase tracking-wider text-zinc-900 flex items-center gap-1.5">' +
      icon('sparkles', 'w-3.5 h-3.5 text-zinc-900') +
      '<span>CHỌN PHƯƠNG THỨC TÌM ẢNH CỦA BẠN</span></div>' +
      '<p class="text-[11px] text-zinc-500 mt-0.5">Được đồng bộ tự động từ hơn 250.000+ tấm ảnh độ phân giải cao tại tất cả checkpoint</p>' +
      '</div>' +
      '<div class="inline-flex items-center bg-zinc-200 p-1 rounded-md border border-zinc-300 font-mono text-xs self-start sm:self-auto">' +
      '<button type="button" data-photo-tab="bib" class="px-3 py-1.5 rounded transition-all cursor-pointer flex items-center gap-1.5 ' +
      (tabBibActive ? 'bg-zinc-900 text-white font-bold shadow-xs' : 'text-zinc-700 hover:text-zinc-950') +
      '">' + icon('search', 'w-3.5 h-3.5') + '<span>Theo BIB / Họ tên</span></button>' +
      '<button type="button" data-photo-tab="face" class="px-3 py-1.5 rounded transition-all cursor-pointer flex items-center gap-1.5 ' +
      (!tabBibActive ? 'bg-zinc-900 text-white font-bold shadow-xs' : 'text-zinc-700 hover:text-zinc-950') +
      '">' + icon('camera', 'w-3.5 h-3.5') + '<span>Quét khuôn mặt (AI)</span></button>' +
      '</div></div>' +
      searchTabBody +
      '</div>' +
      renderPersonalResult() +
      renderAlbums() +
      '</div>' +
      renderPersonalModal() +
      '</section>'
    );
  }

  function rerender() {
    if (!currentSelector) return;
    var $root = $(currentSelector);
    if (!$root.length) return;
    $root.html(renderHtml());
    if (state.isScanning) {
      $root.find('[data-scan-bar]').css('width', state.scanProgress + '%');
    }
    bindEvents($root);
  }

  function searchByBib(rawTerm) {
    var term = String(rawTerm !== undefined ? rawTerm : state.searchQuery).trim();
    if (!term) return;
    state.searchQuery = term;
    var lowerTerm = term.toLowerCase();

    VM.services.api.runners.search(term).then(function (res) {
      var matchedRunner = res.success && res.data ? res.data : null;
      var isFemale =
        (matchedRunner && matchedRunner.gender === 'F') ||
        lowerTerm.indexOf('hà') !== -1 ||
        lowerTerm.indexOf('nữ') !== -1 ||
        lowerTerm.indexOf('mai') !== -1;

      state.personalResult = {
        runnerName: matchedRunner
          ? matchedRunner.name
          : /^\d+$/.test(term)
          ? 'Vận động viên BIB ' + term
          : term,
        bib: matchedRunner ? matchedRunner.bib : /^\d+$/.test(term) ? term : '42001',
        distance: matchedRunner ? matchedRunner.distance + ' Marathon' : '42KM Full Marathon',
        finishTime: matchedRunner ? matchedRunner.finishTime : '03:45:20',
        pace: matchedRunner ? matchedRunner.pace : '05:20 /km',
        searchMethod: 'bib',
        photos: isFemale ? VM.data.SAMPLE_FEMALE_PHOTOS : VM.data.SAMPLE_MALE_PHOTOS,
      };
      rerender();
    });
  }

  function triggerFaceScan(gender) {
    clearScanTimer();
    state.isScanning = true;
    state.scanProgress = 0;
    rerender();

    scanTimer = setInterval(function () {
      state.scanProgress += 25;
      if (state.scanProgress >= 100) {
        clearScanTimer();
        state.isScanning = false;
        state.scanProgress = 100;
        state.personalResult = {
          runnerName: gender === 'female' ? 'Phạm Thu Hà' : 'Bùi Minh Đức',
          bib: gender === 'female' ? '42101' : '42001',
          distance: gender === 'female' ? '21KM Half Marathon' : '42KM Full Marathon',
          finishTime: gender === 'female' ? '01:52:10' : '03:00:00',
          pace: gender === 'female' ? '05:18 /km' : '04:16 /km',
          searchMethod: 'face',
          photos: gender === 'female' ? VM.data.SAMPLE_FEMALE_PHOTOS : VM.data.SAMPLE_MALE_PHOTOS,
        };
        rerender();
      } else if (currentSelector) {
        var $root = $(currentSelector);
        $root.find('[data-scan-pct]').text(state.scanProgress + '%');
        $root.find('[data-scan-bar]').css('width', state.scanProgress + '%');
      }
    }, 150);
  }

  function bindEvents($root) {
    $root.off('.vmPhotos');

    $root.on('click.vmPhotos', '[data-photo-tab]', function () {
      state.searchType = String($(this).data('photo-tab'));
      if (state.searchType === 'bib') {
        clearScanTimer();
        state.isScanning = false;
      }
      rerender();
    });

    $root.on('input.vmPhotos', '[data-input="photo-query"]', function () {
      state.searchQuery = String($(this).val() || '');
    });

    $root.on('click.vmPhotos', '[data-action="clear-photo-query"]', function () {
      state.searchQuery = '';
      rerender();
    });

    $root.on('submit.vmPhotos', 'form[data-form="photo-bib"]', function (e) {
      e.preventDefault();
      var val = $root.find('[data-input="photo-query"]').val();
      searchByBib(val);
    });

    $root.on('click.vmPhotos', '[data-photo-chip]', function () {
      var bib = String($(this).data('photo-chip'));
      searchByBib(bib);
    });

    $root.on('click.vmPhotos', '[data-action="pick-face-file"]', function () {
      var input = $root.find('[data-input="face-file"]')[0];
      if (input) input.click();
    });

    $root.on('change.vmPhotos', '[data-input="face-file"]', function () {
      if (this.files && this.files[0]) {
        triggerFaceScan('male');
      }
    });

    $root.on('click.vmPhotos', '[data-ai-scan]', function () {
      triggerFaceScan(String($(this).data('ai-scan')));
    });

    $root.on('click.vmPhotos', '[data-action="dl-all-zip"]', function () {
      state.downloadAllSuccess = true;
      rerender();
      if (VM.components.toast) {
        VM.components.toast.show('Đang nén và tạo gói tải về ZIP ảnh HD!');
      }
      setTimeout(function () {
        state.downloadAllSuccess = false;
        rerender();
      }, 3500);
    });

    $root.on('click.vmPhotos', '[data-action="reset-photo-search"]', function () {
      state.personalResult = null;
      state.searchQuery = '';
      rerender();
    });

    $root.on('click.vmPhotos', '[data-dl-photo-idx]', function (e) {
      e.stopPropagation();
      var idx = Number($(this).data('dl-photo-idx'));
      var photo = state.personalResult && state.personalResult.photos[idx];
      if (photo && VM.components.toast) {
        VM.components.toast.show('Tải ảnh gốc HD: ' + photo.checkpoint + ' (' + photo.fileSize + ')');
      }
    });

    $root.on('click.vmPhotos', '[data-personal-idx]', function () {
      var idx = Number($(this).data('personal-idx'));
      var photo = state.personalResult && state.personalResult.photos[idx];
      if (photo) {
        state.selectedPersonalPhoto = photo;
        rerender();
      }
    });

    $root.on('click.vmPhotos', '[data-action="close-personal-modal"]', function () {
      state.selectedPersonalPhoto = null;
      rerender();
    });

    $root.on('click.vmPhotos', '[data-personal-dialog]', function (e) {
      e.stopPropagation();
    });

    $root.on('click.vmPhotos', '[data-action="dl-personal-modal"]', function () {
      if (state.selectedPersonalPhoto && VM.components.toast) {
        VM.components.toast.show('Đang tải file gốc HD: ' + state.selectedPersonalPhoto.checkpoint);
      }
    });

    $root.on('click.vmPhotos', '[data-album-id]', function () {
      var id = String($(this).data('album-id'));
      var album = state.albums.find(function (a) { return a.id === id; });
      if (album && VM.modals.photo) {
        VM.modals.photo.open(album);
      }
    });

    $root.on('click.vmPhotos', '[data-action="toggle-albums"]', function () {
      state.showAllAlbums = !state.showAllAlbums;
      rerender();
    });
  }

  VM.components.photoGallery = {
    render: function (selector) {
      currentSelector = selector;
      var $root = $(selector);
      if (!$root.length) return;
      $root.html(renderHtml());
      bindEvents($root);

      VM.services.api.photos.getAll().then(function (res) {
        if (res.success) {
          state.albums = res.data;
          state.isLoadingAlbums = false;
          rerender();
        }
      });
    },
    destroy: function () {
      clearScanTimer();
    },
  };
})(window, jQuery);
