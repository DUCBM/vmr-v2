(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;

  var isDropdownOpen = false;
  var isMobileMenuOpen = false;
  var isMobileCompletedOpen = false;
  var isPageMode = false;

  function renderBrand(opts) {
    if (VM.components.brandLogo) {
      return VM.components.brandLogo(opts);
    }
    opts = opts || {};
    var compact = !!opts.compact;
    var cityText = opts.cityText ? ' ' + esc(opts.cityText) : '';
    return (
      '<div class="inline-flex items-center gap-2.5 select-none shrink-0">' +
        '<svg viewBox="0 0 53 46" class="' + (compact ? 'h-7' : 'h-9') + ' w-auto shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<path d="M39.3024 0H13.1008L0 23L13.1008 46H39.3024L52.4017 23L39.3024 0ZM10.1942 35.7938L5.82872 28.1232L11.6418 17.917L16.0059 25.5818L10.1942 35.7938ZM13.1079 15.3468L17.4776 7.67769L26.2016 23.0058L34.9298 7.67769L39.2953 15.341L26.2016 38.341L13.1079 15.3468ZM36.3958 25.5861L40.7599 17.9213L46.573 28.1276L42.2089 35.7923L36.3958 25.5861Z" fill="#E11D48"/>' +
        '</svg>' +
        '<div class="flex flex-col leading-none">' +
          '<div class="font-display font-extrabold tracking-tight uppercase ' + (compact ? 'text-lg' : 'text-xl sm:text-[22px]') + ' text-white whitespace-nowrap">' +
            'VnExpress <span class="text-rose-400">Marathon</span>' + cityText +
          '</div>' +
          (!compact ? '<span class="text-[10px] font-sans font-medium tracking-wide text-slate-400 mt-1 whitespace-nowrap">Hệ thống Giải chạy Quốc tế</span>' : '') +
        '</div>' +
      '</div>'
    );
  }

  function renderUserButton(user, isMobile) {
    if (user) {
      var initial = String(user.name || 'U').split(' ').slice(-1)[0].charAt(0).toUpperCase();
      var avatarInner = user.avatar
        ? '<img src="' + esc(user.avatar) + '" alt="' + esc(user.name) + '" referrerpolicy="no-referrer" class="w-full h-full object-cover" />'
        : '<span class="text-xs">' + esc(initial) + '</span>';
      return (
        '<button type="button" id="' + (isMobile ? 'vm-auth-open-mobile' : 'vm-auth-open-btn') + '" class="relative group p-0.5 rounded-full ' + (isMobile ? '' : 'hover:ring-2 hover:ring-rose-400/60 transition-all ') + 'cursor-pointer shrink-0 vm-focus" title="' + esc(user.name) + ' - Đã đăng nhập (Bấm để xem thông tin / Đăng xuất)" aria-label="Tài khoản cá nhân">' +
          '<div class="w-8 h-8 rounded-full bg-vm-navy-soft text-white font-sans font-bold text-xs flex items-center justify-center border border-vm-navy-border overflow-hidden shadow-xs">' + avatarInner + '</div>' +
          '<span class="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-vm-navy"></span>' +
        '</button>'
      );
    }
    if (isMobile) {
      return (
        '<button type="button" id="vm-auth-open-mobile" class="flex items-center gap-1.5 px-3 py-1.5 bg-white text-vm-navy rounded-vm-md font-sans text-xs font-semibold cursor-pointer vm-focus">' +
          icon('user', 'w-3.5 h-3.5') +
          '<span>Đăng nhập</span>' +
        '</button>'
      );
    }
    return (
      '<button type="button" id="vm-auth-open-btn" class="flex items-center gap-1.5 bg-vm-navy-soft border border-vm-navy-border hover:border-slate-400 text-slate-200 hover:text-white px-3 py-1.5 rounded-vm-md text-xs font-medium cursor-pointer transition-colors font-sans vm-focus" title="Đăng nhập / Đăng ký">' +
        icon('user', 'w-3.5 h-3.5') +
        '<span>Đăng nhập</span>' +
      '</button>'
    );
  }

  function renderHtml() {
    var s = VM.state;
    var cities = VM.data.EVENT_CITIES;
    var activeAndUpcoming = cities.filter(function (c) { return !c.isCompleted; });
    var completedCities = cities.filter(function (c) { return c.isCompleted; });
    var currentCityData = cities.find(function (c) { return c.id === s.activeCity; }) || cities[0];
    var displayedCities = s.hideCompletedRaces ? activeAndUpcoming : cities;
    var cartCount = VM.store.getCartCount();

    var wireframeBar =
      '<div class="bg-[#081220] text-slate-200 text-xs px-3 sm:px-4 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-2 border-b border-vm-navy-border">' +
        '<div class="flex items-center gap-2">' +
          icon('sliders', 'w-3.5 h-3.5 text-rose-400 shrink-0') +
          '<span class="font-sans text-[11px] font-semibold tracking-wide text-slate-200">Xem trước vòng đời giải</span>' +
        '</div>' +
        '<div class="flex items-center gap-2 flex-wrap">' +
          '<div class="flex items-center bg-vm-navy border border-vm-navy-border p-0.5 rounded-vm-md text-[10px] sm:text-[11px] font-sans">' +
            '<button type="button" data-phase="pre-race" title="Giai đoạn 1: Mở bán vé, bảng giá, sơ đồ đường chạy" class="vm-phase-btn px-2.5 py-0.5 rounded-vm-sm font-semibold transition-colors cursor-pointer ' + (s.eventPhase === 'pre-race' ? 'bg-vm-brand text-white' : 'text-slate-300 hover:text-white') + '">1. Trước giải</button>' +
            '<button type="button" data-phase="prep-race" title="Giai đoạn 2: Đã đóng vé, chuẩn bị công tác tổ chức, nhận Racekit & Expo" class="vm-phase-btn px-2.5 py-0.5 rounded-vm-sm font-semibold transition-colors cursor-pointer ' + (s.eventPhase === 'prep-race' ? 'bg-vm-brand text-white' : 'text-slate-300 hover:text-white') + '">2. Chuẩn bị &amp; Expo</button>' +
            '<button type="button" data-phase="post-race" title="Giai đoạn 3: Tra cứu BIB, bục podium, chứng nhận e-certificate & ảnh AI" class="vm-phase-btn px-2.5 py-0.5 rounded-vm-sm font-semibold transition-colors cursor-pointer ' + (s.eventPhase === 'post-race' ? 'bg-vm-brand text-white' : 'text-slate-300 hover:text-white') + '">3. Sau giải</button>' +
          '</div>' +
          (s.eventPhase === 'prep-race' && !isPageMode
            ? '<div class="hidden xl:flex items-center gap-1.5 ml-1.5 pl-2 border-l border-vm-navy-border text-[10px] font-sans">' +
                '<span class="text-slate-400">Expo:</span>' +
                '<div class="flex items-center bg-vm-navy border border-vm-navy-border rounded-vm-md p-0.5">' +
                  '<button type="button" data-expo="upcoming" class="vm-expo-btn px-2 py-0.5 rounded-vm-sm font-semibold cursor-pointer transition-colors ' + (s.racekitStatus === 'upcoming' ? 'bg-white text-vm-navy' : 'text-slate-300 hover:text-white') + '">Chưa mở phát</button>' +
                  '<button type="button" data-expo="distributing" class="vm-expo-btn px-2 py-0.5 rounded-vm-sm font-semibold cursor-pointer transition-colors ' + (s.racekitStatus === 'distributing' ? 'bg-white text-vm-navy' : 'text-slate-300 hover:text-white') + '">Đang phát Kit</button>' +
                  '<button type="button" data-expo="closed" class="vm-expo-btn px-2 py-0.5 rounded-vm-sm font-semibold cursor-pointer transition-colors ' + (s.racekitStatus === 'closed' ? 'bg-white text-vm-navy' : 'text-slate-300 hover:text-white') + '">Đã đóng quầy</button>' +
                '</div>' +
              '</div>'
            : '') +
          '<div class="hidden lg:flex items-center gap-1.5 ml-1.5 pl-2 border-l border-vm-navy-border text-[10px] font-sans">' +
            '<span class="text-slate-400">Giải đã xong:</span>' +
            '<button type="button" id="vm-hide-completed-btn" class="px-2 py-0.5 rounded-vm-sm font-semibold border cursor-pointer transition-colors ' + (s.hideCompletedRaces ? 'bg-vm-navy-soft text-slate-200 border-vm-navy-border' : 'text-slate-300 border-transparent hover:text-white') + '">' +
              (s.hideCompletedRaces ? 'Đang ẩn (' + completedCities.length + ')' : 'Hiện tất cả') +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="flex items-center gap-3 text-[11px] font-sans">' +
          '<label class="flex items-center gap-1.5 cursor-pointer text-slate-300 hover:text-white select-none">' +
            '<input id="vm-grid-toggle" type="checkbox" class="accent-rose-600 rounded cursor-pointer"' + (s.wireframeGrid ? ' checked' : '') + ' />' +
            '<span>Lưới Blueprint</span>' +
          '</label>' +
        '</div>' +
      '</div>';

    var cityButtons = displayedCities
      .map(function (city) {
        var isSelected = s.activeCity === city.id;
        return (
          '<button type="button" data-city="' + esc(city.id) + '" class="vm-city-btn relative px-3.5 py-2 text-center font-semibold transition-colors cursor-pointer flex flex-col items-center justify-center shrink-0 ' +
            (isSelected ? 'bg-vm-navy text-white' : 'text-slate-300 hover:text-white hover:bg-vm-navy/50') +
          '">' +
            '<span class="text-[11px] font-sans uppercase tracking-wide leading-tight whitespace-nowrap">' + esc(city.name) + '</span>' +
            '<span class="text-[10px] font-mono vm-tabular ' + (isSelected ? 'text-rose-300' : 'text-slate-400') + ' mt-0.5">' + esc(city.date) + '</span>' +
            (isSelected ? '<span class="absolute bottom-0 inset-x-0 h-[2.5px] bg-vm-brand"></span>' : '') +
          '</button>'
        );
      })
      .join('');

    var tempArchivedChip =
      s.hideCompletedRaces && currentCityData && currentCityData.isCompleted
        ? '<div class="px-3 py-1.5 bg-vm-navy/90 flex items-center gap-2 text-slate-200 shrink-0">' +
            '<span class="text-[10px] px-1.5 py-0.5 rounded-vm-sm bg-vm-navy-border text-slate-300 font-sans font-medium">Lưu trữ</span>' +
            '<span class="text-[11px] font-sans font-semibold text-white uppercase">' + esc(currentCityData.name) + ' (' + esc(currentCityData.date) + ')</span>' +
          '</div>'
        : '';

    var archiveDropdown =
      s.hideCompletedRaces && completedCities.length > 0
        ? '<div class="relative shrink-0 ml-3 py-1">' +
            '<button type="button" id="vm-archive-toggle" class="flex items-center gap-1.5 px-2.5 py-1.5 rounded-vm-md text-[11px] font-sans font-medium text-slate-300 hover:text-white bg-vm-navy hover:bg-vm-navy-border/70 border border-vm-navy-border transition-colors cursor-pointer">' +
              icon('archive', 'w-3.5 h-3.5 text-slate-400') +
              '<span class="hidden sm:inline">Giải đã kết thúc</span>' +
              '<span class="sm:hidden">Đã xong</span>' +
              '<span class="px-1.5 py-[1px] rounded-vm-sm bg-vm-navy-border text-slate-200 text-[10px] font-mono font-bold vm-tabular">' + completedCities.length + '</span>' +
              icon('chevron-down', 'w-3 h-3 text-slate-400 transition-transform' + (isDropdownOpen ? ' rotate-180' : '')) +
            '</button>' +
            (isDropdownOpen
              ? '<div class="absolute right-0 top-full mt-1.5 w-72 bg-vm-navy border border-vm-navy-border rounded-vm-lg shadow-2xl py-2 z-50 vm-fade-in">' +
                  '<div class="px-3.5 py-1.5 border-b border-vm-navy-border text-[10px] font-sans font-semibold uppercase tracking-wide text-slate-400 flex items-center justify-between">' +
                    '<span>Giải đã kết thúc 2026</span>' +
                    '<span class="font-mono vm-tabular">' + completedCities.length + ' chặng</span>' +
                  '</div>' +
                  '<div class="p-1.5 space-y-1">' +
                    completedCities
                      .map(function (city) {
                        var isCur = s.activeCity === city.id;
                        return (
                          '<button type="button" data-city="' + esc(city.id) + '" class="vm-city-btn w-full text-left px-3 py-2 rounded-vm-md flex items-center justify-between text-xs transition-colors cursor-pointer ' +
                            (isCur ? 'bg-vm-brand/20 text-white font-semibold' : 'text-slate-300 hover:bg-vm-navy-soft hover:text-white') +
                          '">' +
                            '<div>' +
                              '<div class="flex items-center gap-1.5">' +
                                '<span class="font-semibold">' + esc(city.name) + '</span>' +
                                '<span class="text-[9px] px-1.5 py-[1px] bg-vm-navy-border text-slate-300 rounded-vm-sm font-sans">Đã diễn ra</span>' +
                              '</div>' +
                              '<div class="text-[10px] text-slate-400 font-mono vm-tabular mt-0.5">' + esc(city.date) + '</div>' +
                            '</div>' +
                            '<span class="text-[11px] text-rose-300 font-sans font-medium shrink-0 ml-2">Xem lại →</span>' +
                          '</button>'
                        );
                      })
                      .join('') +
                  '</div>' +
                  '<div class="px-3.5 pt-1.5 pb-1 border-t border-vm-navy-border text-[10px] text-slate-400 font-sans leading-tight">Đã ẩn khỏi menu chính để ưu tiên các chặng đang mở đăng ký.</div>' +
                '</div>'
              : '') +
          '</div>'
        : '';

    var completedBanner =
      currentCityData && currentCityData.isCompleted && !isPageMode
        ? '<div class="bg-vm-navy text-slate-200 border-b border-vm-navy-border px-4 lg:px-8 py-2.5 text-xs flex flex-wrap items-center justify-between gap-2">' +
            '<div class="flex items-center gap-2">' +
              icon('archive', 'w-3.5 h-3.5 text-amber-400 shrink-0') +
              '<span>Giải <strong>VnExpress Marathon ' + esc(currentCityData.name) + ' 2026</strong> đã diễn ra ngày ' + esc(currentCityData.date) + '. Bạn đang xem dữ liệu lưu trữ (kết quả và thư viện ảnh).</span>' +
            '</div>' +
            '<div class="flex items-center gap-2">' +
              '<button type="button" data-jump="results" class="vm-jump-btn px-2.5 py-1 bg-vm-navy-soft hover:bg-vm-navy-border text-white text-[11px] font-medium rounded-vm-md border border-vm-navy-border cursor-pointer transition-colors">Xem kết quả</button>' +
              '<button type="button" data-city="nhatrang" class="vm-city-btn px-2.5 py-1 bg-vm-brand hover:bg-vm-brand-hover text-white font-semibold text-[11px] rounded-vm-md cursor-pointer transition-colors">Về chặng Nha Trang</button>' +
            '</div>' +
          '</div>'
        : '';

    var subNavItems = '';
    var subNavCta = '';
    if (s.eventPhase === 'pre-race') {
      subNavItems =
        '<button type="button" data-jump="pricing" class="vm-jump-btn font-semibold text-vm-brand hover:text-vm-brand-hover transition-colors whitespace-nowrap cursor-pointer border-b-2 border-vm-brand py-1">Bảng giá vé</button>' +
        '<button type="button" data-jump="map" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Bản đồ đường chạy</button>' +
        '<button type="button" data-jump="race-info" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Lịch trình Expo &amp; Thể lệ</button>' +
        '<button type="button" data-jump="news" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Tin tức</button>' +
        '<button type="button" data-jump="results" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Kết quả 2025</button>' +
        '<button type="button" data-jump="leaderboard" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Podium 2025</button>' +
        '<button type="button" data-jump="sponsors" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Đối tác</button>';
      subNavCta =
        '<a href="' + esc(VM.utils.url(s.activeCity + '/register')) + '" class="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 bg-vm-brand hover:bg-vm-brand-hover text-white rounded-vm-md text-xs font-sans font-semibold transition-colors cursor-pointer vm-focus"><span>Đăng ký vé</span></a>';
    } else if (s.eventPhase === 'prep-race') {
      subNavItems =
        '<button type="button" data-jump="prep-checkin" class="vm-jump-btn font-semibold text-vm-brand hover:text-vm-brand-hover transition-colors whitespace-nowrap cursor-pointer border-b-2 border-vm-brand py-1">' + (s.racekitStatus === 'distributing' ? 'Check-in nhận Racekit' : 'Tra cứu số BIB &amp; Expo') + '</button>' +
        '<button type="button" data-jump="race-info" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Lịch Expo &amp; Giờ chạy</button>' +
        '<button type="button" data-jump="map" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Đường chạy &amp; Trạm nước</button>' +
        '<button type="button" data-jump="news" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Thông báo BTC</button>' +
        '<button type="button" data-jump="results" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Kết quả 2025</button>' +
        '<button type="button" data-jump="sponsors" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Đối tác</button>';
      subNavCta =
        '<button type="button" data-jump="prep-checkin" class="vm-jump-btn hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 bg-vm-brand hover:bg-vm-brand-hover text-white rounded-vm-md text-xs font-sans font-semibold transition-colors cursor-pointer vm-focus"><span>Nhận Racekit</span></button>';
    } else {
      subNavItems =
        '<button type="button" data-jump="results" class="vm-jump-btn font-semibold text-vm-brand hover:text-vm-brand-hover transition-colors whitespace-nowrap cursor-pointer border-b-2 border-vm-brand py-1">Tra cứu kết quả 2026</button>' +
        '<button type="button" data-jump="leaderboard" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Bảng xếp hạng Podium</button>' +
        '<button type="button" data-jump="photos" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Thư viện ảnh 2026</button>' +
        '<button type="button" data-jump="news" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Tin tức</button>' +
        '<button type="button" data-jump="map" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Đường chạy</button>' +
        '<button type="button" data-jump="sponsors" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Đối tác</button>';
      subNavCta =
        '<button type="button" data-jump="results" class="vm-jump-btn hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 bg-vm-brand hover:bg-vm-brand-hover text-white rounded-vm-md text-xs font-sans font-semibold transition-colors cursor-pointer vm-focus"><span>Tra cứu BIB</span></button>';
    }

    var mobileMenuHtml = isMobileMenuOpen
      ? '<div class="md:hidden bg-vm-navy text-white px-4 py-4 border-b border-vm-navy-border space-y-3">' +
          '<div class="grid grid-cols-2 gap-2 text-xs font-sans">' +
            '<button type="button" data-jump="map" class="vm-jump-btn text-left p-2.5 bg-vm-navy-soft rounded-vm-md hover:bg-vm-navy-border transition-colors">Đường chạy</button>' +
            '<button type="button" data-jump="news" class="vm-jump-btn text-left p-2.5 bg-vm-navy-soft rounded-vm-md hover:bg-vm-navy-border transition-colors">Tin tức</button>' +
            '<button type="button" data-jump="race-info" class="vm-jump-btn text-left p-2.5 bg-vm-navy-soft rounded-vm-md hover:bg-vm-navy-border transition-colors">Thông tin cuộc đua</button>' +
            '<button type="button" data-jump="photos" class="vm-jump-btn text-left p-2.5 bg-vm-navy-soft rounded-vm-md hover:bg-vm-navy-border transition-colors">Thư viện ảnh</button>' +
            '<button type="button" data-jump="leaderboard" class="vm-jump-btn text-left p-2.5 bg-vm-navy-soft rounded-vm-md hover:bg-vm-navy-border transition-colors">Bảng xếp hạng</button>' +
            '<button type="button" data-jump="pricing" class="vm-jump-btn text-left p-2.5 bg-vm-navy-soft rounded-vm-md hover:bg-vm-navy-border transition-colors">Bảng giá vé</button>' +
          '</div>' +
          (completedCities.length > 0
            ? '<div class="pt-2 border-t border-vm-navy-border">' +
                '<button type="button" id="vm-mobile-completed-toggle" class="w-full flex items-center justify-between text-xs text-slate-300 hover:text-white py-1 font-sans cursor-pointer">' +
                  '<div class="flex items-center gap-1.5">' + icon('archive', 'w-3.5 h-3.5') + '<span>Giải đã kết thúc (' + completedCities.length + ')</span></div>' +
                  icon('chevron-down', 'w-3.5 h-3.5 transition-transform' + (isMobileCompletedOpen ? ' rotate-180' : '')) +
                '</button>' +
                (isMobileCompletedOpen
                  ? '<div class="grid grid-cols-1 gap-1 mt-2 pl-2 text-xs">' +
                      completedCities
                        .map(function (city) {
                          return (
                            '<button type="button" data-city="' + esc(city.id) + '" class="vm-city-btn text-left py-1.5 px-2 rounded-vm-md text-slate-300 hover:text-white hover:bg-vm-navy-soft flex items-center justify-between cursor-pointer">' +
                              '<div class="flex items-center gap-2"><span>' + esc(city.name) + '</span><span class="text-[10px] text-slate-400 font-mono vm-tabular">' + esc(city.date) + '</span></div>' +
                              '<span class="text-[11px] text-rose-300 font-sans">Xem lại →</span>' +
                            '</button>'
                          );
                        })
                        .join('') +
                    '</div>'
                  : '') +
              '</div>'
            : '') +
          '<div class="pt-3 border-t border-vm-navy-border flex items-center justify-between text-xs text-slate-300">' +
            '<div class="flex items-center gap-1.5 font-mono vm-tabular">' + icon('phone', 'w-3.5 h-3.5 text-slate-400') + '<span>0966 559 155</span></div>' +
            '<div class="flex items-center gap-2">' +
              '<a href="' + esc(VM.utils.url('cart')) + '" class="relative p-1.5 bg-vm-navy-soft hover:bg-vm-navy-border text-white rounded-vm-md border border-vm-navy-border cursor-pointer" title="Giỏ hàng">' +
                icon('shopping-bag', 'w-4 h-4 text-slate-200') +
                (cartCount > 0 ? '<span class="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-vm-brand text-white font-mono font-bold text-[9px] vm-tabular flex items-center justify-center">' + cartCount + '</span>' : '') +
              '</a>' +
              renderUserButton(s.currentUser, true) +
            '</div>' +
          '</div>' +
        '</div>'
      : '';

    return (
      '<header class="w-full bg-vm-surface relative z-20">' +
        wireframeBar +
        '<div class="bg-vm-navy text-white px-4 lg:px-8 xl:px-10 py-3">' +
          '<div class="w-full max-w-[1840px] mx-auto flex items-center justify-between gap-4">' +
            '<div class="flex items-center gap-4">' +
              '<a href="' + esc(VM.utils.url(s.activeCity)) + '" class="flex items-center cursor-pointer vm-focus rounded-vm-md" aria-label="Trang chủ VnExpress Marathon">' +
                renderBrand({ theme: 'dark', compact: false }) +
              '</a>' +
            '</div>' +
            '<div class="hidden md:flex items-center gap-5 text-xs font-sans text-slate-200">' +
              '<button type="button" data-jump="sponsors" class="vm-jump-btn hover:text-white transition-colors cursor-pointer">Mời hợp tác</button>' +
              '<button type="button" data-jump="photos" class="vm-jump-btn hover:text-white transition-colors cursor-pointer">Thư viện ảnh</button>' +
              '<button type="button" data-jump="race-info" class="vm-jump-btn hover:text-white transition-colors cursor-pointer">Câu hỏi thường gặp</button>' +
              '<button type="button" data-jump="race-info" class="vm-jump-btn hover:text-white transition-colors cursor-pointer">Hướng dẫn</button>' +
              '<div class="h-4 w-px bg-vm-navy-border"></div>' +
              '<div class="flex items-center gap-1.5 text-slate-200">' + icon('phone', 'w-3.5 h-3.5 text-rose-400') + '<span class="font-mono text-xs vm-tabular">0966 559 155</span></div>' +
              '<div class="flex items-center gap-1 border border-vm-navy-border bg-vm-navy-soft px-2 py-1 rounded-vm-md text-[11px]">' +
                icon('globe', 'w-3 h-3 text-slate-400') +
                '<button type="button" data-lang="VN" class="vm-lang-btn font-bold px-1 rounded-vm-sm cursor-pointer ' + (s.lang === 'VN' ? 'text-white' : 'text-slate-400 hover:text-slate-200') + '">VN</button>' +
                '<span class="text-slate-600">|</span>' +
                '<button type="button" data-lang="EN" class="vm-lang-btn font-bold px-1 rounded-vm-sm cursor-pointer ' + (s.lang === 'EN' ? 'text-white' : 'text-slate-400 hover:text-slate-200') + '">EN</button>' +
              '</div>' +
              '<a href="' + esc(VM.utils.url('cart')) + '" class="relative p-1.5 bg-vm-navy-soft border border-vm-navy-border hover:border-slate-400 rounded-vm-md text-slate-200 hover:text-white transition-colors cursor-pointer vm-focus" title="Xem giỏ hàng &amp; quản lý vé" aria-label="Giỏ hàng">' +
                icon('shopping-bag', 'w-4 h-4') +
                (cartCount > 0 ? '<span class="absolute -top-1.5 -right-1.5 min-w-[17px] h-[17px] px-1 rounded-full bg-vm-brand text-white font-mono font-bold text-[10px] vm-tabular flex items-center justify-center shadow-xs">' + cartCount + '</span>' : '') +
              '</a>' +
              renderUserButton(s.currentUser, false) +
            '</div>' +
            '<button type="button" id="vm-mobile-menu-btn" class="md:hidden p-1.5 rounded-vm-md border border-vm-navy-border bg-vm-navy-soft text-slate-200 hover:text-white cursor-pointer" aria-label="Mở menu">' +
              icon(isMobileMenuOpen ? 'x' : 'menu', 'w-5 h-5') +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="bg-vm-navy-soft border-b border-vm-navy-border">' +
          '<div class="w-full max-w-[1840px] mx-auto px-4 lg:px-8 xl:px-10 flex items-center justify-between text-xs">' +
            '<div class="flex items-center divide-x divide-vm-navy-border/60 overflow-x-auto scrollbar-thin">' +
              '<div class="py-2.5 pr-4 flex items-center gap-2 shrink-0">' +
                '<span class="font-display font-bold text-slate-200 uppercase tracking-wider text-sm vm-tabular">Mùa 2026</span>' +
              '</div>' +
              cityButtons +
              tempArchivedChip +
            '</div>' +
            archiveDropdown +
          '</div>' +
        '</div>' +
        completedBanner +
        '<div class="bg-vm-surface border-b border-vm-line-subtle">' +
          '<div class="w-full max-w-[1840px] mx-auto px-4 lg:px-8 xl:px-10 py-2 flex items-center justify-between text-xs font-sans gap-4">' +
            '<div class="flex items-center gap-5 sm:gap-6 overflow-x-auto scrollbar-none">' + subNavItems + '</div>' +
            '<div class="flex items-center gap-2 shrink-0">' +
              subNavCta +
              '<button type="button" data-jump="sponsors" class="vm-jump-btn hidden md:flex items-center gap-1 text-xs font-semibold text-vm-ink-secondary hover:text-vm-ink border border-vm-line px-3 py-1.5 rounded-vm-md bg-vm-subtle hover:bg-vm-muted transition-colors cursor-pointer"><span>Tài trợ</span>' + icon('external-link', 'w-3 h-3') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        mobileMenuHtml +
      '</header>'
    );
  }

  function rerender() {
    VM.components.header.render('#vm-header-root', { isPageMode: isPageMode });
  }

  function bindEvents($el) {
    $el.off('.vmHeader');
    $el.on('click.vmHeader', '.vm-phase-btn', function () {
      VM.store.setEventPhase($(this).data('phase'));
    });
    $el.on('click.vmHeader', '.vm-expo-btn', function () {
      VM.store.setRacekitStatus($(this).data('expo'));
    });
    $el.on('click.vmHeader', '#vm-hide-completed-btn', function () {
      VM.state.hideCompletedRaces = !VM.state.hideCompletedRaces;
      isDropdownOpen = false;
      rerender();
    });
    $el.on('change.vmHeader', '#vm-grid-toggle', function () {
      VM.store.setWireframeGrid(this.checked);
    });
    $el.on('click.vmHeader', '.vm-city-btn', function () {
      var cityId = $(this).data('city');
      isDropdownOpen = false;
      isMobileMenuOpen = false;
      if (isPageMode) {
        window.location.href = VM.utils.url(cityId);
        return;
      }
      VM.store.setActiveCity(cityId);
    });
    $el.on('click.vmHeader', '#vm-archive-toggle', function (e) {
      e.stopPropagation();
      isDropdownOpen = !isDropdownOpen;
      rerender();
    });
    $el.on('click.vmHeader', '.vm-lang-btn', function () {
      VM.state.lang = $(this).data('lang');
      rerender();
    });
    $el.on('click.vmHeader', '#vm-auth-open-btn, #vm-auth-open-mobile', function () {
      isMobileMenuOpen = false;
      if (VM.modals.auth && VM.modals.auth.open) VM.modals.auth.open();
    });
    $el.on('click.vmHeader', '#vm-mobile-menu-btn', function () {
      isMobileMenuOpen = !isMobileMenuOpen;
      rerender();
    });
    $el.on('click.vmHeader', '#vm-mobile-completed-toggle', function () {
      isMobileCompletedOpen = !isMobileCompletedOpen;
      rerender();
    });
    $el.on('click.vmHeader', '.vm-jump-btn', function () {
      var id = $(this).data('jump');
      isMobileMenuOpen = false;
      if (isPageMode) {
        window.location.href = VM.utils.url(VM.state.activeCity) + '#' + id;
        return;
      }
      rerender();
      VM.store.navigateSection(id);
    });
  }

  $(document).on('click.vmHeaderOutside', function () {
    if (isDropdownOpen) {
      isDropdownOpen = false;
      rerender();
    }
  });

  VM.components.header = {
    render: function (selector, opts) {
      if (opts && typeof opts.isPageMode === 'boolean') {
        isPageMode = opts.isPageMode;
      }
      var $el = $(selector);
      if (!$el.length) return;
      $el.html(renderHtml());
      bindEvents($el);
    },
  };
})(window, jQuery);
