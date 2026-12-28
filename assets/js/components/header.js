(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;

  var isDropdownOpen = false;
  var isMobileMenuOpen = false;
  var isMobileCompletedOpen = false;
  var isPageMode = false;

  function renderUserButton(user, isMobile) {
    if (user) {
      var initial = String(user.name || 'U').split(' ').slice(-1)[0].charAt(0).toUpperCase();
      var avatarInner = user.avatar
        ? '<img src="' + esc(user.avatar) + '" alt="' + esc(user.name) + '" class="w-full h-full object-cover" />'
        : '<span class="text-xs">' + esc(initial) + '</span>';
      return (
        '<button type="button" id="' + (isMobile ? 'vm-auth-open-mobile' : 'vm-auth-open-btn') + '" class="relative group p-0.5 rounded-full ' + (isMobile ? '' : 'hover:ring-2 hover:ring-zinc-400 transition-all ') + 'cursor-pointer shrink-0" title="' + esc(user.name) + ' - Đã đăng nhập (Bấm để xem thông tin / Đăng xuất)" aria-label="Tài khoản cá nhân">' +
          '<div class="w-8 h-8 rounded-full bg-zinc-800 text-white font-mono font-bold text-xs flex items-center justify-center border border-zinc-600 overflow-hidden shadow-xs">' + avatarInner + '</div>' +
          '<span class="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-zinc-950"></span>' +
        '</button>'
      );
    }
    if (isMobile) {
      return (
        '<button type="button" id="vm-auth-open-mobile" class="flex items-center gap-1.5 px-3 py-1.5 bg-white text-zinc-950 rounded font-mono text-xs font-bold cursor-pointer">' +
          icon('user', 'w-3.5 h-3.5') +
          '<span>Đăng nhập</span>' +
        '</button>'
      );
    }
    return (
      '<button type="button" id="vm-auth-open-btn" class="flex items-center gap-1.5 bg-zinc-900 border border-zinc-700 hover:border-zinc-400 text-zinc-200 hover:text-white px-2.5 py-1.5 rounded text-xs cursor-pointer transition-colors font-mono" title="Đăng nhập / Đăng ký">' +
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
      '<div class="bg-zinc-900 text-zinc-200 text-xs px-3 sm:px-4 py-1.5 flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800">' +
        '<div class="flex items-center gap-2.5">' +
          '<span class="inline-block w-2 h-2 rounded-full bg-white animate-pulse"></span>' +
          '<span class="font-mono text-[11px] uppercase tracking-wider text-zinc-300">WIREFRAME SCHEMATIC // VNEXPRESS MARATHON</span>' +
        '</div>' +
        '<div class="flex items-center gap-2 flex-wrap">' +
          '<span class="hidden md:inline text-[10px] font-mono text-zinc-400">VÒNG ĐỜI GIẢI:</span>' +
          '<div class="flex items-center bg-zinc-950 border border-zinc-700 p-0.5 rounded text-[10px] sm:text-[11px] font-mono">' +
            '<button type="button" data-phase="pre-race" title="Giai đoạn 1: Mở bán vé, bảng giá, sơ đồ đường chạy" class="vm-phase-btn px-2 py-0.5 rounded transition-colors cursor-pointer ' + (s.eventPhase === 'pre-race' ? 'bg-white text-zinc-950 font-bold' : 'text-zinc-400 hover:text-white') + '">1. Trước giải (Bán vé)</button>' +
            '<button type="button" data-phase="prep-race" title="Giai đoạn 2: Đã đóng vé, chuẩn bị công tác tổ chức, nhận Racekit & Expo" class="vm-phase-btn px-2 py-0.5 rounded transition-colors cursor-pointer ' + (s.eventPhase === 'prep-race' ? 'bg-white text-zinc-950 font-bold' : 'text-zinc-400 hover:text-white') + '">2. Chuẩn bị (Đóng vé)</button>' +
            '<button type="button" data-phase="post-race" title="Giai đoạn 3: Tra cứu BIB, bục podium, chứng nhận e-certificate & ảnh AI" class="vm-phase-btn px-2 py-0.5 rounded transition-colors cursor-pointer ' + (s.eventPhase === 'post-race' ? 'bg-white text-zinc-950 font-bold' : 'text-zinc-400 hover:text-white') + '">3. Sau giải (Kết quả)</button>' +
          '</div>' +
          (s.eventPhase === 'prep-race' && !isPageMode
            ? '<div class="hidden xl:flex items-center gap-1.5 ml-2 pl-2 border-l border-zinc-700 text-[10px] font-mono">' +
                '<span class="text-zinc-400">TRẠNG THÁI EXPO:</span>' +
                '<div class="flex items-center bg-zinc-950 border border-zinc-700 rounded p-0.5">' +
                  '<button type="button" data-expo="upcoming" class="vm-expo-btn px-1.5 py-0.5 rounded cursor-pointer transition-colors ' + (s.racekitStatus === 'upcoming' ? 'bg-white text-zinc-950 font-bold' : 'text-zinc-400 hover:text-white') + '">Chưa mở phát (Mặc định)</button>' +
                  '<button type="button" data-expo="distributing" class="vm-expo-btn px-1.5 py-0.5 rounded cursor-pointer transition-colors ' + (s.racekitStatus === 'distributing' ? 'bg-white text-zinc-950 font-bold' : 'text-zinc-400 hover:text-white') + '">Đang phát Racekit</button>' +
                  '<button type="button" data-expo="closed" class="vm-expo-btn px-1.5 py-0.5 rounded cursor-pointer transition-colors ' + (s.racekitStatus === 'closed' ? 'bg-white text-zinc-950 font-bold' : 'text-zinc-400 hover:text-white') + '">Đã đóng quầy</button>' +
                '</div>' +
              '</div>'
            : '') +
          '<div class="hidden lg:flex items-center gap-1.5 ml-2 pl-2 border-l border-zinc-700 text-[10px] font-mono">' +
            '<span class="text-zinc-400">GIẢI ĐÃ KẾT THÚC:</span>' +
            '<button type="button" id="vm-hide-completed-btn" class="px-1.5 py-0.5 rounded cursor-pointer transition-colors ' + (s.hideCompletedRaces ? 'bg-zinc-800 text-zinc-300 font-bold border border-zinc-600' : 'text-zinc-400 hover:text-white') + '">' +
              (s.hideCompletedRaces ? '✓ Đã OFF ở menu (' + completedCities.length + ' giải)' : 'Đang hiện tất cả') +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="flex items-center gap-3 text-[11px]">' +
          '<label class="flex items-center gap-1.5 cursor-pointer hover:text-white select-none">' +
            '<input id="vm-grid-toggle" type="checkbox" class="accent-zinc-500 rounded text-xs cursor-pointer"' + (s.wireframeGrid ? ' checked' : '') + ' />' +
            '<span>Lưới Blueprint</span>' +
          '</label>' +
        '</div>' +
      '</div>';

    var cityButtons = displayedCities
      .map(function (city) {
        var isSelected = s.activeCity === city.id;
        return (
          '<button type="button" data-city="' + esc(city.id) + '" class="vm-city-btn px-3.5 py-2 text-center transition-colors cursor-pointer flex flex-col items-center justify-center shrink-0 ' +
            (isSelected ? 'bg-zinc-800 text-white border-b-2 border-white font-semibold' : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50') +
          '">' +
            '<span class="text-[11px] uppercase tracking-wide leading-tight whitespace-nowrap">' + esc(city.name) + '</span>' +
            '<span class="text-[9px] font-mono text-zinc-400 mt-0.5">' + esc(city.date) + '</span>' +
          '</button>'
        );
      })
      .join('');

    var tempArchivedChip =
      s.hideCompletedRaces && currentCityData && currentCityData.isCompleted
        ? '<div class="px-3 py-1.5 bg-zinc-950/90 border-b-2 border-zinc-600 flex items-center gap-2 text-zinc-300 shrink-0">' +
            '<span class="text-[9px] px-1.5 py-[1px] rounded bg-zinc-800 text-zinc-400 font-mono uppercase">Đang xem lưu trữ</span>' +
            '<span class="text-[11px] font-mono font-bold text-white uppercase">' + esc(currentCityData.name) + ' (' + esc(currentCityData.date) + ')</span>' +
          '</div>'
        : '';

    var archiveDropdown =
      s.hideCompletedRaces && completedCities.length > 0
        ? '<div class="relative shrink-0 ml-3 py-1">' +
            '<button type="button" id="vm-archive-toggle" class="flex items-center gap-1.5 px-2.5 py-1.5 rounded text-[11px] font-mono text-zinc-400 hover:text-zinc-200 bg-zinc-950/60 hover:bg-zinc-800/80 border border-zinc-800 transition-colors cursor-pointer">' +
              icon('archive', 'w-3.5 h-3.5 text-zinc-400') +
              '<span class="hidden sm:inline">Giải đã kết thúc</span>' +
              '<span class="sm:hidden">Đã xong</span>' +
              '<span class="px-1.5 py-[1px] rounded bg-zinc-800 text-zinc-400 text-[10px] font-bold">' + completedCities.length + '</span>' +
              icon('chevron-down', 'w-3 h-3 text-zinc-400 transition-transform' + (isDropdownOpen ? ' rotate-180' : '')) +
            '</button>' +
            (isDropdownOpen
              ? '<div class="absolute right-0 top-full mt-1.5 w-72 bg-zinc-950 border border-zinc-800 rounded-md shadow-2xl py-2 z-50 vm-fade-in">' +
                  '<div class="px-3 py-1 border-b border-zinc-800/80 text-[10px] font-mono uppercase text-zinc-400 flex items-center justify-between">' +
                    '<span>LƯU TRỮ GIẢI ĐÃ KẾT THÚC (2026)</span>' +
                    '<span class="text-[9px] text-zinc-400">' + completedCities.length + ' giải</span>' +
                  '</div>' +
                  '<div class="py-1">' +
                    completedCities
                      .map(function (city) {
                        var isCur = s.activeCity === city.id;
                        return (
                          '<button type="button" data-city="' + esc(city.id) + '" class="vm-city-btn w-full text-left px-3 py-2 flex items-center justify-between text-xs transition-colors cursor-pointer ' +
                            (isCur ? 'bg-zinc-900 text-white font-bold border-l-2 border-zinc-500' : 'text-zinc-400 hover:bg-zinc-900/80 hover:text-zinc-200') +
                          '">' +
                            '<div>' +
                              '<div class="flex items-center gap-1.5">' +
                                '<span class="font-semibold text-zinc-300">' + esc(city.name) + '</span>' +
                                '<span class="text-[9px] px-1 py-[1px] bg-zinc-900 text-zinc-400 rounded font-mono">ĐÃ DIỄN RA</span>' +
                              '</div>' +
                              '<div class="text-[10px] text-zinc-400 font-mono mt-0.5">Ngày thi đấu: ' + esc(city.date) + '</div>' +
                            '</div>' +
                            '<span class="text-[10px] text-zinc-400 hover:text-zinc-200 font-mono shrink-0 ml-2">Xem lại →</span>' +
                          '</button>'
                        );
                      })
                      .join('') +
                  '</div>' +
                  '<div class="px-3 pt-1.5 pb-1 border-t border-zinc-800/80 text-[10px] text-zinc-400 font-mono leading-tight">* Đã tắt khỏi thanh menu chính để ưu tiên các giải đang mở đăng ký.</div>' +
                '</div>'
              : '') +
          '</div>'
        : '';

    var completedBanner =
      currentCityData && currentCityData.isCompleted && !isPageMode
        ? '<div class="bg-zinc-900/95 border-b border-zinc-800 px-4 lg:px-8 py-2 text-xs text-zinc-300 flex flex-wrap items-center justify-between gap-2">' +
            '<div class="flex items-center gap-2">' +
              '<span class="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400 font-mono text-[10px] font-bold uppercase">Lưu trữ</span>' +
              '<span>Giải chạy <strong>VnExpress Marathon ' + esc(currentCityData.name) + ' 2026</strong> đã diễn ra ngày ' + esc(currentCityData.date) + '. Cổng đăng ký vé đã đóng, bạn đang xem dữ liệu lưu trữ (kết quả và thư viện ảnh).</span>' +
            '</div>' +
            '<div class="flex items-center gap-2">' +
              '<button type="button" data-jump="results" class="vm-jump-btn px-2 py-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[11px] font-mono rounded cursor-pointer">Xem kết quả →</button>' +
              '<button type="button" data-city="nhatrang" class="vm-city-btn px-2 py-1 bg-white hover:bg-zinc-200 text-zinc-950 font-bold text-[11px] font-mono rounded cursor-pointer">Về giải đang mở (Nha Trang)</button>' +
            '</div>' +
          '</div>'
        : '';

    var subNavItems = '';
    var subNavCta = '';
    if (s.eventPhase === 'pre-race') {
      subNavItems =
        '<button type="button" data-jump="pricing" class="vm-jump-btn font-bold text-zinc-900 hover:text-black transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1 border-b-2 border-zinc-900 pb-0.5"><span>Bảng giá vé</span><span class="text-[9px] bg-zinc-900 text-white px-1 py-[1px] rounded font-mono">HOT</span></button>' +
        '<button type="button" data-jump="map" class="vm-jump-btn font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer">Bản đồ đường chạy</button>' +
        '<button type="button" data-jump="race-info" class="vm-jump-btn font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer">Lịch trình Expo &amp; Thể lệ</button>' +
        '<button type="button" data-jump="news" class="vm-jump-btn font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer">Tin tức &amp; Hướng dẫn</button>' +
        '<button type="button" data-jump="results" class="vm-jump-btn font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer">Kết quả 2025</button>' +
        '<button type="button" data-jump="leaderboard" class="vm-jump-btn font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer">Kỷ lục Podium 2025</button>' +
        '<button type="button" data-jump="sponsors" class="vm-jump-btn font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer">Đối tác</button>';
      subNavCta =
        '<a href="' + esc(VM.utils.url(s.activeCity + '/register')) + '" class="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-zinc-900 hover:bg-black text-white rounded text-xs font-mono font-bold transition-colors cursor-pointer"><span>ĐĂNG KÝ VÉ</span></a>';
    } else if (s.eventPhase === 'prep-race') {
      subNavItems =
        '<button type="button" data-jump="prep-checkin" class="vm-jump-btn font-bold text-zinc-900 hover:text-black transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1 border-b-2 border-zinc-900 pb-0.5"><span>' + (s.racekitStatus === 'distributing' ? 'Check-in nhận Racekit' : 'Tra cứu số BIB &amp; Expo') + '</span><span class="text-[9px] bg-zinc-900 text-white px-1 py-[1px] rounded font-mono">' + (s.racekitStatus === 'distributing' ? 'ĐANG MỞ' : 'EXPO') + '</span></button>' +
        '<button type="button" data-jump="race-info" class="vm-jump-btn font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer">Lịch trình Expo &amp; Giờ chạy</button>' +
        '<button type="button" data-jump="map" class="vm-jump-btn font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer">Sơ đồ đường chạy &amp; Trạm nước</button>' +
        '<button type="button" data-jump="news" class="vm-jump-btn font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer">Thông báo khẩn BTC</button>' +
        '<button type="button" data-jump="results" class="vm-jump-btn font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer">Kết quả 2025 (Tham khảo)</button>' +
        '<button type="button" data-jump="sponsors" class="vm-jump-btn font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer">Đối tác &amp; Tài trợ</button>';
      subNavCta =
        '<button type="button" data-jump="prep-checkin" class="vm-jump-btn hidden sm:flex items-center gap-1.5 px-3 py-1 bg-zinc-900 hover:bg-black text-white rounded text-xs font-mono font-bold transition-colors cursor-pointer shadow-xs"><span>NHẬN RACEKIT</span></button>';
    } else {
      subNavItems =
        '<button type="button" data-jump="results" class="vm-jump-btn font-bold text-zinc-900 hover:text-black transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1 border-b-2 border-zinc-900 pb-0.5"><span>Tra cứu kết quả BIB 2026</span><span class="text-[9px] bg-zinc-900 text-white px-1 py-[1px] rounded font-mono">CHÍNH THỨC</span></button>' +
        '<button type="button" data-jump="leaderboard" class="vm-jump-btn font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer">Bảng xếp hạng Podium</button>' +
        '<button type="button" data-jump="photos" class="vm-jump-btn font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer">Thư viện Album ảnh 2026</button>' +
        '<button type="button" data-jump="news" class="vm-jump-btn font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer">Tin tức &amp; Phóng sự</button>' +
        '<button type="button" data-jump="map" class="vm-jump-btn font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer">Sơ đồ đường đua</button>' +
        '<button type="button" data-jump="sponsors" class="vm-jump-btn font-medium text-zinc-700 hover:text-black transition-colors whitespace-nowrap cursor-pointer">Nhà tài trợ</button>';
      subNavCta =
        '<button type="button" data-jump="results" class="vm-jump-btn hidden sm:flex items-center gap-1.5 px-3 py-1 bg-zinc-900 hover:bg-black text-white rounded text-xs font-mono font-bold transition-colors cursor-pointer"><span>TRA CỨU BIB</span></button>';
    }

    var mobileMenuHtml = isMobileMenuOpen
      ? '<div class="md:hidden bg-zinc-900 text-white px-4 py-4 border-b border-zinc-800 space-y-3">' +
          '<div class="grid grid-cols-2 gap-2 text-xs">' +
            '<button type="button" data-jump="map" class="vm-jump-btn text-left p-2 bg-zinc-800 rounded hover:bg-zinc-700">Đường chạy</button>' +
            '<button type="button" data-jump="news" class="vm-jump-btn text-left p-2 bg-zinc-800 rounded hover:bg-zinc-700">Tin tức</button>' +
            '<button type="button" data-jump="race-info" class="vm-jump-btn text-left p-2 bg-zinc-800 rounded hover:bg-zinc-700">Thông tin cuộc đua</button>' +
            '<button type="button" data-jump="photos" class="vm-jump-btn text-left p-2 bg-zinc-800 rounded hover:bg-zinc-700">Thư viện ảnh</button>' +
            '<button type="button" data-jump="leaderboard" class="vm-jump-btn text-left p-2 bg-zinc-800 rounded hover:bg-zinc-700">Bảng xếp hạng</button>' +
            '<button type="button" data-jump="pricing" class="vm-jump-btn text-left p-2 bg-zinc-800 rounded hover:bg-zinc-700">Bảng giá vé</button>' +
          '</div>' +
          (completedCities.length > 0
            ? '<div class="pt-2 border-t border-zinc-800">' +
                '<button type="button" id="vm-mobile-completed-toggle" class="w-full flex items-center justify-between text-xs text-zinc-500 hover:text-zinc-300 py-1 font-mono cursor-pointer">' +
                  '<div class="flex items-center gap-1.5">' + icon('archive', 'w-3.5 h-3.5') + '<span>Giải đã kết thúc (' + completedCities.length + ')</span></div>' +
                  icon('chevron-down', 'w-3.5 h-3.5 transition-transform' + (isMobileCompletedOpen ? ' rotate-180' : '')) +
                '</button>' +
                (isMobileCompletedOpen
                  ? '<div class="grid grid-cols-1 gap-1.5 mt-2 pl-2 border-l border-zinc-800 text-xs">' +
                      completedCities
                        .map(function (city) {
                          return (
                            '<button type="button" data-city="' + esc(city.id) + '" class="vm-city-btn text-left py-1 text-zinc-400 hover:text-white flex items-center justify-between cursor-pointer">' +
                              '<div class="flex items-center gap-2"><span>' + esc(city.name) + '</span><span class="text-[9px] text-zinc-500 font-mono">(' + esc(city.date) + ')</span></div>' +
                              '<span class="text-[10px] text-zinc-500 font-mono">Xem lại →</span>' +
                            '</button>'
                          );
                        })
                        .join('') +
                    '</div>'
                  : '') +
              '</div>'
            : '') +
          '<div class="pt-2 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-400">' +
            '<div class="flex items-center gap-1.5">' + icon('phone', 'w-3 h-3') + '<span>0966559155</span></div>' +
            '<div class="flex items-center gap-2">' +
              '<a href="' + esc(VM.utils.url('cart')) + '" class="relative p-1.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded cursor-pointer" title="Giỏ hàng">' +
                icon('shopping-bag', 'w-4 h-4 text-zinc-300') +
                (cartCount > 0 ? '<span class="absolute -top-1 -right-1 min-w-[14px] h-3.5 px-0.5 rounded-full bg-red-600 text-white font-mono font-bold text-[9px] flex items-center justify-center">' + cartCount + '</span>' : '') +
              '</a>' +
              renderUserButton(s.currentUser, true) +
            '</div>' +
          '</div>' +
        '</div>'
      : '';

    return (
      '<header class="w-full border-b border-zinc-300 bg-white relative z-20">' +
        wireframeBar +
        '<div class="bg-zinc-950 text-white px-4 lg:px-8 py-2.5">' +
          '<div class="max-w-7xl mx-auto flex items-center justify-between gap-4">' +
            '<div class="flex items-center gap-4">' +
              '<a href="' + esc(VM.utils.url(s.activeCity)) + '" class="flex items-center gap-3 cursor-pointer">' +
                '<div class="w-9 h-9 border border-zinc-400 flex items-center justify-center bg-zinc-900 text-white font-black text-sm tracking-tighter">VM</div>' +
                '<div>' +
                  '<div class="text-sm font-bold tracking-tight leading-tight uppercase font-mono">VnExpress Marathon</div>' +
                  '<div class="text-[10px] text-zinc-400 tracking-wider">VIETNAM MARATHON SERIES</div>' +
                '</div>' +
              '</a>' +
            '</div>' +
            '<div class="hidden md:flex items-center gap-5 text-xs text-zinc-300">' +
              '<button type="button" data-jump="sponsors" class="vm-jump-btn hover:text-white transition-colors cursor-pointer">Mời hợp tác</button>' +
              '<button type="button" data-jump="photos" class="vm-jump-btn hover:text-white transition-colors cursor-pointer">Thư viện ảnh</button>' +
              '<button type="button" data-jump="race-info" class="vm-jump-btn hover:text-white transition-colors cursor-pointer">Câu hỏi thường gặp</button>' +
              '<button type="button" data-jump="race-info" class="vm-jump-btn hover:text-white transition-colors cursor-pointer">Hướng dẫn</button>' +
              '<div class="h-4 w-px bg-zinc-800"></div>' +
              '<div class="flex items-center gap-1.5 text-zinc-300">' + icon('phone', 'w-3.5 h-3.5 text-zinc-400') + '<span class="font-mono text-xs">0966559155</span></div>' +
              '<div class="flex items-center gap-1 border border-zinc-700 px-2 py-0.5 rounded text-[11px]">' +
                icon('globe', 'w-3 h-3 text-zinc-400') +
                '<button type="button" data-lang="VN" class="vm-lang-btn px-1 py-[1px] rounded ' + (s.lang === 'VN' ? 'font-bold text-white' : 'text-zinc-400 hover:text-zinc-200') + '">VN</button>' +
                '<span class="text-zinc-600">|</span>' +
                '<button type="button" data-lang="EN" class="vm-lang-btn px-1 py-[1px] rounded ' + (s.lang === 'EN' ? 'font-bold text-white' : 'text-zinc-400 hover:text-zinc-200') + '">EN</button>' +
              '</div>' +
              '<a href="' + esc(VM.utils.url('cart')) + '" class="relative p-1.5 bg-zinc-900 border border-zinc-700 hover:border-zinc-400 rounded text-zinc-300 hover:text-white transition-colors cursor-pointer" title="Xem giỏ hàng &amp; quản lý vé" aria-label="Giỏ hàng">' +
                icon('shopping-bag', 'w-4 h-4') +
                (cartCount > 0 ? '<span class="absolute -top-1.5 -right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-red-600 text-white font-mono font-bold text-[10px] flex items-center justify-center shadow-xs">' + cartCount + '</span>' : '') +
              '</a>' +
              renderUserButton(s.currentUser, false) +
            '</div>' +
            '<button type="button" id="vm-mobile-menu-btn" class="md:hidden p-1.5 border border-zinc-700 text-zinc-300 hover:text-white" aria-label="Toggle Menu">' +
              icon(isMobileMenuOpen ? 'x' : 'menu', 'w-5 h-5') +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="bg-zinc-900 border-b border-zinc-800">' +
          '<div class="max-w-7xl mx-auto px-4 flex items-center justify-between text-xs">' +
            '<div class="flex items-center divide-x divide-zinc-800 overflow-x-auto scrollbar-thin py-0.5">' +
              '<div class="py-2.5 pr-4 flex items-center gap-2 shrink-0">' +
                '<span class="font-bold text-zinc-100 uppercase tracking-widest text-[11px] font-mono">2026</span>' +
              '</div>' +
              cityButtons +
              tempArchivedChip +
            '</div>' +
            archiveDropdown +
          '</div>' +
        '</div>' +
        completedBanner +
        (!isPageMode
          ? '<div class="bg-white border-b border-zinc-300">' +
              '<div class="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between text-xs gap-4">' +
                '<div class="flex items-center gap-4 sm:gap-6 overflow-x-auto scrollbar-none py-0.5">' + subNavItems + '</div>' +
                '<div class="flex items-center gap-2 shrink-0">' +
                  subNavCta +
                  '<button type="button" data-jump="sponsors" class="vm-jump-btn hidden md:flex items-center gap-1 text-xs font-semibold text-zinc-700 hover:text-black border border-zinc-300 px-2.5 py-1 rounded bg-zinc-50 hover:bg-zinc-100 transition-colors cursor-pointer"><span>Tài trợ</span>' + icon('external-link', 'w-3 h-3') + '</button>' +
                '</div>' +
              '</div>' +
            '</div>'
          : '') +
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
