(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;

  var scanTimer = null;
  var currentSelector = null;

  var GALLERY_IMAGES = [
    'assets/images/hero-start-night.jpg',
    'assets/images/ds-hero-marathon.jpg',
    'assets/images/hero-finish-medal.jpg',
    'assets/images/hero-expo-festival.jpg',
    'assets/images/news-coastal-bridge.jpg',
    'assets/images/news-finisher-medal.jpg',
    'assets/images/news-postrace-social.jpg',
    'assets/images/ds-card-racekit.jpg',
  ];

  function getPhotoUrl(idx) {
    return GALLERY_IMAGES[Math.abs(Number(idx) || 0) % GALLERY_IMAGES.length];
  }

  var state = {
    searchType: 'bib',
    searchQuery: '',
    isScanning: false,
    scanProgress: 0,
    personalResult: null,
    selectedPersonalPhoto: null,
    selectedPersonalIndex: 0,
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
    var imgUrl = getPhotoUrl(state.selectedPersonalIndex);
    return (
      '<div data-action="close-personal-modal" class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0B192C]/90 backdrop-blur-sm">' +
        '<div data-personal-dialog="true" class="relative max-w-3xl w-full bg-vm-navy rounded-vm-lg overflow-hidden shadow-vm-raised flex flex-col">' +
          '<div class="flex items-center justify-between px-4 py-3 bg-vm-navy-soft text-white text-xs font-sans">' +
            '<div class="flex items-center gap-2">' +
              '<span class="px-2 py-0.5 bg-vm-brand text-white font-semibold rounded-vm-sm text-[10px]">' + esc(p.tag) + '</span>' +
              '<span class="text-slate-200">' + esc(p.checkpoint) + '</span>' +
            '</div>' +
            '<button type="button" data-action="close-personal-modal" class="p-1.5 bg-vm-navy hover:bg-vm-navy-border rounded-vm-sm text-slate-300 hover:text-white cursor-pointer transition-colors" aria-label="Đóng">' +
              icon('x', 'w-4 h-4') +
            '</button>' +
          '</div>' +
          '<div class="relative aspect-[3/2] max-h-[62vh] bg-[#081220] flex items-center justify-center overflow-hidden">' +
            '<img src="' + esc(imgUrl) + '" alt="' + esc(p.checkpoint) + '" referrerpolicy="no-referrer" class="w-full h-full object-cover" />' +
          '</div>' +
          '<div class="p-4 sm:p-5 bg-vm-navy text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-sans">' +
            '<div>' +
              '<h4 class="text-sm font-bold text-white">' + esc(p.checkpoint) + '</h4>' +
              '<div class="text-slate-300 mt-0.5 font-mono text-[11px] vm-tabular">Ghi nhận lúc ' + esc(p.time) + ' · Độ khớp ' + esc(p.matchScore || 99) + '%</div>' +
            '</div>' +
            '<div class="flex items-center gap-2">' +
              '<button type="button" data-action="dl-personal-modal" class="px-4 py-2 bg-vm-brand hover:bg-vm-brand-hover text-white font-semibold rounded-vm-md flex items-center gap-1.5 cursor-pointer transition-colors">' +
                icon('download', 'w-3.5 h-3.5') +
                '<span>Tải ảnh gốc HD</span>' +
              '</button>' +
              '<button type="button" data-action="close-personal-modal" class="px-3.5 py-2 bg-vm-navy-soft hover:bg-vm-navy-border text-slate-200 rounded-vm-md cursor-pointer transition-colors">Đóng</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderPersonalResult() {
    var pr = state.personalResult;
    if (!pr) return '';

    var zipBanner = state.downloadAllSuccess
      ? '<div class="p-3 bg-vm-success-soft text-vm-success rounded-vm-md text-xs font-sans flex items-center justify-between flex-wrap gap-2">' +
          '<span class="flex items-center gap-1.5 font-semibold">' +
            icon('check-circle', 'w-4 h-4') +
            'Đang nén và tạo gói tải về (' + pr.photos.length + ' ảnh gốc HD kèm watermark chính thức)...' +
          '</span>' +
          '<span class="font-mono text-[11px] vm-tabular">~42.5 MB</span>' +
        '</div>'
      : '';

    var gridHtml = pr.photos
      .map(function (photo, idx) {
        var imgUrl = getPhotoUrl(idx + (pr.searchMethod === 'face' ? 1 : 0));
        return (
          '<div data-personal-idx="' + idx + '" class="group bg-vm-surface hover:bg-white rounded-vm-md overflow-hidden transition-colors cursor-pointer flex flex-col">' +
            '<div class="relative aspect-[4/3] bg-vm-navy overflow-hidden">' +
              '<img src="' + esc(imgUrl) + '" alt="' + esc(photo.checkpoint) + '" referrerpolicy="no-referrer" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />' +
              '<div class="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"></div>' +
              '<div class="absolute top-2 left-2 bg-white/95 text-vm-navy text-[10px] font-sans font-semibold px-2 py-0.5 rounded-vm-sm">' + esc(photo.tag) + '</div>' +
              (photo.matchScore
                ? '<div class="absolute top-2 right-2 bg-vm-brand text-white text-[10px] font-mono font-bold vm-tabular px-1.5 py-0.5 rounded-vm-sm">' + photo.matchScore + '%</div>'
                : '') +
              '<div class="absolute bottom-2 left-2 bg-vm-navy/85 text-white text-[10px] font-mono vm-tabular px-1.5 py-0.5 rounded-vm-sm flex items-center gap-1">' +
                icon('clock', 'w-2.5 h-2.5 text-slate-300') +
                '<span>' + esc(photo.time) + '</span>' +
              '</div>' +
              '<div class="absolute inset-0 bg-vm-navy/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">' +
                '<div class="px-3 py-1.5 bg-white text-vm-navy rounded-vm-sm text-[11px] font-sans font-semibold flex items-center gap-1.5">' +
                  icon('maximize-2', 'w-3.5 h-3.5') +
                  '<span>Xem ảnh lớn</span>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="p-3.5 flex flex-col justify-between flex-1">' +
              '<div>' +
                '<div class="text-xs font-sans font-bold text-vm-navy line-clamp-1 group-hover:text-vm-brand transition-colors">' + esc(photo.checkpoint) + '</div>' +
                '<div class="text-[11px] text-vm-ink-subtle font-sans mt-0.5">Ảnh HD · ' + esc(photo.fileSize) + '</div>' +
              '</div>' +
              '<div class="flex items-center justify-between mt-3">' +
                '<button type="button" data-personal-idx="' + idx + '" class="text-[11px] font-sans text-vm-ink-secondary hover:text-vm-brand font-semibold flex items-center gap-1 cursor-pointer">' +
                  icon('eye', 'w-3.5 h-3.5') +
                  '<span>Xem chi tiết</span>' +
                '</button>' +
                '<button type="button" data-dl-photo-idx="' + idx + '" class="p-1.5 bg-vm-subtle hover:bg-vm-navy rounded-vm-sm text-vm-ink-secondary hover:text-white cursor-pointer transition-colors" title="Tải ảnh này về máy">' +
                  icon('download', 'w-3.5 h-3.5') +
                '</button>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      })
      .join('');

    return (
      '<div class="bg-vm-subtle rounded-vm-lg p-6 sm:p-7 space-y-6 vm-fade-in">' +
        '<div class="flex flex-col md:flex-row md:items-center justify-between gap-4">' +
          '<div class="flex items-start gap-3.5">' +
            '<div class="w-12 h-12 rounded-vm-md bg-vm-navy text-white flex items-center justify-center shrink-0">' +
              icon('user', 'w-6 h-6') +
            '</div>' +
            '<div>' +
              '<div class="flex items-center gap-2 flex-wrap">' +
                '<span class="text-xl font-display font-extrabold text-vm-navy uppercase tracking-tight">' + esc(pr.runnerName) + '</span>' +
                '<span class="px-2 py-0.5 bg-vm-brand-soft text-vm-brand rounded-vm-sm text-xs font-mono font-bold vm-tabular">BIB ' + esc(pr.bib) + '</span>' +
                '<span class="px-2 py-0.5 bg-vm-success-soft text-vm-success rounded-vm-sm text-[11px] font-sans font-semibold flex items-center gap-1">' +
                  icon('check-circle', 'w-3 h-3') +
                  'Độ khớp 99%' +
                '</span>' +
              '</div>' +
              '<div class="text-xs font-sans text-vm-ink-muted mt-1 flex items-center gap-3 flex-wrap">' +
                '<span>Cự ly: <strong class="text-vm-ink">' + esc(pr.distance) + '</strong></span>' +
                '<span class="text-vm-line">·</span>' +
                '<span>Thành tích: <strong class="font-mono vm-tabular text-vm-ink">' + esc(pr.finishTime) + '</strong></span>' +
                '<span class="text-vm-line">·</span>' +
                '<span>Pace: <strong class="font-mono vm-tabular text-vm-ink">' + esc(pr.pace) + '</strong></span>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="flex items-center gap-2 shrink-0">' +
            '<button type="button" data-action="dl-all-zip" class="px-4 py-2.5 bg-vm-brand hover:bg-vm-brand-hover text-white rounded-vm-md font-sans text-xs font-semibold flex items-center gap-2 cursor-pointer transition-colors">' +
              icon('download', 'w-4 h-4') +
              '<span>Tải tất cả ảnh (ZIP)</span>' +
            '</button>' +
            '<button type="button" data-action="reset-photo-search" class="p-2.5 bg-vm-surface hover:bg-vm-navy text-vm-ink-secondary hover:text-white rounded-vm-md transition-colors cursor-pointer" title="Tìm kiếm vận động viên khác">' +
              icon('rotate-ccw', 'w-4 h-4') +
            '</button>' +
          '</div>' +
        '</div>' +
        zipBanner +
        '<div class="flex items-center justify-between text-xs font-sans text-vm-ink-muted">' +
          '<span>Tìm thấy <strong class="text-vm-navy">' + pr.photos.length + '</strong> ảnh cá nhân trên đường chạy</span>' +
          '<span class="hidden sm:inline font-mono text-[11px] text-vm-ink-subtle">Độ phân giải HD 3:2</span>' +
        '</div>' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">' + gridHtml + '</div>' +
      '</div>'
    );
  }

  function renderAlbums() {
    var displayed = state.showAllAlbums ? state.albums : state.albums.slice(0, 8);
    var cards = displayed
      .map(function (photo, index) {
        var imgUrl = getPhotoUrl(index);
        return (
          '<div data-album-id="' + esc(photo.id) + '" class="group bg-vm-subtle hover:bg-vm-muted/70 rounded-vm-md overflow-hidden transition-colors cursor-pointer flex flex-col">' +
            '<div class="relative aspect-[4/3] bg-vm-navy overflow-hidden">' +
              '<img src="' + esc(imgUrl) + '" alt="' + esc(photo.title) + '" referrerpolicy="no-referrer" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />' +
              '<div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>' +
              '<div class="absolute top-2 left-2 bg-white/95 text-vm-navy text-[10px] font-sans font-semibold px-2 py-0.5 rounded-vm-sm">' +
                esc(photo.tag || 'Album') +
              '</div>' +
              '<div class="absolute bottom-2 right-2 bg-vm-navy/85 text-white text-[10px] font-mono font-bold vm-tabular px-2 py-0.5 rounded-vm-sm flex items-center gap-1">' +
                icon('camera', 'w-3 h-3 text-slate-200') +
                '<span>' + Number(photo.photoCount || 1200).toLocaleString('vi-VN') + ' ảnh</span>' +
              '</div>' +
            '</div>' +
            '<div class="p-3.5 flex flex-col justify-between flex-1">' +
              '<div>' +
                '<div class="text-xs font-sans font-bold text-vm-navy truncate group-hover:text-vm-brand transition-colors">' + esc(photo.title) + '</div>' +
                '<div class="text-[11px] text-vm-ink-subtle font-sans mt-0.5 truncate">' + esc(photo.location) + '</div>' +
              '</div>' +
              '<div class="flex items-center justify-between mt-3 text-[10px] font-sans text-vm-ink-muted">' +
                '<span class="font-medium">' + esc(photo.category) + '</span>' +
                '<span class="font-mono font-bold vm-tabular text-vm-navy">' + esc(photo.distance) + '</span>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      })
      .join('');

    var remaining = Math.max(0, state.albums.length - displayed.length);

    return (
      '<div class="pt-4 space-y-5">' +
        '<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">' +
          '<div>' +
            '<div class="flex items-center gap-2">' +
              icon('folder-open', 'w-4 h-4 text-vm-brand') +
              '<h3 class="text-lg font-display font-bold uppercase tracking-wide text-vm-navy">Album tổng hợp theo khu vực</h3>' +
            '</div>' +
            '<p class="text-xs font-sans text-vm-ink-muted mt-0.5">Kho ảnh lưu trữ toàn bộ không khí giải đấu dành cho vận động viên và người thân</p>' +
          '</div>' +
          '<div class="text-xs font-sans text-vm-ink-subtle">Tổng cộng <strong class="text-vm-navy font-mono vm-tabular">' + state.albums.length + '</strong> album</div>' +
        '</div>' +
        '<div class="grid grid-cols-2 md:grid-cols-4 gap-4">' + cards + '</div>' +
        '<div class="text-center pt-2">' +
          '<button type="button" data-action="toggle-albums" class="px-5 py-2.5 bg-vm-muted hover:bg-vm-navy text-vm-navy hover:text-white rounded-vm-md text-xs font-sans font-semibold transition-colors cursor-pointer">' +
            (state.showAllAlbums
              ? 'Thu gọn danh sách album'
              : 'Xem thêm album khác (' + remaining + ')') +
          '</button>' +
        '</div>' +
      '</div>'
    );
  }

  function getViewCtx() {
    var ctx = VM.components.header && typeof VM.components.header.getViewContext === 'function'
      ? VM.components.header.getViewContext()
      : null;
    if (ctx) return ctx;
    return {
      cityId: VM.state.activeCity || 'nhatrang',
      cityName: 'NHA TRANG',
      year: 2026,
      exists: true,
    };
  }

  function renderHtml() {
    var ctx = getViewCtx();
    if (ctx.exists === false) {
      return (
        '<section id="photos" class="w-full bg-vm-surface py-12 px-4 lg:px-8 xl:px-10 scroll-mt-24">' +
          '<div class="w-full max-w-[1840px] mx-auto bg-vm-subtle rounded-vm-lg p-6 text-center text-xs sm:text-sm font-sans text-vm-ink-muted">' +
            'Chưa có thư viện ảnh cho chặng/mùa đã chọn.' +
          '</div>' +
        '</section>'
      );
    }

    var isNtDemo = ctx.cityId === 'nhatrang' && Number(ctx.year) === 2026;
    var tabBibActive = state.searchType === 'bib';
    var searchTabBody = tabBibActive
      ? '<div class="space-y-3">' +
          '<form data-form="photo-bib" class="flex flex-col sm:flex-row items-stretch gap-2.5">' +
            '<div class="relative flex-1">' +
              '<input type="text" data-input="photo-query" value="' + esc(state.searchQuery) + '" placeholder="Nhập số BIB (ví dụ: 42001, 21088, 98888) hoặc Họ tên..." class="w-full px-4 py-3 border border-vm-line focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 rounded-vm-md text-sm text-vm-ink placeholder:text-vm-ink-subtle outline-none bg-vm-surface font-sans transition-all" />' +
              (state.searchQuery
                ? '<button type="button" data-action="clear-photo-query" class="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-sans text-vm-ink-subtle hover:text-vm-navy px-1.5 py-0.5 rounded-vm-sm cursor-pointer">Xóa</button>'
                : '') +
            '</div>' +
            '<button type="submit" class="px-6 py-3 bg-vm-brand hover:bg-vm-brand-hover text-white font-sans text-xs font-semibold rounded-vm-md transition-colors cursor-pointer flex items-center justify-center gap-2 shrink-0 vm-focus">' +
              icon('search', 'w-4 h-4') +
              '<span>Tìm ảnh ngay</span>' +
            '</button>' +
          '</form>' +
          '<div class="flex flex-wrap items-center gap-2 pt-1 text-xs font-sans text-vm-ink-muted">' +
            '<span class="font-medium">Thử nhanh:</span>' +
            '<button type="button" data-photo-chip="42001" class="px-2.5 py-1 bg-vm-surface hover:bg-vm-navy hover:text-white rounded-vm-sm text-[11px] text-vm-ink-secondary transition-colors cursor-pointer">BIB 42001 (Bùi Minh Đức)</button>' +
            '<button type="button" data-photo-chip="42101" class="px-2.5 py-1 bg-vm-surface hover:bg-vm-navy hover:text-white rounded-vm-sm text-[11px] text-vm-ink-secondary transition-colors cursor-pointer">BIB 42101 (Phạm Thu Hà)</button>' +
            '<button type="button" data-photo-chip="98888" class="px-2.5 py-1 bg-vm-surface hover:bg-vm-navy hover:text-white rounded-vm-sm text-[11px] text-vm-ink-secondary transition-colors cursor-pointer">BIB 98888 (Nguyễn Minh Khôi)</button>' +
          '</div>' +
        '</div>'
      : '<div class="space-y-4">' +
          '<input type="file" data-input="face-file" accept="image/*" class="hidden" />' +
          '<div data-action="pick-face-file" class="border-2 border-dashed border-vm-line hover:border-vm-brand bg-vm-surface p-6 sm:p-8 rounded-vm-lg text-center cursor-pointer transition-all hover:bg-vm-brand-soft/30 group relative overflow-hidden">' +
            '<div class="w-12 h-12 rounded-full bg-vm-brand-soft flex items-center justify-center mx-auto mb-3 transition-colors">' +
              icon('upload', 'w-5 h-5 text-vm-brand') +
            '</div>' +
            '<div class="text-sm font-sans font-bold text-vm-navy">Chọn hoặc kéo thả ảnh chân dung rõ khuôn mặt</div>' +
            '<p class="text-xs font-sans text-vm-ink-muted max-w-md mx-auto mt-1 leading-relaxed">Hệ thống nhận diện sẽ trích xuất toàn bộ khoảnh khắc có mặt bạn trên đường chạy ' + esc(ctx.cityName) + '</p>' +
            '<div class="mt-3.5 inline-flex items-center gap-1.5 px-4 py-2 bg-vm-navy text-white rounded-vm-md text-xs font-sans font-semibold">' +
              icon('camera', 'w-3.5 h-3.5') +
              '<span>Chọn ảnh từ thiết bị</span>' +
            '</div>' +
          '</div>' +
          '<div class="flex flex-wrap items-center justify-between gap-2 p-3.5 bg-vm-surface rounded-vm-md text-xs font-sans">' +
            '<span class="text-vm-ink-muted">Hoặc xem thử kết quả quét nhanh:</span>' +
            '<div class="flex items-center gap-2">' +
              '<button type="button" data-ai-scan="male" class="px-3 py-1.5 bg-vm-subtle hover:bg-vm-navy hover:text-white rounded-vm-sm text-vm-navy font-medium transition-colors cursor-pointer">Runner Nam (42K)</button>' +
              '<button type="button" data-ai-scan="female" class="px-3 py-1.5 bg-vm-subtle hover:bg-vm-navy hover:text-white rounded-vm-sm text-vm-navy font-medium transition-colors cursor-pointer">Runner Nữ (21K)</button>' +
            '</div>' +
          '</div>' +
          (state.isScanning
            ? '<div class="p-4 bg-vm-navy text-white rounded-vm-md space-y-2.5 font-sans text-xs vm-fade-in">' +
                '<div class="flex items-center justify-between">' +
                  '<span class="flex items-center gap-2 font-semibold text-slate-100">' +
                    icon('loader-2', 'w-4 h-4 text-rose-400 animate-spin') +
                    'Đang đối soát khuôn mặt trên kho ảnh đường chạy...</span>' +
                  '<span data-scan-pct class="font-mono vm-tabular">' + state.scanProgress + '%</span>' +
                '</div>' +
                '<div class="w-full h-2 bg-vm-navy-soft rounded-full overflow-hidden">' +
                  '<div data-scan-bar class="h-full bg-vm-brand transition-all duration-200 w-0"></div>' +
                '</div>' +
              '</div>'
            : '') +
        '</div>';

    return (
      '<section id="photos" class="w-full bg-vm-surface py-14 lg:py-16 px-4 lg:px-8 xl:px-10 scroll-mt-24">' +
        '<div class="w-full max-w-[1840px] mx-auto space-y-10">' +
          '<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">' +
            '<div>' +
              '<div class="flex items-center gap-2">' +
                icon('camera', 'w-5 h-5 text-vm-brand') +
                '<h2 class="text-2xl sm:text-3xl font-display font-extrabold uppercase tracking-tight text-vm-navy">Thư viện ảnh đường đua</h2>' +
              '</div>' +
              '<p class="text-xs sm:text-sm font-sans text-vm-ink-muted mt-1">Tìm kiếm toàn bộ khoảnh khắc cá nhân qua số BIB hoặc nhận diện khuôn mặt AI</p>' +
            '</div>' +
            '<div class="text-xs font-sans font-medium text-vm-ink-subtle">' + esc(ctx.cityName + ' ' + ctx.year) + (isNtDemo ? '' : ' · Ảnh minh họa') + '</div>' +
          '</div>' +
          (!isNtDemo
            ? '<div class="bg-vm-warning-bg text-vm-warning-text px-4 py-2.5 rounded-vm-md text-xs font-sans flex items-center gap-2">' +
                icon('info', 'w-4 h-4 shrink-0') +
                '<span>Kho ảnh bên dưới là <strong>dữ liệu minh họa (Nha Trang 2026)</strong>. Ảnh chính thức cho <strong>' + esc(ctx.cityName + ' ' + ctx.year) + '</strong> đang cập nhật.</span>' +
              '</div>'
            : '') +
          '<div class="bg-vm-subtle p-6 sm:p-7 rounded-vm-lg">' +
            '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">' +
              '<div>' +
                '<div class="text-sm font-sans font-bold text-vm-navy flex items-center gap-1.5">' +
                  icon('sparkles', 'w-4 h-4 text-vm-brand') +
                  '<span>Chọn phương thức tìm ảnh</span>' +
                '</div>' +
                '<p class="text-xs font-sans text-vm-ink-muted mt-0.5">Đồng bộ từ hơn 250.000 ảnh độ phân giải cao tại các trạm checkpoint</p>' +
              '</div>' +
              '<div class="inline-flex items-center bg-vm-muted p-1 rounded-vm-md font-sans text-xs self-start sm:self-auto gap-0.5">' +
                '<button type="button" data-photo-tab="bib" class="px-3 py-1.5 rounded-vm-sm font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ' +
                  (tabBibActive ? 'bg-vm-navy text-white' : 'text-vm-ink-secondary hover:text-vm-navy') +
                '">' + icon('search', 'w-3.5 h-3.5') + '<span>Theo BIB / Họ tên</span></button>' +
                '<button type="button" data-photo-tab="face" class="px-3 py-1.5 rounded-vm-sm font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ' +
                  (!tabBibActive ? 'bg-vm-navy text-white' : 'text-vm-ink-secondary hover:text-vm-navy') +
                '">' + icon('camera', 'w-3.5 h-3.5') + '<span>Quét khuôn mặt (AI)</span></button>' +
              '</div>' +
            '</div>' +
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
        state.selectedPersonalIndex = idx + (state.personalResult.searchMethod === 'face' ? 1 : 0);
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

      var ctx = getViewCtx();
      if (ctx.exists === false) return;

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
