(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;

  var isVisible = false;
  var isCityMenuOpen = false;
  var activeSection = 'pricing';
  var boundWindow = false;
  var targetSelector = '#vm-sticky-nav-root';

  function getNavItems() {
    if (VM.state.eventPhase === 'pre-race') {
      return [
        { id: 'pricing', label: 'Bảng giá vé', badge: 'HOT' },
        { id: 'map', label: 'Đường chạy' },
        { id: 'race-info', label: 'Lịch Expo & Thể lệ' },
        { id: 'news', label: 'Tin tức' },
        { id: 'results', label: 'Kết quả 2025' },
        { id: 'leaderboard', label: 'Podium' },
        { id: 'photos', label: 'Thư viện ảnh' },
        { id: 'sponsors', label: 'Đối tác' },
      ];
    }
    if (VM.state.eventPhase === 'prep-race') {
      return [
        { id: 'prep-checkin', label: 'Tra cứu BIB nhận Kit', badge: 'EXPO' },
        { id: 'race-info', label: 'Lịch Expo & Giờ chạy' },
        { id: 'map', label: 'Đường chạy & Trạm nước' },
        { id: 'news', label: 'Thông báo BTC' },
        { id: 'results', label: 'Kết quả 2025' },
        { id: 'sponsors', label: 'Đối tác' },
      ];
    }
    return [
      { id: 'results', label: 'Tra cứu BIB', badge: 'LIVE' },
      { id: 'leaderboard', label: 'BXH Podium' },
      { id: 'photos', label: 'Ảnh AI' },
      { id: 'news', label: 'Tin tức & Phóng sự' },
      { id: 'map', label: 'Đường chạy' },
      { id: 'sponsors', label: 'Đối tác' },
    ];
  }

  function renderHtml() {
    if (!isVisible) return '';
    var s = VM.state;
    var cities = VM.data.EVENT_CITIES;
    var currentCity = cities.find(function (c) { return c.id === s.activeCity; }) || {
      id: s.activeCity,
      name: String(s.activeCity).toUpperCase(),
      date: '2026',
    };
    var navItems = getNavItems();
    var cartCount = VM.store.getCartCount();

    var ctaDesktop =
      s.eventPhase === 'pre-race'
        ? '<a href="' + esc(VM.utils.url(s.activeCity + '/register')) + '" class="px-3.5 py-1.5 bg-white hover:bg-zinc-100 text-zinc-950 font-mono font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer shadow-xs whitespace-nowrap shrink-0">Đăng ký vé</a>'
        : s.eventPhase === 'prep-race'
        ? '<button type="button" data-jump="prep-checkin" class="vm-sticky-jump px-3.5 py-1.5 bg-white hover:bg-zinc-100 text-zinc-950 font-mono font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer shadow-xs whitespace-nowrap shrink-0">' + (s.racekitStatus === 'distributing' ? 'Nhận Racekit' : 'Tra cứu BIB') + '</button>'
        : '<button type="button" data-jump="results" class="vm-sticky-jump px-3.5 py-1.5 bg-white hover:bg-zinc-100 text-zinc-950 font-mono font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer shadow-xs whitespace-nowrap shrink-0">Tra cứu BIB</button>';

    var ctaMobile =
      s.eventPhase === 'pre-race'
        ? '<a href="' + esc(VM.utils.url(s.activeCity + '/register')) + '" class="px-2.5 py-1 bg-white hover:bg-zinc-100 text-zinc-950 font-mono font-bold text-[11px] uppercase tracking-wider rounded cursor-pointer whitespace-nowrap">Đăng ký vé</a>'
        : s.eventPhase === 'prep-race'
        ? '<button type="button" data-jump="prep-checkin" class="vm-sticky-jump px-2.5 py-1 bg-white hover:bg-zinc-100 text-zinc-950 font-mono font-bold text-[11px] uppercase tracking-wider rounded cursor-pointer whitespace-nowrap">' + (s.racekitStatus === 'distributing' ? 'Nhận Racekit' : 'Tra cứu BIB') + '</button>'
        : '<button type="button" data-jump="results" class="vm-sticky-jump px-2.5 py-1 bg-white hover:bg-zinc-100 text-zinc-950 font-mono font-bold text-[11px] uppercase tracking-wider rounded cursor-pointer whitespace-nowrap">Tra cứu BIB</button>';

    var desktopDropdown = isCityMenuOpen
      ? '<div class="absolute left-0 top-full mt-2 w-64 bg-zinc-900 border border-zinc-700 rounded-md shadow-2xl py-1.5 z-50 max-h-80 overflow-y-auto scrollbar-thin">' +
          '<div class="px-3 py-1.5 text-[10px] font-mono uppercase text-zinc-400 border-b border-zinc-800 flex items-center justify-between"><span>Hệ thống giải VM 2026</span><span class="text-[9px] text-zinc-500">' + cities.length + ' Chặng</span></div>' +
          '<div class="px-3 py-1 text-[9px] font-mono uppercase text-zinc-500 bg-zinc-950/40 font-bold">Đang mở &amp; Sắp diễn ra</div>' +
          cities.filter(function (c) { return !c.isCompleted; }).map(function (city) {
            var isCur = city.id === s.activeCity;
            return (
              '<button type="button" data-city="' + esc(city.id) + '" class="vm-sticky-city w-full text-left px-3 py-2 flex items-center justify-between text-xs transition-colors cursor-pointer ' + (isCur ? 'bg-zinc-800 text-white font-bold border-l-2 border-white' : 'text-zinc-300 hover:bg-zinc-800/60 hover:text-white') + '">' +
                '<div class="flex flex-col"><span class="text-xs font-semibold">' + esc(city.name) + '</span><span class="text-[10px] font-mono text-zinc-400">' + esc(city.date) + '</span></div>' +
                (isCur ? icon('check', 'w-3.5 h-3.5 text-white shrink-0') : '') +
              '</button>'
            );
          }).join('') +
          '<div class="px-3 py-1.5 mt-1 border-t border-zinc-800 text-[9px] font-mono uppercase text-zinc-500 bg-zinc-950/60 flex items-center justify-between"><span class="flex items-center gap-1">' + icon('archive', 'w-3 h-3 text-zinc-500') + '<span>Giải đã kết thúc (Lưu trữ)</span></span><span>' + cities.filter(function (c) { return c.isCompleted; }).length + '</span></div>' +
          cities.filter(function (c) { return c.isCompleted; }).map(function (city) {
            var isCur = city.id === s.activeCity;
            return (
              '<button type="button" data-city="' + esc(city.id) + '" class="vm-sticky-city w-full text-left px-3 py-1.5 flex items-center justify-between text-xs transition-colors cursor-pointer ' + (isCur ? 'bg-zinc-800/80 text-zinc-200 font-semibold border-l-2 border-zinc-500' : 'text-zinc-500 hover:bg-zinc-800/40 hover:text-zinc-300') + '">' +
                '<div class="flex flex-col"><div class="flex items-center gap-1.5"><span class="text-[11px] font-medium text-zinc-400">' + esc(city.name) + '</span><span class="text-[8px] px-1 py-[1px] rounded bg-zinc-800 text-zinc-500 font-mono">ĐÃ KẾT THÚC</span></div><span class="text-[9px] font-mono text-zinc-600">' + esc(city.date) + '</span></div>' +
                (isCur ? icon('check', 'w-3 h-3 text-zinc-400 shrink-0') : '') +
              '</button>'
            );
          }).join('') +
        '</div>'
      : '';

    var mobileDropdown = isCityMenuOpen
      ? '<div class="absolute left-0 top-full mt-1.5 w-60 bg-zinc-900 border border-zinc-700 rounded-md shadow-2xl py-1 z-50 max-h-72 overflow-y-auto scrollbar-thin">' +
          '<div class="px-3 py-1 text-[9px] font-mono uppercase text-zinc-400 border-b border-zinc-800">Chọn giải chạy 2026</div>' +
          cities.map(function (city) {
            var isCur = city.id === s.activeCity;
            return (
              '<button type="button" data-city="' + esc(city.id) + '" class="vm-sticky-city w-full text-left px-3 py-2 flex items-center justify-between text-xs cursor-pointer ' + (isCur ? 'bg-zinc-800 text-white font-bold' : 'text-zinc-300 hover:bg-zinc-800/60') + '">' +
                '<div><div class="font-semibold text-xs">' + esc(city.name) + '</div><div class="text-[10px] text-zinc-400 font-mono">' + esc(city.date) + '</div></div>' +
                (isCur ? icon('check', 'w-3 h-3 text-white shrink-0') : '') +
              '</button>'
            );
          }).join('') +
        '</div>'
      : '';

    var userDesktop = s.currentUser
      ? '<button type="button" id="vm-sticky-auth-btn" class="relative group p-0.5 rounded-full hover:ring-2 hover:ring-zinc-400 transition-all cursor-pointer shrink-0" title="' + esc(s.currentUser.name) + ' - Đã đăng nhập">' +
          '<div class="w-7 h-7 rounded-full bg-zinc-800 text-white font-mono font-bold text-xs flex items-center justify-center border border-zinc-600 overflow-hidden">' +
            (s.currentUser.avatar ? '<img src="' + esc(s.currentUser.avatar) + '" alt="' + esc(s.currentUser.name) + '" class="w-full h-full object-cover" />' : esc(String(s.currentUser.name || 'U').split(' ').slice(-1)[0].charAt(0).toUpperCase())) +
          '</div>' +
          '<span class="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 border border-zinc-950"></span>' +
        '</button>'
      : '<button type="button" id="vm-sticky-auth-btn" class="flex items-center gap-1 bg-zinc-900 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white px-2 py-1 rounded text-xs cursor-pointer font-mono shrink-0" title="Đăng nhập">' +
          icon('user', 'w-3 h-3') + '<span>Đăng nhập</span>' +
        '</button>';

    return (
      '<nav id="scroll-sticky-nav" aria-label="Menu cuộn chuyên dụng cho giải đấu" class="fixed top-0 left-0 right-0 z-50 bg-zinc-950/98 backdrop-blur-md text-white border-b border-zinc-800 shadow-lg transition-all duration-200 vm-fade-in">' +
        '<div class="hidden lg:flex max-w-[1600px] w-full mx-auto px-4 lg:px-8 items-center justify-between gap-3 h-14 text-xs">' +
          '<div class="flex items-center gap-2.5 shrink-0">' +
            '<button type="button" data-action="scroll-top" class="flex items-center gap-2 text-left cursor-pointer group focus:outline-none">' +
              '<span class="w-7 h-7 border border-zinc-600 bg-zinc-900 group-hover:border-zinc-300 text-white font-mono font-bold flex items-center justify-center text-[11px] transition-colors shrink-0">VM</span>' +
              '<div class="flex flex-col leading-tight">' +
                '<div class="flex items-center gap-1.5"><span class="font-mono font-bold text-xs uppercase tracking-tight text-white whitespace-nowrap">VM ' + esc(currentCity.name) + ' 2026</span><span class="text-[9px] bg-zinc-800 text-white border border-zinc-600 font-mono px-1 py-[1px] rounded font-bold uppercase tracking-wider shrink-0">ACTIVE</span></div>' +
                '<span class="text-[10px] text-zinc-400 font-mono flex items-center gap-1">' + icon('calendar', 'w-2.5 h-2.5 text-zinc-500') + '<span>' + esc(currentCity.date) + '</span></span>' +
              '</div>' +
            '</button>' +
            '<div class="relative">' +
              '<button type="button" class="vm-sticky-city-btn flex items-center gap-1 px-2 py-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 hover:border-zinc-500 rounded text-[11px] text-zinc-300 hover:text-white cursor-pointer transition-colors shrink-0"><span>Đổi giải</span>' + icon('chevron-down', 'w-3 h-3 text-zinc-400' + (isCityMenuOpen ? ' rotate-180' : '')) + '</button>' +
              desktopDropdown +
            '</div>' +
          '</div>' +
          '<div class="flex-1 flex items-center justify-center overflow-x-auto scrollbar-none px-2 py-1 min-w-0">' +
            '<div class="flex items-center gap-1 sm:gap-1.5 text-xs font-medium text-zinc-300">' +
              navItems.map(function (item) {
                var isActive = activeSection === item.id;
                return (
                  '<button type="button" data-jump="' + esc(item.id) + '" class="vm-sticky-jump px-2.5 py-1 rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1 ' + (isActive ? 'bg-white text-zinc-950 font-bold shadow-xs' : 'text-zinc-300 hover:text-white hover:bg-zinc-800/80') + '">' +
                    '<span>' + esc(item.label) + '</span>' +
                    (item.badge ? '<span class="text-[9px] px-1 py-[1px] rounded font-mono font-bold shrink-0 bg-zinc-800 text-white border border-zinc-600">' + esc(item.badge) + '</span>' : '') +
                  '</button>'
                );
              }).join('') +
            '</div>' +
          '</div>' +
          '<div class="flex items-center gap-2 shrink-0">' +
            '<a href="' + esc(VM.utils.url('cart')) + '" class="relative p-1.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white rounded border border-zinc-700 transition-colors cursor-pointer shrink-0" title="Xem giỏ hàng">' +
              icon('shopping-bag', 'w-4 h-4') +
              (cartCount > 0 ? '<span class="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-red-600 text-white font-mono font-bold text-[9px] flex items-center justify-center">' + cartCount + '</span>' : '') +
            '</a>' +
            userDesktop +
            ctaDesktop +
            '<button type="button" data-action="scroll-top" class="p-1.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded border border-zinc-700 transition-colors cursor-pointer shrink-0" title="Lên đầu trang" aria-label="Lên đầu trang">' + icon('arrow-up', 'w-4 h-4') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="flex lg:hidden flex-col w-full">' +
          '<div class="flex items-center justify-between px-3 py-1.5 border-b border-zinc-800/80 gap-2">' +
            '<div class="flex items-center gap-2 min-w-0">' +
              '<button type="button" data-action="scroll-top" class="w-6 h-6 border border-zinc-600 bg-zinc-900 text-white font-mono font-bold flex items-center justify-center text-[10px] shrink-0">VM</button>' +
              '<span class="font-mono font-bold text-xs uppercase tracking-tight text-white truncate">' + esc(currentCity.name) + ' 2026</span>' +
              '<div class="relative shrink-0">' +
                '<button type="button" class="vm-sticky-city-btn flex items-center gap-0.5 px-1.5 py-0.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded text-[10px] text-zinc-300 cursor-pointer"><span>Đổi giải</span>' + icon('chevron-down', 'w-3 h-3 text-zinc-400') + '</button>' +
                mobileDropdown +
              '</div>' +
            '</div>' +
            '<div class="flex items-center gap-1.5 shrink-0">' +
              '<a href="' + esc(VM.utils.url('cart')) + '" class="relative p-1 bg-zinc-900 text-zinc-300 hover:text-white rounded border border-zinc-700 cursor-pointer" title="Xem giỏ hàng">' +
                icon('shopping-bag', 'w-3.5 h-3.5') +
                (cartCount > 0 ? '<span class="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-red-600 text-white font-mono font-bold text-[8px] flex items-center justify-center">' + cartCount + '</span>' : '') +
              '</a>' +
              ctaMobile +
              '<button type="button" data-action="scroll-top" class="p-1 bg-zinc-900 text-zinc-400 hover:text-white rounded border border-zinc-700 cursor-pointer" title="Lên đầu trang">' + icon('arrow-up', 'w-3.5 h-3.5') + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="w-full overflow-x-auto scrollbar-none px-3 py-1.5 flex items-center gap-1.5">' +
            navItems.map(function (item) {
              var isActive = activeSection === item.id;
              return (
                '<button type="button" data-jump="' + esc(item.id) + '" class="vm-sticky-jump px-2.5 py-1 rounded text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1 ' + (isActive ? 'bg-white text-zinc-950 font-bold shadow-xs' : 'bg-zinc-900/90 text-zinc-300 hover:text-white border border-zinc-800') + '">' +
                  '<span>' + esc(item.label) + '</span>' +
                  (item.badge ? '<span class="text-[8px] px-1 py-[1px] rounded font-mono font-bold shrink-0 bg-zinc-800 text-white border border-zinc-600">' + esc(item.badge) + '</span>' : '') +
                '</button>'
              );
            }).join('') +
          '</div>' +
        '</div>' +
      '</nav>'
    );
  }

  function bindEvents($el) {
    $el.off('.vmSticky');
    $el.on('click.vmSticky', '.vm-sticky-jump', function () {
      VM.store.navigateSection($(this).data('jump'));
    });
    $el.on('click.vmSticky', '.vm-sticky-city-btn', function (e) {
      e.stopPropagation();
      isCityMenuOpen = !isCityMenuOpen;
      draw();
    });
    $el.on('click.vmSticky', '.vm-sticky-city', function () {
      isCityMenuOpen = false;
      VM.store.setActiveCity($(this).data('city'));
    });
    $el.on('click.vmSticky', '#vm-sticky-auth-btn', function () {
      if (VM.modals.auth && VM.modals.auth.open) VM.modals.auth.open();
    });
    $el.on('click.vmSticky', '[data-action="scroll-top"]', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function draw() {
    var $el = $(targetSelector);
    if (!$el.length) return;
    $el.html(renderHtml());
    bindEvents($el);
  }

  function onScroll() {
    var nextVisible = window.scrollY > 160;
    var nextActive = activeSection;
    var sections = ['hero', 'prep-checkin', 'pricing', 'map', 'race-info', 'news', 'results', 'leaderboard', 'photos', 'sponsors'];
    for (var i = 0; i < sections.length; i++) {
      var $sec = $('#' + sections[i]);
      if ($sec.length) {
        var rect = $sec[0].getBoundingClientRect();
        if (rect.top <= 140 && rect.bottom >= 140) {
          nextActive = sections[i];
          break;
        }
      }
    }
    if (nextVisible !== isVisible || nextActive !== activeSection) {
      isVisible = nextVisible;
      activeSection = nextActive;
      if (!isVisible) isCityMenuOpen = false;
      draw();
    }
  }

  VM.components.stickyNav = {
    render: function (selector) {
      targetSelector = selector || '#vm-sticky-nav-root';
      if (!boundWindow) {
        boundWindow = true;
        $(window).on('scroll.vmSticky', onScroll);
        $(document).on('click.vmStickyOutside', function () {
          if (isCityMenuOpen) {
            isCityMenuOpen = false;
            draw();
          }
        });
      }
      draw();
    },
  };
})(window, jQuery);
