(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;

  var isDropdownOpen = false;
  var isSeasonDropdownOpen = false;
  var isMobileMenuOpen = false;
  var isMobileCompletedOpen = false;
  var isPageMode = false;

  // Local UI preview state (demo only — DEV can promote to VM.data / VM.state / API)
  var activeSeason = 'open'; // LIST FILTER ONLY: 'open' | '2027' | '2026' | '2025' | '2024'
  var isOverlapDemo = true; // preview 2026 upcoming + 2027 early-bird selling together

  function parseDateKey(dateStr) {
    var parts = String(dateStr || '').split('/');
    if (parts.length !== 3) return 99999999;
    return Number(parts[2]) * 10000 + Number(parts[1]) * 100 + Number(parts[0]);
  }

  function getAllEditions() {
    return VM.data.EDITIONS.filter(function (ed) {
      return ed.primary || ed.isCompleted || isOverlapDemo;
    }).map(function (ed) {
      return ed.status === 'registering' ? Object.assign({}, ed, { status: 'selling' }) : ed;
    });
  }

  function getCityEditions(cityId, allEditions) {
    var source = allEditions || getAllEditions();
    return source
      .filter(function (ed) {
        return ed.id === cityId;
      })
      .sort(function (a, b) {
        return b.year - a.year;
      });
  }

  function getOpenEditions(allEditions) {
    var activeList = (allEditions || getAllEditions()).filter(function (ed) {
      return !ed.isCompleted;
    });
    // Group by city id so the top menu never shows duplicate city buttons during season overlap
    var byCity = {};
    var i;
    for (i = 0; i < activeList.length; i++) {
      var ed = activeList[i];
      if (!byCity[ed.id]) {
        byCity[ed.id] = [];
      }
      byCity[ed.id].push(ed);
    }
    var result = [];
    var cityIds = Object.keys(byCity);
    for (i = 0; i < cityIds.length; i++) {
      var editions = byCity[cityIds[i]].sort(function (a, b) {
        return parseDateKey(a.date) - parseDateKey(b.date);
      });
      var primary = Object.assign({}, editions[0], {
        allOpenYears: editions.map(function (e) { return e.year; }),
        hasMultiOpenYears: editions.length > 1,
        hasSellingNextYear: editions.some(function (e) { return e.year > 2026 && e.status === 'selling'; }),
      });
      result.push(primary);
    }
    result.sort(function (a, b) {
      return parseDateKey(a.date) - parseDateKey(b.date);
    });
    return result;
  }

  function getSeasonOptions(allEditions) {
    var source = allEditions || getAllEditions();
    var openCount = getOpenEditions(source).length;
    var count2026 = source.filter(function (e) { return e.year === 2026; }).length;
    var count2027 = source.filter(function (e) { return e.year === 2027; }).length;
    var count2025 = source.filter(function (e) { return e.year === 2025; }).length;
    var count2024 = source.filter(function (e) { return e.year === 2024; }).length;

    var opts = [
      {
        id: 'open',
        label: 'Đang mở',
        shortLabel: 'Đang mở',
        meta: isOverlapDemo ? '2026–2027' : '2026',
        sub: isOverlapDemo ? 'Gồm chặng chưa chạy & vé mở bán sớm' : 'Ưu tiên các chặng đang mở & sắp chạy',
        count: openCount,
        badge: isOverlapDemo ? '2 mùa' : 'Hiện tại',
        badgeClass: 'bg-emerald-500/20 text-emerald-300',
        group: 'featured',
      },
    ];

    if (isOverlapDemo && count2027 > 0) {
      opts.push({
        id: '2027',
        label: 'Mùa 2027',
        shortLabel: 'Mùa 2027',
        meta: '2027',
        sub: 'Các chặng mở bán vé sớm (Early Bird)',
        count: count2027,
        badge: 'Mở bán sớm',
        badgeClass: 'bg-emerald-500/20 text-emerald-300',
        group: 'year',
      });
    }

    opts.push({
      id: '2026',
      label: 'Mùa 2026',
      shortLabel: 'Mùa 2026',
      meta: '2026',
      sub: 'Toàn bộ lịch thi đấu năm 2026',
      count: count2026,
      badge: 'Đang diễn ra',
      badgeClass: 'bg-vm-brand/25 text-rose-200',
      group: 'year',
    });

    opts.push({
      id: '2025',
      label: 'Mùa 2025',
      shortLabel: 'Mùa 2025',
      meta: '2025',
      sub: 'Kết quả & thư viện ảnh đã hoàn thành',
      count: count2025,
      badge: 'Lưu trữ',
      badgeClass: 'bg-vm-navy-border text-slate-300',
      group: 'archive',
    });

    opts.push({
      id: '2024',
      label: 'Mùa 2024',
      shortLabel: 'Mùa 2024',
      meta: '2024',
      sub: 'Kết quả & thư viện ảnh đã hoàn thành',
      count: count2024,
      badge: 'Lưu trữ',
      badgeClass: 'bg-vm-navy-border text-slate-300',
      group: 'archive',
    });

    return opts;
  }

  function resolveViewData() {
    var selectedCityYear = VM.state.editionYear;
    if (selectedCityYear === 2027) isOverlapDemo = true;
    var allEditions = getAllEditions();
    var seasonOpts = getSeasonOptions(allEditions);

    // Fallback if overlap demo turned off while filtering '2027'
    if (activeSeason === '2027' && !isOverlapDemo) {
      activeSeason = 'open';
    }

    var currentSeasonObj = seasonOpts.find(function (o) { return o.id === activeSeason; }) || seasonOpts[0];
    var cityId = VM.state.activeCity || 'nhatrang';
    var cityEditions = getCityEditions(cityId, allEditions);

    var seasonEditions = [];
    var completedInSeason = [];
    if (activeSeason === 'open') {
      seasonEditions = getOpenEditions(allEditions);
      completedInSeason = allEditions.filter(function (e) { return e.year === 2026 && e.isCompleted; });
    } else {
      var targetYear = Number(activeSeason);
      seasonEditions = allEditions
        .filter(function (e) { return e.year === targetYear; })
        .sort(function (a, b) { return parseDateKey(a.date) - parseDateKey(b.date); });
      completedInSeason = seasonEditions.filter(function (e) { return e.isCompleted; });
    }

    // Resolve active edition strictly by (cityId + year).
    // Never silently fall back to Nha Trang 2026 when an explicit season/city does not exist.
    var currentEdition = null;
    var baseCityMatch = (VM.data.EVENT_CITIES || []).find(function (c) { return c.id === cityId; });
    var fallbackCityName = (cityEditions[0] && cityEditions[0].name) ||
      (baseCityMatch && baseCityMatch.name) ||
      String(cityId).toUpperCase();

    if (selectedCityYear !== null) {
      var exact = typeof selectedCityYear === 'number'
        ? cityEditions.find(function (e) { return e.year === selectedCityYear; }) || null
        : null;
      if (exact) {
        currentEdition = Object.assign({}, exact, {
          exists: true,
          isDemoEdition: exact.year === 2027 || exact.year <= 2025,
          hasDedicatedContent: exact.id === 'nhatrang' && exact.year === 2026,
        });
      } else {
        currentEdition = {
          id: cityId,
          name: fallbackCityName,
          date: null,
          year: selectedCityYear,
          isCompleted: false,
          status: 'missing',
          exists: false,
          isDemoEdition: false,
          hasDedicatedContent: false,
        };
      }
    } else if (cityEditions.length > 0) {
      // No explicit year in URL or selection: prefer earliest open edition for this city, otherwise newest available
      var openForCity = cityEditions
        .filter(function (e) { return !e.isCompleted; })
        .sort(function (a, b) { return parseDateKey(a.date) - parseDateKey(b.date); });
      var picked = openForCity[0] || cityEditions[0];
      currentEdition = Object.assign({}, picked, {
        exists: true,
        isDemoEdition: picked.year === 2027 || picked.year <= 2025,
        hasDedicatedContent: picked.id === 'nhatrang' && picked.year === 2026,
      });
    } else {
      currentEdition = {
        id: cityId,
        name: fallbackCityName,
        date: null,
        year: null,
        isCompleted: false,
        status: 'missing',
        exists: false,
        isDemoEdition: false,
        hasDedicatedContent: false,
      };
    }

    var displayedCities = seasonEditions;
    if (activeSeason === '2026' && VM.state.hideCompletedRaces) {
      displayedCities = seasonEditions.filter(function (c) { return !c.isCompleted; });
    }

    var isArchiveEdition = !!(
      currentEdition.exists &&
      (currentEdition.isCompleted || (typeof currentEdition.year === 'number' && currentEdition.year <= 2025))
    );
    var isFilterMismatch = false;
    var filterMatchForCity = null;
    if (currentEdition.exists && activeSeason !== 'open') {
      var filterYear = Number(activeSeason);
      if (currentEdition.year !== filterYear) {
        isFilterMismatch = true;
        filterMatchForCity = cityEditions.find(function (e) { return e.year === filterYear; }) || null;
      }
    } else if (currentEdition.exists && activeSeason === 'open' && currentEdition.isCompleted) {
      isFilterMismatch = true;
      filterMatchForCity = cityEditions
        .filter(function (e) { return !e.isCompleted; })
        .sort(function (a, b) { return parseDateKey(a.date) - parseDateKey(b.date); })[0] || null;
    }

    var openCityEditions = cityEditions.filter(function (e) { return !e.isCompleted; });
    var showMultiEditionBar =
      !isPageMode &&
      currentEdition.exists &&
      !isArchiveEdition &&
      (openCityEditions.length > 1 || currentEdition.year > 2026 || isFilterMismatch);

    return {
      allEditions: allEditions,
      seasonOpts: seasonOpts,
      currentSeasonObj: currentSeasonObj,
      displayedCities: displayedCities,
      completedInSeason: completedInSeason,
      cityEditions: cityEditions,
      currentEdition: currentEdition,
      isArchiveSeason: isArchiveEdition,
      isArchiveEdition: isArchiveEdition,
      isFilterMismatch: isFilterMismatch,
      filterMatchForCity: filterMatchForCity,
      showMultiEditionBar: showMultiEditionBar,
      openCityEditions: openCityEditions,
    };
  }

  function getCityUrl(cityId, year) {
    return VM.utils.editionUrl(cityId, year);
  }

  function getRegisterUrl(cityId, year) {
    return VM.utils.editionUrl(cityId, year, true);
  }

  function statusBadgeMeta(status) {
    if (status === 'selling') {
      return { text: 'Đang mở bán', shortText: 'Mở bán', cls: 'bg-vm-success-bg text-vm-success-text' };
    }
    if (status === 'completed') {
      return { text: 'Đã diễn ra', shortText: 'Lưu trữ', cls: 'bg-vm-muted text-vm-ink-secondary' };
    }
    return { text: 'Sắp diễn ra', shortText: 'Sắp chạy', cls: 'bg-vm-info-bg text-vm-info-text' };
  }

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
          '<div class="w-8 h-8 rounded-full bg-vm-navy-soft text-white font-sans font-bold text-xs flex items-center justify-center overflow-hidden">' + avatarInner + '</div>' +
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
      '<button type="button" id="vm-auth-open-btn" class="flex items-center gap-1.5 bg-vm-navy-soft hover:bg-vm-navy-border text-slate-200 hover:text-white px-3.5 py-1.5 rounded-vm-md text-xs font-medium cursor-pointer transition-colors font-sans vm-focus" title="Đăng nhập / Đăng ký">' +
        icon('user', 'w-3.5 h-3.5') +
        '<span>Đăng nhập</span>' +
      '</button>'
    );
  }

  function renderSeasonDropdown(view) {
    var cur = view.currentSeasonObj;
    var featuredOpts = view.seasonOpts.filter(function (o) { return o.group === 'featured'; });
    var yearOpts = view.seasonOpts.filter(function (o) { return o.group === 'year'; });
    var archiveOpts = view.seasonOpts.filter(function (o) { return o.group === 'archive'; });

    function renderOption(opt) {
      var isActive = opt.id === activeSeason;
      return (
        '<button type="button" data-season="' + esc(opt.id) + '" class="vm-season-option w-full text-left px-3 py-2 rounded-vm-md flex items-center justify-between gap-2 transition-colors cursor-pointer ' +
          (isActive ? 'bg-vm-brand/20 text-white' : 'text-slate-200 hover:bg-vm-navy-soft hover:text-white') +
        '">' +
          '<div class="min-w-0">' +
            '<div class="flex items-center gap-1.5 flex-wrap">' +
              '<span class="text-xs font-sans font-bold">' + esc(opt.label) + '</span>' +
              '<span class="text-[9px] px-1.5 py-[1px] rounded-vm-sm font-sans font-semibold ' + opt.badgeClass + '">' + esc(opt.badge) + '</span>' +
            '</div>' +
            '<div class="text-[10px] font-sans text-slate-400 mt-0.5 leading-snug">' + esc(opt.sub) + '</div>' +
          '</div>' +
          '<div class="flex items-center gap-1.5 shrink-0">' +
            '<span class="text-[10px] font-mono vm-tabular text-slate-400">' + opt.count + '</span>' +
            (isActive ? icon('check', 'w-3.5 h-3.5 text-rose-400') : '') +
          '</div>' +
        '</button>'
      );
    }

    return (
      '<div class="relative shrink-0 py-1.5 pr-2.5">' +
        '<button type="button" id="vm-season-toggle" aria-expanded="' + (isSeasonDropdownOpen ? 'true' : 'false') + '" aria-haspopup="listbox" aria-label="Lọc danh sách chặng theo mùa giải" class="flex items-center gap-2 px-3 py-1.5 rounded-vm-md bg-vm-navy hover:bg-vm-navy/80 text-white transition-colors cursor-pointer vm-focus" title="Lọc danh sách chặng theo mùa (không tự đổi mùa trang chi tiết)">' +
          icon('calendar', 'w-3.5 h-3.5 text-rose-400 shrink-0') +
          '<span class="font-display font-bold uppercase tracking-wider text-xs sm:text-[13px] whitespace-nowrap">' + esc(cur.shortLabel) + '</span>' +
          (activeSeason === 'open' && isOverlapDemo
            ? '<span class="hidden sm:inline font-mono text-[9px] font-bold text-emerald-300 bg-emerald-500/15 px-1.5 py-[1px] rounded-vm-sm vm-tabular">26–27</span>'
            : '') +
          icon('chevron-down', 'w-3.5 h-3.5 text-slate-400 transition-transform shrink-0' + (isSeasonDropdownOpen ? ' rotate-180' : '')) +
        '</button>' +
        (isSeasonDropdownOpen
          ? '<div class="absolute left-0 top-full mt-2 w-80 bg-vm-navy rounded-vm-lg shadow-vm-raised py-2 z-50 border border-vm-navy-border vm-fade-in" role="listbox" aria-label="Danh sách mùa giải">' +
              '<div class="px-3.5 pb-1.5 text-[10px] font-sans font-semibold uppercase tracking-wide text-slate-400 flex items-center justify-between">' +
                '<span>Lọc danh sách chặng</span>' +
                '<span class="font-mono vm-tabular text-slate-500">' + (isOverlapDemo ? '2024–2027' : '2024–2026') + '</span>' +
              '</div>' +
              '<div class="px-1.5 space-y-0.5">' + featuredOpts.map(renderOption).join('') + '</div>' +
              '<div class="my-1.5 border-t border-vm-navy-border/80"></div>' +
              '<div class="px-3.5 py-1 text-[10px] font-sans font-semibold uppercase tracking-wide text-slate-400">Xem theo từng năm</div>' +
              '<div class="px-1.5 space-y-0.5">' + yearOpts.map(renderOption).join('') + '</div>' +
              '<div class="my-1.5 border-t border-vm-navy-border/80"></div>' +
              '<div class="px-3.5 py-1 text-[10px] font-sans font-semibold uppercase tracking-wide text-slate-400 flex items-center gap-1">' +
                icon('archive', 'w-3 h-3 text-slate-500') + '<span>Các mùa đã qua</span>' +
              '</div>' +
              '<div class="px-1.5 space-y-0.5">' + archiveOpts.map(renderOption).join('') + '</div>' +
              '<div class="px-3.5 pt-2 mt-1 border-t border-vm-navy-border/60 text-[10px] font-sans text-slate-400 leading-snug">' +
                'Bộ lọc chỉ lọc thanh chặng bên cạnh. Bấm một chặng để mở đúng cặp chặng + năm.' +
              '</div>' +
            '</div>'
          : '') +
      '</div>'
    );
  }

  function renderHtml() {
    var s = VM.state;
    var view = resolveViewData();
    var currentEd = view.currentEdition;
    var activeYear = currentEd.year || 2026;
    var refResultYear = activeYear - 1;
    var cartCount = VM.store.getCartCount();
    var completedCount = view.completedInSeason.length;

    var wireframeBar =
      '<div class="bg-[#081220] text-slate-200 text-xs px-3 sm:px-4 lg:px-8 py-1.5 flex items-center justify-between gap-2 overflow-x-auto scrollbar-none">' +
        '<div class="flex items-center gap-2 shrink-0">' +
          icon('sliders', 'w-3.5 h-3.5 text-rose-400 shrink-0') +
          '<span class="hidden sm:inline font-sans text-[11px] font-semibold tracking-wide text-slate-200 whitespace-nowrap">Xem trước vòng đời giải</span>' +
        '</div>' +
        '<div class="flex items-center gap-2.5 sm:gap-3 shrink-0">' +
          '<div class="flex items-center bg-vm-navy p-0.5 rounded-vm-md text-[10px] sm:text-[11px] font-sans gap-0.5 shrink-0">' +
            '<button type="button" data-phase="pre-race" title="Giai đoạn 1: Mở bán vé, bảng giá, sơ đồ đường chạy" class="vm-phase-btn px-2.5 py-1 rounded-vm-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ' + (s.eventPhase === 'pre-race' ? 'bg-vm-brand text-white' : 'text-slate-300 hover:text-white') + '">1. Trước giải</button>' +
            '<button type="button" data-phase="prep-race" title="Giai đoạn 2: Đã đóng vé, chuẩn bị công tác tổ chức, nhận Racekit & Expo" class="vm-phase-btn px-2.5 py-1 rounded-vm-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ' + (s.eventPhase === 'prep-race' ? 'bg-vm-brand text-white' : 'text-slate-300 hover:text-white') + '">2. Chuẩn bị &amp; Expo</button>' +
            '<button type="button" data-phase="post-race" title="Giai đoạn 3: Tra cứu BIB, bục podium, chứng nhận e-certificate & ảnh AI" class="vm-phase-btn px-2.5 py-1 rounded-vm-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ' + (s.eventPhase === 'post-race' ? 'bg-vm-brand text-white' : 'text-slate-300 hover:text-white') + '">3. Sau giải</button>' +
          '</div>' +
          (s.eventPhase === 'prep-race' && !isPageMode
            ? '<div class="hidden xl:flex items-center gap-1.5 text-[10px] font-sans shrink-0">' +
                '<span class="text-slate-400">Expo:</span>' +
                '<div class="flex items-center bg-vm-navy rounded-vm-md p-0.5 gap-0.5">' +
                  '<button type="button" data-expo="upcoming" class="vm-expo-btn px-2 py-0.5 rounded-vm-sm font-semibold cursor-pointer transition-colors ' + (s.racekitStatus === 'upcoming' ? 'bg-white text-vm-navy' : 'text-slate-300 hover:text-white') + '">Chưa mở phát</button>' +
                  '<button type="button" data-expo="distributing" class="vm-expo-btn px-2 py-0.5 rounded-vm-sm font-semibold cursor-pointer transition-colors ' + (s.racekitStatus === 'distributing' ? 'bg-white text-vm-navy' : 'text-slate-300 hover:text-white') + '">Đang phát Kit</button>' +
                  '<button type="button" data-expo="closed" class="vm-expo-btn px-2 py-0.5 rounded-vm-sm font-semibold cursor-pointer transition-colors ' + (s.racekitStatus === 'closed' ? 'bg-white text-vm-navy' : 'text-slate-300 hover:text-white') + '">Đã đóng quầy</button>' +
                '</div>' +
              '</div>'
            : '') +
          '<div class="hidden lg:flex items-center gap-1.5 text-[10px] font-sans shrink-0">' +
            '<span class="text-slate-400">Giao mùa 26/27:</span>' +
            '<button type="button" id="vm-overlap-toggle-btn" title="Mô phỏng khi mùa 2026 chưa chạy xong nhưng một số chặng 2027 đã mở bán vé" class="px-2 py-0.5 rounded-vm-sm font-semibold cursor-pointer transition-colors ' + (isOverlapDemo ? 'bg-emerald-500/20 text-emerald-300' : 'bg-vm-navy text-slate-300 hover:text-white') + '">' +
              (isOverlapDemo ? 'Đang bật' : 'Đã tắt') +
            '</button>' +
          '</div>' +
          '<div class="hidden lg:flex items-center gap-1.5 text-[10px] font-sans shrink-0">' +
            '<span class="text-slate-400">Giải đã xong:</span>' +
            '<button type="button" id="vm-hide-completed-btn" class="px-2 py-0.5 rounded-vm-sm font-semibold cursor-pointer transition-colors ' + (s.hideCompletedRaces ? 'bg-vm-navy-soft text-slate-200' : 'text-slate-300 hover:text-white') + '">' +
              (s.hideCompletedRaces ? 'Đang ẩn (' + completedCount + ')' : 'Hiện tất cả') +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="hidden sm:flex items-center gap-3 text-[11px] font-sans shrink-0">' +
          '<label class="flex items-center gap-1.5 cursor-pointer text-slate-300 hover:text-white select-none whitespace-nowrap">' +
            '<input id="vm-grid-toggle" type="checkbox" class="accent-rose-600 rounded-none cursor-pointer"' + (s.wireframeGrid ? ' checked' : '') + ' />' +
            '<span>Lưới Blueprint</span>' +
          '</label>' +
        '</div>' +
      '</div>';

    var cityButtons = view.displayedCities
      .map(function (city) {
        var hasMultiOpen = activeSeason === 'open' && !!city.hasMultiOpenYears;
        var isSelected = false;
        var btnYear = city.year;
        var displayDate = city.date;

        if (hasMultiOpen) {
          isSelected =
            currentEd.exists &&
            currentEd.id === city.id &&
            city.allOpenYears.indexOf(currentEd.year) !== -1;
          btnYear = isSelected ? currentEd.year : city.year;
          var activeDate = isSelected && currentEd.date ? currentEd.date : city.date;
          displayDate = '26/27 · ' + activeDate.slice(0, 5);
        } else {
          isSelected =
            currentEd.exists &&
            currentEd.id === city.id &&
            currentEd.year === city.year;
          btnYear = city.year;
        }

        var isNextYear = btnYear > 2026;
        var shortYearBadge = '';
        if (activeSeason === 'open' && !hasMultiOpen && city.year > 2026) {
          shortYearBadge = '<span class="ml-1 font-mono text-[9px] font-bold text-emerald-300 vm-tabular">\'' + String(city.year).slice(-2) + '</span>';
        } else if (hasMultiOpen) {
          shortYearBadge = '<span class="ml-1 inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 align-middle" title="Chặng này đang mở cả mùa 2026 &amp; 2027"></span>';
        }

        var btnTitle = hasMultiOpen
          ? esc(city.name) + ' — Có 2 mùa đang mở (' + city.allOpenYears.join(' & ') + '), đang chọn ' + btnYear
          : esc(city.name) + ' ' + city.year + ' (' + esc(city.date) + ')';

        return (
          '<button type="button" data-city="' + esc(city.id) + '" data-year="' + btnYear + '" title="' + btnTitle + '" class="vm-city-btn relative px-3.5 py-2 text-center font-semibold transition-colors cursor-pointer flex flex-col items-center justify-center shrink-0 ' +
            (isSelected ? 'bg-vm-navy text-white' : 'text-slate-300 hover:text-white hover:bg-vm-navy/50') +
          '">' +
            '<span class="text-[11px] font-sans uppercase tracking-wide leading-tight whitespace-nowrap inline-flex items-center">' +
              esc(city.name) + shortYearBadge +
            '</span>' +
            '<span class="text-[10px] font-mono vm-tabular ' +
              (isSelected ? 'text-rose-300' : isNextYear ? 'text-emerald-300/90' : 'text-slate-400') +
            ' mt-0.5 whitespace-nowrap">' + esc(displayDate) + '</span>' +
            (isSelected ? '<span class="absolute bottom-0 inset-x-0 h-[2.5px] bg-vm-brand"></span>' : '') +
          '</button>'
        );
      })
      .join('');

    var tempArchivedChip =
      activeSeason === '2026' && s.hideCompletedRaces && currentEd.exists && currentEd.year === 2026 && currentEd.isCompleted
        ? '<div class="px-3 py-1.5 bg-vm-navy/90 flex items-center gap-2 text-slate-200 shrink-0">' +
            '<span class="text-[10px] px-1.5 py-0.5 rounded-vm-sm bg-vm-navy-border text-slate-300 font-sans font-medium">Lưu trữ</span>' +
            '<span class="text-[11px] font-sans font-semibold text-white uppercase">' + esc(currentEd.name) + ' (' + esc(currentEd.date) + ')</span>' +
          '</div>'
        : '';

    var showArchiveDropdown =
      (activeSeason === 'open' || (activeSeason === '2026' && s.hideCompletedRaces)) &&
      completedCount > 0;

    var archiveDropdown = showArchiveDropdown
      ? '<div class="hidden sm:block relative shrink-0 ml-2 py-1.5">' +
          '<button type="button" id="vm-archive-toggle" class="flex items-center gap-1.5 px-3 py-1.5 rounded-vm-md text-[11px] font-sans font-medium text-slate-300 hover:text-white bg-vm-navy hover:bg-vm-navy-border/80 transition-colors cursor-pointer">' +
            icon('archive', 'w-3.5 h-3.5 text-slate-400') +
            '<span>Đã kết thúc</span>' +
            '<span class="px-1.5 py-[1px] rounded-vm-sm bg-vm-navy-border text-slate-200 text-[10px] font-mono font-bold vm-tabular">' + completedCount + '</span>' +
            icon('chevron-down', 'w-3 h-3 text-slate-400 transition-transform' + (isDropdownOpen ? ' rotate-180' : '')) +
          '</button>' +
          (isDropdownOpen
            ? '<div class="absolute right-0 top-full mt-2 w-72 bg-vm-navy rounded-vm-lg shadow-vm-raised py-2 z-50 border border-vm-navy-border vm-fade-in">' +
                '<div class="px-4 py-2 text-[10px] font-sans font-semibold uppercase tracking-wide text-slate-400 flex items-center justify-between">' +
                  '<span>Giải đã kết thúc 2026</span>' +
                  '<span class="font-mono vm-tabular">' + completedCount + ' chặng</span>' +
                '</div>' +
                '<div class="p-1.5 space-y-0.5">' +
                  view.completedInSeason
                    .map(function (city) {
                      var isCur = currentEd.exists && currentEd.id === city.id && currentEd.year === city.year;
                      return (
                        '<button type="button" data-city="' + esc(city.id) + '" data-year="' + city.year + '" class="vm-city-btn w-full text-left px-3 py-2 rounded-vm-md flex items-center justify-between text-xs transition-colors cursor-pointer ' +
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
                '<div class="px-4 pt-2 pb-1 border-t border-vm-navy-border/60 flex items-center justify-between gap-2 text-[10px] text-slate-400 font-sans">' +
                  '<span>Xem thêm năm cũ:</span>' +
                  '<div class="flex items-center gap-1">' +
                    '<button type="button" data-season="2025" class="vm-season-option px-2 py-0.5 rounded-vm-sm bg-vm-navy-soft hover:bg-vm-navy-border text-slate-200 font-mono font-bold cursor-pointer">2025</button>' +
                    '<button type="button" data-season="2024" class="vm-season-option px-2 py-0.5 rounded-vm-sm bg-vm-navy-soft hover:bg-vm-navy-border text-slate-200 font-mono font-bold cursor-pointer">2024</button>' +
                  '</div>' +
                '</div>' +
              '</div>'
            : '') +
        '</div>'
      : '';

    // Context Banner below the city bar:
    // 0) Missing/invalid edition -> explicit warning banner (never fall back silently to Nha Trang 2026)
    // 1) Past/completed edition -> subtle dark archive banner
    // 2) Multi-year overlap, viewing 2027, OR list filter differs from active edition -> Light-First edition bar
    var seasonContextBanner = '';
    if (!isPageMode && !currentEd.exists) {
      var missingLabel = esc(currentEd.name) + (currentEd.year !== null && currentEd.year !== undefined ? ' ' + esc(String(currentEd.year)) : '');
      seasonContextBanner =
        '<div class="bg-[#081220] text-slate-200 px-4 lg:px-8 xl:px-10 py-2.5 text-xs">' +
          '<div class="w-full max-w-[1840px] mx-auto flex flex-wrap items-center justify-between gap-2.5">' +
            '<div class="flex items-center gap-2 min-w-0">' +
              icon('alert-triangle', 'w-3.5 h-3.5 text-amber-400 shrink-0') +
              '<span>Không tìm thấy dữ liệu cho chặng <strong>' + missingLabel + '</strong>. Hệ thống không tự hiển thị Nha Trang 2026 để tránh nhầm lẫn.</span>' +
            '</div>' +
            '<div class="flex items-center gap-2 flex-wrap">' +
              '<button type="button" id="vm-back-to-open-season" class="px-3 py-1 bg-vm-brand hover:bg-vm-brand-hover text-white font-semibold text-[11px] rounded-vm-md cursor-pointer transition-colors">Về mùa đang mở bán</button>' +
            '</div>' +
          '</div>' +
        '</div>';
    } else if (!isPageMode && view.isArchiveEdition) {
      var archiveYearChips = view.cityEditions.length > 1
        ? '<div class="flex items-center gap-1 flex-wrap">' +
            view.cityEditions.map(function (ed) {
              var isCur = ed.year === currentEd.year;
              return (
                '<button type="button" data-city="' + esc(ed.id) + '" data-year="' + ed.year + '" class="vm-edition-switch px-2 py-0.5 rounded-vm-sm font-mono text-[10px] font-bold vm-tabular cursor-pointer transition-colors ' +
                  (isCur ? 'bg-white text-vm-navy' : 'bg-vm-navy-soft text-slate-300 hover:text-white hover:bg-vm-navy-border') +
                '">' + ed.year + '</button>'
              );
            }).join('') +
          '</div>'
        : '';

      seasonContextBanner =
        '<div class="bg-[#081220] text-slate-200 px-4 lg:px-8 xl:px-10 py-2.5 text-xs">' +
          '<div class="w-full max-w-[1840px] mx-auto flex flex-wrap items-center justify-between gap-2.5">' +
            '<div class="flex items-center gap-2 min-w-0">' +
              icon('archive', 'w-3.5 h-3.5 text-amber-400 shrink-0') +
              '<span>Giải <strong>VnExpress Marathon ' + esc(currentEd.name) + ' ' + currentEd.year + '</strong> đã diễn ra ngày <span class="font-mono vm-tabular">' + esc(currentEd.date) + '</span>. Bạn đang xem dữ liệu lưu trữ' + (currentEd.isDemoEdition ? ' (minh họa).' : '.') + '</span>' +
            '</div>' +
            '<div class="flex items-center gap-2 flex-wrap">' +
              archiveYearChips +
              '<button type="button" data-jump="results" class="vm-jump-btn px-3 py-1 bg-vm-navy-soft hover:bg-vm-navy-border text-white text-[11px] font-medium rounded-vm-md cursor-pointer transition-colors">Xem kết quả ' + currentEd.year + '</button>' +
              '<button type="button" id="vm-back-to-open-season" class="px-3 py-1 bg-vm-brand hover:bg-vm-brand-hover text-white font-semibold text-[11px] rounded-vm-md cursor-pointer transition-colors">Về mùa đang mở bán</button>' +
            '</div>' +
          '</div>' +
        '</div>';
    } else if (view.showMultiEditionBar) {
      var curBadge = statusBadgeMeta(currentEd.status);
      var filterNote = view.isFilterMismatch
        ? '<span class="text-[11px] font-sans text-vm-ink-muted">— Bộ lọc đang để <strong>' + esc(view.currentSeasonObj.shortLabel) + '</strong> (chỉ lọc thanh chặng)' +
            (view.filterMatchForCity
              ? ' · <button type="button" data-city="' + esc(view.filterMatchForCity.id) + '" data-year="' + view.filterMatchForCity.year + '" class="vm-edition-switch text-vm-brand font-semibold hover:underline cursor-pointer">Mở ' + esc(view.filterMatchForCity.name) + ' ' + view.filterMatchForCity.year + ' →</button>'
              : '') +
          '</span>'
        : '';
      seasonContextBanner =
        '<div class="bg-vm-subtle border-b border-vm-line-subtle text-vm-ink px-4 lg:px-8 xl:px-10 py-2 text-xs">' +
          '<div class="w-full max-w-[1840px] mx-auto flex flex-wrap items-center justify-between gap-2.5">' +
            '<div class="flex items-center gap-2 flex-wrap">' +
              icon('calendar', 'w-3.5 h-3.5 text-vm-brand shrink-0') +
              '<span class="font-sans text-vm-ink-secondary">Đang xem: <strong class="text-vm-ink">VM ' + esc(currentEd.name) + ' <span class="font-mono vm-tabular">' + currentEd.year + '</span></strong></span>' +
              '<span class="text-[10px] px-2 py-0.5 rounded-vm-sm font-sans font-semibold ' + curBadge.cls + '">' + esc(curBadge.text) + '</span>' +
              '<span class="text-[11px] font-mono vm-tabular text-vm-ink-muted">Ngày chạy: ' + esc(currentEd.date) + '</span>' +
              (currentEd.year > 2026
                ? '<span class="text-[11px] font-sans text-vm-success-text font-medium">— Đảm bảo kiểm tra đúng năm <strong>' + currentEd.year + '</strong> khi đặt vé</span>'
                : '') +
              filterNote +
            '</div>' +
            '<div class="flex items-center gap-1.5 flex-wrap">' +
              '<span class="text-[10px] font-sans font-medium text-vm-ink-muted mr-0.5">Chọn mùa chặng này:</span>' +
              view.cityEditions.map(function (ed) {
                var isCur = ed.year === currentEd.year;
                var meta = statusBadgeMeta(ed.status);
                return (
                  '<button type="button" data-city="' + esc(ed.id) + '" data-year="' + ed.year + '" class="vm-edition-switch inline-flex items-center gap-1.5 px-2.5 py-1 rounded-vm-md text-[11px] font-sans font-semibold transition-colors cursor-pointer ' +
                    (isCur
                      ? 'bg-vm-navy text-white'
                      : 'bg-vm-surface border border-vm-line-subtle text-vm-ink-secondary hover:text-vm-ink hover:border-vm-line') +
                  '">' +
                    '<span class="font-mono vm-tabular font-bold">' + ed.year + '</span>' +
                    '<span class="text-[10px] ' + (isCur ? 'text-slate-300' : 'text-vm-ink-muted') + '">' + esc(meta.shortText) + '</span>' +
                  '</button>'
                );
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>';
    }

    var subNavItems = '';
    var subNavCta = '';
    var registerHref = getRegisterUrl(currentEd.id, activeYear);

    if (!currentEd.exists) {
      subNavItems =
        '<span class="font-semibold text-vm-ink-muted py-1">Không tìm thấy chặng / mùa giải yêu cầu</span>';
      subNavCta =
        '<button type="button" id="vm-back-to-open-season" class="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 bg-vm-brand hover:bg-vm-brand-hover text-white rounded-vm-md text-xs font-sans font-semibold transition-colors cursor-pointer vm-focus"><span>Về mùa đang mở bán</span></button>';
    } else if (view.isArchiveEdition) {
      subNavItems =
        '<button type="button" data-jump="results" class="vm-jump-btn font-semibold text-vm-brand hover:text-vm-brand-hover transition-colors whitespace-nowrap cursor-pointer border-b-2 border-vm-brand py-1">Kết quả ' + activeYear + '</button>' +
        '<button type="button" data-jump="leaderboard" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Podium ' + activeYear + '</button>' +
        '<button type="button" data-jump="photos" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Thư viện ảnh ' + activeYear + '</button>' +
        '<button type="button" data-jump="news" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Tin tức</button>' +
        '<button type="button" data-jump="map" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Đường chạy</button>' +
        '<button type="button" data-jump="sponsors" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Đối tác</button>';
      subNavCta =
        '<button type="button" data-jump="results" class="vm-jump-btn hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 bg-vm-navy hover:bg-vm-navy-soft text-white rounded-vm-md text-xs font-sans font-semibold transition-colors cursor-pointer vm-focus"><span>Xem kết quả ' + activeYear + '</span></button>';
    } else if (s.eventPhase === 'pre-race' || activeYear > 2026) {
      subNavItems =
        '<button type="button" data-jump="pricing" class="vm-jump-btn font-semibold text-vm-brand hover:text-vm-brand-hover transition-colors whitespace-nowrap cursor-pointer border-b-2 border-vm-brand py-1">Bảng giá vé ' + activeYear + '</button>' +
        '<button type="button" data-jump="map" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Bản đồ đường chạy</button>' +
        '<button type="button" data-jump="race-info" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Lịch trình Expo &amp; Thể lệ</button>' +
        '<button type="button" data-jump="news" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Tin tức</button>' +
        '<button type="button" data-jump="results" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Kết quả ' + refResultYear + '</button>' +
        '<button type="button" data-jump="leaderboard" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Podium ' + refResultYear + '</button>' +
        '<button type="button" data-jump="sponsors" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Đối tác</button>';
      subNavCta =
        '<a href="' + esc(registerHref) + '" class="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 bg-vm-brand hover:bg-vm-brand-hover text-white rounded-vm-md text-xs font-sans font-semibold transition-colors cursor-pointer vm-focus"><span>Đăng ký vé' + (activeYear > 2026 || view.openCityEditions.length > 1 ? ' ' + activeYear : '') + '</span></a>';
    } else if (s.eventPhase === 'prep-race') {
      subNavItems =
        '<button type="button" data-jump="prep-checkin" class="vm-jump-btn font-semibold text-vm-brand hover:text-vm-brand-hover transition-colors whitespace-nowrap cursor-pointer border-b-2 border-vm-brand py-1">' + (s.racekitStatus === 'distributing' ? 'Check-in nhận Racekit' : 'Tra cứu số BIB &amp; Expo') + '</button>' +
        '<button type="button" data-jump="race-info" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Lịch Expo &amp; Giờ chạy</button>' +
        '<button type="button" data-jump="map" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Đường chạy &amp; Trạm nước</button>' +
        '<button type="button" data-jump="news" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Thông báo BTC</button>' +
        '<button type="button" data-jump="results" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Kết quả ' + refResultYear + '</button>' +
        '<button type="button" data-jump="sponsors" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Đối tác</button>';
      subNavCta =
        '<button type="button" data-jump="prep-checkin" class="vm-jump-btn hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 bg-vm-brand hover:bg-vm-brand-hover text-white rounded-vm-md text-xs font-sans font-semibold transition-colors cursor-pointer vm-focus"><span>Nhận Racekit</span></button>';
    } else {
      subNavItems =
        '<button type="button" data-jump="results" class="vm-jump-btn font-semibold text-vm-brand hover:text-vm-brand-hover transition-colors whitespace-nowrap cursor-pointer border-b-2 border-vm-brand py-1">Tra cứu kết quả ' + activeYear + '</button>' +
        '<button type="button" data-jump="leaderboard" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Bảng xếp hạng Podium</button>' +
        '<button type="button" data-jump="photos" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Thư viện ảnh ' + activeYear + '</button>' +
        '<button type="button" data-jump="news" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Tin tức</button>' +
        '<button type="button" data-jump="map" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Đường chạy</button>' +
        '<button type="button" data-jump="sponsors" class="vm-jump-btn font-semibold text-vm-ink-secondary hover:text-vm-ink transition-colors whitespace-nowrap cursor-pointer border-b-2 border-transparent py-1">Đối tác</button>';
      subNavCta =
        '<button type="button" data-jump="results" class="vm-jump-btn hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 bg-vm-brand hover:bg-vm-brand-hover text-white rounded-vm-md text-xs font-sans font-semibold transition-colors cursor-pointer vm-focus"><span>Tra cứu BIB</span></button>';
    }

    return (
      '<header class="w-full bg-vm-surface relative z-20">' +
        wireframeBar +
        '<div class="bg-vm-navy text-white px-4 lg:px-8 xl:px-10 py-3">' +
          '<div class="w-full max-w-[1840px] mx-auto flex items-center justify-between gap-3">' +
            '<div class="flex items-center gap-4 min-w-0">' +
              '<a href="' + esc(getCityUrl(currentEd.exists ? currentEd.id : 'nhatrang', currentEd.exists ? currentEd.year : 2026)) + '" class="flex items-center cursor-pointer vm-focus rounded-vm-md min-w-0" aria-label="Trang chủ VnExpress Marathon">' +
                '<span class="md:hidden">' + renderBrand({ theme: 'dark', compact: true }) + '</span>' +
                '<span class="hidden md:flex">' + renderBrand({ theme: 'dark', compact: false }) + '</span>' +
              '</a>' +
            '</div>' +
            '<div class="hidden md:flex items-center gap-5 text-xs font-sans text-slate-200">' +
              '<button type="button" data-jump="sponsors" class="vm-jump-btn hover:text-white transition-colors cursor-pointer">Mời hợp tác</button>' +
              '<button type="button" data-jump="photos" class="vm-jump-btn hover:text-white transition-colors cursor-pointer">Thư viện ảnh</button>' +
              '<button type="button" data-jump="race-info" class="vm-jump-btn hover:text-white transition-colors cursor-pointer">Câu hỏi thường gặp</button>' +
              '<button type="button" data-jump="race-info" class="vm-jump-btn hover:text-white transition-colors cursor-pointer">Hướng dẫn</button>' +
              '<div class="flex items-center gap-1.5 text-slate-200 pl-3">' + icon('phone', 'w-3.5 h-3.5 text-rose-400') + '<span class="font-mono text-xs vm-tabular">0966 559 155</span></div>' +
              '<div class="flex items-center gap-1 bg-vm-navy-soft px-2 py-1 rounded-vm-md text-[11px]">' +
                icon('globe', 'w-3 h-3 text-slate-400') +
                '<button type="button" data-lang="VN" class="vm-lang-btn font-bold px-1 rounded-vm-sm cursor-pointer ' + (s.lang === 'VN' ? 'text-white' : 'text-slate-400 hover:text-slate-200') + '">VN</button>' +
                '<span class="text-slate-600">/</span>' +
                '<button type="button" data-lang="EN" class="vm-lang-btn font-bold px-1 rounded-vm-sm cursor-pointer ' + (s.lang === 'EN' ? 'text-white' : 'text-slate-400 hover:text-slate-200') + '">EN</button>' +
              '</div>' +
              '<a href="' + esc(VM.utils.url('cart')) + '" class="relative p-1.5 bg-vm-navy-soft hover:bg-vm-navy-border rounded-vm-md text-slate-200 hover:text-white transition-colors cursor-pointer vm-focus" title="Xem giỏ hàng &amp; quản lý vé" aria-label="Giỏ hàng">' +
                icon('shopping-bag', 'w-4 h-4') +
                (cartCount > 0 ? '<span class="absolute -top-1.5 -right-1.5 min-w-[17px] h-[17px] px-1 rounded-full bg-vm-brand text-white font-mono font-bold text-[10px] vm-tabular flex items-center justify-center">' + cartCount + '</span>' : '') +
              '</a>' +
              renderUserButton(s.currentUser, false) +
            '</div>' +
            '<div class="flex md:hidden items-center gap-2 shrink-0">' +
              '<a href="' + esc(VM.utils.url('cart')) + '" class="relative w-10 h-10 flex items-center justify-center rounded-vm-md bg-vm-navy-soft hover:bg-vm-navy-border text-white transition-colors cursor-pointer vm-focus" title="Giỏ hàng" aria-label="Giỏ hàng">' +
                icon('shopping-bag', 'w-4 h-4') +
                (cartCount > 0 ? '<span class="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-vm-brand text-white font-mono font-bold text-[10px] vm-tabular flex items-center justify-center">' + cartCount + '</span>' : '') +
              '</a>' +
              '<button type="button" id="vm-mobile-menu-btn" aria-expanded="' + (isMobileMenuOpen ? 'true' : 'false') + '" aria-controls="vm-mobile-drawer" class="w-10 h-10 flex items-center justify-center rounded-vm-md bg-vm-navy-soft hover:bg-vm-navy-border text-white transition-colors cursor-pointer vm-focus" aria-label="' + (isMobileMenuOpen ? 'Đóng menu' : 'Mở menu') + '">' +
                icon(isMobileMenuOpen ? 'x' : 'menu', 'w-5 h-5') +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="bg-vm-navy-soft relative z-30">' +
          '<div class="w-full max-w-[1840px] mx-auto px-4 lg:px-8 xl:px-10 flex items-center justify-between text-xs gap-1">' +
            renderSeasonDropdown(view) +
            '<div class="flex-1 min-w-0 flex items-center gap-1 overflow-x-auto scrollbar-none">' +
              cityButtons +
              tempArchivedChip +
            '</div>' +
            archiveDropdown +
          '</div>' +
        '</div>' +
        seasonContextBanner +
        '<div class="hidden md:block bg-vm-surface">' +
          '<div class="w-full max-w-[1840px] mx-auto px-4 lg:px-8 xl:px-10 py-2.5 flex items-center justify-between text-xs font-sans gap-4">' +
            '<div class="flex items-center gap-6 overflow-x-auto scrollbar-none">' + subNavItems + '</div>' +
            '<div class="flex items-center gap-2.5 shrink-0">' +
              subNavCta +
              '<button type="button" data-jump="sponsors" class="vm-jump-btn hidden md:flex items-center gap-1 text-xs font-semibold text-vm-ink-secondary hover:text-vm-ink px-3 py-1.5 rounded-vm-md bg-vm-subtle hover:bg-vm-muted transition-colors cursor-pointer"><span>Tài trợ</span>' + icon('external-link', 'w-3 h-3') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</header>'
    );
  }

  function getMobileNavItems(view) {
    var s = VM.state;
    var currentEd = view.currentEdition;
    var activeYear = currentEd.year || 2026;
    var refResultYear = activeYear - 1;

    if (!currentEd.exists) return [];
    if (view.isArchiveEdition) {
      return [
        { id: 'results', label: 'Kết quả ' + activeYear, icon: 'search' },
        { id: 'leaderboard', label: 'Bảng xếp hạng Podium ' + activeYear, icon: 'trophy' },
        { id: 'photos', label: 'Thư viện ảnh ' + activeYear, icon: 'camera' },
        { id: 'news', label: 'Tin tức', icon: 'newspaper' },
        { id: 'map', label: 'Đường chạy', icon: 'compass' },
        { id: 'sponsors', label: 'Đối tác & Tài trợ', icon: 'award' },
      ];
    }
    if (s.eventPhase === 'pre-race' || activeYear > 2026) {
      return [
        { id: 'pricing', label: 'Bảng giá vé ' + activeYear, icon: 'tag' },
        { id: 'map', label: 'Bản đồ đường chạy', icon: 'compass' },
        { id: 'race-info', label: 'Lịch trình Expo & Thể lệ', icon: 'calendar' },
        { id: 'news', label: 'Tin tức', icon: 'newspaper' },
        { id: 'results', label: 'Kết quả ' + refResultYear, icon: 'search' },
        { id: 'leaderboard', label: 'Podium ' + refResultYear, icon: 'trophy' },
        { id: 'sponsors', label: 'Đối tác & Tài trợ', icon: 'award' },
      ];
    }
    if (s.eventPhase === 'prep-race') {
      return [
        { id: 'prep-checkin', label: s.racekitStatus === 'distributing' ? 'Check-in nhận Racekit' : 'Tra cứu số BIB & Expo', icon: 'qr-code' },
        { id: 'race-info', label: 'Lịch Expo & Giờ chạy', icon: 'calendar' },
        { id: 'map', label: 'Đường chạy & Trạm nước', icon: 'compass' },
        { id: 'news', label: 'Thông báo BTC', icon: 'newspaper' },
        { id: 'results', label: 'Kết quả ' + refResultYear, icon: 'search' },
        { id: 'sponsors', label: 'Đối tác & Tài trợ', icon: 'award' },
      ];
    }
    return [
      { id: 'results', label: 'Tra cứu kết quả ' + activeYear, icon: 'search' },
      { id: 'leaderboard', label: 'Bảng xếp hạng Podium', icon: 'trophy' },
      { id: 'photos', label: 'Thư viện ảnh ' + activeYear, icon: 'camera' },
      { id: 'news', label: 'Tin tức', icon: 'newspaper' },
      { id: 'map', label: 'Đường chạy', icon: 'compass' },
      { id: 'sponsors', label: 'Đối tác & Tài trợ', icon: 'award' },
    ];
  }

  function setBodyScrollLocked(locked) {
    $('body').toggleClass('overflow-hidden', !!locked);
  }

  function closeMobileDrawer() {
    isMobileMenuOpen = false;
    setBodyScrollLocked(false);
    $(document).off('keydown.vmMobileDrawer');
    $(window).off('resize.vmMobileDrawer');
    $('#vm-mobile-drawer').remove();
    $('#vm-mobile-menu-btn').attr('aria-expanded', 'false').attr('aria-label', 'Mở menu').html(icon('menu', 'w-5 h-5'));
  }

  function renderMobileDrawer() {
    if (!isMobileMenuOpen) {
      closeMobileDrawer();
      return;
    }

    var s = VM.state;
    var view = resolveViewData();
    var currentEd = view.currentEdition;
    var activeYear = currentEd.year || 2026;
    var cartCount = VM.store.getCartCount();
    var completedCount = view.completedInSeason.length;
    var navItems = getMobileNavItems(view);
    var registerHref = getRegisterUrl(currentEd.id, activeYear);

    var primaryCta = '';
    if (!currentEd.exists) {
      primaryCta =
        '<button type="button" data-drawer-action="back-open" class="w-full py-3 px-4 bg-vm-brand hover:bg-vm-brand-hover active:bg-vm-brand-active text-white rounded-vm-md font-sans text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer">' +
          '<span>Về mùa đang mở bán</span>' +
        '</button>';
    } else if (view.isArchiveEdition) {
      primaryCta =
        '<button type="button" data-drawer-jump="results" class="w-full py-3 px-4 bg-vm-brand hover:bg-vm-brand-hover active:bg-vm-brand-active text-white rounded-vm-md font-sans text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer">' +
          icon('search', 'w-4 h-4 shrink-0') +
          '<span>Xem kết quả ' + activeYear + '</span>' +
        '</button>';
    } else if (s.eventPhase === 'pre-race' || activeYear > 2026) {
      primaryCta =
        '<a href="' + esc(registerHref) + '" class="w-full py-3 px-4 bg-vm-brand hover:bg-vm-brand-hover active:bg-vm-brand-active text-white rounded-vm-md font-sans text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer">' +
          icon('tag', 'w-4 h-4 shrink-0') +
          '<span>Đăng ký vé' + (activeYear > 2026 || view.openCityEditions.length > 1 ? ' ' + activeYear : '') + '</span>' +
        '</a>';
    } else if (s.eventPhase === 'prep-race') {
      primaryCta =
        '<button type="button" data-drawer-jump="prep-checkin" class="w-full py-3 px-4 bg-vm-brand hover:bg-vm-brand-hover active:bg-vm-brand-active text-white rounded-vm-md font-sans text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer">' +
          icon('qr-code', 'w-4 h-4 shrink-0') +
          '<span>' + (s.racekitStatus === 'distributing' ? 'Check-in nhận Racekit' : 'Tra cứu số BIB') + '</span>' +
        '</button>';
    } else {
      primaryCta =
        '<button type="button" data-drawer-jump="results" class="w-full py-3 px-4 bg-vm-brand hover:bg-vm-brand-hover active:bg-vm-brand-active text-white rounded-vm-md font-sans text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer">' +
          icon('search', 'w-4 h-4 shrink-0') +
          '<span>Tra cứu kết quả ' + activeYear + '</span>' +
        '</button>';
    }

    var accountRow = s.currentUser
      ? '<button type="button" data-drawer-action="auth" class="w-full px-3.5 py-3 bg-vm-navy-soft hover:bg-vm-navy-border rounded-vm-md flex items-center justify-between gap-3 transition-colors cursor-pointer text-left">' +
          '<div class="flex items-center gap-3 min-w-0">' +
            '<div class="w-9 h-9 rounded-full bg-vm-navy text-white font-sans font-bold text-xs flex items-center justify-center overflow-hidden shrink-0">' +
              (s.currentUser.avatar
                ? '<img src="' + esc(s.currentUser.avatar) + '" alt="' + esc(s.currentUser.name) + '" referrerpolicy="no-referrer" class="w-full h-full object-cover" />'
                : esc(String(s.currentUser.name || 'U').split(' ').slice(-1)[0].charAt(0).toUpperCase())) +
            '</div>' +
            '<div class="min-w-0">' +
              '<div class="font-sans text-sm font-bold text-white truncate">' + esc(s.currentUser.name) + '</div>' +
              '<div class="font-sans text-[11px] text-emerald-300">Đã đăng nhập · Quản lý tài khoản</div>' +
            '</div>' +
          '</div>' +
          icon('chevron-right', 'w-4 h-4 text-slate-400 shrink-0') +
        '</button>'
      : '<button type="button" data-drawer-action="auth" class="w-full px-3.5 py-3 bg-vm-navy-soft hover:bg-vm-navy-border rounded-vm-md flex items-center justify-between gap-3 transition-colors cursor-pointer text-left">' +
          '<div class="flex items-center gap-3 min-w-0">' +
            '<div class="w-9 h-9 rounded-vm-md bg-vm-navy text-slate-200 flex items-center justify-center shrink-0">' + icon('user', 'w-4 h-4') + '</div>' +
            '<div class="min-w-0">' +
              '<div class="font-sans text-sm font-semibold text-white">Đăng nhập / Đăng ký</div>' +
              '<div class="font-sans text-[11px] text-slate-400">Quản lý vé BIB &amp; lịch sử chạy</div>' +
            '</div>' +
          '</div>' +
          icon('chevron-right', 'w-4 h-4 text-slate-400 shrink-0') +
        '</button>';

    var navSectionHtml = navItems.length > 0
      ? '<div class="space-y-2">' +
          '<div class="text-[11px] font-sans font-semibold uppercase tracking-wide text-slate-400">Nội dung giải đấu</div>' +
          '<div class="space-y-1.5">' +
            navItems.map(function (item, idx) {
              return (
                '<button type="button" data-drawer-jump="' + esc(item.id) + '" class="w-full px-3.5 py-3 bg-vm-navy-soft hover:bg-vm-navy-border rounded-vm-md flex items-center justify-between gap-3 text-left transition-colors cursor-pointer">' +
                  '<span class="flex items-center gap-3 min-w-0">' +
                    icon(item.icon, 'w-4 h-4 shrink-0 ' + (idx === 0 ? 'text-rose-400' : 'text-slate-400')) +
                    '<span class="font-sans text-sm ' + (idx === 0 ? 'font-bold text-white' : 'font-medium text-slate-200') + ' truncate">' + esc(item.label) + '</span>' +
                  '</span>' +
                  icon('chevron-right', 'w-4 h-4 text-slate-400 shrink-0') +
                '</button>'
              );
            }).join('') +
          '</div>' +
        '</div>'
      : '';

    var seasonChipsHtml = view.seasonOpts.map(function (opt) {
      var isCur = opt.id === activeSeason;
      return (
        '<button type="button" data-drawer-season="' + esc(opt.id) + '" class="px-3 py-2 rounded-vm-md text-xs font-sans font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ' +
          (isCur ? 'bg-vm-brand text-white' : 'bg-vm-navy-soft text-slate-300 hover:text-white hover:bg-vm-navy-border') +
        '">' + esc(opt.shortLabel) + '</button>'
      );
    }).join('');

    var cityGridHtml = view.displayedCities.map(function (city) {
      var hasMultiOpen = activeSeason === 'open' && !!city.hasMultiOpenYears;
      var isSelected = hasMultiOpen
        ? currentEd.exists && currentEd.id === city.id && city.allOpenYears.indexOf(currentEd.year) !== -1
        : currentEd.exists && currentEd.id === city.id && currentEd.year === city.year;
      var btnYear = hasMultiOpen && isSelected ? currentEd.year : city.year;
      var displayDate = hasMultiOpen ? '26/27 · ' + (isSelected && currentEd.date ? currentEd.date : city.date).slice(0, 5) : city.date;

      return (
        '<button type="button" data-drawer-city="' + esc(city.id) + '" data-year="' + btnYear + '" class="px-3 py-2.5 rounded-vm-md text-left transition-colors cursor-pointer ' +
          (isSelected ? 'bg-vm-brand text-white' : 'bg-vm-navy-soft text-slate-200 hover:bg-vm-navy-border') +
        '">' +
          '<div class="font-sans text-xs font-bold uppercase tracking-wide truncate">' + esc(city.name) + '</div>' +
          '<div class="font-mono vm-tabular text-[11px] mt-0.5 ' + (isSelected ? 'text-rose-100' : 'text-slate-400') + '">' + esc(displayDate) + '</div>' +
        '</button>'
      );
    }).join('');

    var completedHtml = completedCount > 0
      ? '<div class="space-y-2">' +
          '<button type="button" data-drawer-action="toggle-completed" class="w-full py-2.5 px-3 bg-vm-navy-soft hover:bg-vm-navy-border rounded-vm-md flex items-center justify-between text-xs font-sans font-semibold text-slate-200 cursor-pointer transition-colors">' +
            '<span class="flex items-center gap-2">' + icon('archive', 'w-3.5 h-3.5 text-slate-400') + '<span>Giải đã kết thúc (' + completedCount + ')</span></span>' +
            icon('chevron-down', 'w-4 h-4 text-slate-400 transition-transform' + (isMobileCompletedOpen ? ' rotate-180' : '')) +
          '</button>' +
          (isMobileCompletedOpen
            ? '<div class="grid grid-cols-1 gap-1.5">' +
                view.completedInSeason.map(function (city) {
                  return (
                    '<button type="button" data-drawer-city="' + esc(city.id) + '" data-year="' + city.year + '" class="px-3 py-2.5 bg-vm-navy-soft hover:bg-vm-navy-border rounded-vm-md text-left flex items-center justify-between gap-2 text-xs cursor-pointer transition-colors">' +
                      '<span class="font-sans font-semibold text-slate-200">' + esc(city.name) + ' <span class="font-mono vm-tabular text-[11px] text-slate-400 ml-1">' + esc(city.date) + '</span></span>' +
                      '<span class="text-[11px] text-rose-300 font-sans shrink-0">Xem lại</span>' +
                    '</button>'
                  );
                }).join('') +
              '</div>'
            : '') +
        '</div>'
      : '';

    var existingScrollTop = $('#vm-mobile-drawer-body').scrollTop() || 0;
    $('#vm-mobile-drawer').remove();

    var $drawer = $(
      '<div id="vm-mobile-drawer" class="fixed inset-0 z-50 lg:hidden flex justify-end bg-vm-navy/85 backdrop-blur-xs vm-fade-in" role="dialog" aria-modal="true" aria-label="Menu điều hướng">' +
        '<div class="fixed top-0 bottom-0 right-0 w-full max-w-sm bg-vm-navy text-white flex flex-col shadow-vm-raised">' +
          '<div class="px-4 py-3.5 bg-vm-navy-soft flex items-center justify-between gap-3 shrink-0">' +
            '<div class="flex items-center gap-2.5 min-w-0">' +
              renderBrand({ theme: 'dark', compact: true }) +
              (currentEd.exists ? '<span class="font-mono vm-tabular text-[11px] text-slate-300 truncate">' + esc(currentEd.name) + ' ' + esc(String(activeYear)) + '</span>' : '') +
            '</div>' +
            '<button type="button" data-drawer-action="close" aria-label="Đóng menu" class="w-10 h-10 flex items-center justify-center rounded-vm-md bg-vm-navy hover:bg-vm-navy-border text-white transition-colors cursor-pointer shrink-0 vm-focus">' +
              icon('x', 'w-5 h-5') +
            '</button>' +
          '</div>' +
          '<div id="vm-mobile-drawer-body" class="flex-1 overflow-y-auto px-4 py-4 space-y-5">' +
            primaryCta +
            accountRow +
            navSectionHtml +
            '<div class="space-y-3">' +
              '<div class="text-[11px] font-sans font-semibold uppercase tracking-wide text-slate-400">Chọn mùa giải &amp; chặng chạy</div>' +
              '<div class="flex items-center gap-1.5 overflow-x-auto scrollbar-none">' + seasonChipsHtml + '</div>' +
              '<div class="grid grid-cols-2 gap-2">' + cityGridHtml + '</div>' +
              completedHtml +
            '</div>' +
            '<div class="space-y-2 pb-2">' +
              '<div class="text-[11px] font-sans font-semibold uppercase tracking-wide text-slate-400">Hỗ trợ &amp; Tiện ích</div>' +
              '<a href="' + esc(VM.utils.url('cart')) + '" class="w-full px-3.5 py-3 bg-vm-navy-soft hover:bg-vm-navy-border rounded-vm-md flex items-center justify-between text-sm font-sans text-slate-200 transition-colors">' +
                '<span class="flex items-center gap-3">' + icon('shopping-bag', 'w-4 h-4 text-slate-400') + '<span>Giỏ hàng &amp; quản lý vé</span></span>' +
                (cartCount > 0 ? '<span class="px-2 py-0.5 rounded-full bg-vm-brand text-white font-mono vm-tabular text-[11px] font-bold">' + cartCount + '</span>' : icon('chevron-right', 'w-4 h-4 text-slate-400')) +
              '</a>' +
              '<a href="tel:0966559155" class="w-full px-3.5 py-3 bg-vm-navy-soft hover:bg-vm-navy-border rounded-vm-md flex items-center justify-between text-sm font-sans text-slate-200 transition-colors">' +
                '<span class="flex items-center gap-3">' + icon('phone', 'w-4 h-4 text-rose-400') + '<span>Hotline hỗ trợ</span></span>' +
                '<span class="font-mono vm-tabular text-xs text-white font-semibold">0966 559 155</span>' +
              '</a>' +
              '<div class="px-3.5 py-2.5 bg-vm-navy-soft rounded-vm-md flex items-center justify-between">' +
                '<span class="flex items-center gap-3 text-sm font-sans text-slate-200">' + icon('globe', 'w-4 h-4 text-slate-400') + '<span>Ngôn ngữ</span></span>' +
                '<div class="flex items-center gap-1 bg-vm-navy p-0.5 rounded-vm-sm text-xs font-sans">' +
                  '<button type="button" data-drawer-lang="VN" class="px-2.5 py-1 rounded-vm-sm font-bold cursor-pointer transition-colors ' + (s.lang === 'VN' ? 'bg-vm-brand text-white' : 'text-slate-400 hover:text-white') + '">VN</button>' +
                  '<button type="button" data-drawer-lang="EN" class="px-2.5 py-1 rounded-vm-sm font-bold cursor-pointer transition-colors ' + (s.lang === 'EN' ? 'bg-vm-brand text-white' : 'text-slate-400 hover:text-white') + '">EN</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );

    $drawer.on('click', function (e) {
      if (e.target === this) closeMobileDrawer();
    });
    $drawer.on('click', '[data-drawer-action="close"]', closeMobileDrawer);
    $drawer.on('click', '[data-drawer-action="auth"]', function () {
      closeMobileDrawer();
      if (VM.modals.auth && VM.modals.auth.open) VM.modals.auth.open();
    });
    $drawer.on('click', '[data-drawer-action="back-open"]', function () {
      closeMobileDrawer();
      selectOpenSeason();
    });
    $drawer.on('click', '[data-drawer-action="toggle-completed"]', function () {
      isMobileCompletedOpen = !isMobileCompletedOpen;
      renderMobileDrawer();
    });
    $drawer.on('click', '[data-drawer-season]', function () {
      activeSeason = String($(this).data('drawer-season'));
      isSeasonDropdownOpen = false;
      isDropdownOpen = false;
      VM.components.header.render('#vm-header-root', { isPageMode: isPageMode });
      renderMobileDrawer();
    });
    $drawer.on('click', '[data-drawer-city]', function () {
      var cityId = $(this).data('drawer-city');
      var yr = $(this).data('year');
      closeMobileDrawer();
      openEdition(cityId, yr);
    });
    $drawer.on('click', '[data-drawer-lang]', function () {
      VM.state.lang = $(this).data('drawer-lang');
      VM.components.header.render('#vm-header-root', { isPageMode: isPageMode });
      renderMobileDrawer();
    });
    $drawer.on('click', '[data-drawer-jump]', function () {
      var id = $(this).data('drawer-jump');
      closeMobileDrawer();
      if (isPageMode) {
        window.location.href = getCityUrl(currentEd.exists ? currentEd.id : VM.state.activeCity, currentEd.exists ? currentEd.year : null) + '#' + id;
        return;
      }
      VM.store.navigateSection(id);
    });

    $(document).off('keydown.vmMobileDrawer').on('keydown.vmMobileDrawer', function (e) {
      if (e.key === 'Escape') closeMobileDrawer();
    });
    $(window).off('resize.vmMobileDrawer').on('resize.vmMobileDrawer', function () {
      if (window.innerWidth >= 1024) closeMobileDrawer();
    });

    $('body').append($drawer);
    setBodyScrollLocked(true);
    if (existingScrollTop > 0) {
      $('#vm-mobile-drawer-body').scrollTop(existingScrollTop);
    }
    $('#vm-mobile-menu-btn').attr('aria-expanded', 'true').attr('aria-label', 'Đóng menu').html(icon('x', 'w-5 h-5'));
  }

  function openMobileMenu(opts) {
    if (window.innerWidth >= 1024) return;
    opts = opts || {};
    isSeasonDropdownOpen = false;
    isDropdownOpen = false;
    if (opts.openCompleted) isMobileCompletedOpen = true;
    isMobileMenuOpen = true;
    renderMobileDrawer();
  }

  function syncStickyNav() {
    if (VM.components.stickyNav && VM.components.stickyNav.render && $('#vm-sticky-nav-root').length) {
      VM.components.stickyNav.render('#vm-sticky-nav-root');
    }
  }

  function rerender() {
    VM.components.header.render('#vm-header-root', { isPageMode: isPageMode });
    syncStickyNav();
  }

  function openEdition(cityId, year) {
    if (isPageMode) {
      window.location.href = getCityUrl(cityId, year);
      return;
    }
    VM.store.setActiveEdition(cityId, year);
  }

  function applySeasonFilter(seasonId) {
    // Dropdown strictly filters the city bar list — it does NOT silently replace
    // the currently viewed (city + year) detail edition.
    activeSeason = seasonId;
    isSeasonDropdownOpen = false;
    isDropdownOpen = false;
    isMobileMenuOpen = false;
    rerender();
  }

  function selectOpenSeason() {
    activeSeason = 'open';
    isSeasonDropdownOpen = false;
    isDropdownOpen = false;
    isMobileMenuOpen = false;

    var allEditions = getAllEditions();
    var openList = getOpenEditions(allEditions);
    var matchCurrent = openList.find(function (e) { return e.id === VM.state.activeCity; });
    var target = matchCurrent || openList.find(function (e) { return e.id === 'nhatrang'; }) || openList[0];

    if (target) openEdition(target.id, target.year);
  }

  function bindEvents($el) {
    $el.off('.vmHeader');
    $el.on('click.vmHeader', '.vm-phase-btn', function () {
      VM.store.setEventPhase($(this).data('phase'));
    });
    $el.on('click.vmHeader', '.vm-expo-btn', function () {
      VM.store.setRacekitStatus($(this).data('expo'));
    });
    $el.on('click.vmHeader', '#vm-overlap-toggle-btn, #vm-mobile-overlap-toggle', function () {
      isOverlapDemo = !isOverlapDemo;
      if (!isOverlapDemo && activeSeason === '2027') activeSeason = 'open';
      if (!isOverlapDemo && VM.state.editionYear === 2027) {
        var primary = VM.data.EDITIONS.find(function (ed) { return ed.id === VM.state.activeCity && ed.primary; });
        openEdition(primary.id, primary.year);
        return;
      }
      rerender();
    });
    $el.on('click.vmHeader', '#vm-hide-completed-btn', function () {
      if (activeSeason === 'open' && VM.state.hideCompletedRaces) {
        activeSeason = '2026';
        VM.state.hideCompletedRaces = false;
      } else {
        VM.state.hideCompletedRaces = !VM.state.hideCompletedRaces;
      }
      isDropdownOpen = false;
      rerender();
    });
    $el.on('change.vmHeader', '#vm-grid-toggle', function () {
      VM.store.setWireframeGrid(this.checked);
    });
    $el.on('click.vmHeader', '#vm-season-toggle', function (e) {
      e.stopPropagation();
      if (window.innerWidth < 768) {
        openMobileMenu();
        return;
      }
      isSeasonDropdownOpen = !isSeasonDropdownOpen;
      isDropdownOpen = false;
      rerender();
    });
    $el.on('click.vmHeader', '.vm-season-option', function (e) {
      e.stopPropagation();
      var seasonId = String($(this).data('season'));
      applySeasonFilter(seasonId);
    });
    $el.on('click.vmHeader', '#vm-back-to-open-season', function () {
      selectOpenSeason();
    });
    $el.on('click.vmHeader', '.vm-edition-switch, .vm-city-btn', function () {
      isDropdownOpen = false;
      isSeasonDropdownOpen = false;
      closeMobileDrawer();
      openEdition($(this).data('city'), $(this).data('year'));
    });
    $el.on('click.vmHeader', '#vm-archive-toggle', function (e) {
      e.stopPropagation();
      if (window.innerWidth < 768) {
        openMobileMenu({ openCompleted: true });
        return;
      }
      isDropdownOpen = !isDropdownOpen;
      isSeasonDropdownOpen = false;
      rerender();
    });
    $el.on('click.vmHeader', '.vm-lang-btn', function () {
      VM.state.lang = $(this).data('lang');
      rerender();
    });
    $el.on('click.vmHeader', '#vm-auth-open-btn, #vm-auth-open-mobile', function () {
      closeMobileDrawer();
      if (VM.modals.auth && VM.modals.auth.open) VM.modals.auth.open();
    });
    $el.on('click.vmHeader', '#vm-mobile-menu-btn', function () {
      if (isMobileMenuOpen) {
        closeMobileDrawer();
      } else {
        openMobileMenu();
      }
    });
    $el.on('click.vmHeader', '#vm-mobile-completed-toggle', function () {
      isMobileCompletedOpen = !isMobileCompletedOpen;
      rerender();
    });
    $el.on('click.vmHeader', '.vm-jump-btn', function () {
      var id = $(this).data('jump');
      closeMobileDrawer();
      if (isPageMode) {
        var view = resolveViewData();
        var ed = view.currentEdition;
        window.location.href = getCityUrl(ed.exists ? ed.id : VM.state.activeCity, ed.exists ? ed.year : null) + '#' + id;
        return;
      }
      rerender();
      VM.store.navigateSection(id);
    });
  }

  $(document).on('click.vmHeaderOutside', function () {
    if (isDropdownOpen || isSeasonDropdownOpen) {
      isDropdownOpen = false;
      isSeasonDropdownOpen = false;
      rerender();
    }
  });

  VM.components.header = {
    getCityUrl: getCityUrl,
    getRegisterUrl: getRegisterUrl,
    selectOpenSeason: selectOpenSeason,
    openMobileMenu: openMobileMenu,
    closeMobileMenu: closeMobileDrawer,
    getViewContext: function () {
      var view = resolveViewData();
      return {
        cityId: view.currentEdition.id,
        cityName: view.currentEdition.name,
        year: view.currentEdition.year,
        date: view.currentEdition.date,
        status: view.currentEdition.status,
        isCompleted: !!view.currentEdition.isCompleted,
        exists: !!view.currentEdition.exists,
        isDemoEdition: !!view.currentEdition.isDemoEdition,
        hasDedicatedContent: !!view.currentEdition.hasDedicatedContent,
        seasonFilter: activeSeason,
        activeSeason: activeSeason,
        isArchiveSeason: !!view.isArchiveEdition,
        overlapEnabled: isOverlapDemo,
        cityEditions: view.cityEditions,
      };
    },
    render: function (selector, opts) {
      if (opts && typeof opts.isPageMode === 'boolean') {
        isPageMode = opts.isPageMode;
      }
      var $el = $(selector);
      if (!$el.length) return;
      $el.html(renderHtml());
      bindEvents($el);
      if (isMobileMenuOpen) {
        renderMobileDrawer();
      }
    },
  };
})(window, jQuery);
