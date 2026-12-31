(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;

  var isVisible = false;
  var activeSection = 'pricing';
  var boundWindow = false;
  var scrollTicking = false;
  var shouldAnimateEnter = false;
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

  function getNavItems(activeYear, isArchive) {
    var refYear = (activeYear || 2026) - 1;
    if (isArchive) {
      return [
        { id: 'results', label: 'Kết quả ' + (activeYear || 2026) },
        { id: 'leaderboard', label: 'Podium ' + (activeYear || 2026) },
        { id: 'photos', label: 'Thư viện ảnh' },
        { id: 'news', label: 'Tin tức' },
        { id: 'map', label: 'Đường chạy' },
        { id: 'sponsors', label: 'Đối tác' },
      ];
    }
    if (VM.state.eventPhase === 'pre-race' || (activeYear && activeYear > 2026)) {
      return [
        { id: 'pricing', label: 'Bảng giá vé' },
        { id: 'map', label: 'Đường chạy' },
        { id: 'race-info', label: 'Lịch Expo & Thể lệ' },
        { id: 'news', label: 'Tin tức' },
        { id: 'results', label: 'Kết quả ' + refYear },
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
        { id: 'results', label: 'Kết quả ' + refYear },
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
    var viewCtx = VM.components.header && VM.components.header.getViewContext
      ? VM.components.header.getViewContext()
      : null;
    var currentCity = viewCtx
      ? {
          id: viewCtx.cityId,
          name: viewCtx.cityName,
          date: viewCtx.date,
          year: viewCtx.year,
          isCompleted: viewCtx.isCompleted,
          exists: viewCtx.exists !== false,
        }
      : (cities.find(function (c) { return c.id === s.activeCity; }) || {
          id: s.activeCity,
          name: String(s.activeCity).toUpperCase(),
          date: null,
          year: null,
          isCompleted: false,
          exists: false,
        });
    var activeYear = currentCity.year;
    var editionExists = currentCity.exists !== false;
    var brandCityLabel = currentCity.name + (activeYear !== null && activeYear !== undefined ? ' ' + activeYear : '');
    var isArchive = !!(editionExists && (currentCity.isCompleted || (viewCtx && viewCtx.isArchiveSeason)));
    var regUrl = VM.components.header && typeof VM.components.header.getRegisterUrl === 'function'
      ? VM.components.header.getRegisterUrl(currentCity.id, activeYear)
      : VM.utils.editionUrl(currentCity.id, activeYear, true);
    var navItems = editionExists ? getNavItems(activeYear, isArchive) : [];
    var cartCount = VM.store.getCartCount();

    var ctaDesktop =
      !editionExists
        ? '<button type="button" data-action="back-to-open-season" class="px-3.5 py-1.5 bg-vm-brand hover:bg-vm-brand-hover text-white font-sans font-semibold text-xs rounded-vm-md transition-colors cursor-pointer shadow-xs whitespace-nowrap shrink-0 vm-focus">Về mùa đang mở</button>'
        : isArchive
        ? '<button type="button" data-jump="results" class="vm-sticky-jump px-3.5 py-1.5 bg-vm-navy-soft hover:bg-vm-navy-border text-white font-sans font-semibold text-xs rounded-vm-md transition-colors cursor-pointer shadow-xs whitespace-nowrap shrink-0 vm-focus">Kết quả ' + activeYear + '</button>'
        : (s.eventPhase === 'pre-race' || activeYear > 2026)
        ? '<a href="' + esc(regUrl) + '" class="px-3.5 py-1.5 bg-vm-brand hover:bg-vm-brand-hover text-white font-sans font-semibold text-xs rounded-vm-md transition-colors cursor-pointer shadow-xs whitespace-nowrap shrink-0 vm-focus">Đăng ký vé' + (activeYear > 2026 ? ' ' + activeYear : '') + '</a>'
        : s.eventPhase === 'prep-race'
        ? '<button type="button" data-jump="prep-checkin" class="vm-sticky-jump px-3.5 py-1.5 bg-vm-brand hover:bg-vm-brand-hover text-white font-sans font-semibold text-xs rounded-vm-md transition-colors cursor-pointer shadow-xs whitespace-nowrap shrink-0 vm-focus">' + (s.racekitStatus === 'distributing' ? 'Nhận Racekit' : 'Tra cứu BIB') + '</button>'
        : '<button type="button" data-jump="results" class="vm-sticky-jump px-3.5 py-1.5 bg-vm-brand hover:bg-vm-brand-hover text-white font-sans font-semibold text-xs rounded-vm-md transition-colors cursor-pointer shadow-xs whitespace-nowrap shrink-0 vm-focus">Tra cứu BIB</button>';

    var ctaMobile =
      !editionExists
        ? '<button type="button" data-action="back-to-open-season" class="px-2.5 py-1 bg-vm-brand hover:bg-vm-brand-hover text-white font-sans font-semibold text-[11px] rounded-vm-md cursor-pointer whitespace-nowrap">Về mùa mở</button>'
        : isArchive
        ? '<button type="button" data-jump="results" class="vm-sticky-jump px-2.5 py-1 bg-vm-navy-soft text-white font-sans font-semibold text-[11px] rounded-vm-md cursor-pointer whitespace-nowrap">KQ ' + activeYear + '</button>'
        : (s.eventPhase === 'pre-race' || activeYear > 2026)
        ? '<a href="' + esc(regUrl) + '" class="px-2.5 py-1 bg-vm-brand hover:bg-vm-brand-hover text-white font-sans font-semibold text-[11px] rounded-vm-md cursor-pointer whitespace-nowrap">Đăng ký' + (activeYear > 2026 ? ' ' + activeYear : ' vé') + '</a>'
        : s.eventPhase === 'prep-race'
        ? '<button type="button" data-jump="prep-checkin" class="vm-sticky-jump px-2.5 py-1 bg-vm-brand hover:bg-vm-brand-hover text-white font-sans font-semibold text-[11px] rounded-vm-md cursor-pointer whitespace-nowrap">' + (s.racekitStatus === 'distributing' ? 'Nhận Racekit' : 'Tra cứu BIB') + '</button>'
        : '<button type="button" data-jump="results" class="vm-sticky-jump px-2.5 py-1 bg-vm-brand hover:bg-vm-brand-hover text-white font-sans font-semibold text-[11px] rounded-vm-md cursor-pointer whitespace-nowrap">Tra cứu BIB</button>';

    var userDesktop = s.currentUser
      ? '<button type="button" id="vm-sticky-auth-btn" class="relative group p-0.5 rounded-full hover:ring-2 hover:ring-rose-400/60 transition-all cursor-pointer shrink-0 vm-focus" title="' + esc(s.currentUser.name) + ' - Đã đăng nhập">' +
          '<div class="w-7 h-7 rounded-full bg-vm-navy-soft text-white font-sans font-bold text-xs flex items-center justify-center overflow-hidden">' +
            (s.currentUser.avatar ? '<img src="' + esc(s.currentUser.avatar) + '" alt="' + esc(s.currentUser.name) + '" referrerpolicy="no-referrer" class="w-full h-full object-cover" />' : esc(String(s.currentUser.name || 'U').split(' ').slice(-1)[0].charAt(0).toUpperCase())) +
          '</div>' +
          '<span class="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 border border-vm-navy"></span>' +
        '</button>'
      : '<button type="button" id="vm-sticky-auth-btn" class="flex items-center gap-1 bg-vm-navy-soft hover:bg-vm-navy-border text-slate-200 hover:text-white px-3 py-1.5 rounded-vm-md text-xs cursor-pointer font-sans font-medium shrink-0 vm-focus transition-colors" title="Đăng nhập">' +
          icon('user', 'w-3 h-3') + '<span>Đăng nhập</span>' +
        '</button>';

    return (
      '<nav id="scroll-sticky-nav" aria-label="Menu cuộn chuyên dụng cho giải đấu" class="fixed top-0 left-0 right-0 z-50 bg-vm-navy/95 backdrop-blur-md text-white shadow-vm-raised' + (shouldAnimateEnter ? ' vm-fade-in' : '') + '">' +
        '<div class="hidden lg:flex max-w-[1840px] w-full mx-auto px-4 lg:px-8 xl:px-10 items-center justify-between gap-3 h-14 text-xs">' +
          '<div class="flex items-center gap-3 shrink-0">' +
            '<button type="button" data-action="scroll-top" class="flex items-center gap-2 text-left cursor-pointer group vm-focus rounded-vm-md">' +
              renderBrandMark(brandCityLabel) +
            '</button>' +
          '</div>' +
          '<div class="flex-1 flex items-center justify-center overflow-x-auto scrollbar-none px-2 py-1 min-w-0">' +
            '<div class="flex items-center gap-1 text-xs font-sans font-semibold text-slate-200">' +
              navItems.map(function (item) {
                var isActive = activeSection === item.id;
                return (
                  '<button type="button" data-jump="' + esc(item.id) + '" data-nav-item="desktop" class="vm-sticky-jump px-3 py-1.5 rounded-vm-md font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ' + (isActive ? 'bg-vm-brand text-white' : 'text-slate-300 hover:text-white hover:bg-vm-navy-soft') + '">' +
                    esc(item.label) +
                  '</button>'
                );
              }).join('') +
            '</div>' +
          '</div>' +
          '<div class="flex items-center gap-2 shrink-0">' +
            '<a href="' + esc(VM.utils.url('cart')) + '" class="relative p-1.5 bg-vm-navy-soft hover:bg-vm-navy-border text-slate-200 hover:text-white rounded-vm-md transition-colors cursor-pointer shrink-0 vm-focus" title="Xem giỏ hàng">' +
              icon('shopping-bag', 'w-4 h-4') +
              (cartCount > 0 ? '<span class="absolute -top-1 -right-1 min-w-[16px] h-4 px-0.5 rounded-full bg-vm-brand text-white font-mono font-bold text-[9px] vm-tabular flex items-center justify-center">' + cartCount + '</span>' : '') +
            '</a>' +
            userDesktop +
            ctaDesktop +
            '<button type="button" data-action="scroll-top" class="p-1.5 bg-vm-navy-soft hover:bg-vm-navy-border text-slate-300 hover:text-white rounded-vm-md transition-colors cursor-pointer shrink-0 vm-focus" title="Lên đầu trang" aria-label="Lên đầu trang">' + icon('arrow-up', 'w-4 h-4') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="flex lg:hidden flex-col w-full">' +
          '<div class="flex items-center justify-between px-3 py-2 gap-2">' +
            '<div class="flex items-center gap-2 min-w-0">' +
              '<button type="button" data-action="scroll-top" class="shrink-0 flex items-center justify-center cursor-pointer" aria-label="Lên đầu trang">' +
                (VM.components.brandIcon
                  ? VM.components.brandIcon({ theme: 'dark', className: 'h-6 w-auto' })
                  : '<svg viewBox="0 0 53 46" class="h-6 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M39.3024 0H13.1008L0 23L13.1008 46H39.3024L52.4017 23L39.3024 0ZM10.1942 35.7938L5.82872 28.1232L11.6418 17.917L16.0059 25.5818L10.1942 35.7938ZM13.1079 15.3468L17.4776 7.67769L26.2016 23.0058L34.9298 7.67769L39.2953 15.341L26.2016 38.341L13.1079 15.3468ZM36.3958 25.5861L40.7599 17.9213L46.573 28.1276L42.2089 35.7923L36.3958 25.5861Z" fill="#E11D48"/></svg>') +
              '</button>' +
              '<span class="font-display font-bold text-sm uppercase tracking-wide text-white truncate">' + esc(brandCityLabel) + '</span>' +
            '</div>' +
            '<div class="flex items-center gap-1.5 shrink-0">' +
              '<a href="' + esc(VM.utils.url('cart')) + '" class="relative w-9 h-9 flex items-center justify-center bg-vm-navy-soft hover:bg-vm-navy-border text-slate-200 hover:text-white rounded-vm-md transition-colors cursor-pointer" title="Xem giỏ hàng" aria-label="Giỏ hàng">' +
                icon('shopping-bag', 'w-4 h-4') +
                (cartCount > 0 ? '<span class="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-vm-brand text-white font-mono font-bold text-[9px] vm-tabular flex items-center justify-center">' + cartCount + '</span>' : '') +
              '</a>' +
              ctaMobile +
              '<button type="button" data-action="open-mobile-menu" class="w-9 h-9 flex items-center justify-center bg-vm-navy-soft hover:bg-vm-navy-border text-white rounded-vm-md transition-colors cursor-pointer" title="Mở menu" aria-label="Mở menu">' + icon('menu', 'w-4 h-4') + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="w-full overflow-x-auto scrollbar-none px-3 pb-2 flex items-center gap-1.5 font-sans">' +
            navItems.map(function (item) {
              var isActive = activeSection === item.id;
              return (
                '<button type="button" data-jump="' + esc(item.id) + '" data-nav-item="mobile" class="vm-sticky-jump px-3 py-1.5 rounded-vm-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ' + (isActive ? 'bg-vm-brand text-white' : 'bg-vm-navy-soft text-slate-300 hover:text-white') + '">' +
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
    $el.on('click.vmSticky', '#vm-sticky-auth-btn', function () {
      if (VM.modals.auth && VM.modals.auth.open) VM.modals.auth.open();
    });
    $el.on('click.vmSticky', '[data-action="scroll-top"]', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    $el.on('click.vmSticky', '[data-action="open-mobile-menu"]', function () {
      if (VM.components.header && typeof VM.components.header.openMobileMenu === 'function') {
        VM.components.header.openMobileMenu();
      }
    });
    $el.on('click.vmSticky', '[data-action="back-to-open-season"]', function () {
      if (VM.components.header && typeof VM.components.header.selectOpenSeason === 'function') {
        VM.components.header.selectOpenSeason();
      }
    });
  }

  function updateActiveNav() {
    var $el = $(targetSelector);
    if (!$el.length) return;
    $el.find('[data-nav-item="desktop"]').each(function () {
      var $btn = $(this);
      var isAct = String($btn.data('jump')) === activeSection;
      $btn
        .toggleClass('bg-vm-brand text-white', isAct)
        .toggleClass('text-slate-300 hover:text-white hover:bg-vm-navy-soft', !isAct);
    });
    $el.find('[data-nav-item="mobile"]').each(function () {
      var $btn = $(this);
      var isAct = String($btn.data('jump')) === activeSection;
      $btn
        .toggleClass('bg-vm-brand text-white', isAct)
        .toggleClass('bg-vm-navy-soft text-slate-300 hover:text-white', !isAct);
      if (isAct && typeof this.scrollIntoView === 'function') {
        try {
          this.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        } catch (err) {
          // Ignore scrollIntoView errors in older browsers
        }
      }
    });
  }

  function draw(animateEnter) {
    var $el = $(targetSelector);
    if (!$el.length) return;
    shouldAnimateEnter = !!animateEnter;
    $el.html(renderHtml());
    shouldAnimateEnter = false;
    bindEvents($el);
  }

  function processScroll() {
    scrollTicking = false;
    var nextVisible = isVisible ? window.scrollY > 120 : window.scrollY > 180;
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
    if (nextVisible !== isVisible) {
      var justShown = nextVisible && !isVisible;
      isVisible = nextVisible;
      activeSection = nextActive;
      draw(justShown);
    } else if (isVisible && nextActive !== activeSection) {
      activeSection = nextActive;
      if ($(targetSelector).find('#scroll-sticky-nav').length) {
        updateActiveNav();
      } else {
        draw(false);
      }
    }
  }

  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    if (typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(processScroll);
    } else {
      processScroll();
    }
  }

  VM.components.stickyNav = {
    render: function (selector) {
      targetSelector = selector || '#vm-sticky-nav-root';
      if (!boundWindow) {
        boundWindow = true;
        $(window).on('scroll.vmSticky', onScroll);
      }
      draw();
    },
  };
})(window, jQuery);
