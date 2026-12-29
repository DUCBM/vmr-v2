(function (window, $) {
  'use strict';

  var VM = window.VM;
  var icon = VM.icons;
  var logo = VM.components.sponsorLogo;

  VM.components.sponsorsSection = {
    mount: function (selector) {
      var $container = $(selector);
      if (!$container.length) return;

      $container.html(
        '<section id="sponsors" class="w-full bg-vm-subtle py-14 lg:py-16 px-4 lg:px-8 xl:px-10 scroll-mt-24">' +
          '<div class="w-full max-w-[1840px] mx-auto space-y-10">' +
            '<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">' +
              '<div>' +
                '<div class="text-xs font-semibold text-vm-brand">Hệ thống đồng hành</div>' +
                '<h2 class="font-display font-bold text-3xl sm:text-4xl tracking-tight text-vm-ink mt-0.5">Đơn vị tổ chức &amp; Đối tác</h2>' +
              '</div>' +
              '<span class="text-xs text-vm-ink-subtle">Mùa giải 2026 · Tiêu chuẩn AIMS</span>' +
            '</div>' +

            // Tier 1: Co-hosts (supports 3-4 organizers)
            '<div class="bg-white rounded-vm-lg p-6 sm:p-8">' +
              '<div class="flex items-center justify-between mb-6">' +
                '<h3 class="text-sm font-bold text-vm-ink">Đơn vị tổ chức &amp; Điều hành</h3>' +
                '<span class="text-xs text-vm-ink-subtle">3 đơn vị</span>' +
              '</div>' +
              '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">' +
                '<div class="bg-vm-subtle hover:bg-vm-muted/65 p-5 rounded-vm-md transition-colors flex flex-col items-center text-center gap-3.5">' +
                  logo('vnexpress', 'Báo điện tử VnExpress', 'lg', 'w-full bg-white') +
                  '<div>' +
                    '<div class="text-sm font-bold text-vm-ink">Báo điện tử VnExpress</div>' +
                    '<div class="text-xs text-vm-ink-subtle mt-0.5">Cơ quan ngôn luận Bộ KH&amp;CN · Đơn vị sáng lập</div>' +
                  '</div>' +
                '</div>' +
                '<div class="bg-vm-subtle hover:bg-vm-muted/65 p-5 rounded-vm-md transition-colors flex flex-col items-center text-center gap-3.5">' +
                  logo('fpt', 'Công ty Cổ phần Dịch vụ Trực tuyến FPT', 'lg', 'w-full bg-white') +
                  '<div>' +
                    '<div class="text-sm font-bold text-vm-ink">FPT Online</div>' +
                    '<div class="text-xs text-vm-ink-subtle mt-0.5">Đồng tổ chức &amp; vận hành công nghệ giải đấu</div>' +
                  '</div>' +
                '</div>' +
                '<div class="bg-vm-subtle hover:bg-vm-muted/65 p-5 rounded-vm-md transition-colors flex flex-col items-center text-center gap-3.5 sm:col-span-2 lg:col-span-1">' +
                  logo('herbalife', 'Herbalife Việt Nam', 'lg', 'w-full bg-white') +
                  '<div>' +
                    '<div class="text-sm font-bold text-vm-ink">Herbalife Việt Nam</div>' +
                    '<div class="text-xs text-vm-ink-subtle mt-0.5">Đối tác dinh dưỡng &amp; đồng hành tổ chức</div>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +

            // Tier 2: Gold
            '<div class="space-y-4">' +
              '<div class="flex items-center justify-between">' +
                '<h3 class="text-sm font-bold text-vm-ink flex items-center gap-1.5">' +
                  icon('award', 'w-4 h-4 text-vm-brand') +
                  '<span>Nhà tài trợ Vàng</span>' +
                '</h3>' +
                '<span class="text-xs text-vm-ink-subtle">2 đối tác</span>' +
              '</div>' +
              '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">' +
                logo('vietnam-airlines', 'Vietnam Airlines', 'lg', 'bg-white') +
                logo('lazada', 'Lazada', 'lg', 'bg-white') +
              '</div>' +
            '</div>' +

            // Tier 3: Silver & Bronze
            '<div class="space-y-4">' +
              '<div class="flex items-center justify-between">' +
                '<h3 class="text-sm font-bold text-vm-ink">Nhà tài trợ đồng hành</h3>' +
                '<span class="text-xs text-vm-ink-subtle">8 thương hiệu</span>' +
              '</div>' +
              '<div class="grid grid-cols-2 sm:grid-cols-4 gap-3.5">' +
                logo('2balm', '2BALM', 'md', 'bg-white') +
                logo('irace', 'iRace.vn', 'md', 'bg-white') +
                logo('sendo', 'Sendo.vn', 'md', 'bg-white') +
                logo('unicity', 'Unicity', 'md', 'bg-white') +
                logo('pacific-airlines', 'Pacific Airlines', 'md', 'bg-white') +
                logo('habeco', 'HABECO', 'md', 'bg-white') +
                logo('vinh-hao', 'Vĩnh Hảo', 'md', 'bg-white') +
                logo('bac-a-bank', 'Bắc Á Bank', 'md', 'bg-white') +
              '</div>' +
            '</div>' +

            // Tier 4: Supporting partners
            '<div class="space-y-4">' +
              '<div class="flex items-center justify-between">' +
                '<h3 class="text-sm font-bold text-vm-ink">Đối tác kỹ thuật, thiết bị &amp; du lịch</h3>' +
                '<span class="text-xs text-vm-ink-subtle">6 đơn vị</span>' +
              '</div>' +
              '<div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">' +
                logo('garmin', 'Garmin', 'sm', 'bg-white') +
                logo('revive', 'Revive', 'sm', 'bg-white') +
                logo('salomon', 'Salomon', 'sm', 'bg-white') +
                logo('traveloka', 'Traveloka', 'sm', 'bg-white') +
                logo('tiki', 'Tiki', 'sm', 'bg-white') +
                logo('khanh-hoa-tourism', 'Sở Du lịch Khánh Hòa', 'sm', 'bg-white') +
              '</div>' +
            '</div>' +

            // Contact banner
            '<div class="bg-white rounded-vm-lg p-6 sm:p-7 flex flex-col sm:flex-row items-center justify-between gap-4">' +
              '<div class="text-center sm:text-left space-y-1">' +
                '<div class="text-sm font-bold text-vm-ink">Đồng hành cùng VnExpress Marathon 2026</div>' +
                '<div class="text-xs text-vm-ink-muted">Gói tài trợ thương hiệu tiếp cận cộng đồng hơn 10.000 vận động viên và hàng chục triệu lượt đọc mỗi mùa giải.</div>' +
              '</div>' +
              '<a href="mailto:vmarathon@vnexpress.net" class="px-5 py-2.5 bg-vm-brand hover:bg-vm-brand-hover text-white text-sm font-semibold rounded-vm-md transition-colors shrink-0 cursor-pointer whitespace-nowrap vm-focus">Liên hệ tài trợ</a>' +
            '</div>' +
          '</div>' +
        '</section>'
      );
    },
  };
})(window, jQuery);
