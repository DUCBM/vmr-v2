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

  function renderBrandMark(cityText) {
    if (VM.components.brandLogo) {
      return VM.components.brandLogo({ theme: 'dark', compact: true, cityText: cityText, showSubtitle: false });
    }
    return (
      '<div class="inline-flex items-center gap-2 select-none shrink-0">' +
        '<svg viewBox="0 0 53 46" class="h-6 w-auto shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<path d="M39.3024 0H13.1008L0 23L13.1008 46H39.3024L52.4017 23L39.3024 0ZM10.1942 35.7938L5.82872 28.1232L11.6418 17.917L16.0059 25.5818L10.1942 35.7938ZM13.1079 15.3468L17.4776 7.67769L26.2016 23.0058L34.9298 7.67769L39.2953 15.341L26.2016 38.341L13.1079 15.3468ZM36.3958 25.5861L40.7599 17.9213L46.573 28.1276L42.2089 35.7923L36.3958 25.5861Z" fill="#E11D48"/>' +
        '</svg>' +
        '<span class="font-display font-extrabold text-base uppercase tracking-tight text-white whitespace-nowrap">VM ' + esc(cityText) + '</span>' +
      '</div>'
    );
  }

  function getNavItems() {
    if (VM.state.eventPhase === 'pre-race') {
      return [
        { id: 'pricing', label: 'Bảng giá vé' },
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
        { id: 'prep-checkin', label: 'Tra cứu BIB & Kit' },
        { id: 'race-info', label: 'Lịch Expo & Giờ chạy' },
        { id: 'map', label: 'Đường chạy & Trạm nước' },
        { id: 'news', label: 'Thông báo BTC' },
        { id: 'results', label: 'Kết quả 2025' },
        { id: 'sponsors', label: 'Đối tác' },
      ];
    }
    return [
      { id: 'results', label: 'Tra cứu BIB' },
      { id: 'leaderboard', label: 'BXH Podium' },
      { id: 'photos', label: 'Ảnh AI' },
      { id: 'news', label: 'Tin tức' },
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
        ? '<a href="' + esc(VM.utils.url(s.activeCity + '/register')) + '" class="px-3.5 py-1.5 bg-vm-brand hover:bg-vm-brand-hover text-white font-sans font-semibold text-xs rounded-vm-md transition-colors cursor-pointer shadow-xs whitespace-nowrap shrink-0 vm-focus">Đăng ký vé</a>'
        : s.eventPhase === 'prep-race'
        ? '<button type="button" data-jump="prep-checkin" class="vm-sticky-jump px-3.5 py-1.5 bg-vm-brand hover:bg-vm-brand-hover text-white font-sans font-semibold text-xs rounded-vm-md transition-colors cursor-pointer shadow-xs whitespace-nowrap shrink-0 vm-focus">' + (s.racekitStatus === 'distributing' ? 'Nhận Racekit' : 'Tra cứu BIB') + '</button>'
        : '<button type="button" data-jump="results" class="vm-sticky-jump px-3.5 py-1.5 bg-vm-brand hover:bg-vm-brand-hover text-white font-sans font-semibold text-xs rounded-vm-md transition-colors cursor-pointer shadow-xs whitespace-nowrap shrink-0 vm-focus">Tra cứu BIB</button>';

    var ctaMobile =
      s.eventPhase === 'pre-race'
        ? '<a href="' + esc(VM.utils.url(s.activeCity + '/register')) + '" class="px-2.5 py-1 bg-vm-brand hover:bg-vm-brand-hover text-white font-sans font-semibold text-[11px] rounded-vm-md cursor-pointer whitespace-nowrap">Đăng ký vé</a>'
        : s.eventPhase === 'prep-race'
        ? '<button type="button" data-jump="prep-checkin" class="vm-sticky-jump px-2.5 py-1 bg-vm-brand hover:bg-vm-brand-hover text-white font-sans font-semibold text-[11px] rounded-vm-md cursor-pointer whitespace-nowrap">' + (s.racekitStatus === 'distributing' ? 'Nhận Racekit' : 'Tra cứu BIB') + '</button>'
        : '<button type="button" data-jump="results" class="vm-sticky-jump px-2.5 py-1 bg-vm-brand hover:bg-vm-brand-hover text-white font-sans font-semibold text-[11px] rounded-vm-md cursor-pointer whitespace-nowrap">Tra cứu BIB</button>';

    var desktopDropdown = isCityMenuOpen
      ? '<div class="absolute left-0 top-full mt-2 w-64 bg-vm-navy border border-vm-navy-border rounded-vm-lg shadow-2xl p-1.5 z-50 max-h-80 overflow-y-auto scrollbar-thin">' +
          '<div class="px-3 py-1.5 text-[10px] font-sans font-semibold uppercase tracking-wide text-slate-400 border-b border-vm-navy-border flex items-center justify-between"><span>Hệ thống giải 2026</span><span class="font-mono vm-tabular">' + cities.length + ' chặng</span></div>' +
          '<div class="px-3 pt-2 pb-1 text-[10px] font-sans font-medium text-slate-400">Đang mở &amp; Sắp diễn ra</div>' +
          cities.filter(function (c) { return !c.isCompleted; }).map(function (city) {
            var isCur = city.id === s.activeCity;
            return (
              '<button type="button" data-city="' + esc(city.id) + '" class="vm-sticky-city w-full text-left px-3 py-2 rounded-vm-md flex items-center justify-between text-xs transition-colors cursor-pointer ' + (isCur ? 'bg-vm-brand/20 text-white font-semibold' : 'text-slate-200 hover:bg-vm-navy-soft hover:text-white') + '">' +
                '<div class="flex flex-col"><span class="text-xs font-semibold">' + esc(city.name) + '</span><span class="text-[10px] font-mono vm-tabular text-slate-400">' + esc(city.date) + '</span></div>' +
                (isCur ? icon('check', 'w-3.5 h-3.5 text-rose-400 shrink-0') : '') +
              '</button>'
            );
          }).join('') +
          '<div class="px-3 pt-2 pb-1 mt-1 border-t border-vm-navy-border text-[10px] font-sans font-medium text-slate-400 flex items-center justify-between"><span class="flex items-center gap-1">' + icon('archive', 'w-3 h-3 text-slate-500') + '<span>Đã kết thúc</span></span><span class="font-mono vm-tabular">' + cities.filter(function (c) { return c.isCompleted; }).length + '</span></div>' +
          cities.filter(function (c) { return c.isCompleted; }).map(function (city) {
            var isCur = city.id === s.activeCity;
            return (
              '<button type="button" data-city="' + esc(city.id) + '" class="vm-sticky-city w-full text-left px-3 py-1.5 rounded-vm-md flex items-center justify-between text-xs transition-colors cursor-pointer ' + (isCur ? 'bg-vm-navy-soft text-white font-semibold' : 'text-slate-400 hover:bg-vm-navy-soft/70 hover:text-slate-200') + '">' +
                '<div class="flex flex-col"><span class="text-[11px] font-medium">' + esc(city.name) + '</span><span class="text-[10px] font-mono vm-tabular text-slate-500">' + esc(city.date) + '</span></div>' +
                (isCur ? icon('check', 'w-3 h-3 text-slate-300 shrink-0') : '') +
              '</button>'
            );
          }).join('') +
        '</div>'
      : '';

    var mobileDropdown = isCityMenuOpen
      ? '<div class="absolute left-0 top-full mt-1.5 w-60 bg-vm-navy border border-vm-navy-border rounded-vm-lg shadow-2xl p-1.5 z-50 max-h-72 overflow-y-auto scrollbar-thin">' +
          '<div class="px-3 py-1 text-[10px] font-sans font-semibold uppercase text-slate-400 border-b border-vm-navy-border mb-1">Chọn chặng 2026</div>' +
          cities.map(function (city) {
            var isCur = city.id === s.activeCity;
            return (
              '<button type="button" data-city="' + esc(city.id) + '" class="vm-sticky-city w-full text-left px-3 py-2 rounded-vm-md flex items-center justify-between text-xs cursor-pointer ' + (isCur ? 'bg-vm-brand/20 text-white font-semibold' : 'text-slate-200 hover:bg-vm-navy-soft') + '">' +
                '<div><div class="font-semibold text-xs">' + esc(city.name) + '</div><div class="text-[10px] text-slate-400 font-mono vm-tabular">' + esc(city.date) + '</div></div>' +
                (isCur ? icon('check', 'w-3 h-3 text-rose-400 shrink-0') : '') +
              '</button>'
            );
          }).join('') +
        '</div>'
      : '';

    var userDesktop = s.currentUser
      ? '<button type="button" id="vm-sticky-auth-btn" class="relative group p-0.5 rounded-full hover:ring-2 hover:ring-rose-400/60 transition-all cursor-pointer shrink-0 vm-focus" title="' + esc(s.currentUser.name) + ' - Đã đăng nhập">' +
          '<div class="w-7 h-7 rounded-full bg-vm-navy-soft text-white font-sans font-bold text-xs flex items-center justify-center border border-vm-navy-border overflow-hidden">' +
            (s.currentUser.avatar ? '<img src="' + esc(s.currentUser.avatar) + '" alt="' + esc(s.currentUser.name) + '" referrerpolicy="no-referrer" class="w-full h-full object-cover" />' : esc(String(s.currentUser.name || 'U').split(' ').slice(-1)[0].charAt(0).toUpperCase())) +
          '</div>' +
          '<span class="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 border border-vm-navy"></span>' +
        '</button>'
      : '<button type="button" id="vm-sticky-auth-btn" class="flex items-center gap-1 bg-vm-navy-soft border border-vm-navy-border hover:border-slate-400 text-slate-200 hover:text-white px-2.5 py-1.5 rounded-vm-md text-xs cursor-pointer font-sans font-medium shrink-0 vm-focus" title="Đăng nhập">' +
          icon('user', 'w-3 h-3') + '<span>Đăng nhập</span>' +
        '</button>';

    return (
      '<nav id="scroll-sticky-nav" aria-label="Menu cuộn chuyên dụng cho giải đấu" class="fixed top-0 left-0 right-0 z-50 bg-vm-navy/95 backdrop-blur-md text-white border-b border-vm-navy-border shadow-lg transition-all duration-200 vm-fade-in">' +
        '<div class="hidden lg:flex max-w-[1840px] w-full mx-auto px-4 lg:px-8 xl:px-10 items-center justify-between gap-3 h-14 text-xs">' +
          '<div class="flex items-center gap-3 shrink-0">' +
            '<button type="button" data-action="scroll-top" class="flex items-center gap-2 text-left cursor-pointer group vm-focus rounded-vm-md">' +
              renderBrandMark(currentCity.name + ' 2026') +
            '</button>' +
            '<div class="relative">' +
              '<button type="button" class="vm-sticky-city-btn flex items-center gap-1 px-2.5 py-1 bg-vm-navy-soft hover:bg-vm-navy-border border border-vm-navy-border rounded-vm-md text-[11px] font-sans text-slate-200 hover:text-white cursor-pointer transition-colors shrink-0"><span>Đổi chặng</span>' + icon('chevron-down', 'w-3 h-3 text-slate-400' + (isCityMenuOpen ? ' rotate-180' : '')) + '</button>' +
              desktopDropdown +
            '</div>' +
          '</div>' +
          '<div class="flex-1 flex items-center justify-center overflow-x-auto scrollbar-none px-2 py-1 min-w-0">' +
            '<div class="flex items-center gap-1 text-xs font-sans font-semibold text-slate-200">' +
              navItems.map(function (item) {
                var isActive = activeSection === item.id;
                return (
                  '<button type="button" data-jump="' + esc(item.id) + '" class="vm-sticky-jump px-2.5 py-1.5 rounded-vm-md font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ' + (isActive ? 'bg-vm-brand text-white shadow-xs' : 'text-slate-300 hover:text-white hover:bg-vm-navy-soft') + '">' +
                    esc(item.label) +
                  '</button>'
                );
              }).join('') +
            '</div>' +
          '</div>' +
          '<div class="flex items-center gap-2 shrink-0">' +
            '<a href="' + esc(VM.utils.url('cart')) + '" class="relative p-1.5 bg-vm-navy-soft hover:bg-vm-navy-border text-slate-200 hover:text-white rounded-vm-md border border-vm-navy-border transition-colors cursor-pointer shrink-0 vm-focus" title="Xem giỏ hàng">' +
              icon('shopping-bag', 'w-4 h-4') +
              (cartCount > 0 ? '<span class="absolute -top-1 -right-1 min-w-[16px] h-4 px-0.5 rounded-full bg-vm-brand text-white font-mono font-bold text-[9px] vm-tabular flex items-center justify-center">' + cartCount + '</span>' : '') +
            '</a>' +
            userDesktop +
            ctaDesktop +
            '<button type="button" data-action="scroll-top" class="p-1.5 bg-vm-navy-soft hover:bg-vm-navy-border text-slate-300 hover:text-white rounded-vm-md border border-vm-navy-border transition-colors cursor-pointer shrink-0 vm-focus" title="Lên đầu trang" aria-label="Lên đầu trang">' + icon('arrow-up', 'w-4 h-4') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="flex lg:hidden flex-col w-full">' +
          '<div class="flex items-center justify-between px-3 py-2 border-b border-vm-navy-border gap-2">' +
            '<div class="flex items-center gap-2 min-w-0">' +
              '<button type="button" data-action="scroll-top" class="shrink-0 flex items-center justify-center cursor-pointer" aria-label="VnExpress Marathon">' +
                (VM.components.brandIcon
                  ? VM.components.brandIcon({ theme: 'dark', className: 'h-6 w-auto' })
                  : '<svg viewBox="0 0 53 46" class="h-6 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M39.3024 0H13.1008L0 23L13.1008 46H39.3024L52.4017 23L39.3024 0ZM10.1942 35.7938L5.82872 28.1232L11.6418 17.917L16.0059 25.5818L10.1942 35.7938ZM13.1079 15.3468L17.4776 7.67769L26.2016 23.0058L34.9298 7.67769L39.2953 15.341L26.2016 38.341L13.1079 15.3468ZM36.3958 25.5861L40.7599 17.9213L46.573 28.1276L42.2089 35.7923L36.3958 25.5861Z" fill="#E11D48"/></svg>') +
              '</button>' +
              '<span class="font-display font-bold text-sm uppercase tracking-wide text-white truncate">' + esc(currentCity.name) + ' 2026</span>' +
              '<div class="relative shrink-0">' +
                '<button type="button" class="vm-sticky-city-btn flex items-center gap-0.5 px-2 py-0.5 bg-vm-navy-soft hover:bg-vm-navy-border border border-vm-navy-border rounded-vm-sm text-[10px] font-sans text-slate-200 cursor-pointer"><span>Đổi</span>' + icon('chevron-down', 'w-3 h-3 text-slate-400') + '</button>' +
                mobileDropdown +
              '</div>' +
            '</div>' +
            '<div class="flex items-center gap-1.5 shrink-0">' +
              '<a href="' + esc(VM.utils.url('cart')) + '" class="relative p-1.5 bg-vm-navy-soft text-slate-200 hover:text-white rounded-vm-sm border border-vm-navy-border cursor-pointer" title="Xem giỏ hàng">' +
                icon('shopping-bag', 'w-3.5 h-3.5') +
                (cartCount > 0 ? '<span class="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-vm-brand text-white font-mono font-bold text-[8px] vm-tabular flex items-center justify-center">' + cartCount + '</span>' : '') +
              '</a>' +
              ctaMobile +
              '<button type="button" data-action="scroll-top" class="p-1.5 bg-vm-navy-soft text-slate-300 hover:text-white rounded-vm-sm border border-vm-navy-border cursor-pointer" title="Lên đầu trang">' + icon('arrow-up', 'w-3.5 h-3.5') + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="w-full overflow-x-auto scrollbar-none px-3 py-1.5 flex items-center gap-1.5 font-sans">' +
            navItems.map(function (item) {
              var isActive = activeSection === item.id;
              return (
                '<button type="button" data-jump="' + esc(item.id) + '" class="vm-sticky-jump px-2.5 py-1 rounded-vm-md text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ' + (isActive ? 'bg-vm-brand text-white border-vm-brand' : 'bg-vm-navy-soft text-slate-300 hover:text-white border-vm-navy-border') + '">' +
                  esc(item.label) +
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
