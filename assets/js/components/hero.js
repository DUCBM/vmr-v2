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

  var SLIDE_IMAGES = [
    'assets/images/hero-start-night.jpg',
    'assets/images/ds-hero-marathon.jpg',
    'assets/images/hero-finish-medal.jpg',
    'assets/images/hero-expo-festival.jpg',
  ];

  function getSlideImage(idx) {
    return SLIDE_IMAGES[idx % SLIDE_IMAGES.length];
  }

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
      ? 'Kết quả chính thức · Chuẩn AIMS'
      : phase === 'prep-race'
      ? 'Giai đoạn chuẩn bị & Expo'
      : 'Giải chạy quốc tế · Chuẩn AIMS';

    var topBadge = phase === 'post-race'
      ? '<span class="text-[10px] font-sans font-semibold text-vm-success bg-vm-success-soft border border-vm-success-border px-2 py-0.5 rounded-vm-sm shrink-0">Đã hoàn thành</span>'
      : phase === 'prep-race'
      ? '<span class="text-[10px] font-sans font-semibold text-vm-warning bg-vm-warning-soft border border-vm-warning-border px-2 py-0.5 rounded-vm-sm shrink-0">Đang chuẩn bị Expo</span>'
      : '<span class="text-[10px] font-sans font-semibold text-vm-brand bg-vm-brand-soft border border-vm-brand-border px-2 py-0.5 rounded-vm-sm shrink-0">Mở bán Early Bird</span>';

    var noticeBox = phase === 'pre-race'
      ? '<div class="mt-3.5 bg-vm-brand-soft border border-vm-brand-border px-3 py-2.5 rounded-vm-md flex items-center justify-between gap-2 text-xs">' +
          '<div class="flex items-center gap-2 min-w-0">' + icon('tag', 'w-3.5 h-3.5 text-vm-brand shrink-0') + '<span class="text-vm-ink font-medium text-[11px] sm:text-xs truncate">Ưu đãi Early Bird tiết kiệm đến <strong class="text-vm-brand">30%</strong></span></div>' +
          '<span class="font-mono text-[10px] text-vm-brand font-bold vm-tabular shrink-0">Còn 14 ngày</span>' +
        '</div>'
      : phase === 'prep-race'
      ? '<div class="mt-3.5 bg-vm-subtle border border-vm-line px-3 py-2.5 rounded-vm-md flex items-center justify-between gap-2 text-xs">' +
          '<div class="flex items-center gap-2 min-w-0">' + icon('info', 'w-3.5 h-3.5 text-vm-navy shrink-0') + '<span class="text-vm-ink font-medium text-[11px] leading-snug">' + (rk === 'distributing' ? 'Hội chợ Expo đang mở · Quét QR nhận Racekit tại Quảng trường 2/4' : rk === 'closed' ? 'Đã đóng cổng nhận Kit · Chuẩn bị tập kết tại vạch xuất phát' : 'Đã đóng cổng vé · Tra cứu số BIB và lịch nhận Racekit') + '</span></div>' +
          '<span class="font-mono text-[10px] text-vm-navy font-semibold vm-tabular shrink-0">' + (rk === 'distributing' ? 'Đang mở' : rk === 'closed' ? '03:00' : '22–23/08') + '</span>' +
        '</div>'
      : '<div class="mt-3.5 bg-vm-success-soft border border-vm-success-border px-3 py-2.5 rounded-vm-md flex items-center justify-between gap-2 text-xs">' +
          '<div class="flex items-center gap-2 min-w-0">' + icon('check-circle', 'w-3.5 h-3.5 text-vm-success shrink-0') + '<span class="text-vm-ink font-medium text-[11px] leading-snug">Giải đấu đã khép lại an toàn · Tra cứu thành tích chính thức</span></div>' +
          '<span class="font-mono text-[10px] text-vm-success font-semibold shrink-0">Chip-time</span>' +
        '</div>';

    var actionsHtml = '';
    if (phase === 'pre-race') {
      actionsHtml =
        '<button type="button" id="btn-register-hero" data-cat="all" class="vm-hero-reg w-full py-3 bg-vm-brand hover:bg-vm-brand-hover text-white font-sans font-semibold text-sm tracking-wide rounded-vm-md transition-colors shadow-sm cursor-pointer flex items-center justify-center gap-2 vm-focus">' +
          icon('flag', 'w-4 h-4') + '<span>Đăng ký chạy ngay</span>' +
        '</button>' +
        '<div class="grid grid-cols-4 gap-1.5 mt-2 font-sans">' +
          [{ label: 'Cá nhân', id: 'individual' }, { label: 'Nhóm -25%', id: 'group' }, { label: 'Kun Kid', id: 'kun' }, { label: 'Doanh nghiệp', id: 'fpt' }]
            .map(function (item) {
              return '<button type="button" data-cat="' + item.id + '" class="vm-hero-reg py-1.5 px-1 bg-vm-surface border border-vm-line hover:border-vm-navy hover:bg-vm-subtle text-[11px] font-medium text-vm-ink-secondary hover:text-vm-ink rounded-vm-md transition-colors text-center cursor-pointer truncate">' + esc(item.label) + '</button>';
            }).join('') +
        '</div>' +
        '<div class="mt-3 pt-2.5 border-t border-vm-line-subtle flex items-center justify-between text-[11px] text-vm-ink-muted">' +
          '<div class="flex items-center gap-2"><button type="button" data-jump="map" class="vm-hero-jump hover:text-vm-brand font-medium cursor-pointer transition-colors">Sơ đồ đường đua</button><span class="text-vm-line">·</span><button type="button" data-jump="race-info" class="vm-hero-jump hover:text-vm-brand font-medium cursor-pointer transition-colors">Thể lệ &amp; Expo</button></div>' +
          '<span class="font-mono text-vm-ink-secondary vm-tabular">Hotline: <strong class="text-vm-ink">0966 559 155</strong></span>' +
        '</div>';
    } else if (phase === 'prep-race') {
      actionsHtml =
        '<button type="button" id="btn-hero-prep" data-jump="prep-checkin" class="vm-hero-jump w-full py-3 bg-vm-brand hover:bg-vm-brand-hover text-white font-sans font-semibold text-sm tracking-wide rounded-vm-md transition-colors shadow-sm cursor-pointer flex items-center justify-center gap-2 vm-focus">' +
          icon('qr-code', 'w-4 h-4 text-white') +
          '<span>' + (rk === 'distributing' ? 'Check-in nhận Racekit ngay' : rk === 'closed' ? 'Tra cứu BIB &amp; Sơ đồ xuất phát' : 'Tra cứu số BIB &amp; Thông tin Expo') + '</span>' +
        '</button>' +
        '<div class="grid grid-cols-4 gap-1.5 mt-2 font-sans">' +
          [{ label: 'Tra cứu BIB', s: 'prep-checkin' }, { label: 'Lịch Expo', s: 'race-info' }, { label: 'Đường chạy', s: 'map' }, { label: 'Quy định COT', s: 'race-info' }]
            .map(function (item) {
              return '<button type="button" data-jump="' + item.s + '" class="vm-hero-jump py-1.5 px-1 bg-vm-surface border border-vm-line hover:border-vm-navy hover:bg-vm-subtle text-[11px] font-medium text-vm-ink-secondary hover:text-vm-ink rounded-vm-md transition-colors text-center cursor-pointer truncate">' + esc(item.label) + '</button>';
            }).join('') +
        '</div>' +
        '<div class="mt-3 pt-2.5 border-t border-vm-line-subtle flex items-center justify-between text-[11px] text-vm-ink-muted flex-wrap gap-1">' +
          '<div class="flex items-center gap-2"><button type="button" data-jump="prep-checkin" class="vm-hero-jump hover:text-vm-brand font-medium cursor-pointer transition-colors">Check-in QR</button><span class="text-vm-line">·</span><button type="button" data-jump="race-info" class="vm-hero-jump hover:text-vm-brand font-medium cursor-pointer transition-colors">Lịch nhận Kit</button><span class="text-vm-line">·</span><button type="button" data-jump="map" class="vm-hero-jump hover:text-vm-brand font-medium cursor-pointer transition-colors">Trạm nước</button></div>' +
          '<span class="font-mono text-vm-ink-secondary vm-tabular">Expo: <strong class="text-vm-ink">0966 559 155</strong></span>' +
        '</div>';
    } else {
      actionsHtml =
        '<button type="button" id="btn-hero-results" data-jump="results" class="vm-hero-jump w-full py-3 bg-vm-brand hover:bg-vm-brand-hover text-white font-sans font-semibold text-sm tracking-wide rounded-vm-md transition-colors shadow-sm cursor-pointer flex items-center justify-center gap-2 vm-focus">' +
          icon('trophy', 'w-4 h-4 text-white') + '<span>Tra cứu kết quả &amp; E-Certificate</span>' +
        '</button>' +
        '<div class="grid grid-cols-4 gap-1.5 mt-2 font-sans">' +
          [{ label: 'Tra cứu BIB', s: 'results' }, { label: 'BXH Podium', s: 'leaderboard' }, { label: 'Ảnh Finisher', s: 'photos' }, { label: 'Đường chạy', s: 'map' }]
            .map(function (item) {
              return '<button type="button" data-jump="' + item.s + '" class="vm-hero-jump py-1.5 px-1 bg-vm-surface border border-vm-line hover:border-vm-navy hover:bg-vm-subtle text-[11px] font-medium text-vm-ink-secondary hover:text-vm-ink rounded-vm-md transition-colors text-center cursor-pointer truncate">' + esc(item.label) + '</button>';
            }).join('') +
        '</div>' +
        '<div class="mt-3 pt-2.5 border-t border-vm-line-subtle flex items-center justify-between text-[11px] text-vm-ink-muted flex-wrap gap-1">' +
          '<div class="flex items-center gap-2"><button type="button" data-jump="results" class="vm-hero-jump hover:text-vm-brand font-medium cursor-pointer transition-colors">Kết quả</button><span class="text-vm-line">·</span><button type="button" data-jump="photos" class="vm-hero-jump hover:text-vm-brand font-medium cursor-pointer transition-colors">Ảnh AI</button><span class="text-vm-line">·</span><button type="button" data-jump="leaderboard" class="vm-hero-jump hover:text-vm-brand font-medium cursor-pointer transition-colors">BXH Chung cuộc</button></div>' +
          '<span class="font-mono text-vm-ink-secondary vm-tabular">Hỗ trợ: <strong class="text-vm-ink">1900 633 003</strong></span>' +
        '</div>';
    }

    return (
      '<div class="lg:col-span-5 flex flex-col justify-between border border-vm-line bg-vm-surface p-5 sm:p-6 rounded-vm-lg shadow-vm-card">' +
        '<div>' +
          '<div class="flex items-center justify-between gap-2 pb-3 border-b border-vm-line-subtle">' +
            '<span class="text-[11px] font-sans font-semibold text-vm-ink-secondary">' + esc(topLabel) + '</span>' +
            topBadge +
          '</div>' +
          '<div class="mt-4">' +
            '<h1 class="text-4xl sm:text-[42px] font-display font-extrabold tracking-tight text-vm-navy leading-[1.02] uppercase vm-balance">VnExpress Marathon</h1>' +
            '<div class="text-2xl sm:text-3xl font-display font-bold text-vm-brand tracking-tight uppercase mt-1 flex items-center gap-2.5"><span>Nha Trang 2026</span><span class="text-[10px] font-sans font-semibold bg-vm-navy text-white px-2 py-0.5 rounded-vm-sm tracking-wide">Mùa 4</span></div>' +
          '</div>' +
          '<div class="grid grid-cols-2 gap-2.5 mt-4">' +
            '<div class="p-3 bg-vm-subtle border border-vm-line-subtle rounded-vm-md"><div class="flex items-center gap-1.5 text-vm-ink-subtle text-[10px] font-sans font-medium">' + icon('calendar', 'w-3.5 h-3.5 text-vm-brand') + '<span>Ngày thi đấu</span></div><div class="font-mono font-bold text-xs sm:text-sm text-vm-ink vm-tabular mt-1">24/08/2026 (CN)</div></div>' +
            '<div class="p-3 bg-vm-subtle border border-vm-line-subtle rounded-vm-md"><div class="flex items-center gap-1.5 text-vm-ink-subtle text-[10px] font-sans font-medium">' + icon('map-pin', 'w-3.5 h-3.5 text-vm-brand') + '<span>Địa điểm</span></div><div class="font-sans font-semibold text-xs sm:text-sm text-vm-ink mt-1 truncate">Quảng trường 2/4</div></div>' +
            '<div class="p-3 bg-vm-subtle border border-vm-line-subtle rounded-vm-md"><div class="flex items-center gap-1.5 text-vm-ink-subtle text-[10px] font-sans font-medium">' + icon('award', 'w-3.5 h-3.5 text-vm-brand') + '<span>Tiêu chuẩn</span></div><div class="font-sans font-semibold text-xs sm:text-sm text-vm-ink mt-1">Chứng nhận AIMS</div></div>' +
            '<div class="p-3 bg-vm-subtle border border-vm-line-subtle rounded-vm-md"><div class="flex items-center gap-1.5 text-vm-ink-subtle text-[10px] font-sans font-medium">' + icon('clock', 'w-3.5 h-3.5 text-vm-brand') + '<span>Giờ xuất phát</span></div><div class="font-mono font-bold text-xs sm:text-sm text-vm-ink vm-tabular mt-1">03:00 – 05:30</div></div>' +
          '</div>' +
          '<div class="mt-4 pt-3 border-t border-vm-line-subtle">' +
            '<div class="text-[11px] font-sans text-vm-ink-subtle mb-2 flex items-center justify-between"><span>4 cự ly thi đấu đạt chuẩn AIMS</span><span class="font-mono text-[10px] text-vm-navy font-semibold">Chip-time</span></div>' +
            '<div class="grid grid-cols-4 gap-1.5 text-center">' +
              '<div class="bg-vm-surface border border-vm-line py-1.5 px-1 rounded-vm-md border-t-2" style="border-top-color:#9F1239;"><div class="font-display font-bold text-base leading-none text-vm-dist-42">42K</div><div class="font-mono text-[9px] text-vm-ink-subtle vm-tabular mt-0.5">COT 6h30</div></div>' +
              '<div class="bg-vm-surface border border-vm-line py-1.5 px-1 rounded-vm-md border-t-2" style="border-top-color:#0B192C;"><div class="font-display font-bold text-base leading-none text-vm-dist-21">21K</div><div class="font-mono text-[9px] text-vm-ink-subtle vm-tabular mt-0.5">COT 3h30</div></div>' +
              '<div class="bg-vm-surface border border-vm-line py-1.5 px-1 rounded-vm-md border-t-2" style="border-top-color:#0F766E;"><div class="font-display font-bold text-base leading-none text-vm-dist-10">10K</div><div class="font-mono text-[9px] text-vm-ink-subtle vm-tabular mt-0.5">COT 2h00</div></div>' +
              '<div class="bg-vm-surface border border-vm-line py-1.5 px-1 rounded-vm-md border-t-2" style="border-top-color:#334155;"><div class="font-display font-bold text-base leading-none text-vm-dist-5">5K</div><div class="font-mono text-[9px] text-vm-ink-subtle vm-tabular mt-0.5">COT 1h15</div></div>' +
            '</div>' +
          '</div>' +
          noticeBox +
        '</div>' +
        '<div class="mt-4 pt-3.5 border-t border-vm-line-subtle">' + actionsHtml + '</div>' +
      '</div>'
    );
  }

  function renderSliderColumn() {
    var slides = VM.data.HERO_SLIDES;
    var activePhoto = slides[currentSlide];
    var activeImg = getSlideImage(currentSlide);

    return (
      '<div id="vm-hero-slider" class="lg:col-span-7 flex flex-col justify-between bg-vm-navy text-white rounded-vm-lg overflow-hidden relative shadow-vm-card border border-vm-navy-border">' +
        '<div id="vm-hero-viewport" class="relative w-full aspect-[16/10] sm:aspect-[16/9] min-h-[340px] sm:min-h-[420px] overflow-hidden group cursor-pointer bg-vm-navy select-none flex-1">' +
          '<img src="' + esc(activeImg) + '" alt="' + esc(activePhoto.title) + '" referrerpolicy="no-referrer" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />' +
          '<div class="absolute inset-0 bg-gradient-to-t from-[#0B192C]/92 via-[#0B192C]/35 to-[#0B192C]/15 pointer-events-none"></div>' +
          '<div class="absolute bottom-0 inset-x-0 p-4 sm:p-6 z-10 pointer-events-none">' +
            '<div class="flex items-center gap-2.5 mb-2">' +
              '<span class="px-2 py-0.5 bg-vm-brand text-white font-sans font-semibold text-[10px] tracking-wide rounded-vm-sm">' + esc(activePhoto.tag) + '</span>' +
              '<span class="text-[11px] font-mono text-slate-200 vm-tabular">' + esc(activePhoto.timeMoment) + '</span>' +
            '</div>' +
            '<h3 class="text-xl sm:text-2xl font-display font-bold tracking-tight text-white leading-tight uppercase">' + esc(activePhoto.title) + '</h3>' +
            '<p class="text-xs sm:text-sm text-slate-200 line-clamp-2 mt-1.5 font-sans max-w-xl leading-relaxed">' + esc(activePhoto.description) + '</p>' +
          '</div>' +
          '<button type="button" class="vm-hero-prev absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-vm-navy/75 hover:bg-vm-navy text-white border border-white/20 rounded-full transition-all opacity-80 group-hover:opacity-100 cursor-pointer shadow-lg z-20" aria-label="Ảnh trước">' + icon('chevron-left', 'w-5 h-5') + '</button>' +
          '<button type="button" class="vm-hero-next absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-vm-navy/75 hover:bg-vm-navy text-white border border-white/20 rounded-full transition-all opacity-80 group-hover:opacity-100 cursor-pointer shadow-lg z-20" aria-label="Ảnh tiếp theo">' + icon('chevron-right', 'w-5 h-5') + '</button>' +
          '<div class="absolute top-3.5 right-3.5 px-2.5 py-1 bg-vm-navy/80 backdrop-blur-xs border border-white/20 rounded-vm-md text-[11px] font-sans font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center gap-1.5 z-20">' + icon('maximize-2', 'w-3.5 h-3.5') + '<span>Xem ảnh lớn</span></div>' +
        '</div>' +
        '<div class="relative z-10 px-3 sm:px-4 py-3 border-t border-vm-navy-border bg-vm-navy flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">' +
          '<div class="grid grid-cols-4 gap-2 w-full sm:w-auto">' +
            slides.map(function (slide, idx) {
              var active = currentSlide === idx;
              return (
                '<button type="button" data-slide="' + idx + '" class="vm-hero-thumb relative rounded-vm-md overflow-hidden aspect-[16/9] w-full sm:w-24 border transition-all cursor-pointer bg-vm-navy-soft ' + (active ? 'border-vm-brand ring-2 ring-rose-400/60 opacity-100' : 'border-vm-navy-border opacity-60 hover:opacity-95 hover:border-slate-400') + '" aria-label="' + esc(slide.title) + '">' +
                  '<img src="' + esc(getSlideImage(idx)) + '" alt="' + esc(slide.category) + '" referrerpolicy="no-referrer" class="w-full h-full object-cover" />' +
                  '<div class="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"></div>' +
                  '<span class="absolute bottom-1 left-1.5 right-1.5 text-[9px] font-sans font-semibold text-white truncate text-left">' + esc(slide.category) + '</span>' +
                '</button>'
              );
            }).join('') +
          '</div>' +
          '<div class="flex items-center justify-between w-full sm:w-auto sm:justify-end gap-3 text-slate-300 font-mono text-xs vm-tabular">' +
            '<div class="flex items-center gap-1">' +
              '<span class="text-white font-bold text-sm">0' + (currentSlide + 1) + '</span><span class="text-slate-500">/</span><span>0' + slides.length + '</span>' +
            '</div>' +
            '<div class="flex items-center gap-1">' +
              '<button type="button" class="vm-hero-prev p-1.5 border border-vm-navy-border hover:border-slate-400 bg-vm-navy-soft rounded-vm-md text-slate-200 hover:text-white cursor-pointer transition-colors" aria-label="Slide trước">' + icon('chevron-left', 'w-3.5 h-3.5') + '</button>' +
              '<button type="button" class="vm-hero-next p-1.5 border border-vm-navy-border hover:border-slate-400 bg-vm-navy-soft rounded-vm-md text-slate-200 hover:text-white cursor-pointer transition-colors" aria-label="Slide tiếp theo">' + icon('chevron-right', 'w-3.5 h-3.5') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderLightbox() {
    if (!lightboxOpen) return '';
    var lb = VM.data.HERO_SLIDES[currentSlide];
    var img = getSlideImage(currentSlide);
    return (
      '<div id="vm-hero-lightbox" class="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6 bg-[#0B192C]/92 backdrop-blur-md">' +
        '<div class="relative max-w-4xl w-full bg-vm-navy border border-vm-navy-border rounded-vm-lg overflow-hidden shadow-2xl flex flex-col">' +
          '<div class="flex items-center justify-between px-4 py-3 border-b border-vm-navy-border bg-vm-navy-soft text-white text-xs">' +
            '<div class="flex items-center gap-2.5"><span class="px-2 py-0.5 bg-vm-brand text-white font-sans font-semibold rounded-vm-sm text-[10px]">' + esc(lb.tag) + '</span><span class="text-slate-200 font-sans">' + esc(lb.location) + '</span></div>' +
            '<button type="button" id="vm-hero-lb-close" class="p-1.5 border border-vm-navy-border hover:border-white rounded-vm-md text-slate-300 hover:text-white cursor-pointer transition-colors" aria-label="Đóng">' + icon('x', 'w-4 h-4') + '</button>' +
          '</div>' +
          '<div class="relative aspect-[16/9] max-h-[68vh] bg-[#081220] flex items-center justify-center overflow-hidden">' +
            '<img src="' + esc(img) + '" alt="' + esc(lb.title) + '" referrerpolicy="no-referrer" class="w-full h-full object-cover" />' +
          '</div>' +
          '<div class="p-4 sm:p-5 bg-vm-navy border-t border-vm-navy-border text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">' +
            '<div><h4 class="text-lg font-display font-bold uppercase tracking-tight text-white">' + esc(lb.title) + '</h4><p class="text-xs text-slate-300 mt-1 max-w-xl font-sans leading-relaxed">' + esc(lb.description) + '</p></div>' +
            '<button type="button" id="vm-hero-lb-close2" class="px-4 py-2 bg-vm-navy-soft hover:bg-vm-navy-border border border-vm-navy-border text-white text-xs font-sans font-medium rounded-vm-md cursor-pointer transition-colors shrink-0">Đóng</button>' +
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
    });
    $el.on('mouseleave.vmHero', '#vm-hero-slider', function () {
      isHovered = false;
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
        '<section id="hero" class="w-full bg-vm-canvas border-b border-vm-line-subtle py-6 px-4 lg:px-8 xl:px-10 scroll-mt-24">' +
          '<div class="w-full max-w-[1840px] mx-auto">' +
            '<div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">' +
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
