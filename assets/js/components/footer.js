(function (window, $) {
  'use strict';

  var VM = window.VM;
  var icon = VM.icons;

  VM.components.footer = {
    mount: function (selector) {
      var $container = $(selector);
      if (!$container.length) return;

      $container.html(
        '<footer class="w-full bg-zinc-950 text-white border-t border-zinc-800 pt-10 pb-8 px-4 lg:px-8">' +
          '<div class="max-w-7xl mx-auto space-y-8">' +
          '<div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">' +
          // Col 1
          '<div class="md:col-span-5 space-y-3">' +
          '<div class="flex items-center gap-3">' +
          '<div class="w-9 h-9 border border-zinc-400 bg-zinc-900 text-white font-black text-sm flex items-center justify-center font-mono">VM</div>' +
          '<div>' +
          '<div class="text-sm font-bold tracking-tight uppercase font-mono">VnExpress Marathon</div>' +
          '<div class="text-[10px] text-zinc-400 tracking-wider font-mono">HỆ THỐNG GIẢI CHẠY HÀNG ĐẦU VIỆT NAM</div>' +
          '</div></div>' +
          '<div class="pt-2 text-xs text-zinc-300 space-y-2">' +
          '<div class="font-semibold text-white uppercase text-[11px] font-mono tracking-wider">Thông tin giải Nha Trang 2026</div>' +
          '<div class="flex items-start gap-2">' + icon('map-pin', 'w-3.5 h-3.5 text-zinc-400 shrink-0 mt-0.5') +
          '<span class="text-zinc-400">Địa chỉ: Tầng 4-5, Tòa nhà FPT, phố Duy Tân, Phường Dịch Vọng Hậu, Quận Cầu Giấy, Hà Nội</span></div>' +
          '<div class="flex items-center gap-2">' + icon('phone', 'w-3.5 h-3.5 text-zinc-400 shrink-0') +
          '<span class="text-zinc-400">Điện thoại: </span><strong class="text-white font-mono">1900 633003</strong></div>' +
          '<div class="flex items-center gap-2">' + icon('mail', 'w-3.5 h-3.5 text-zinc-400 shrink-0') +
          '<span class="text-zinc-400">Email: </span><a href="mailto:vmarathon@vnexpress.net" class="text-zinc-300 hover:text-white underline">vmarathon@vnexpress.net</a></div>' +
          '</div></div>' +
          // Col 2
          '<div class="md:col-span-4 space-y-3">' +
          '<div class="text-xs font-bold uppercase tracking-wider font-mono text-white">Nhận thông tin sự kiện</div>' +
          '<p class="text-xs text-zinc-400 leading-relaxed">Đăng ký để nhận thông báo sớm nhất về thời gian mở bán vé, cẩm nang đường chạy và thông tin ưu đãi.</p>' +
          '<form id="vm-newsletter-form" class="space-y-2">' +
          '<div class="flex items-center gap-1.5">' +
          '<input id="vm-newsletter-email" type="email" required placeholder="Nhập email của bạn..." class="flex-1 px-3 py-2 bg-zinc-900 border border-zinc-700 focus:border-white rounded text-xs text-white placeholder:text-zinc-500 outline-none font-mono" />' +
          '<button type="submit" class="px-4 py-2 bg-white hover:bg-zinc-200 text-black text-xs font-bold uppercase tracking-wider rounded transition-colors cursor-pointer shrink-0">Đăng ký</button>' +
          '</div>' +
          '<div id="vm-newsletter-msg" class="text-[10px] text-zinc-500 leading-tight">*Khi đăng ký, bạn đồng ý với <span class="underline cursor-pointer">điều khoản</span> của VnExpress Marathon.</div>' +
          '</form></div>' +
          // Col 3
          '<div class="md:col-span-3 space-y-3">' +
          '<div class="text-xs font-bold uppercase tracking-wider font-mono text-white">Tải ứng dụng VnExpress Marathon</div>' +
          '<div class="flex items-center gap-3">' +
          '<div class="w-20 h-20 bg-white p-1 rounded border border-zinc-700 flex flex-col items-center justify-center shrink-0">' +
          icon('qr-code', 'w-14 h-14 text-zinc-900') +
          '<span class="text-[8px] font-mono text-zinc-600 uppercase font-bold">Quét QR</span></div>' +
          '<div class="space-y-1.5 flex-1">' +
          '<div class="border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 p-1.5 rounded cursor-pointer transition-colors flex items-center gap-2">' +
          icon('smartphone', 'w-3.5 h-3.5 text-zinc-400') +
          '<div><div class="text-[9px] text-zinc-400 leading-none">Download on the</div><div class="text-xs font-bold text-white font-mono leading-tight">App Store</div></div></div>' +
          '<div class="border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 p-1.5 rounded cursor-pointer transition-colors flex items-center gap-2">' +
          icon('smartphone', 'w-3.5 h-3.5 text-zinc-400') +
          '<div><div class="text-[9px] text-zinc-400 leading-none">GET IT ON</div><div class="text-xs font-bold text-white font-mono leading-tight">Google Play</div></div></div>' +
          '</div></div></div>' +
          '</div>' +
          '<div class="pt-4 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-zinc-500">' +
          '<div class="flex items-center gap-2"><span class="text-zinc-400 font-semibold uppercase">Lưu trữ các chặng 2026 đã khép lại:</span>' +
          '<span>VM TP.HCM (01/03) • VM Huế (05/04) • VM Quy Nhơn (07/06)</span></div>' +
          '<span class="text-zinc-600 text-[10px]">Hệ thống tự động lưu trữ kết quả &amp; thư viện ảnh sau khi giải kết thúc</span></div>' +
          '<div class="pt-6 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500 font-mono">' +
          '<div>© 2019-2026. Toàn bộ bản quyền thuộc VnExpress Marathon.</div>' +
          '<button type="button" data-action="scroll-top" class="flex items-center gap-1 text-zinc-400 hover:text-white transition-colors cursor-pointer">' +
          '<span>Về đầu trang</span>' + icon('arrow-up', 'w-3.5 h-3.5') + '</button>' +
          '</div></div></footer>'
      );

      $container.off('submit.footer click.footer');
      $container.on('submit.footer', '#vm-newsletter-form', function (e) {
        e.preventDefault();
        var val = $('#vm-newsletter-email').val().trim();
        if (!val) return;
        $('#vm-newsletter-msg')
          .attr('class', 'text-[11px] text-zinc-300 font-mono')
          .text('✓ Đã đăng ký nhận bản tin thành công!');
        setTimeout(function () {
          $('#vm-newsletter-email').val('');
          $('#vm-newsletter-msg')
            .attr('class', 'text-[10px] text-zinc-500 leading-tight')
            .html('*Khi đăng ký, bạn đồng ý với <span class="underline cursor-pointer">điều khoản</span> của VnExpress Marathon.');
        }, 4000);
      });

      $container.on('click.footer', '[data-action="scroll-top"]', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    },
  };
})(window, jQuery);
