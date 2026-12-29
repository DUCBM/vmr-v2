(function (window, $) {
  'use strict';

  var VM = window.VM;
  var icon = VM.icons;
  var logo = VM.components.sponsorLogo;

  var isCollapsed = false;

  function render($container) {
    if (!$container.length) return;

    var asideCls =
      'hidden xl:flex flex-col shrink-0 bg-vm-subtle transition-all duration-200 sticky top-14 self-start h-[calc(100vh-3.5rem)] z-30 ' +
      (isCollapsed ? 'w-11' : 'w-56 2xl:w-64');

    var headerHtml =
      '<div class="px-4 py-3.5 flex items-center justify-between gap-1 select-none">' +
        (!isCollapsed
          ? '<span class="text-xs font-bold text-vm-ink truncate">Đối tác chính thức</span>'
          : '') +
        '<button type="button" data-action="toggle-sidebar" class="p-1 text-vm-ink-muted hover:text-vm-ink hover:bg-vm-muted rounded-vm-sm transition-colors cursor-pointer ml-auto vm-focus" title="' +
          (isCollapsed ? 'Mở rộng cột logo đối tác' : 'Thu gọn cột logo') +
          '" aria-label="' + (isCollapsed ? 'Mở rộng' : 'Thu gọn') + '">' +
          icon(isCollapsed ? 'chevron-left' : 'chevron-right', 'w-4 h-4') +
        '</button>' +
      '</div>';

    var bodyHtml = isCollapsed
      ? '<div data-action="toggle-sidebar" class="flex-1 flex flex-col items-center justify-center gap-4 py-6 cursor-pointer hover:bg-vm-muted/60 transition-colors group" title="Nhấn để mở rộng danh sách đối tác">' +
          '<span class="text-xs font-semibold text-vm-ink-muted group-hover:text-vm-brand [writing-mode:vertical-rl] rotate-180">Đối tác chính thức</span>' +
        '</div>'
      : '<div class="flex-1 overflow-y-auto px-4 pb-6 pt-2 space-y-7 scrollbar-thin">' +
          '<div class="space-y-2.5">' +
            '<div class="text-[11px] font-semibold text-vm-ink-muted">Đơn vị tổ chức</div>' +
            '<div class="space-y-2">' +
              logo('vnexpress', 'Báo điện tử VnExpress', 'md', 'w-full') +
              logo('fpt', 'FPT Online', 'md', 'w-full') +
              logo('herbalife', 'Herbalife Việt Nam', 'md', 'w-full') +
            '</div>' +
          '</div>' +
          '<div class="space-y-2.5">' +
            '<div class="text-[11px] font-semibold text-vm-ink-muted flex items-center gap-1.5">' +
              icon('award', 'w-3 h-3 text-vm-brand') +
              '<span>Nhà tài trợ Vàng</span>' +
            '</div>' +
            '<div class="space-y-2">' +
              logo('vietnam-airlines', 'Vietnam Airlines', 'md', 'w-full') +
              logo('lazada', 'Lazada', 'md', 'w-full') +
            '</div>' +
          '</div>' +
          '<div class="space-y-2.5">' +
            '<div class="text-[11px] font-semibold text-vm-ink-muted">Đồng hành</div>' +
            '<div class="grid grid-cols-2 gap-2">' +
              logo('2balm', '2BALM', 'sm', 'w-full') +
              logo('irace', 'iRace', 'sm', 'w-full') +
              logo('sendo', 'Sendo', 'sm', 'w-full') +
              logo('unicity', 'Unicity', 'sm', 'w-full') +
              logo('vinh-hao', 'Vĩnh Hảo', 'sm', 'w-full') +
              logo('bac-a-bank', 'Bắc Á Bank', 'sm', 'w-full') +
            '</div>' +
          '</div>' +
          '<div class="space-y-2.5">' +
            '<div class="text-[11px] font-semibold text-vm-ink-muted">Thiết bị &amp; Du lịch</div>' +
            '<div class="grid grid-cols-2 gap-2">' +
              logo('garmin', 'Garmin', 'xs', 'w-full') +
              logo('revive', 'Revive', 'xs', 'w-full') +
              logo('traveloka', 'Traveloka', 'xs', 'w-full') +
              logo('salomon', 'Salomon', 'xs', 'w-full') +
            '</div>' +
          '</div>' +
          '<div class="pt-2 text-center">' +
            '<button type="button" data-action="scroll-sponsors" class="w-full py-2.5 bg-vm-muted hover:bg-vm-navy hover:text-white rounded-vm-md text-xs font-semibold text-vm-ink transition-colors cursor-pointer flex items-center justify-center gap-1.5 vm-focus">' +
              '<span>Xem tất cả đối tác</span>' +
              icon('chevron-right', 'w-3.5 h-3.5') +
            '</button>' +
          '</div>' +
        '</div>';

    $container.html(
      '<aside id="sidebar-partners" aria-label="Cột đối tác và nhà tài trợ chính thức" class="' + asideCls + '">' +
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
