(function (window, $) {
  'use strict';

  var VM = window.VM;
  var icon = VM.icons;

  function renderBrand() {
    if (VM.components.brandLogo) {
      return VM.components.brandLogo({ theme: 'dark', compact: false });
    }
    return (
      '<div class="inline-flex items-center gap-2.5 select-none shrink-0">' +
        '<svg viewBox="0 0 53 46" class="h-9 w-auto shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<path d="M39.3024 0H13.1008L0 23L13.1008 46H39.3024L52.4017 23L39.3024 0ZM10.1942 35.7938L5.82872 28.1232L11.6418 17.917L16.0059 25.5818L10.1942 35.7938ZM13.1079 15.3468L17.4776 7.67769L26.2016 23.0058L34.9298 7.67769L39.2953 15.341L26.2016 38.341L13.1079 15.3468ZM36.3958 25.5861L40.7599 17.9213L46.573 28.1276L42.2089 35.7923L36.3958 25.5861Z" fill="#E11D48"/>' +
        '</svg>' +
        '<div class="flex flex-col leading-none">' +
          '<div class="font-display font-extrabold tracking-tight uppercase text-xl sm:text-[22px] text-white whitespace-nowrap">VnExpress <span class="text-rose-400">Marathon</span></div>' +
          '<span class="text-[10px] font-sans font-medium tracking-wide text-slate-400 mt-1 whitespace-nowrap">Hệ thống Giải chạy Quốc tế</span>' +
        '</div>' +
      '</div>'
    );
  }

  VM.components.footer = {
    mount: function (selector) {
      var $container = $(selector);
      if (!$container.length) return;
      var esc = VM.utils.escapeHtml;
      var ctx = VM.components.header && typeof VM.components.header.getViewContext === 'function'
        ? VM.components.header.getViewContext()
        : null;
      var editionTitle = !ctx || ctx.exists === false
        ? 'Hệ thống giải VnExpress Marathon'
        : 'Thông tin giải ' + ctx.cityName + ' ' + ctx.year;

      $container.html(
        '<footer class="w-full bg-vm-navy text-white pt-16 pb-10 px-4 lg:px-8 xl:px-10">' +
          '<div class="w-full max-w-[1840px] mx-auto space-y-12">' +
            '<div class="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">' +
              '<div class="md:col-span-5 space-y-4">' +
                renderBrand() +
                '<div class="pt-2 text-xs font-sans text-slate-300 space-y-2.5">' +
                  '<div class="font-semibold text-white text-xs">' + esc(editionTitle) + '</div>' +
                  '<div class="flex items-start gap-2">' + icon('map-pin', 'w-4 h-4 text-rose-400 shrink-0 mt-0.5') +
                    '<span class="text-slate-300 leading-relaxed">Tầng 4–5, Tòa nhà FPT, phố Duy Tân, Phường Dịch Vọng Hậu, Quận Cầu Giấy, Hà Nội</span>' +
                  '</div>' +
                  '<div class="flex items-center gap-2">' + icon('phone', 'w-4 h-4 text-rose-400 shrink-0') +
                    '<span class="text-slate-400">Hotline: </span><strong class="text-white font-mono vm-tabular">1900 633 003</strong>' +
                  '</div>' +
                  '<div class="flex items-center gap-2">' + icon('mail', 'w-4 h-4 text-rose-400 shrink-0') +
                    '<span class="text-slate-400">Email: </span><a href="mailto:vmarathon@vnexpress.net" class="text-slate-200 hover:text-white underline underline-offset-2">vmarathon@vnexpress.net</a>' +
                  '</div>' +
                '</div>' +
              '</div>' +
              '<div class="md:col-span-4 space-y-3">' +
                '<div class="text-sm font-display font-bold uppercase tracking-wide text-white">Nhận thông tin sự kiện</div>' +
                '<p class="text-xs font-sans text-slate-300 leading-relaxed">Đăng ký để nhận thông báo sớm nhất về lịch mở bán vé, cẩm nang đường chạy và ưu đãi cho từng chặng giải.</p>' +
                '<form id="vm-newsletter-form" class="space-y-2.5 pt-1">' +
                  '<div class="flex items-center gap-2">' +
                    '<input id="vm-newsletter-email" type="email" required placeholder="Nhập email của bạn..." class="flex-1 px-3.5 py-2.5 bg-vm-navy-soft focus:bg-vm-navy-border/60 rounded-vm-md text-xs text-white placeholder:text-slate-400 outline-none font-sans transition-colors" />' +
                    '<button type="submit" class="px-5 py-2.5 bg-vm-brand hover:bg-vm-brand-hover text-white text-xs font-sans font-semibold rounded-vm-md transition-colors cursor-pointer shrink-0 vm-focus">Đăng ký</button>' +
                  '</div>' +
                  '<div id="vm-newsletter-msg" class="text-[11px] font-sans text-slate-400 leading-tight">Khi đăng ký, bạn đồng ý với <span class="underline cursor-pointer text-slate-300">điều khoản</span> của VnExpress Marathon.</div>' +
                '</form>' +
              '</div>' +
              '<div class="md:col-span-3 space-y-3">' +
                '<div class="text-sm font-display font-bold uppercase tracking-wide text-white">Ứng dụng di động</div>' +
                '<div class="flex items-center gap-3 pt-1">' +
                  '<div class="w-20 h-20 bg-white p-1.5 rounded-vm-md flex flex-col items-center justify-center shrink-0">' +
                    icon('qr-code', 'w-14 h-14 text-vm-navy') +
                    '<span class="text-[8px] font-sans text-vm-ink-subtle font-semibold">Quét QR</span>' +
                  '</div>' +
                  '<div class="space-y-2 flex-1">' +
                    '<div class="bg-vm-navy-soft hover:bg-vm-navy-border p-2.5 rounded-vm-md cursor-pointer transition-colors flex items-center gap-2.5">' +
                      icon('smartphone', 'w-4 h-4 text-slate-300 shrink-0') +
                      '<div><div class="text-[9px] font-sans text-slate-400 leading-none">Tải về trên</div><div class="text-xs font-semibold text-white font-sans leading-tight mt-0.5">App Store</div></div>' +
                    '</div>' +
                    '<div class="bg-vm-navy-soft hover:bg-vm-navy-border p-2.5 rounded-vm-md cursor-pointer transition-colors flex items-center gap-2.5">' +
                      icon('smartphone', 'w-4 h-4 text-slate-300 shrink-0') +
                      '<div><div class="text-[9px] font-sans text-slate-400 leading-none">Tải về trên</div><div class="text-xs font-semibold text-white font-sans leading-tight mt-0.5">Google Play</div></div>' +
                    '</div>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="space-y-4 text-xs font-sans text-slate-400">' +
              '<div class="flex flex-wrap items-center justify-between gap-2 text-[11px]">' +
                '<div class="flex flex-wrap items-center gap-2"><span class="text-slate-200 font-semibold">Các chặng 2026 đã hoàn thành:</span>' +
                  '<span class="font-mono vm-tabular">TP.HCM (01/03) · Huế (05/04) · Quy Nhơn (07/06)</span>' +
                '</div>' +
                '<span>Dữ liệu kết quả và thư viện ảnh được lưu trữ đầy đủ</span>' +
              '</div>' +
              '<div class="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">' +
                '<div>© 2019–2026 VnExpress Marathon. Toàn bộ bản quyền được bảo lưu.</div>' +
                '<button type="button" data-action="scroll-top" class="flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors cursor-pointer font-medium">' +
                  '<span>Về đầu trang</span>' + icon('arrow-up', 'w-3.5 h-3.5') +
                '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</footer>'
      );

      $container.off('submit.footer click.footer');
      $container.on('submit.footer', '#vm-newsletter-form', function (e) {
        e.preventDefault();
        var val = $('#vm-newsletter-email').val().trim();
        if (!val) return;
        $('#vm-newsletter-msg')
          .attr('class', 'text-[11px] text-emerald-300 font-sans font-medium')
          .text('Đã đăng ký nhận bản tin thành công.');
        setTimeout(function () {
          $('#vm-newsletter-email').val('');
          $('#vm-newsletter-msg')
            .attr('class', 'text-[11px] font-sans text-slate-400 leading-tight')
            .html('Khi đăng ký, bạn đồng ý với <span class="underline cursor-pointer text-slate-300">điều khoản</span> của VnExpress Marathon.');
        }, 4000);
      });

      $container.on('click.footer', '[data-action="scroll-top"]', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    },
  };
})(window, jQuery);
