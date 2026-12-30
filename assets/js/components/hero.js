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

  var WEEKDAYS_VI = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

  function formatCityTitle(name) {
    return String(name || '')
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)
      .map(function (w) {
        return w.charAt(0).toUpperCase() + w.slice(1);
      })
      .join(' ');
  }

  function formatDateWithWeekday(dateStr) {
    var m = String(dateStr || '').match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (!m) return dateStr || 'Đang cập nhật';
    var d = new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]));
    if (isNaN(d.getTime())) return dateStr;
    return dateStr + ' (' + WEEKDAYS_VI[d.getDay()] + ')';
  }

  function resolveHeroMeta() {
    var cities = (VM.data && VM.data.EVENT_CITIES) || [];
    var ctx = (VM.components.header && typeof VM.components.header.getViewContext === 'function')
      ? VM.components.header.getViewContext()
      : null;

    var cityId = (ctx && ctx.cityId) || VM.state.activeCity || 'nhatrang';
    var cityObj = cities.find(function (c) { return c.id === cityId; }) || null;
    var exists = ctx ? (ctx.exists !== false) : !!cityObj;
    var year = ctx ? ctx.year : 2026;
    var rawName = (ctx && ctx.cityName) || (cityObj && cityObj.name) || String(cityId).toUpperCase();
    var cityName = formatCityTitle(rawName);
    var rawDate = ctx ? ctx.date : (cityObj ? cityObj.date : null);
    var isNhaTrangDemo = exists && (cityId === 'nhatrang' && Number(year) === 2026);
    var isArchive = exists && !!(ctx && (ctx.isCompleted || ctx.isArchiveSeason));
    var isFutureSelling = exists && !isArchive && Number(year) > 2026;
    var expoCfg = (VM.data && VM.data.EXPO_RACEKIT_CONFIG) || {};
    var expoLabel = expoCfg.datesLabel
      ? String(expoCfg.datesLabel).replace(/\/\d{4}/g, '').replace(/\s*-\s*/g, '–').trim()
      : 'Chờ cập nhật';

    return {
      cityId: cityId,
      cityName: cityName,
      year: year,
      exists: exists,
      status: (ctx && ctx.status) || 'upcoming',
      isCompleted: !!(ctx && ctx.isCompleted),
      isArchive: isArchive,
      isFutureSelling: isFutureSelling,
      isDemoEdition: !!(ctx && ctx.isDemoEdition),
      dateLabel: !exists
        ? 'Chưa có dữ liệu'
        : isNhaTrangDemo
        ? '23/08/2026 (CN)'
        : formatDateWithWeekday(rawDate),
      venueLabel: isNhaTrangDemo ? 'Quảng trường 2/4' : 'Đang cập nhật',
      editionLabel: isNhaTrangDemo ? 'Mùa 4' : '',
      isNhaTrangDemo: isNhaTrangDemo,
      expoLabel: isNhaTrangDemo ? expoLabel : 'Chờ cập nhật',
    };
  }

  function renderMissingHero() {
    var meta = resolveHeroMeta();
    var titleYear = meta.year !== null && meta.year !== undefined ? ' ' + String(meta.year) : '';
    return (
      '<section id="hero" class="w-full bg-vm-canvas py-10 lg:py-14 px-4 lg:px-8 xl:px-10 scroll-mt-24">' +
        '<div class="w-full max-w-[1840px] mx-auto">' +
          '<div class="bg-vm-surface p-8 sm:p-12 rounded-vm-lg max-w-3xl mx-auto text-center space-y-5" data-missing-edition="true">' +
            '<div class="w-12 h-12 rounded-full bg-vm-warning-bg text-vm-warning flex items-center justify-center mx-auto">' +
              icon('alert-triangle', 'w-6 h-6') +
            '</div>' +
            '<div class="space-y-2">' +
              '<div class="text-xs font-sans font-semibold uppercase tracking-wide text-vm-warning">Chưa có dữ liệu mùa giải</div>' +
              '<h1 class="text-2xl sm:text-3xl font-display font-extrabold uppercase tracking-tight text-vm-navy">' +
                'Không tìm thấy ' + esc(meta.cityName + titleYear) +
              '</h1>' +
              '<p class="text-xs sm:text-sm font-sans text-vm-ink-muted max-w-xl mx-auto leading-relaxed">' +
                'Chặng hoặc mùa giải này hiện không có trong lịch dữ liệu. Hệ thống không tự động hiển thị nội dung của Nha Trang 2026 để tránh nhầm lẫn thông tin.' +
              '</p>' +
            '</div>' +
            '<div class="pt-1 flex items-center justify-center gap-3 flex-wrap">' +
              '<button type="button" id="vm-hero-back-open" class="px-5 py-2.5 bg-vm-brand hover:bg-vm-brand-hover text-white font-sans font-semibold text-xs sm:text-sm rounded-vm-md transition-colors cursor-pointer vm-focus">Về mùa đang mở bán</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderLeftColumn() {
    var s = VM.state;
    var meta = resolveHeroMeta();
    var phase = meta.isArchive ? 'post-race' : meta.isFutureSelling ? 'pre-race' : s.eventPhase;
    var rk = s.racekitStatus;

    var topLabel = meta.isArchive
      ? (meta.isDemoEdition ? 'Dữ liệu lưu trữ minh họa · Chuẩn AIMS' : 'Kết quả chính thức · Chuẩn AIMS')
      : phase === 'post-race'
      ? 'Kết quả chính thức · Chuẩn AIMS'
      : phase === 'prep-race'
      ? 'Giai đoạn chuẩn bị & Expo'
      : 'Giải chạy quốc tế · Chuẩn AIMS';

    var topBadge = meta.isArchive
      ? '<span class="text-[11px] font-sans font-semibold text-vm-ink-muted shrink-0">Đã diễn ra ' + esc(String(meta.year)) + '</span>'
      : phase === 'post-race'
      ? '<span class="text-[11px] font-sans font-semibold text-vm-success shrink-0">Đã hoàn thành</span>'
      : phase === 'prep-race'
      ? '<span class="text-[11px] font-sans font-semibold text-vm-warning shrink-0">Đang chuẩn bị Expo</span>'
      : '<span class="text-[11px] font-sans font-semibold text-vm-brand shrink-0">' + (meta.isFutureSelling ? 'Mở bán sớm ' + esc(String(meta.year)) : 'Mở bán Early Bird') + '</span>';

    var noticeBox = phase === 'pre-race'
      ? '<div class="mt-5 bg-vm-brand-soft px-4 py-3 rounded-vm-md flex items-center justify-between gap-2 text-xs">' +
          '<div class="flex items-center gap-2 min-w-0">' + icon('tag', 'w-3.5 h-3.5 text-vm-brand shrink-0') + '<span class="text-vm-ink font-medium text-[11px] sm:text-xs truncate">' + (meta.isNhaTrangDemo ? 'Ưu đãi Early Bird tiết kiệm đến <strong class="text-vm-brand">30%</strong>' : 'Lịch &amp; mức giá mùa <strong class="text-vm-brand">' + esc(String(meta.year)) + '</strong> đang cập nhật') + '</span></div>' +
          '<span class="font-mono text-[10px] text-vm-brand font-bold vm-tabular shrink-0">' + (meta.isNhaTrangDemo ? 'Còn 14 ngày' : 'Minh họa') + '</span>' +
        '</div>'
      : phase === 'prep-race'
      ? '<div class="mt-5 bg-vm-subtle px-4 py-3 rounded-vm-md flex items-center justify-between gap-2 text-xs">' +
          '<div class="flex items-center gap-2 min-w-0">' + icon('info', 'w-3.5 h-3.5 text-vm-navy shrink-0') + '<span class="text-vm-ink font-medium text-[11px] leading-snug">' + (rk === 'distributing' ? 'Hội chợ Expo đang mở · Quét QR nhận Racekit tại ' + esc(meta.venueLabel) : rk === 'closed' ? 'Đã đóng cổng nhận Kit · Chuẩn bị tập kết tại vạch xuất phát' : 'Đã đóng cổng vé · Tra cứu số BIB và lịch nhận Racekit') + '</span></div>' +
          '<span class="font-mono text-[10px] text-vm-navy font-semibold vm-tabular shrink-0">' + (rk === 'distributing' ? 'Đang mở' : rk === 'closed' ? '03:00' : esc(meta.expoLabel)) + '</span>' +
        '</div>'
      : '<div class="mt-5 bg-vm-success-soft px-4 py-3 rounded-vm-md flex items-center justify-between gap-2 text-xs">' +
          '<div class="flex items-center gap-2 min-w-0">' + icon('check-circle', 'w-3.5 h-3.5 text-vm-success shrink-0') + '<span class="text-vm-ink font-medium text-[11px] leading-snug">' + (meta.isNhaTrangDemo ? 'Giải đấu đã khép lại an toàn · Tra cứu thành tích chính thức' : 'Mùa giải ' + esc(meta.cityName + ' ' + meta.year) + ' đã kết thúc · Dữ liệu chi tiết đang là bản minh họa') + '</span></div>' +
          '<span class="font-mono text-[10px] text-vm-success font-semibold shrink-0">' + (meta.isNhaTrangDemo ? 'Chip-time' : 'Lưu trữ') + '</span>' +
        '</div>';

    var demoScopeNote = meta.isNhaTrangDemo
      ? ''
      : '<div class="mt-3 bg-vm-subtle px-3 py-2 rounded-vm-md flex items-start gap-1.5 text-[11px] text-vm-ink-muted leading-snug" data-demo-fallback="nhatrang">' +
          icon('info', 'w-3.5 h-3.5 text-vm-warning shrink-0 mt-0.5') +
          '<span>Chặng <strong class="text-vm-ink font-semibold">' + esc(meta.cityName + ' ' + meta.year) + '</strong> chưa có bộ nội dung riêng — phần chi tiết, giá vé &amp; ảnh bên dưới đang dùng bản minh họa Nha Trang 2026 (không phải dữ liệu thật).</span>' +
        '</div>';

    var actionsHtml = '';
    if (phase === 'pre-race') {
      actionsHtml =
        '<button type="button" id="btn-register-hero" data-cat="all" class="vm-hero-reg w-full py-3.5 bg-vm-brand hover:bg-vm-brand-hover text-white font-sans font-semibold text-sm tracking-wide rounded-vm-md transition-colors cursor-pointer flex items-center justify-center gap-2 vm-focus">' +
          icon('flag', 'w-4 h-4') + '<span>Đăng ký chạy ngay' + (meta.isFutureSelling ? ' (' + esc(String(meta.year)) + ')' : '') + '</span>' +
        '</button>' +
        '<div class="grid grid-cols-4 gap-2 mt-2.5 font-sans">' +
          [{ label: 'Cá nhân', id: 'individual' }, { label: 'Nhóm -25%', id: 'group' }, { label: 'Kun Kid', id: 'kun' }, { label: 'Doanh nghiệp', id: 'fpt' }]
            .map(function (item) {
              return '<button type="button" data-cat="' + item.id + '" class="vm-hero-reg py-2 px-1 bg-vm-subtle hover:bg-vm-muted text-[11px] font-medium text-vm-ink-secondary hover:text-vm-ink rounded-vm-md transition-colors text-center cursor-pointer truncate">' + esc(item.label) + '</button>';
            }).join('') +
        '</div>' +
        '<div class="mt-4 flex items-center justify-between text-[11px] text-vm-ink-muted">' +
          '<div class="flex items-center gap-2.5"><button type="button" data-jump="map" class="vm-hero-jump hover:text-vm-brand font-medium cursor-pointer transition-colors">Sơ đồ đường đua</button><span class="text-vm-line">·</span><button type="button" data-jump="race-info" class="vm-hero-jump hover:text-vm-brand font-medium cursor-pointer transition-colors">Thể lệ &amp; Expo</button></div>' +
          '<span class="font-mono text-vm-ink-secondary vm-tabular">Hotline: <strong class="text-vm-ink">0966 559 155</strong></span>' +
        '</div>';
    } else if (phase === 'prep-race') {
      actionsHtml =
        '<button type="button" id="btn-hero-prep" data-jump="prep-checkin" class="vm-hero-jump w-full py-3.5 bg-vm-brand hover:bg-vm-brand-hover text-white font-sans font-semibold text-sm tracking-wide rounded-vm-md transition-colors cursor-pointer flex items-center justify-center gap-2 vm-focus">' +
          icon('qr-code', 'w-4 h-4 text-white') +
          '<span>' + (rk === 'distributing' ? 'Check-in nhận Racekit ngay' : rk === 'closed' ? 'Tra cứu BIB &amp; Sơ đồ xuất phát' : 'Tra cứu số BIB &amp; Thông tin Expo') + '</span>' +
        '</button>' +
        '<div class="grid grid-cols-4 gap-2 mt-2.5 font-sans">' +
          [{ label: 'Tra cứu BIB', s: 'prep-checkin' }, { label: 'Lịch Expo', s: 'race-info' }, { label: 'Đường chạy', s: 'map' }, { label: 'Quy định COT', s: 'race-info' }]
            .map(function (item) {
              return '<button type="button" data-jump="' + item.s + '" class="vm-hero-jump py-2 px-1 bg-vm-subtle hover:bg-vm-muted text-[11px] font-medium text-vm-ink-secondary hover:text-vm-ink rounded-vm-md transition-colors text-center cursor-pointer truncate">' + esc(item.label) + '</button>';
            }).join('') +
        '</div>' +
        '<div class="mt-4 flex items-center justify-between text-[11px] text-vm-ink-muted flex-wrap gap-1">' +
          '<div class="flex items-center gap-2.5"><button type="button" data-jump="prep-checkin" class="vm-hero-jump hover:text-vm-brand font-medium cursor-pointer transition-colors">Check-in QR</button><span class="text-vm-line">·</span><button type="button" data-jump="race-info" class="vm-hero-jump hover:text-vm-brand font-medium cursor-pointer transition-colors">Lịch nhận Kit</button><span class="text-vm-line">·</span><button type="button" data-jump="map" class="vm-hero-jump hover:text-vm-brand font-medium cursor-pointer transition-colors">Trạm nước</button></div>' +
          '<span class="font-mono text-vm-ink-secondary vm-tabular">Expo: <strong class="text-vm-ink">0966 559 155</strong></span>' +
        '</div>';
    } else {
      actionsHtml =
        '<button type="button" id="btn-hero-results" data-jump="results" class="vm-hero-jump w-full py-3.5 bg-vm-brand hover:bg-vm-brand-hover text-white font-sans font-semibold text-sm tracking-wide rounded-vm-md transition-colors cursor-pointer flex items-center justify-center gap-2 vm-focus">' +
          icon('trophy', 'w-4 h-4 text-white') + '<span>Tra cứu kết quả ' + esc(String(meta.year)) + ' &amp; E-Certificate</span>' +
        '</button>' +
        '<div class="grid grid-cols-4 gap-2 mt-2.5 font-sans">' +
          [{ label: 'Tra cứu BIB', s: 'results' }, { label: 'BXH Podium', s: 'leaderboard' }, { label: 'Ảnh Finisher', s: 'photos' }, { label: 'Đường chạy', s: 'map' }]
            .map(function (item) {
              return '<button type="button" data-jump="' + item.s + '" class="vm-hero-jump py-2 px-1 bg-vm-subtle hover:bg-vm-muted text-[11px] font-medium text-vm-ink-secondary hover:text-vm-ink rounded-vm-md transition-colors text-center cursor-pointer truncate">' + esc(item.label) + '</button>';
            }).join('') +
        '</div>' +
        '<div class="mt-4 flex items-center justify-between text-[11px] text-vm-ink-muted flex-wrap gap-1">' +
          '<div class="flex items-center gap-2.5"><button type="button" data-jump="results" class="vm-hero-jump hover:text-vm-brand font-medium cursor-pointer transition-colors">Kết quả</button><span class="text-vm-line">·</span><button type="button" data-jump="photos" class="vm-hero-jump hover:text-vm-brand font-medium cursor-pointer transition-colors">Ảnh AI</button><span class="text-vm-line">·</span><button type="button" data-jump="leaderboard" class="vm-hero-jump hover:text-vm-brand font-medium cursor-pointer transition-colors">BXH Chung cuộc</button></div>' +
          '<span class="font-mono text-vm-ink-secondary vm-tabular">Hỗ trợ: <strong class="text-vm-ink">1900 633 003</strong></span>' +
        '</div>';
    }

    var editionBadgeHtml = meta.editionLabel
      ? '<span class="text-[10px] font-sans font-semibold bg-vm-navy text-white px-2 py-0.5 rounded-vm-sm tracking-wide">' + esc(meta.editionLabel) + '</span>'
      : '';

    return (
      '<div class="lg:col-span-5 flex flex-col justify-between bg-vm-surface p-6 sm:p-8 rounded-vm-lg">' +
        '<div>' +
          '<div class="flex items-center justify-between gap-2">' +
            '<span class="text-[11px] font-sans font-medium text-vm-ink-subtle">' + esc(topLabel) + '</span>' +
            topBadge +
          '</div>' +
          '<div class="mt-5">' +
            '<h1 class="text-4xl sm:text-[44px] font-display font-extrabold tracking-tight text-vm-navy leading-[1.02] uppercase vm-balance">VnExpress Marathon</h1>' +
            '<div class="text-2xl sm:text-3xl font-display font-bold text-vm-brand tracking-tight uppercase mt-1 flex items-center gap-3"><span>' + esc(meta.cityName + ' ' + meta.year) + '</span>' + editionBadgeHtml + '</div>' +
          '</div>' +
          '<div class="grid grid-cols-2 gap-3 mt-6">' +
            '<div class="p-3.5 bg-vm-subtle rounded-vm-md"><div class="flex items-center gap-1.5 text-vm-ink-subtle text-[10px] font-sans font-medium">' + icon('calendar', 'w-3.5 h-3.5 text-vm-brand') + '<span>Ngày thi đấu</span></div><div class="font-mono font-bold text-xs sm:text-sm text-vm-ink vm-tabular mt-1">' + esc(meta.dateLabel) + '</div></div>' +
            '<div class="p-3.5 bg-vm-subtle rounded-vm-md"><div class="flex items-center gap-1.5 text-vm-ink-subtle text-[10px] font-sans font-medium">' + icon('map-pin', 'w-3.5 h-3.5 text-vm-brand') + '<span>Địa điểm</span></div><div class="font-sans font-semibold text-xs sm:text-sm text-vm-ink mt-1 truncate">' + esc(meta.venueLabel) + '</div></div>' +
            '<div class="p-3.5 bg-vm-subtle rounded-vm-md"><div class="flex items-center gap-1.5 text-vm-ink-subtle text-[10px] font-sans font-medium">' + icon('award', 'w-3.5 h-3.5 text-vm-brand') + '<span>Tiêu chuẩn</span></div><div class="font-sans font-semibold text-xs sm:text-sm text-vm-ink mt-1">Chứng nhận AIMS</div></div>' +
            '<div class="p-3.5 bg-vm-subtle rounded-vm-md"><div class="flex items-center gap-1.5 text-vm-ink-subtle text-[10px] font-sans font-medium">' + icon('clock', 'w-3.5 h-3.5 text-vm-brand') + '<span>Giờ xuất phát</span></div><div class="font-mono font-bold text-xs sm:text-sm text-vm-ink vm-tabular mt-1">' + (meta.isNhaTrangDemo ? '03:00 – 05:30' : 'Đang cập nhật') + '</div></div>' +
          '</div>' +
          '<div class="mt-5">' +
            '<div class="text-[11px] font-sans text-vm-ink-subtle mb-2.5 flex items-center justify-between"><span>4 cự ly thi đấu đạt chuẩn AIMS</span><span class="font-mono text-[10px] text-vm-navy font-semibold">Chip-time</span></div>' +
            '<div class="grid grid-cols-4 gap-2 text-center">' +
              '<div class="bg-vm-subtle py-2 px-1 rounded-vm-md border-t-2" style="border-top-color:#9F1239;"><div class="font-display font-bold text-base leading-none text-vm-dist-42">42K</div><div class="font-mono text-[9px] text-vm-ink-subtle vm-tabular mt-1">COT 6h30</div></div>' +
              '<div class="bg-vm-subtle py-2 px-1 rounded-vm-md border-t-2" style="border-top-color:#0B192C;"><div class="font-display font-bold text-base leading-none text-vm-dist-21">21K</div><div class="font-mono text-[9px] text-vm-ink-subtle vm-tabular mt-1">COT 3h30</div></div>' +
              '<div class="bg-vm-subtle py-2 px-1 rounded-vm-md border-t-2" style="border-top-color:#0F766E;"><div class="font-display font-bold text-base leading-none text-vm-dist-10">10K</div><div class="font-mono text-[9px] text-vm-ink-subtle vm-tabular mt-1">COT 2h00</div></div>' +
              '<div class="bg-vm-subtle py-2 px-1 rounded-vm-md border-t-2" style="border-top-color:#334155;"><div class="font-display font-bold text-base leading-none text-vm-dist-5">5K</div><div class="font-mono text-[9px] text-vm-ink-subtle vm-tabular mt-1">COT 1h15</div></div>' +
            '</div>' +
          '</div>' +
          noticeBox +
          demoScopeNote +
        '</div>' +
        '<div class="mt-6">' + actionsHtml + '</div>' +
      '</div>'
    );
  }

  function renderSliderColumn() {
    var slides = VM.data.HERO_SLIDES;
    var activePhoto = slides[currentSlide];
    var activeImg = getSlideImage(currentSlide);
    var meta = resolveHeroMeta();
    var demoBadge = !meta.isNhaTrangDemo
      ? '<span class="absolute top-3.5 left-3.5 px-2.5 py-1 bg-vm-navy/85 backdrop-blur-xs rounded-vm-md text-[10px] font-sans font-semibold text-amber-300 z-20 pointer-events-none">Ảnh minh họa · Nha Trang 2026</span>'
      : '';

    return (
      '<div id="vm-hero-slider" class="lg:col-span-7 flex flex-col justify-between bg-vm-navy text-white rounded-vm-lg overflow-hidden relative">' +
        '<div id="vm-hero-viewport" class="relative w-full aspect-[16/10] sm:aspect-[16/9] min-h-[340px] sm:min-h-[420px] overflow-hidden group cursor-pointer bg-vm-navy select-none flex-1">' +
          '<img src="' + esc(activeImg) + '" alt="' + esc(activePhoto.title) + '" referrerpolicy="no-referrer" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />' +
          '<div class="absolute inset-0 bg-gradient-to-t from-[#0B192C]/90 via-[#0B192C]/35 to-[#0B192C]/15 pointer-events-none"></div>' +
          demoBadge +
          '<div class="absolute bottom-0 inset-x-0 p-5 sm:p-7 z-10 pointer-events-none">' +
            '<div class="flex items-center gap-2.5 mb-2">' +
              '<span class="px-2 py-0.5 bg-vm-brand text-white font-sans font-semibold text-[10px] tracking-wide rounded-vm-sm">' + esc(activePhoto.tag) + '</span>' +
              '<span class="text-[11px] font-mono text-slate-200 vm-tabular">' + esc(activePhoto.timeMoment) + '</span>' +
            '</div>' +
            '<h3 class="text-xl sm:text-2xl font-display font-bold tracking-tight text-white leading-tight uppercase">' + esc(activePhoto.title) + '</h3>' +
            '<p class="text-xs sm:text-sm text-slate-200 line-clamp-2 mt-1.5 font-sans max-w-xl leading-relaxed">' + esc(activePhoto.description) + '</p>' +
          '</div>' +
          '<button type="button" class="vm-hero-prev absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-vm-navy/75 hover:bg-vm-navy text-white rounded-full transition-all opacity-80 group-hover:opacity-100 cursor-pointer z-20" aria-label="Ảnh trước">' + icon('chevron-left', 'w-5 h-5') + '</button>' +
          '<button type="button" class="vm-hero-next absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-vm-navy/75 hover:bg-vm-navy text-white rounded-full transition-all opacity-80 group-hover:opacity-100 cursor-pointer z-20" aria-label="Ảnh tiếp theo">' + icon('chevron-right', 'w-5 h-5') + '</button>' +
          '<div class="absolute top-3.5 right-3.5 px-2.5 py-1 bg-vm-navy/80 backdrop-blur-xs rounded-vm-md text-[11px] font-sans font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center gap-1.5 z-20">' + icon('maximize-2', 'w-3.5 h-3.5') + '<span>Xem ảnh lớn</span></div>' +
        '</div>' +
        '<div class="relative z-10 px-4 sm:px-5 py-3.5 bg-vm-navy flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">' +
          '<div class="grid grid-cols-4 gap-2 w-full sm:w-auto">' +
            slides.map(function (slide, idx) {
              var active = currentSlide === idx;
              return (
                '<button type="button" data-slide="' + idx + '" class="vm-hero-thumb relative rounded-vm-md overflow-hidden aspect-[16/9] w-full sm:w-24 transition-all cursor-pointer bg-vm-navy-soft ' + (active ? 'ring-2 ring-vm-brand opacity-100' : 'opacity-55 hover:opacity-95') + '" aria-label="' + esc(slide.title) + '">' +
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
            '<div class="flex items-center gap-1.5">' +
              '<button type="button" class="vm-hero-prev p-1.5 bg-vm-navy-soft hover:bg-vm-navy-border rounded-vm-md text-slate-200 hover:text-white cursor-pointer transition-colors" aria-label="Slide trước">' + icon('chevron-left', 'w-3.5 h-3.5') + '</button>' +
              '<button type="button" class="vm-hero-next p-1.5 bg-vm-navy-soft hover:bg-vm-navy-border rounded-vm-md text-slate-200 hover:text-white cursor-pointer transition-colors" aria-label="Slide tiếp theo">' + icon('chevron-right', 'w-3.5 h-3.5') + '</button>' +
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
      '<div id="vm-hero-lightbox" class="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6 bg-[#0B192C]/90 backdrop-blur-md">' +
        '<div class="relative max-w-4xl w-full bg-vm-navy rounded-vm-lg overflow-hidden shadow-vm-raised flex flex-col">' +
          '<div class="flex items-center justify-between px-5 py-3.5 bg-vm-navy-soft text-white text-xs">' +
            '<div class="flex items-center gap-2.5"><span class="px-2 py-0.5 bg-vm-brand text-white font-sans font-semibold rounded-vm-sm text-[10px]">' + esc(lb.tag) + '</span><span class="text-slate-200 font-sans">' + esc(lb.location) + '</span></div>' +
            '<button type="button" id="vm-hero-lb-close" class="p-1.5 bg-vm-navy hover:bg-vm-navy-border rounded-vm-md text-slate-300 hover:text-white cursor-pointer transition-colors" aria-label="Đóng">' + icon('x', 'w-4 h-4') + '</button>' +
          '</div>' +
          '<div class="relative aspect-[16/9] max-h-[68vh] bg-[#081220] flex items-center justify-center overflow-hidden">' +
            '<img src="' + esc(img) + '" alt="' + esc(lb.title) + '" referrerpolicy="no-referrer" class="w-full h-full object-cover" />' +
          '</div>' +
          '<div class="p-5 sm:p-6 bg-vm-navy text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">' +
            '<div><h4 class="text-lg font-display font-bold uppercase tracking-tight text-white">' + esc(lb.title) + '</h4><p class="text-xs text-slate-300 mt-1 max-w-xl font-sans leading-relaxed">' + esc(lb.description) + '</p></div>' +
            '<button type="button" id="vm-hero-lb-close2" class="px-4 py-2 bg-vm-navy-soft hover:bg-vm-navy-border text-white text-xs font-sans font-medium rounded-vm-md cursor-pointer transition-colors shrink-0">Đóng</button>' +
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
    $el.on('click.vmHero', '#vm-hero-back-open', function () {
      if (VM.components.header && typeof VM.components.header.selectOpenSeason === 'function') {
        VM.components.header.selectOpenSeason();
      }
    });
    $el.on('click.vmHero', '.vm-hero-reg', function () {
      var cat = $(this).data('cat') || 'individual';
      var meta = resolveHeroMeta();
      if (!meta.exists || meta.isArchive) return;
      if (cat === 'all') {
        var regUrl = VM.components.header && typeof VM.components.header.getRegisterUrl === 'function'
          ? VM.components.header.getRegisterUrl(meta.cityId, meta.year)
          : VM.utils.editionUrl(meta.cityId, meta.year, true);
        window.location.href = regUrl;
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
      var meta = resolveHeroMeta();
      if (!meta.exists) {
        stopAutoplay();
        $el.html(renderMissingHero());
        bindEvents($el);
        return;
      }
      $el.html(
        '<section id="hero" class="w-full bg-vm-canvas py-8 lg:py-10 px-4 lg:px-8 xl:px-10 scroll-mt-24">' +
          '<div class="w-full max-w-[1840px] mx-auto">' +
            '<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">' +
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
