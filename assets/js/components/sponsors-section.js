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
        '<section id="sponsors" class="w-full bg-zinc-50 border-b border-zinc-300 py-10 px-4 lg:px-8 scroll-mt-24">' +
          '<div class="max-w-7xl mx-auto space-y-8">' +
          '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-200 pb-3">' +
          '<div>' +
          '<div class="flex items-center gap-1.5 text-zinc-500 text-[10px] font-mono uppercase tracking-wider mb-1">' +
          icon('shield-check', 'w-3.5 h-3.5 text-zinc-700') +
          '<span>HỆ THỐNG ĐỒNG HÀNH &amp; TÀI TRỢ CHÍNH THỨC</span>' +
          '</div>' +
          '<h2 class="text-xl sm:text-2xl font-black uppercase tracking-tight text-zinc-900 font-mono">ĐƠN VỊ TỔ CHỨC &amp; ĐỐI TÁC CHIẾN LƯỢC</h2>' +
          '</div>' +
          '<span class="text-[11px] font-mono text-zinc-600 bg-white border border-zinc-300 px-2.5 py-1 rounded self-start sm:self-auto">MÙA GIẢI 2026 // CHUẨN AIMS</span>' +
          '</div>' +
          // Tier 1
          '<div class="bg-white border-2 border-zinc-800 rounded-lg p-5 shadow-xs">' +
          '<div class="flex items-center justify-between border-b border-zinc-200 pb-2 mb-4">' +
          '<div class="flex items-center gap-2"><span class="w-2.5 h-2.5 bg-zinc-900 rounded-full inline-block"></span>' +
          '<h3 class="font-mono font-bold text-xs sm:text-sm uppercase tracking-wider text-zinc-900">ĐƠN VỊ TỔ CHỨC &amp; ĐIỀU HÀNH GIẢI ĐẤU</h3></div>' +
          '<span class="font-mono text-[10px] text-zinc-500 uppercase">Official Host &amp; Co-Founders</span>' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">' +
          '<div class="border border-zinc-300 hover:border-zinc-900 bg-zinc-50/50 p-4 rounded transition-colors flex flex-col sm:flex-row items-center justify-between gap-3">' +
          logo('vnexpress', 'Báo điện tử VnExpress', 'lg', 'w-full sm:w-56 bg-white shadow-2xs') +
          '<div class="text-center sm:text-right font-mono text-[11px] text-zinc-600">' +
          '<div class="font-bold text-zinc-900">Báo điện tử VnExpress</div>' +
          '<div class="text-[10px] text-zinc-500 mt-0.5">Cơ quan ngôn luận Bộ KH&amp;CN • Đơn vị sáng lập</div></div></div>' +
          '<div class="border border-zinc-300 hover:border-zinc-900 bg-zinc-50/50 p-4 rounded transition-colors flex flex-col sm:flex-row items-center justify-between gap-3">' +
          logo('fpt', 'Công ty Cổ phần Dịch vụ Trực tuyến FPT', 'lg', 'w-full sm:w-56 bg-white shadow-2xs') +
          '<div class="text-center sm:text-right font-mono text-[11px] text-zinc-600">' +
          '<div class="font-bold text-zinc-900">FPT Online</div>' +
          '<div class="text-[10px] text-zinc-500 mt-0.5">Tập đoàn FPT • Đơn vị đồng tổ chức &amp; vận hành công nghệ</div></div></div>' +
          '</div></div>' +
          // Tier 2
          '<div class="space-y-3">' +
          '<div class="flex items-center justify-between border-b border-zinc-200 pb-1.5">' +
          '<div class="flex items-center gap-1.5">' +
          icon('award', 'w-4 h-4 text-zinc-700') +
          '<h3 class="font-mono font-bold text-xs uppercase tracking-wider text-zinc-800">NHÀ TÀI TRỢ VÀNG // GOLD SPONSORS</h3></div>' +
          '<span class="font-mono text-[10px] text-zinc-500">2 Đối tác độc quyền</span></div>' +
          '<div class="grid grid-cols-2 gap-3">' +
          logo('vietnam-airlines', 'Vietnam Airlines', 'lg', 'bg-white') +
          logo('lazada', 'Lazada', 'lg', 'bg-white') +
          '</div></div>' +
          // Tier 3
          '<div class="space-y-3">' +
          '<div class="flex items-center justify-between border-b border-zinc-200 pb-1.5">' +
          '<h3 class="font-mono font-bold text-xs uppercase tracking-wider text-zinc-800">NHÀ TÀI TRỢ ĐỒNG HÀNH // SILVER &amp; BRONZE SPONSORS</h3>' +
          '<span class="font-mono text-[10px] text-zinc-500">8 Thương hiệu</span></div>' +
          '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">' +
          logo('2balm', '2BALM', 'md', 'bg-white') +
          logo('irace', 'iRace.vn', 'md', 'bg-white') +
          logo('sendo', 'Sendo.vn', 'md', 'bg-white') +
          logo('unicity', 'Unicity', 'md', 'bg-white') +
          logo('pacific-airlines', 'Pacific Airlines', 'md', 'bg-white') +
          logo('habeco', 'HABECO', 'md', 'bg-white') +
          logo('vinh-hao', 'Vĩnh Hảo', 'md', 'bg-white') +
          logo('bac-a-bank', 'Bắc Á Bank', 'md', 'bg-white') +
          '</div></div>' +
          // Tier 4
          '<div class="space-y-3">' +
          '<div class="flex items-center justify-between border-b border-zinc-200 pb-1.5">' +
          '<h3 class="font-mono font-bold text-xs uppercase tracking-wider text-zinc-800">ĐỐI TÁC KỸ THUẬT, THIẾT BỊ &amp; DU LỊCH ĐỊA PHƯƠNG</h3>' +
          '<span class="font-mono text-[10px] text-zinc-500">6 Đơn vị</span></div>' +
          '<div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">' +
          logo('garmin', 'Garmin', 'sm', 'bg-white') +
          logo('revive', 'Revive', 'sm', 'bg-white') +
          logo('salomon', 'Salomon', 'sm', 'bg-white') +
          logo('traveloka', 'Traveloka', 'sm', 'bg-white') +
          logo('tiki', 'Tiki', 'sm', 'bg-white') +
          logo('khanh-hoa-tourism', 'Sở Du Lịch Khánh Hòa', 'sm', 'bg-white') +
          '</div></div>' +
          // Contact callout
          '<div class="bg-white border border-zinc-300 p-4 rounded text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-3">' +
          '<div class="space-y-0.5">' +
          '<div class="font-mono font-bold text-xs uppercase text-zinc-900">QUÝ DOANH NGHIỆP MUỐN ĐỒNG HÀNH CÙNG VNEXPRESS MARATHON 2026?</div>' +
          '<div class="text-xs text-zinc-500">Gói tài trợ thương hiệu đồng hành cùng giải đấu và tiếp cận hơn 50 triệu lượt hiển thị truyền thông.</div></div>' +
          '<a href="mailto:vmarathon@vnexpress.net" class="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-white font-mono text-xs font-bold uppercase rounded transition-colors shrink-0 cursor-pointer">Liên hệ tài trợ →</a>' +
          '</div></div></section>'
      );
    },
  };
})(window, jQuery);
