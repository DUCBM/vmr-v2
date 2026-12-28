(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;

  var currentSlide = 0;
  var isHovered = false;
  var lightboxOpen = false;
  var timerId = null;
  var targetSelector = '';

  function startAutoplay() {
    stopAutoplay();
    timerId = setInterval(function () {
      if (!isHovered && !lightboxOpen && targetSelector && $(targetSelector).length) {
        currentSlide = (currentSlide + 1) % VM.data.HERO_SLIDES.length;
        updateSlider();
      }
    }, 5500);
  }

  function stopAutoplay() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function renderLeftColumn() {
    var s = VM.state;
    var phase = s.eventPhase;
    var rk = s.racekitStatus;

    var topLabel = phase === 'post-race'
      ? 'GIẢI ĐẤU ĐÃ KẾT THÚC // AIMS'
      : phase === 'prep-race'
      ? 'GIAI ĐOẠN CHUẨN BỊ TỔ CHỨC // EXPO'
      : 'GIẢI CHẠY QUỐC TẾ // AIMS';

    var topBadge = phase === 'post-race'
      ? '<span class="text-[10px] font-mono font-bold text-zinc-900 bg-zinc-100 border border-zinc-300 px-2 py-0.5 rounded">KẾT QUẢ CHÍNH THỨC</span>'
      : phase === 'prep-race'
      ? '<span class="text-[10px] font-mono font-bold text-zinc-900 bg-zinc-100 border border-zinc-300 px-2 py-0.5 rounded">ĐÃ ĐÓNG CỔNG VÉ // EXPO</span>'
      : '<span class="text-[10px] font-mono font-semibold text-zinc-600 bg-white border border-zinc-300 px-2 py-0.5 rounded">GIAI ĐOẠN 1 // EARLY BIRD</span>';

    var noticeBox = phase === 'pre-race'
      ? '<div class="mt-3 bg-white border border-zinc-300 p-2.5 rounded flex items-center justify-between text-xs">' +
          '<div class="flex items-center gap-2"><span class="px-1.5 py-0.5 bg-zinc-900 text-white text-[9px] font-mono font-bold rounded">HOT</span><span class="text-zinc-800 font-medium text-[11px]">Giá vé Early Bird tiết kiệm đến <strong>30%</strong></span></div>' +
          '<span class="font-mono text-[10px] text-zinc-500 font-semibold">Còn 14 ngày</span>' +
        '</div>'
      : phase === 'prep-race'
      ? '<div class="mt-3 bg-zinc-100 border border-zinc-300 p-2.5 rounded flex items-center justify-between gap-2 text-xs">' +
          '<div class="flex items-center gap-2 min-w-0"><span class="px-1.5 py-0.5 bg-zinc-900 text-white text-[9px] font-mono font-bold rounded shrink-0">' + (rk === 'distributing' ? 'ĐANG PHÁT RACEKIT' : rk === 'closed' ? 'ĐÃ ĐÓNG CỔNG EXPO' : 'ĐÃ ĐÓNG VÉ') + '</span><span class="text-zinc-800 font-medium text-[11px]">' + (rk === 'distributing' ? 'Hội chợ Expo mở cửa • Quét QR nhận Racekit tại Quảng trường 2/4' : rk === 'closed' ? 'Hết hạn nhận Racekit • Toàn đoàn chuẩn bị tập kết tại vạch xuất phát' : 'Hết hạn bán vé • Chuẩn bị công tác tổ chức &amp; Tra cứu số BIB') + '</span></div>' +
          '<span class="font-mono text-[10px] text-zinc-900 font-bold bg-white border border-zinc-300 px-1.5 py-0.5 rounded shrink-0">' + (rk === 'distributing' ? 'Quầy đang mở' : rk === 'closed' ? 'Xuất phát: 03:00' : 'Lịch Expo: 22 - 23/08') + '</span>' +
        '</div>'
      : '<div class="mt-3 bg-zinc-100 border border-zinc-300 p-2.5 rounded flex items-center justify-between gap-2 text-xs">' +
          '<div class="flex items-center gap-2"><span class="px-1.5 py-0.5 bg-zinc-900 text-white text-[9px] font-mono font-bold rounded shrink-0">ĐÃ ĐÓNG CỔNG VÉ</span><span class="text-zinc-700 font-medium text-[11px]">Đã kết thúc bán vé • Hoàn thành giải đấu thành công và an toàn</span></div>' +
          '<span class="font-mono text-[10px] text-zinc-900 font-bold bg-white border border-zinc-300 px-1.5 py-0.5 rounded shrink-0">100% Chip-time Live</span>' +
        '</div>';

    var actionsHtml = '';
    if (phase === 'pre-race') {
      actionsHtml =
        '<button type="button" id="btn-register-hero" data-cat="all" class="vm-hero-reg w-full py-3 bg-zinc-950 hover:bg-zinc-800 text-white font-bold text-sm uppercase tracking-wider rounded transition-colors shadow-sm cursor-pointer flex items-center justify-center gap-2 border border-black font-mono">' +
          icon('flag', 'w-4 h-4') + '<span>ĐĂNG KÝ CHẠY NGAY</span>' +
        '</button>' +
        '<div class="grid grid-cols-4 gap-1.5 mt-2 font-mono">' +
          [{ label: 'CÁ NHÂN', id: 'individual' }, { label: 'NHÓM -25%', id: 'group' }, { label: 'KUN KID', id: 'kun' }, { label: 'DOANH NGHIỆP', id: 'fpt' }]
            .map(function (item) {
              return '<button type="button" data-cat="' + item.id + '" class="vm-hero-reg py-1.5 px-1 bg-white border border-zinc-300 hover:border-zinc-900 hover:bg-zinc-100 text-[10px] font-semibold text-zinc-800 uppercase rounded transition-colors text-center cursor-pointer truncate">' + esc(item.label) + '</button>';
            }).join('') +
        '</div>' +
        '<div class="mt-3 pt-2 border-t border-zinc-200 flex items-center justify-between text-[11px] text-zinc-600">' +
          '<div class="flex items-center gap-2"><button type="button" data-jump="map" class="vm-hero-jump hover:text-zinc-900 underline underline-offset-2 cursor-pointer">Sơ đồ đường đua</button><span>•</span><button type="button" data-jump="race-info" class="vm-hero-jump hover:text-zinc-900 underline underline-offset-2 cursor-pointer">Thể lệ &amp; Expo</button></div>' +
          '<span class="font-mono text-zinc-500">Hotline: <strong>0966.559.155</strong></span>' +
        '</div>';
    } else if (phase === 'prep-race') {
      actionsHtml =
        '<button type="button" id="btn-hero-prep" data-jump="prep-checkin" class="vm-hero-jump w-full py-3 bg-zinc-950 hover:bg-zinc-800 text-white font-bold text-sm uppercase tracking-wider rounded transition-colors shadow-sm cursor-pointer flex items-center justify-center gap-2 border border-black font-mono">' +
          icon('qr-code', 'w-4 h-4 text-white') +
          '<span>' + (rk === 'distributing' ? 'CHECK-IN NHẬN RACEKIT TRỰC TIẾP' : rk === 'closed' ? 'TRA CỨU BIB &amp; SƠ ĐỒ XUẤT PHÁT' : 'TRA CỨU SỐ BIB &amp; THÔNG TIN EXPO') + '</span>' +
        '</button>' +
        '<div class="grid grid-cols-4 gap-1.5 mt-2 font-mono">' +
          [{ label: 'TRA CỨU BIB', s: 'prep-checkin' }, { label: 'LỊCH EXPO', s: 'race-info' }, { label: 'ĐƯỜNG CHẠY', s: 'map' }, { label: 'QUY ĐỊNH COT', s: 'race-info' }]
            .map(function (item) {
              return '<button type="button" data-jump="' + item.s + '" class="vm-hero-jump py-1.5 px-1 bg-white border border-zinc-300 hover:border-zinc-900 hover:bg-zinc-100 text-[10px] font-semibold text-zinc-800 uppercase rounded transition-colors text-center cursor-pointer truncate">' + esc(item.label) + '</button>';
            }).join('') +
        '</div>' +
        '<div class="mt-3 pt-2 border-t border-zinc-200 flex items-center justify-between text-[11px] text-zinc-600 flex-wrap gap-1">' +
          '<div class="flex items-center gap-2"><button type="button" data-jump="prep-checkin" class="vm-hero-jump hover:text-zinc-900 underline underline-offset-2 cursor-pointer">Check-in QR</button><span>•</span><button type="button" data-jump="race-info" class="vm-hero-jump hover:text-zinc-900 underline underline-offset-2 cursor-pointer">Lịch nhận Kit</button><span>•</span><button type="button" data-jump="map" class="vm-hero-jump hover:text-zinc-900 underline underline-offset-2 cursor-pointer">Trạm tiếp nước</button></div>' +
          '<span class="font-mono text-zinc-500">Hotline Expo: <strong>0966.559.155</strong></span>' +
        '</div>';
    } else {
      actionsHtml =
        '<button type="button" id="btn-hero-results" data-jump="results" class="vm-hero-jump w-full py-3 bg-zinc-950 hover:bg-zinc-800 text-white font-bold text-sm uppercase tracking-wider rounded transition-colors shadow-sm cursor-pointer flex items-center justify-center gap-2 border border-black font-mono">' +
          icon('trophy', 'w-4 h-4 text-white') + '<span>TRA CỨU KẾT QUẢ &amp; CHỨNG NHẬN E-CERTIFICATE</span>' +
        '</button>' +
        '<div class="grid grid-cols-4 gap-1.5 mt-2 font-mono">' +
          [{ label: 'TRA CỨU BIB', s: 'results' }, { label: 'BXH PODIUM', s: 'leaderboard' }, { label: 'ẢNH FINISHER', s: 'photos' }, { label: 'SƠ ĐỒ ĐƯỜNG', s: 'map' }]
            .map(function (item) {
              return '<button type="button" data-jump="' + item.s + '" class="vm-hero-jump py-1.5 px-1 bg-white border border-zinc-300 hover:border-zinc-900 hover:bg-zinc-100 text-[10px] font-semibold text-zinc-800 uppercase rounded transition-colors text-center cursor-pointer truncate">' + esc(item.label) + '</button>';
            }).join('') +
        '</div>' +
        '<div class="mt-3 pt-2 border-t border-zinc-200 flex items-center justify-between text-[11px] text-zinc-600 flex-wrap gap-1">' +
          '<div class="flex items-center gap-2"><button type="button" data-jump="results" class="vm-hero-jump hover:text-zinc-900 underline underline-offset-2 cursor-pointer">Tra cứu kết quả</button><span>•</span><button type="button" data-jump="photos" class="vm-hero-jump hover:text-zinc-900 underline underline-offset-2 cursor-pointer">Album ảnh AI</button><span>•</span><button type="button" data-jump="leaderboard" class="vm-hero-jump hover:text-zinc-900 underline underline-offset-2 cursor-pointer">BXH Chung cuộc</button></div>' +
          '<span class="font-mono text-zinc-500">Hỗ trợ kết quả: <strong>1900.633.003</strong></span>' +
        '</div>';
    }

    return (
      '<div class="lg:col-span-5 flex flex-col justify-between border border-zinc-300 bg-zinc-50 p-5 rounded">' +
        '<div>' +
          '<div class="flex items-center justify-between gap-2 pb-2 border-b border-zinc-200">' +
            '<div class="flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-zinc-900 animate-pulse"></span><span class="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-900">' + esc(topLabel) + '</span></div>' +
            topBadge +
          '</div>' +
          '<div class="mt-3">' +
            '<h1 class="text-2xl sm:text-3xl font-black tracking-tight text-zinc-950 leading-tight uppercase font-sans">VnExpress Marathon</h1>' +
            '<div class="text-xl sm:text-2xl font-black text-zinc-900 tracking-tight uppercase font-mono mt-0.5 flex items-center gap-2"><span>NHA TRANG 2026</span><span class="text-[10px] font-mono font-normal bg-zinc-900 text-white px-2 py-0.5 rounded">MÙA 4</span></div>' +
          '</div>' +
          '<div class="grid grid-cols-2 gap-2 mt-4">' +
            '<div class="p-2.5 bg-white border border-zinc-200 rounded"><div class="flex items-center gap-1.5 text-zinc-500 text-[10px] font-mono uppercase">' + icon('calendar', 'w-3.5 h-3.5 text-zinc-700') + '<span>Ngày thi đấu</span></div><div class="font-mono font-bold text-xs sm:text-sm text-zinc-900 mt-1">24/08/2026 (CN)</div></div>' +
            '<div class="p-2.5 bg-white border border-zinc-200 rounded"><div class="flex items-center gap-1.5 text-zinc-500 text-[10px] font-mono uppercase">' + icon('map-pin', 'w-3.5 h-3.5 text-zinc-700') + '<span>Địa điểm</span></div><div class="font-semibold text-xs sm:text-sm text-zinc-900 mt-1 truncate">Quảng trường 2/4</div></div>' +
            '<div class="p-2.5 bg-white border border-zinc-200 rounded"><div class="flex items-center gap-1.5 text-zinc-500 text-[10px] font-mono uppercase">' + icon('award', 'w-3.5 h-3.5 text-zinc-700') + '<span>Tiêu chuẩn giải</span></div><div class="font-mono font-bold text-xs sm:text-sm text-zinc-900 mt-1">Chứng nhận AIMS</div></div>' +
            '<div class="p-2.5 bg-white border border-zinc-200 rounded"><div class="flex items-center gap-1.5 text-zinc-500 text-[10px] font-mono uppercase">' + icon('clock', 'w-3.5 h-3.5 text-zinc-700') + '<span>Giờ xuất phát</span></div><div class="font-mono font-bold text-xs sm:text-sm text-zinc-900 mt-1">03:00 - 05:30 Sáng</div></div>' +
          '</div>' +
          '<div class="mt-3 pt-3 border-t border-zinc-200">' +
            '<div class="text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-1.5 flex items-center justify-between"><span>4 Cự ly thi đấu đạt chuẩn AIMS:</span><span class="text-zinc-700 font-bold">Chip-time</span></div>' +
            '<div class="grid grid-cols-4 gap-1 text-center font-mono">' +
              '<div class="bg-white border border-zinc-300 py-1 px-1 rounded text-[11px] font-bold text-zinc-900">42K <span class="block text-[9px] font-normal text-zinc-500">COT 6h30</span></div>' +
              '<div class="bg-white border border-zinc-300 py-1 px-1 rounded text-[11px] font-bold text-zinc-900">21K <span class="block text-[9px] font-normal text-zinc-500">COT 3h30</span></div>' +
              '<div class="bg-white border border-zinc-300 py-1 px-1 rounded text-[11px] font-bold text-zinc-900">10K <span class="block text-[9px] font-normal text-zinc-500">COT 2h00</span></div>' +
              '<div class="bg-white border border-zinc-300 py-1 px-1 rounded text-[11px] font-bold text-zinc-900">5K <span class="block text-[9px] font-normal text-zinc-500">COT 1h15</span></div>' +
            '</div>' +
          '</div>' +
          noticeBox +
        '</div>' +
        '<div class="mt-4 pt-3 border-t border-zinc-300">' + actionsHtml + '</div>' +
      '</div>'
    );
  }

  function renderSliderColumn() {
    var slides = VM.data.HERO_SLIDES;
    var activePhoto = slides[currentSlide];

    return (
      '<div id="vm-hero-slider" class="lg:col-span-7 flex flex-col justify-between border-2 border-zinc-800 bg-zinc-950 text-white rounded overflow-hidden relative shadow-sm">' +
        '<div id="vm-hero-viewport" class="relative w-full aspect-[16/10] sm:aspect-[16/9] min-h-[340px] sm:min-h-[400px] overflow-hidden group cursor-pointer bg-zinc-950 select-none flex items-center justify-center flex-1">' +
          '<svg class="absolute inset-0 w-full h-full pointer-events-none text-zinc-800/80" xmlns="http://www.w3.org/2000/svg">' +
            '<line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" stroke-width="1" stroke-dasharray="6 6"></line>' +
            '<line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" stroke-width="1" stroke-dasharray="6 6"></line>' +
            '<circle cx="50%" cy="46%" r="80" stroke="currentColor" stroke-width="1" fill="none" stroke-dasharray="4 4"></circle>' +
            '<line x1="50%" y1="15%" x2="50%" y2="78%" stroke="currentColor" stroke-width="0.75" stroke-dasharray="2 4"></line>' +
            '<line x1="20%" y1="46%" x2="80%" y2="46%" stroke="currentColor" stroke-width="0.75" stroke-dasharray="2 4"></line>' +
          '</svg>' +
          '<div class="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-zinc-600 pointer-events-none"></div>' +
          '<div class="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-zinc-600 pointer-events-none"></div>' +
          '<div class="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-zinc-600 pointer-events-none"></div>' +
          '<div class="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-zinc-600 pointer-events-none"></div>' +
          '<div class="relative z-10 text-center text-zinc-400 space-y-1.5 pointer-events-none transform -translate-y-4">' +
            '<div class="w-14 h-14 rounded-full bg-zinc-900 border border-zinc-700 flex items-center justify-center mx-auto text-zinc-400 group-hover:text-zinc-200 transition-colors shadow-inner">' + icon('camera', 'w-7 h-7') + '</div>' +
            '<div class="font-mono text-xs font-bold text-zinc-300 tracking-wider uppercase">[KHUNG ẢNH WIREFRAME // KHOẢNH KHẮC 0' + (currentSlide + 1) + ']</div>' +
            '<div class="font-mono text-[10px] text-zinc-500">TỶ LỆ 16:9 • 4000 x 2250 PX (PRINT READY)</div>' +
          '</div>' +
          '<div class="absolute bottom-0 inset-x-0 p-3 sm:p-4 bg-gradient-to-t from-black via-zinc-950/95 to-transparent z-10 pointer-events-none border-t border-zinc-800/60">' +
            '<div class="flex items-center gap-2 mb-1">' +
              '<span class="px-2 py-0.5 bg-zinc-900 border border-zinc-700 text-zinc-300 font-mono text-[10px] rounded">' + esc(activePhoto.tag) + '</span>' +
              '<span class="text-[10px] font-mono text-zinc-400">' + esc(activePhoto.timeMoment) + '</span>' +
            '</div>' +
            '<h3 class="text-base sm:text-lg font-black font-mono tracking-tight text-white leading-tight">' + esc(activePhoto.title) + '</h3>' +
            '<p class="text-xs text-zinc-400 line-clamp-2 mt-1 font-sans max-w-xl">' + esc(activePhoto.description) + '</p>' +
          '</div>' +
          '<button type="button" class="vm-hero-prev absolute left-2.5 top-1/2 -translate-y-1/2 p-2 bg-black/70 hover:bg-black text-white border border-zinc-700 rounded-full transition-all opacity-80 group-hover:opacity-100 hover:scale-110 cursor-pointer shadow-lg z-20" aria-label="Khung trước">' + icon('chevron-left', 'w-5 h-5') + '</button>' +
          '<button type="button" class="vm-hero-next absolute right-2.5 top-1/2 -translate-y-1/2 p-2 bg-black/70 hover:bg-black text-white border border-zinc-700 rounded-full transition-all opacity-80 group-hover:opacity-100 hover:scale-110 cursor-pointer shadow-lg z-20" aria-label="Khung tiếp theo">' + icon('chevron-right', 'w-5 h-5') + '</button>' +
          '<div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 bg-black/85 backdrop-blur-xs border border-zinc-600 rounded-full text-[11px] font-mono text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center gap-1.5 z-20">' + icon('maximize-2', 'w-3.5 h-3.5') + '<span>Nhấn để xem chi tiết thông số</span></div>' +
        '</div>' +
        '<div class="relative z-10 px-3 sm:px-4 py-3 border-t border-zinc-800 bg-zinc-950 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">' +
          '<div class="grid grid-cols-4 gap-2 w-full sm:w-auto">' +
            slides.map(function (slide, idx) {
              var active = currentSlide === idx;
              return (
                '<button type="button" data-slide="' + idx + '" class="vm-hero-thumb relative rounded overflow-hidden aspect-[16/9] w-full sm:w-20 border transition-all cursor-pointer flex flex-col justify-between p-1.5 font-mono ' + (active ? 'bg-zinc-800 border-white ring-2 ring-white/50 shadow-sm' : 'bg-zinc-900 border-zinc-800 opacity-60 hover:opacity-100 hover:border-zinc-600') + '">' +
                  '<div class="absolute inset-0 pointer-events-none opacity-20"><svg class="w-full h-full text-zinc-400" xmlns="http://www.w3.org/2000/svg"><line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" stroke-width="1" stroke-dasharray="2 2"></line></svg></div>' +
                  '<div class="relative z-10 flex items-center justify-between text-[9px]"><span class="font-bold text-white">0' + (idx + 1) + '</span>' + icon('camera', 'w-2.5 h-2.5 text-zinc-400') + '</div>' +
                  '<div class="relative z-10 text-[8px] font-bold text-zinc-300 truncate text-left">' + esc(slide.category) + '</div>' +
                '</button>'
              );
            }).join('') +
          '</div>' +
          '<div class="flex items-center justify-between w-full sm:w-auto sm:justify-end gap-3 text-zinc-400 font-mono text-xs">' +
            '<div class="flex items-center gap-1.5">' +
              '<span class="text-white font-bold text-sm">0' + (currentSlide + 1) + '</span><span>/</span><span>0' + slides.length + '</span>' +
              (isHovered ? '<span class="text-[9px] uppercase tracking-wider text-amber-300 font-mono ml-1 px-1.5 py-0.5 bg-amber-950/80 border border-amber-700/60 rounded">PAUSED</span>' : '') +
            '</div>' +
            '<div class="flex items-center gap-1">' +
              '<button type="button" class="vm-hero-prev p-1.5 border border-zinc-800 hover:border-zinc-400 bg-zinc-900 rounded text-zinc-300 hover:text-white cursor-pointer transition-colors" aria-label="Slide trước">' + icon('chevron-left', 'w-3.5 h-3.5') + '</button>' +
              '<button type="button" class="vm-hero-next p-1.5 border border-zinc-800 hover:border-zinc-400 bg-zinc-900 rounded text-zinc-300 hover:text-white cursor-pointer transition-colors" aria-label="Slide tiếp theo">' + icon('chevron-right', 'w-3.5 h-3.5') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderLightbox() {
    if (!lightboxOpen) return '';
    var lb = VM.data.HERO_SLIDES[currentSlide];
    return (
      '<div id="vm-hero-lightbox" class="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md">' +
        '<div class="relative max-w-4xl w-full bg-zinc-950 border-2 border-zinc-700 rounded-lg overflow-hidden shadow-2xl flex flex-col font-mono">' +
          '<div class="flex items-center justify-between px-4 py-3 border-b border-zinc-800 bg-zinc-900 text-white text-xs">' +
            '<div class="flex items-center gap-2"><span class="px-2 py-0.5 bg-white text-zinc-950 font-bold rounded text-[10px]">' + esc(lb.tag) + '</span><span class="text-zinc-400">' + esc(lb.location) + '</span></div>' +
            '<button type="button" id="vm-hero-lb-close" class="p-1 border border-zinc-700 hover:border-white rounded text-zinc-400 hover:text-white cursor-pointer transition-colors">' + icon('x', 'w-4 h-4') + '</button>' +
          '</div>' +
          '<div class="relative aspect-[16/10] sm:aspect-[16/9] max-h-[60vh] bg-zinc-900 flex items-center justify-center overflow-hidden border-b border-zinc-800 p-6 select-none">' +
            '<svg class="absolute inset-0 w-full h-full pointer-events-none text-zinc-800" xmlns="http://www.w3.org/2000/svg">' +
              '<line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" stroke-width="1" stroke-dasharray="6 6"></line>' +
              '<line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" stroke-width="1" stroke-dasharray="6 6"></line>' +
              '<circle cx="50%" cy="50%" r="80" stroke="currentColor" stroke-width="1" fill="none" stroke-dasharray="4 4"></circle>' +
              '<line x1="50%" y1="20%" x2="50%" y2="80%" stroke="currentColor" stroke-width="0.75" stroke-dasharray="2 4"></line>' +
              '<line x1="20%" y1="50%" x2="80%" y2="50%" stroke="currentColor" stroke-width="0.75" stroke-dasharray="2 4"></line>' +
            '</svg>' +
            '<div class="absolute top-5 left-5 w-6 h-6 border-t-2 border-l-2 border-zinc-600"></div>' +
            '<div class="absolute top-5 right-5 w-6 h-6 border-t-2 border-r-2 border-zinc-600"></div>' +
            '<div class="absolute bottom-5 left-5 w-6 h-6 border-b-2 border-l-2 border-zinc-600"></div>' +
            '<div class="absolute bottom-5 right-5 w-6 h-6 border-b-2 border-r-2 border-zinc-600"></div>' +
            '<div class="relative z-10 text-center text-zinc-300 space-y-2 max-w-md">' +
              '<div class="w-14 h-14 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center mx-auto text-zinc-400">' + icon('camera', 'w-7 h-7') + '</div>' +
              '<div class="text-sm font-bold tracking-wider text-white uppercase">' + esc(lb.tag) + ' // ' + esc(lb.location) + '</div>' +
              '<div class="text-xs text-zinc-400">KÍCH THƯỚC: 4000 x 2250 PX (16:9) • KHUNG HÌNH KỸ THUẬT</div>' +
              '<div class="text-[11px] text-zinc-500">THỜI ĐIỂM: ' + esc(lb.timeMoment) + ' • ' + esc(lb.category) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="p-4 bg-zinc-950 border-t border-zinc-800 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">' +
            '<div><h4 class="text-sm sm:text-base font-bold text-white">' + esc(lb.title) + '</h4><p class="text-zinc-400 mt-1 max-w-xl font-sans">' + esc(lb.description) + '</p></div>' +
            '<button type="button" id="vm-hero-lb-close2" class="px-4 py-2 border border-zinc-700 hover:border-zinc-400 text-zinc-300 rounded cursor-pointer transition-colors shrink-0">Đóng</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function updateSlider() {
    var $el = $(targetSelector);
    if (!$el.length) return;
    $el.find('#vm-hero-slider').replaceWith(renderSliderColumn());
  }

  function bindEvents($el) {
    $el.off('.vmHero');
    $el.on('click.vmHero', '.vm-hero-jump', function () {
      VM.store.navigateSection($(this).data('jump'));
    });
    $el.on('click.vmHero', '.vm-hero-reg', function () {
      var cat = $(this).data('cat') || 'individual';
      if (cat === 'all') {
        window.location.href = VM.utils.url(VM.state.activeCity + '/register');
      } else if (VM.modals.register && VM.modals.register.open) {
        VM.modals.register.open('42KM', cat);
      }
    });
    $el.on('click.vmHero', '.vm-hero-thumb', function (e) {
      e.stopPropagation();
      currentSlide = Number($(this).data('slide')) || 0;
      updateSlider();
    });
    $el.on('click.vmHero', '.vm-hero-prev', function (e) {
      e.stopPropagation();
      currentSlide = (currentSlide - 1 + VM.data.HERO_SLIDES.length) % VM.data.HERO_SLIDES.length;
      updateSlider();
    });
    $el.on('click.vmHero', '.vm-hero-next', function (e) {
      e.stopPropagation();
      currentSlide = (currentSlide + 1) % VM.data.HERO_SLIDES.length;
      updateSlider();
    });
    $el.on('mouseenter.vmHero', '#vm-hero-slider', function () {
      isHovered = true;
      updateSlider();
    });
    $el.on('mouseleave.vmHero', '#vm-hero-slider', function () {
      isHovered = false;
      updateSlider();
    });
    $el.on('click.vmHero', '#vm-hero-viewport', function () {
      lightboxOpen = true;
      $el.find('#vm-hero-lightbox').remove();
      $el.append(renderLightbox());
    });
    $el.on('click.vmHero', '#vm-hero-lb-close, #vm-hero-lb-close2', function () {
      lightboxOpen = false;
      $el.find('#vm-hero-lightbox').remove();
    });
    $el.on('click.vmHero', '#vm-hero-lightbox', function (e) {
      if (e.target === this) {
        lightboxOpen = false;
        $(this).remove();
      }
    });
  }

  VM.components.hero = {
    render: function (selector) {
      targetSelector = selector;
      var $el = $(selector);
      if (!$el.length) return;
      $el.html(
        '<section id="hero" class="w-full bg-white border-b border-zinc-300 py-5 px-4 lg:px-8 scroll-mt-24">' +
          '<div class="max-w-7xl mx-auto space-y-4">' +
            '<div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">' +
              renderLeftColumn() +
              renderSliderColumn() +
            '</div>' +
          '</div>' +
        '</section>' +
        renderLightbox()
      );
      bindEvents($el);
      startAutoplay();
    },
    destroy: stopAutoplay,
  };
})(window, jQuery);
