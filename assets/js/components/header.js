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
  var activeSeason = 'open'; // 'open' | '2027' | '2026' | '2025' | '2024'
  var selectedCityYear = null; // numeric year when user explicitly picks an edition
  var isOverlapDemo = true; // preview 2026 upcoming + 2027 early-bird selling together

  var DEMO_EDITIONS_2027 = [
    { id: 'hcm', name: 'HỒ CHÍ MINH', date: '07/03/2027', year: 2027, isCompleted: false, status: 'selling' },
    { id: 'hue', name: 'HUẾ', date: '04/04/2027', year: 2027, isCompleted: false, status: 'selling' },
    { id: 'danang', name: 'ĐÀ NẴNG', date: '18/07/2027', year: 2027, isCompleted: false, status: 'selling' },
  ];

  var DEMO_ARCHIVE_EDITIONS = {
    '2025': [
      { id: 'hcm', name: 'HỒ CHÍ MINH', date: '02/03/2025', year: 2025, isCompleted: true, status: 'completed' },
      { id: 'hue', name: 'HUẾ', date: '06/04/2025', year: 2025, isCompleted: true, status: 'completed' },
      { id: 'quynhon', name: 'QUY NHƠN', date: '08/06/2025', year: 2025, isCompleted: true, status: 'completed' },
      { id: 'danang', name: 'ĐÀ NẴNG', date: '20/07/2025', year: 2025, isCompleted: true, status: 'completed' },
      { id: 'nhatrang', name: 'NHA TRANG', date: '24/08/2025', year: 2025, isCompleted: true, status: 'completed' },
      { id: 'cantho', name: 'CẦN THƠ', date: '28/09/2025', year: 2025, isCompleted: true, status: 'completed' },
      { id: 'haiphong', name: 'HẢI PHÒNG', date: '23/11/2025', year: 2025, isCompleted: true, status: 'completed' },
    ],
    '2024': [
      { id: 'hcm', name: 'HỒ CHÍ MINH', date: '03/03/2024', year: 2024, isCompleted: true, status: 'completed' },
      { id: 'hue', name: 'HUẾ', date: '21/04/2024', year: 2024, isCompleted: true, status: 'completed' },
      { id: 'quynhon', name: 'QUY NHƠN', date: '09/06/2024', year: 2024, isCompleted: true, status: 'completed' },
      { id: 'danang', name: 'ĐÀ NẴNG', date: '14/07/2024', year: 2024, isCompleted: true, status: 'completed' },
      { id: 'nhatrang', name: 'NHA TRANG', date: '11/08/2024', year: 2024, isCompleted: true, status: 'completed' },
      { id: 'haiphong', name: 'HẢI PHÒNG', date: '24/11/2024', year: 2024, isCompleted: true, status: 'completed' },
    ],
  };

  function parseDateKey(dateStr) {
    var parts = String(dateStr || '').split('/');
    if (parts.length !== 3) return 99999999;
    return Number(parts[2]) * 10000 + Number(parts[1]) * 100 + Number(parts[0]);
  }

  function extractYear(dateStr, fallback) {
    var parts = String(dateStr || '').split('/');
    if (parts.length === 3 && /^\d{4}$/.test(parts[2])) {
      return Number(parts[2]);
    }
    return fallback || 2026;
  }

  function getBase2026Editions() {
    var raw = VM.data.EVENT_CITIES || [];
    return raw.map(function (c) {
      var year = extractYear(c.date, 2026);
      var status = c.isCompleted
        ? 'completed'
        : c.status === 'registering' || c.status === 'selling'
        ? 'selling'
        : 'upcoming';
      return {
        id: c.id,
        name: c.name,
        date: c.date,
        year: year,
        isCompleted: !!c.isCompleted,
        status: status,
      };
    });
  }

  function getAllEditions() {
    var list = getBase2026Editions();
    if (isOverlapDemo) {
      list = list.concat(DEMO_EDITIONS_2027);
    }
    list = list.concat(DEMO_ARCHIVE_EDITIONS['2025'], DEMO_ARCHIVE_EDITIONS['2024']);
    return list;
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
    var allEditions = getAllEditions();
    var seasonOpts = getSeasonOptions(allEditions);

    // Fallback if overlap demo turned off while viewing '2027'
    if (activeSeason === '2027' && !isOverlapDemo) {
      activeSeason = 'open';
    }

    var currentSeasonObj = seasonOpts.find(function (o) { return o.id === activeSeason; }) || seasonOpts[0];
    var cityId = VM.state.activeCity;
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

    // Resolve active edition for current city + selected year
    var currentEdition = null;
    if (selectedCityYear !== null) {
      currentEdition = cityEditions.find(function (e) { return e.year === selectedCityYear; }) || null;
    }
    if (!currentEdition && activeSeason !== 'open') {
      var sYear = Number(activeSeason);
      currentEdition = cityEditions.find(function (e) { return e.year === sYear; }) || null;
    }
    if (!currentEdition) {
      // Prefer open edition in chronological order, otherwise newest available
      var openForCity = cityEditions
        .filter(function (e) { return !e.isCompleted; })
        .sort(function (a, b) { return parseDateKey(a.date) - parseDateKey(b.date); });
      currentEdition = openForCity[0] || cityEditions[0] || {
        id: cityId,
        name: String(cityId || 'NHA TRANG').toUpperCase(),
        date: '23/08/2026',
        year: 2026,
        isCompleted: false,
        status: 'upcoming',
      };
    }

    var displayedCities = seasonEditions;
    if (activeSeason === '2026' && VM.state.hideCompletedRaces) {
      displayedCities = seasonEditions.filter(function (c) { return !c.isCompleted; });
    }

    var isArchiveSeason = activeSeason === '2025' || activeSeason === '2024';
    var openCityEditions = cityEditions.filter(function (e) { return !e.isCompleted; });
    var showMultiEditionBar =
      !isPageMode &&
      !currentEdition.isCompleted &&
      !isArchiveSeason &&
      (openCityEditions.length > 1 || currentEdition.year > 2026);

    return {
      allEditions: allEditions,
      seasonOpts: seasonOpts,
      currentSeasonObj: currentSeasonObj,
      displayedCities: displayedCities,
      completedInSeason: completedInSeason,
      cityEditions: cityEditions,
      currentEdition: currentEdition,
      isArchiveSeason: isArchiveSeason,
      showMultiEditionBar: showMultiEditionBar,
      openCityEditions: openCityEditions,
    };
  }

  function getRegisterUrl(cityId, year) {
    var base = VM.utils.url(cityId + '/register');
    if (year && Number(year) !== 2026) {
      return base + '?season=' + encodeURIComponent(String(year));
    }
    return base;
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
        '<button type="button" id="vm-season-toggle" aria-expanded="' + (isSeasonDropdownOpen ? 'true' : 'false') + '" aria-haspopup="listbox" class="flex items-center gap-2 px-3 py-1.5 rounded-vm-md bg-vm-navy hover:bg-vm-navy/80 text-white transition-colors cursor-pointer vm-focus" title="Chọn mùa giải hoặc xem các năm trước">' +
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
                '<span>Chế độ hiển thị mùa</span>' +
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
                'Mỗi thành phố chỉ xuất hiện 1 lần trên thanh ngang để tránh trùng nút khi giao mùa.' +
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
      '<div class="bg-[#081220] text-slate-200 text-xs px-3 sm:px-4 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-2">' +
        '<div class="flex items-center gap-2">' +
          icon('sliders', 'w-3.5 h-3.5 text-rose-400 shrink-0') +
          '<span class="font-sans text-[11px] font-semibold tracking-wide text-slate-200">Xem trước vòng đời giải</span>' +
        '</div>' +
        '<div class="flex items-center gap-3 flex-wrap">' +
          '<div class="flex items-center bg-vm-navy p-0.5 rounded-vm-md text-[10px] sm:text-[11px] font-sans gap-0.5">' +
            '<button type="button" data-phase="pre-race" title="Giai đoạn 1: Mở bán vé, bảng giá, sơ đồ đường chạy" class="vm-phase-btn px-2.5 py-0.5 rounded-vm-sm font-semibold transition-colors cursor-pointer ' + (s.eventPhase === 'pre-race' ? 'bg-vm-brand text-white' : 'text-slate-300 hover:text-white') + '">1. Trước giải</button>' +
            '<button type="button" data-phase="prep-race" title="Giai đoạn 2: Đã đóng vé, chuẩn bị công tác tổ chức, nhận Racekit & Expo" class="vm-phase-btn px-2.5 py-0.5 rounded-vm-sm font-semibold transition-colors cursor-pointer ' + (s.eventPhase === 'prep-race' ? 'bg-vm-brand text-white' : 'text-slate-300 hover:text-white') + '">2. Chuẩn bị &amp; Expo</button>' +
            '<button type="button" data-phase="post-race" title="Giai đoạn 3: Tra cứu BIB, bục podium, chứng nhận e-certificate & ảnh AI" class="vm-phase-btn px-2.5 py-0.5 rounded-vm-sm font-semibold transition-colors cursor-pointer ' + (s.eventPhase === 'post-race' ? 'bg-vm-brand text-white' : 'text-slate-300 hover:text-white') + '">3. Sau giải</button>' +
          '</div>' +
          (s.eventPhase === 'prep-race' && !isPageMode
            ? '<div class="hidden xl:flex items-center gap-1.5 text-[10px] font-sans">' +
                '<span class="text-slate-400">Expo:</span>' +
                '<div class="flex items-center bg-vm-navy rounded-vm-md p-0.5 gap-0.5">' +
                  '<button type="button" data-expo="upcoming" class="vm-expo-btn px-2 py-0.5 rounded-vm-sm font-semibold cursor-pointer transition-colors ' + (s.racekitStatus === 'upcoming' ? 'bg-white text-vm-navy' : 'text-slate-300 hover:text-white') + '">Chưa mở phát</button>' +
                  '<button type="button" data-expo="distributing" class="vm-expo-btn px-2 py-0.5 rounded-vm-sm font-semibold cursor-pointer transition-colors ' + (s.racekitStatus === 'distributing' ? 'bg-white text-vm-navy' : 'text-slate-300 hover:text-white') + '">Đang phát Kit</button>' +
                  '<button type="button" data-expo="closed" class="vm-expo-btn px-2 py-0.5 rounded-vm-sm font-semibold cursor-pointer transition-colors ' + (s.racekitStatus === 'closed' ? 'bg-white text-vm-navy' : 'text-slate-300 hover:text-white') + '">Đã đóng quầy</button>' +
                '</div>' +
              '</div>'
            : '') +
          '<div class="hidden lg:flex items-center gap-1.5 text-[10px] font-sans">' +
            '<span class="text-slate-400">Giao mùa 26/27:</span>' +
            '<button type="button" id="vm-overlap-toggle-btn" title="Mô phỏng khi mùa 2026 chưa chạy xong nhưng một số chặng 2027 đã mở bán vé" class="px-2 py-0.5 rounded-vm-sm font-semibold cursor-pointer transition-colors ' + (isOverlapDemo ? 'bg-emerald-500/20 text-emerald-300' : 'bg-vm-navy text-slate-300 hover:text-white') + '">' +
              (isOverlapDemo ? 'Đang bật' : 'Đã tắt') +
            '</button>' +
          '</div>' +
          '<div class="hidden lg:flex items-center gap-1.5 text-[10px] font-sans">' +
            '<span class="text-slate-400">Giải đã xong:</span>' +
            '<button type="button" id="vm-hide-completed-btn" class="px-2 py-0.5 rounded-vm-sm font-semibold cursor-pointer transition-colors ' + (s.hideCompletedRaces ? 'bg-vm-navy-soft text-slate-200' : 'text-slate-300 hover:text-white') + '">' +
              (s.hideCompletedRaces ? 'Đang ẩn (' + completedCount + ')' : 'Hiện tất cả') +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="flex items-center gap-3 text-[11px] font-sans">' +
          '<label class="flex items-center gap-1.5 cursor-pointer text-slate-300 hover:text-white select-none">' +
            '<input id="vm-grid-toggle" type="checkbox" class="accent-rose-600 rounded-none cursor-pointer"' + (s.wireframeGrid ? ' checked' : '') + ' />' +
            '<span>Lưới Blueprint</span>' +
          '</label>' +
        '</div>' +
      '</div>';

    var cityButtons = view.displayedCities
      .map(function (city) {
        var isSelected = s.activeCity === city.id;
        var isNextYear = city.year > 2026;
        var hasMultiOpen = !!city.hasMultiOpenYears;
        var shortYearBadge = '';
        var displayDate = city.date;

        if (activeSeason === 'open' && isNextYear) {
          shortYearBadge = '<span class="ml-1 font-mono text-[9px] font-bold text-emerald-300 vm-tabular">\'' + String(city.year).slice(-2) + '</span>';
        } else if (activeSeason === 'open' && hasMultiOpen) {
          shortYearBadge = '<span class="ml-1 inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 align-middle" title="Chặng này đang mở cả mùa 2026 &amp; 2027"></span>';
          displayDate = '26/27 · ' + city.date.slice(0, 5);
        } else if (activeSeason === 'open' && city.year === 2026) {
          displayDate = city.date;
        }

        var btnTitle = hasMultiOpen
          ? esc(city.name) + ' — Có 2 mùa đang mở (' + city.allOpenYears.join(' & ') + ')'
          : esc(city.name) + ' ' + city.year + ' (' + esc(city.date) + ')';

        return (
          '<button type="button" data-city="' + esc(city.id) + '" data-year="' + (isSelected && currentEd ? currentEd.year : city.year) + '" title="' + btnTitle + '" class="vm-city-btn relative px-3.5 py-2 text-center font-semibold transition-colors cursor-pointer flex flex-col items-center justify-center shrink-0 ' +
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
      activeSeason === '2026' && s.hideCompletedRaces && currentEd && currentEd.isCompleted
        ? '<div class="px-3 py-1.5 bg-vm-navy/90 flex items-center gap-2 text-slate-200 shrink-0">' +
            '<span class="text-[10px] px-1.5 py-0.5 rounded-vm-sm bg-vm-navy-border text-slate-300 font-sans font-medium">Lưu trữ</span>' +
            '<span class="text-[11px] font-sans font-semibold text-white uppercase">' + esc(currentEd.name) + ' (' + esc(currentEd.date) + ')</span>' +
          '</div>'
        : '';

    var showArchiveDropdown =
      (activeSeason === 'open' || (activeSeason === '2026' && s.hideCompletedRaces)) &&
      completedCount > 0;

    var archiveDropdown = showArchiveDropdown
      ? '<div class="relative shrink-0 ml-2 py-1.5">' +
          '<button type="button" id="vm-archive-toggle" class="flex items-center gap-1.5 px-3 py-1.5 rounded-vm-md text-[11px] font-sans font-medium text-slate-300 hover:text-white bg-vm-navy hover:bg-vm-navy-border/80 transition-colors cursor-pointer">' +
            icon('archive', 'w-3.5 h-3.5 text-slate-400') +
            '<span class="hidden sm:inline">Đã kết thúc</span>' +
            '<span class="sm:hidden">Cũ</span>' +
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
                      var isCur = s.activeCity === city.id && currentEd.year === city.year;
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
    // 1) Past/completed edition -> subtle dark archive banner
    // 2) Multi-year overlap OR viewing 2027 edition -> crisp Light-First edition switcher strip
    var seasonContextBanner = '';
    if (!isPageMode && (currentEd.isCompleted || view.isArchiveSeason)) {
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
              '<span>Giải <strong>VnExpress Marathon ' + esc(currentEd.name) + ' ' + currentEd.year + '</strong> đã diễn ra ngày <span class="font-mono vm-tabular">' + esc(currentEd.date) + '</span>. Bạn đang xem dữ liệu lưu trữ (kết quả và thư viện ảnh).</span>' +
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

    if (currentEd.isCompleted || view.isArchiveSeason) {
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

    var mobileMenuHtml = isMobileMenuOpen
      ? '<div class="md:hidden bg-vm-navy text-white px-4 py-5 space-y-5">' +
          '<div class="space-y-2">' +
            '<div class="text-[10px] font-sans font-semibold uppercase tracking-wide text-slate-400">Chọn mùa giải</div>' +
            '<div class="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5">' +
              view.seasonOpts.map(function (opt) {
                var isCur = opt.id === activeSeason;
                return (
                  '<button type="button" data-season="' + esc(opt.id) + '" class="vm-season-option px-2.5 py-1.5 rounded-vm-md text-[11px] font-sans font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ' +
                    (isCur ? 'bg-vm-brand text-white' : 'bg-vm-navy-soft text-slate-300 hover:text-white') +
                  '">' + esc(opt.shortLabel) + '</button>'
                );
              }).join('') +
            '</div>' +
            '<div class="pt-1 flex items-center justify-between text-[11px] font-sans text-slate-300">' +
              '<span>Mô phỏng giao mùa 2026/27</span>' +
              '<button type="button" id="vm-mobile-overlap-toggle" class="px-2 py-0.5 rounded-vm-sm font-semibold cursor-pointer ' + (isOverlapDemo ? 'bg-emerald-500/20 text-emerald-300' : 'bg-vm-navy-soft text-slate-300') + '">' +
                (isOverlapDemo ? 'Đang bật' : 'Đã tắt') +
              '</button>' +
            '</div>' +
          '</div>' +
          '<div class="grid grid-cols-2 gap-2 text-xs font-sans">' +
            '<button type="button" data-jump="map" class="vm-jump-btn text-left p-2.5 bg-vm-navy-soft rounded-vm-md hover:bg-vm-navy-border transition-colors">Đường chạy</button>' +
            '<button type="button" data-jump="news" class="vm-jump-btn text-left p-2.5 bg-vm-navy-soft rounded-vm-md hover:bg-vm-navy-border transition-colors">Tin tức</button>' +
            '<button type="button" data-jump="race-info" class="vm-jump-btn text-left p-2.5 bg-vm-navy-soft rounded-vm-md hover:bg-vm-navy-border transition-colors">Thông tin cuộc đua</button>' +
            '<button type="button" data-jump="photos" class="vm-jump-btn text-left p-2.5 bg-vm-navy-soft rounded-vm-md hover:bg-vm-navy-border transition-colors">Thư viện ảnh</button>' +
            '<button type="button" data-jump="leaderboard" class="vm-jump-btn text-left p-2.5 bg-vm-navy-soft rounded-vm-md hover:bg-vm-navy-border transition-colors">Bảng xếp hạng</button>' +
            '<button type="button" data-jump="pricing" class="vm-jump-btn text-left p-2.5 bg-vm-navy-soft rounded-vm-md hover:bg-vm-navy-border transition-colors">Bảng giá vé</button>' +
          '</div>' +
          (completedCount > 0
            ? '<div class="pt-1">' +
                '<button type="button" id="vm-mobile-completed-toggle" class="w-full flex items-center justify-between text-xs text-slate-300 hover:text-white py-1 font-sans cursor-pointer">' +
                  '<div class="flex items-center gap-1.5">' + icon('archive', 'w-3.5 h-3.5') + '<span>Giải đã kết thúc (' + completedCount + ')</span></div>' +
                  icon('chevron-down', 'w-3.5 h-3.5 transition-transform' + (isMobileCompletedOpen ? ' rotate-180' : '')) +
                '</button>' +
                (isMobileCompletedOpen
                  ? '<div class="grid grid-cols-1 gap-1 mt-2 pl-2 text-xs">' +
                      view.completedInSeason
                        .map(function (city) {
                          return (
                            '<button type="button" data-city="' + esc(city.id) + '" data-year="' + city.year + '" class="vm-city-btn text-left py-1.5 px-2 rounded-vm-md text-slate-300 hover:text-white hover:bg-vm-navy-soft flex items-center justify-between cursor-pointer">' +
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
          '<div class="pt-2 flex items-center justify-between text-xs text-slate-300">' +
            '<div class="flex items-center gap-1.5 font-mono vm-tabular">' + icon('phone', 'w-3.5 h-3.5 text-slate-400') + '<span>0966 559 155</span></div>' +
            '<div class="flex items-center gap-2">' +
              '<a href="' + esc(VM.utils.url('cart')) + '" class="relative p-1.5 bg-vm-navy-soft hover:bg-vm-navy-border text-white rounded-vm-md cursor-pointer" title="Giỏ hàng">' +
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
        '<div class="bg-vm-navy text-white px-4 lg:px-8 xl:px-10 py-3.5">' +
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
            '<button type="button" id="vm-mobile-menu-btn" class="md:hidden p-1.5 rounded-vm-md bg-vm-navy-soft text-slate-200 hover:text-white cursor-pointer" aria-label="Mở menu">' +
              icon(isMobileMenuOpen ? 'x' : 'menu', 'w-5 h-5') +
            '</button>' +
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
        '<div class="bg-vm-surface">' +
          '<div class="w-full max-w-[1840px] mx-auto px-4 lg:px-8 xl:px-10 py-2.5 flex items-center justify-between text-xs font-sans gap-4">' +
            '<div class="flex items-center gap-6 overflow-x-auto scrollbar-none">' + subNavItems + '</div>' +
            '<div class="flex items-center gap-2.5 shrink-0">' +
              subNavCta +
              '<button type="button" data-jump="sponsors" class="vm-jump-btn hidden md:flex items-center gap-1 text-xs font-semibold text-vm-ink-secondary hover:text-vm-ink px-3 py-1.5 rounded-vm-md bg-vm-subtle hover:bg-vm-muted transition-colors cursor-pointer"><span>Tài trợ</span>' + icon('external-link', 'w-3 h-3') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        mobileMenuHtml +
      '</header>'
    );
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

  function applySeasonSelection(seasonId) {
    activeSeason = seasonId;
    isSeasonDropdownOpen = false;
    isDropdownOpen = false;
    isMobileMenuOpen = false;

    var allEditions = getAllEditions();
    if (seasonId === 'open') {
      var openList = getOpenEditions(allEditions);
      var existsInOpen = openList.some(function (e) { return e.id === VM.state.activeCity; });
      if (existsInOpen) {
        var matching = openList.find(function (e) { return e.id === VM.state.activeCity; });
        selectedCityYear = matching ? matching.year : 2026;
        rerender();
        return;
      }
      var fallback = openList.find(function (e) { return e.id === 'nhatrang'; }) || openList[0];
      selectedCityYear = fallback ? fallback.year : 2026;
      if (!isPageMode && fallback) {
        VM.store.setActiveCity(fallback.id);
        return;
      }
      rerender();
      return;
    }

    var targetYear = Number(seasonId);
    var yearList = allEditions
      .filter(function (e) { return e.year === targetYear; })
      .sort(function (a, b) { return parseDateKey(a.date) - parseDateKey(b.date); });
    var currentCityExists = yearList.some(function (e) { return e.id === VM.state.activeCity; });
    selectedCityYear = targetYear;
    if (!currentCityExists && yearList.length > 0 && !isPageMode) {
      VM.store.setActiveCity(yearList[0].id);
      return;
    }
    rerender();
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
      if (!isOverlapDemo && (activeSeason === '2027' || selectedCityYear === 2027)) {
        activeSeason = 'open';
        selectedCityYear = null;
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
      isSeasonDropdownOpen = !isSeasonDropdownOpen;
      isDropdownOpen = false;
      rerender();
    });
    $el.on('click.vmHeader', '.vm-season-option', function (e) {
      e.stopPropagation();
      var seasonId = String($(this).data('season'));
      applySeasonSelection(seasonId);
    });
    $el.on('click.vmHeader', '#vm-back-to-open-season', function () {
      applySeasonSelection('open');
    });
    $el.on('click.vmHeader', '.vm-edition-switch', function () {
      var cityId = String($(this).data('city'));
      var year = Number($(this).data('year'));
      selectedCityYear = year;
      if (year <= 2025) {
        activeSeason = String(year);
      } else if (activeSeason === '2025' || activeSeason === '2024') {
        activeSeason = 'open';
      } else if (activeSeason === '2026' && year === 2027) {
        activeSeason = 'open';
      } else if (activeSeason === '2027' && year === 2026) {
        activeSeason = 'open';
      }
      if (cityId !== VM.state.activeCity && !isPageMode) {
        VM.store.setActiveCity(cityId);
        return;
      }
      rerender();
    });
    $el.on('click.vmHeader', '.vm-city-btn', function () {
      var cityId = String($(this).data('city'));
      var rawYear = $(this).data('year');
      var parsedYear = rawYear ? Number(rawYear) : null;
      isDropdownOpen = false;
      isSeasonDropdownOpen = false;
      isMobileMenuOpen = false;
      selectedCityYear = parsedYear;
      if (isPageMode) {
        var targetUrl = VM.utils.url(cityId);
        if (parsedYear && parsedYear !== 2026) {
          targetUrl += '?season=' + encodeURIComponent(String(parsedYear));
        }
        window.location.href = targetUrl;
        return;
      }
      VM.store.setActiveCity(cityId);
    });
    $el.on('click.vmHeader', '#vm-archive-toggle', function (e) {
      e.stopPropagation();
      isDropdownOpen = !isDropdownOpen;
      isSeasonDropdownOpen = false;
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
      isSeasonDropdownOpen = false;
      isDropdownOpen = false;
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
    if (isDropdownOpen || isSeasonDropdownOpen) {
      isDropdownOpen = false;
      isSeasonDropdownOpen = false;
      rerender();
    }
  });

  VM.components.header = {
    getViewContext: function () {
      var view = resolveViewData();
      return {
        cityId: view.currentEdition.id,
        cityName: view.currentEdition.name,
        year: view.currentEdition.year,
        date: view.currentEdition.date,
        status: view.currentEdition.status,
        isCompleted: !!view.currentEdition.isCompleted,
        activeSeason: activeSeason,
        isArchiveSeason: view.isArchiveSeason,
        overlapEnabled: isOverlapDemo,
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
    },
  };
})(window, jQuery);
