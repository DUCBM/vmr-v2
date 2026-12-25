(function (window, $) {
  'use strict';

  var VM = window.VM;
  var icon = VM.icons;
  var logo = VM.components.sponsorLogo;

  var isCollapsed = false;

  function render($container) {
    if (!$container.length) return;

    var asideCls =
      'hidden xl:flex flex-col shrink-0 border-l border-zinc-300 bg-white transition-all duration-200 sticky top-14 self-start h-[calc(100vh-3.5rem)] z-30 ' +
      (isCollapsed ? 'w-10' : 'w-56 2xl:w-64');

    var headerHtml =
      '<div class="p-2.5 border-b border-zinc-300 bg-zinc-100 flex items-center justify-between gap-1 select-none">' +
      (!isCollapsed
        ? '<div class="flex items-center gap-1.5 overflow-hidden">' +
          icon('shield-check', 'w-3.5 h-3.5 text-zinc-700 shrink-0') +
          '<span class="font-mono text-[10px] font-black uppercase tracking-wider text-zinc-900 truncate">ĐỐI TÁC &amp; TỔ CHỨC</span>' +
          '</div>'
        : '') +
      '<button type="button" data-action="toggle-sidebar" class="p-1 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200 rounded transition-colors cursor-pointer ml-auto" title="' +
      (isCollapsed ? 'Mở rộng cột logo đối tác' : 'Thu gọn cột logo') +
      '" aria-label="' +
      (isCollapsed ? 'Mở rộng' : 'Thu gọn') +
      '">' +
      icon(isCollapsed ? 'chevron-left' : 'chevron-right', 'w-3.5 h-3.5') +
      '</button></div>';

    var bodyHtml = isCollapsed
      ? '<div data-action="toggle-sidebar" class="flex-1 flex flex-col items-center justify-between py-4 cursor-pointer hover:bg-zinc-50 transition-colors group" title="Nhấn để mở rộng danh sách Logo Đối tác">' +
        '<div class="w-2 h-2 rounded-full bg-zinc-900 mb-2"></div>' +
        '<span class="font-mono text-[9px] uppercase tracking-widest text-zinc-500 group-hover:text-zinc-900 [writing-mode:vertical-rl] rotate-180">ĐỐI TÁC CHÍNH THỨC</span>' +
        '<span class="text-[10px] font-mono font-bold text-zinc-700">[+]</span>' +
        '</div>'
      : '<div class="flex-1 overflow-y-auto p-3 space-y-4 scrollbar-thin">' +
        '<div class="space-y-1.5">' +
        '<div class="flex items-center justify-between text-[9px] font-mono font-bold uppercase text-zinc-600 border-b border-zinc-200 pb-1"><span>ĐƠN VỊ TỔ CHỨC</span><span class="text-zinc-500 font-normal">Official Host</span></div>' +
        '<div class="space-y-1.5 pt-0.5">' +
        logo('vnexpress', 'Báo điện tử VnExpress', 'md', 'w-full bg-white shadow-2xs') +
        logo('fpt', 'FPT Online', 'md', 'w-full bg-white shadow-2xs') +
        '</div></div>' +
        '<div class="space-y-1.5 pt-1 border-t border-zinc-200">' +
        '<div class="flex items-center justify-between text-[9px] font-mono font-bold uppercase text-zinc-600 border-b border-zinc-200 pb-1"><div class="flex items-center gap-1">' +
        icon('award', 'w-3 h-3 text-zinc-700') +
        '<span>TÀI TRỢ VÀNG</span></div><span class="text-zinc-500 font-normal">Gold Tier</span></div>' +
        '<div class="space-y-1.5 pt-0.5">' +
        logo('vietnam-airlines', 'Vietnam Airlines', 'md', 'w-full bg-white shadow-2xs') +
        logo('lazada', 'Lazada', 'md', 'w-full bg-white shadow-2xs') +
        '</div></div>' +
        '<div class="space-y-1.5 pt-1 border-t border-zinc-200">' +
        '<div class="flex items-center justify-between text-[9px] font-mono font-bold uppercase text-zinc-600 border-b border-zinc-200 pb-1"><span>ĐỐI TÁC ĐỒNG HÀNH</span><span class="text-zinc-500 font-normal">Co-Sponsors</span></div>' +
        '<div class="grid grid-cols-2 gap-1.5 pt-0.5">' +
        logo('2balm', '2BALM', 'sm', 'w-full bg-white') +
        logo('irace', 'iRace', 'sm', 'w-full bg-white') +
        logo('sendo', 'Sendo', 'sm', 'w-full bg-white') +
        logo('unicity', 'Unicity', 'sm', 'w-full bg-white') +
        logo('vinh-hao', 'Vĩnh Hảo', 'sm', 'w-full bg-white') +
        logo('bac-a-bank', 'Bắc Á Bank', 'sm', 'w-full bg-white') +
        '</div></div>' +
        '<div class="space-y-1.5 pt-1 border-t border-zinc-200">' +
        '<div class="flex items-center justify-between text-[9px] font-mono font-bold uppercase text-zinc-600 border-b border-zinc-200 pb-1"><span>DU LỊCH &amp; THIẾT BỊ</span><span class="text-zinc-500 font-normal">Supporters</span></div>' +
        '<div class="grid grid-cols-2 gap-1.5 pt-0.5">' +
        logo('garmin', 'Garmin', 'xs', 'w-full bg-white') +
        logo('revive', 'Revive', 'xs', 'w-full bg-white') +
        logo('traveloka', 'Traveloka', 'xs', 'w-full bg-white') +
        logo('salomon', 'Salomon', 'xs', 'w-full bg-white') +
        '</div></div>' +
        '<div class="pt-2 border-t border-zinc-200 text-center">' +
        '<button type="button" data-action="scroll-sponsors" class="w-full py-1.5 bg-zinc-100 hover:bg-zinc-200 border border-zinc-300 rounded font-mono text-[10px] font-bold text-zinc-800 transition-colors cursor-pointer flex items-center justify-center gap-1">' +
        '<span>Xem tất cả (18+)</span>' +
        icon('external-link', 'w-2.5 h-2.5') +
        '</button>' +
        '<div class="text-[8px] font-mono text-zinc-400 mt-1">AIMS &amp; World Athletics Certified</div>' +
        '</div></div>';

    $container.html(
      '<aside id="sidebar-partners" aria-label="Cột đối tác và nhà tài trợ chính thức" class="' +
        asideCls +
        '">' +
        headerHtml +
        bodyHtml +
        '</aside>'
    );
  }

  VM.components.sponsorSidebar = {
    mount: function (selector) {
      var $container = $(selector);
      if (!$container.length) return;
      render($container);

      $container.off('click.sponsorSidebar');
      $container.on('click.sponsorSidebar', '[data-action="toggle-sidebar"]', function () {
        isCollapsed = !isCollapsed;
        render($container);
      });
      $container.on('click.sponsorSidebar', '[data-action="scroll-sponsors"]', function () {
        VM.store.navigateSection('sponsors');
      });
    },
  };
})(window, jQuery);
