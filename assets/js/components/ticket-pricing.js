(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var pad2 = VM.utils.pad2;
  var icon = VM.icons;

  var timerId = null;
  var currentSelector = null;
  var pricingTiers = [];
  var isLoading = true;
  var timeLeft = { days: 14, hours: 14, minutes: 30, seconds: 29 };

  var DIST_COLORS = {
    '42KM': '#9F1239',
    '21KM': '#0B192C',
    '10KM': '#0F766E',
    '5KM': '#334155',
  };

  var DIST_LABELS = {
    '42KM': 'Full Marathon',
    '21KM': 'Half Marathon',
    '10KM': '10KM Road',
    '5KM': '5KM Fun Run',
  };

  function clearTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function updateClockDom() {
    if (!currentSelector) return;
    var $root = $(currentSelector);
    $root.find('[data-pt="days"]').text(timeLeft.days);
    $root.find('[data-pt="hours"]').text(pad2(timeLeft.hours));
    $root.find('[data-pt="minutes"]').text(pad2(timeLeft.minutes));
    $root.find('[data-pt="seconds"]').text(pad2(timeLeft.seconds));
  }

  function startTimer() {
    clearTimer();
    timerId = setInterval(function () {
      if (timeLeft.seconds > 0) {
        timeLeft.seconds -= 1;
      } else if (timeLeft.minutes > 0) {
        timeLeft.minutes -= 1;
        timeLeft.seconds = 59;
      } else if (timeLeft.hours > 0) {
        timeLeft.hours -= 1;
        timeLeft.minutes = 59;
        timeLeft.seconds = 59;
      } else if (timeLeft.days > 0) {
        timeLeft.days -= 1;
        timeLeft.hours = 23;
        timeLeft.minutes = 59;
        timeLeft.seconds = 59;
      }
      updateClockDom();
    }, 1000);
  }

  function renderGrid() {
    if (isLoading) {
      return (
        '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">' +
        [1, 2, 3, 4]
          .map(function () {
            return '<div class="h-72 bg-vm-subtle rounded-vm-lg p-6"></div>';
          })
          .join('') +
        '</div>'
      );
    }

    var cardsHtml = pricingTiers
      .map(function (tier) {
        var accentColor = DIST_COLORS[tier.distance] || '#0B192C';
        var distLabel = DIST_LABELS[tier.distance] || 'Cự ly tiêu chuẩn';
        var cardSurface = tier.highlight
          ? 'bg-vm-brand-soft/45'
          : 'bg-vm-subtle hover:bg-vm-muted/65';
        var btnClass = tier.highlight
          ? 'bg-vm-brand hover:bg-vm-brand-hover text-white'
          : 'bg-vm-navy hover:bg-vm-navy-soft text-white';

        return (
          '<div class="rounded-vm-lg p-6 flex flex-col justify-between transition-colors border-t-[3px] ' + cardSurface + '" style="border-top-color:' + accentColor + ';">' +
            '<div>' +
              '<div class="flex items-start justify-between gap-2">' +
                '<div>' +
                  '<div class="font-display text-3xl font-extrabold leading-none tracking-tight" style="color:' + accentColor + ';">' + esc(tier.distance) + '</div>' +
                  '<div class="text-[11px] font-sans text-vm-ink-subtle mt-1">' + esc(distLabel) + '</div>' +
                '</div>' +
                (tier.highlight
                  ? '<span class="text-[11px] font-sans font-semibold text-vm-brand">Phổ biến</span>'
                  : '') +
              '</div>' +
              '<div class="mt-5">' +
                '<div class="text-2xl font-bold font-mono vm-tabular text-vm-ink">' +
                  esc(tier.price) +
                  ' <span class="text-xs font-sans font-normal text-vm-ink-subtle">VNĐ</span>' +
                '</div>' +
                '<div class="text-[11px] font-sans text-vm-ink-subtle mt-1">Đã bao gồm VAT và bộ Racekit</div>' +
              '</div>' +
              '<div class="mt-6 space-y-2.5 text-xs font-sans text-vm-ink-secondary">' +
                '<div class="flex items-start gap-2">' + icon('check', 'w-3.5 h-3.5 text-vm-brand shrink-0 mt-0.5') + '<span>Áo thi đấu chính thức (Singlet/T-shirt)</span></div>' +
                '<div class="flex items-start gap-2">' + icon('check', 'w-3.5 h-3.5 text-vm-brand shrink-0 mt-0.5') + '<span>BIB điện tử tích hợp chip tính giờ</span></div>' +
                '<div class="flex items-start gap-2">' + icon('check', 'w-3.5 h-3.5 text-vm-brand shrink-0 mt-0.5') + '<span>Huy chương hoàn thành khi về đích</span></div>' +
                '<div class="flex items-start gap-2">' + icon('check', 'w-3.5 h-3.5 text-vm-brand shrink-0 mt-0.5') + '<span>Bảo hiểm và tiếp tế chuẩn AIMS</span></div>' +
              '</div>' +
            '</div>' +
            '<div class="mt-7 flex items-center gap-2">' +
              '<button type="button" data-action="register-tier" data-distance="' + esc(tier.distance) + '" class="flex-1 py-2.5 rounded-vm-md text-xs font-sans font-semibold transition-colors cursor-pointer text-center vm-focus ' + btnClass + '">Đăng ký ngay</button>' +
              '<button type="button" data-action="add-cart-tier" data-distance="' + esc(tier.distance) + '" data-price="' + Number(tier.priceNum || 0) + '" class="p-2.5 bg-vm-surface hover:bg-vm-navy hover:text-white rounded-vm-md text-vm-ink-secondary transition-colors cursor-pointer shrink-0 vm-focus" title="Thêm vé ' + esc(tier.distance) + ' vào giỏ hàng">' +
                icon('shopping-bag', 'w-4 h-4') +
              '</button>' +
            '</div>' +
          '</div>'
        );
      })
      .join('');

    return '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">' + cardsHtml + '</div>';
  }

  function getViewCtx() {
    var ctx = VM.components.header && typeof VM.components.header.getViewContext === 'function'
      ? VM.components.header.getViewContext()
      : null;
    if (ctx) return ctx;
    return {
      cityId: VM.state.activeCity || 'nhatrang',
      cityName: 'NHA TRANG',
      year: 2026,
      date: '23/08/2026',
      status: 'selling',
      isCompleted: false,
      exists: true,
      isArchiveSeason: false,
    };
  }

  function renderHtml() {
    var ctx = getViewCtx();
    if (ctx.exists === false) {
      clearTimer();
      return (
        '<section id="pricing" class="w-full bg-vm-surface py-12 px-4 lg:px-8 xl:px-10 scroll-mt-24">' +
          '<div class="w-full max-w-[1840px] mx-auto bg-vm-subtle rounded-vm-lg p-6 text-center text-xs sm:text-sm font-sans text-vm-ink-muted">' +
            'Chưa có bảng giá vé cho chặng/mùa đã chọn.' +
          '</div>' +
        '</section>'
      );
    }

    var isArchive = !!(ctx.isCompleted || ctx.isArchiveSeason || (ctx.year && Number(ctx.year) < 2026));
    if (isArchive) {
      clearTimer();
      return (
        '<section id="pricing" class="w-full bg-vm-surface py-12 lg:py-14 px-4 lg:px-8 xl:px-10 scroll-mt-24">' +
          '<div class="w-full max-w-[1840px] mx-auto bg-vm-subtle rounded-vm-lg p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">' +
            '<div class="space-y-1.5">' +
              '<div class="text-xs font-sans font-semibold text-vm-ink-muted">Mùa giải đã kết thúc · ' + esc(ctx.cityName + ' ' + ctx.year) + '</div>' +
              '<h2 class="text-xl sm:text-2xl font-display font-extrabold uppercase tracking-tight text-vm-navy">Không còn mở bán vé</h2>' +
              '<p class="text-xs sm:text-sm font-sans text-vm-ink-muted">Giải đã diễn ra ngày <span class="font-mono vm-tabular">' + esc(ctx.date || '') + '</span>. Xem lại thành tích và thư viện ảnh bên dưới.</p>' +
            '</div>' +
            '<button type="button" data-action="pricing-go-results" class="px-5 py-2.5 bg-vm-navy hover:bg-vm-navy-soft text-white rounded-vm-md text-xs font-sans font-semibold cursor-pointer shrink-0 vm-focus">Xem kết quả ' + esc(String(ctx.year)) + '</button>' +
          '</div>' +
        '</section>'
      );
    }

    var isNtDemo = ctx.cityId === 'nhatrang' && Number(ctx.year) === 2026;
    var demoBanner = isNtDemo
      ? ''
      : '<div class="bg-vm-warning-bg text-vm-warning-text px-4 py-2.5 rounded-vm-md text-xs font-sans flex items-center gap-2">' +
          icon('info', 'w-4 h-4 shrink-0') +
          '<span>Bảng giá &amp; mốc bán vé bên dưới là <strong>dữ liệu minh họa (Nha Trang 2026)</strong>. Biểu giá chính thức cho <strong>' + esc(ctx.cityName + ' ' + ctx.year) + '</strong> đang cập nhật.</span>' +
        '</div>';

    return (
      '<section id="pricing" class="w-full bg-vm-surface py-14 lg:py-16 px-4 lg:px-8 xl:px-10 scroll-mt-24">' +
        '<div class="w-full max-w-[1840px] mx-auto space-y-8">' +
          '<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">' +
            '<div>' +
              '<h2 class="text-2xl sm:text-3xl font-display font-extrabold uppercase tracking-tight text-vm-navy">Bảng giá vé ' + esc(String(ctx.year)) + '</h2>' +
              '<p class="text-xs sm:text-sm font-sans text-vm-ink-muted mt-1.5">Giai đoạn mở bán Early Bird với ưu đãi dành cho cá nhân, câu lạc bộ và doanh nghiệp — đường chạy chuẩn AIMS</p>' +
            '</div>' +
            '<div class="text-xs font-sans font-medium text-vm-ink-subtle">VnExpress Marathon ' + esc(ctx.cityName + ' ' + ctx.year) + (isNtDemo ? '' : ' · Minh họa') + '</div>' +
          '</div>' +
          demoBanner +
          '<div class="bg-vm-subtle rounded-vm-lg p-5 sm:p-6 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-5">' +
            '<div class="flex flex-wrap items-center gap-5">' +
              '<div class="bg-vm-surface border border-vm-line-subtle border-t-2 border-t-vm-brand px-5 py-3 rounded-vm-md">' +
                '<div class="text-[10px] font-sans font-semibold text-vm-brand">Đang mở bán</div>' +
                '<div class="text-lg font-display font-extrabold uppercase tracking-tight text-vm-ink leading-tight">Early Bird</div>' +
                '<div class="text-[11px] text-vm-ink-muted font-mono vm-tabular mt-0.5">01/02 → 28/02/2026</div>' +
              '</div>' +
              '<div class="flex items-center gap-2 font-mono vm-tabular">' +
                '<div class="bg-vm-surface px-3 py-2 rounded-vm-md text-center min-w-[54px]">' +
                  '<div data-pt="days" class="text-lg font-bold text-vm-navy leading-tight">' + timeLeft.days + '</div>' +
                  '<div class="text-[9px] font-sans text-vm-ink-subtle">ngày</div>' +
                '</div>' +
                '<span class="text-vm-ink-subtle font-bold">:</span>' +
                '<div class="bg-vm-surface px-3 py-2 rounded-vm-md text-center min-w-[54px]">' +
                  '<div data-pt="hours" class="text-lg font-bold text-vm-navy leading-tight">' + pad2(timeLeft.hours) + '</div>' +
                  '<div class="text-[9px] font-sans text-vm-ink-subtle">giờ</div>' +
                '</div>' +
                '<span class="text-vm-ink-subtle font-bold">:</span>' +
                '<div class="bg-vm-surface px-3 py-2 rounded-vm-md text-center min-w-[54px]">' +
                  '<div data-pt="minutes" class="text-lg font-bold text-vm-navy leading-tight">' + pad2(timeLeft.minutes) + '</div>' +
                  '<div class="text-[9px] font-sans text-vm-ink-subtle">phút</div>' +
                '</div>' +
                '<span class="text-vm-ink-subtle font-bold">:</span>' +
                '<div class="bg-vm-surface px-3 py-2 rounded-vm-md text-center min-w-[54px]">' +
                  '<div data-pt="seconds" class="text-lg font-bold text-vm-brand leading-tight">' + pad2(timeLeft.seconds) + '</div>' +
                  '<div class="text-[9px] font-sans text-vm-ink-subtle">giây</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="flex items-center gap-3 overflow-x-auto text-xs">' +
              '<div class="px-3.5 py-2.5 rounded-vm-md bg-vm-surface shrink-0">' +
                '<div class="font-display font-bold text-sm text-vm-ink leading-tight">Regular</div>' +
                '<div class="text-[10px] font-mono vm-tabular text-vm-ink-subtle">01/03 → 31/05</div>' +
              '</div>' +
              '<div class="px-3.5 py-2.5 rounded-vm-md bg-vm-surface shrink-0">' +
                '<div class="font-display font-bold text-sm text-vm-ink leading-tight">Late</div>' +
                '<div class="text-[10px] font-mono vm-tabular text-vm-ink-subtle">01/06 → 31/07</div>' +
              '</div>' +
              '<div class="px-3.5 py-2.5 rounded-vm-md bg-vm-muted opacity-70 shrink-0">' +
                '<div class="font-display font-bold text-sm text-vm-ink-subtle line-through leading-tight">Super Early Bird</div>' +
                '<div class="text-[10px] font-sans text-vm-ink-subtle">Đã kết thúc</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div data-slot="pricing-grid">' + renderGrid() + '</div>' +
          '<div class="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">' +
            '<div class="bg-vm-subtle p-6 sm:p-7 rounded-vm-lg flex flex-col justify-between">' +
              '<div class="flex items-start justify-between gap-4">' +
                '<div>' +
                  '<div class="inline-block bg-vm-brand text-white font-mono font-bold text-xs px-2 py-0.5 rounded-vm-sm mb-3 vm-tabular">-25%</div>' +
                  '<h3 class="text-lg font-display font-bold uppercase tracking-tight text-vm-navy">Đăng ký theo nhóm</h3>' +
                  '<p class="text-xs sm:text-sm font-sans text-vm-ink-muted mt-1.5 max-w-sm leading-relaxed">Dành cho các câu lạc bộ (CLB), doanh nghiệp và đội nhóm chạy từ 10 thành viên trở lên.</p>' +
                '</div>' +
                '<div class="w-11 h-11 rounded-vm-md bg-vm-brand-soft flex items-center justify-center shrink-0">' + icon('users', 'w-5 h-5 text-vm-brand') + '</div>' +
              '</div>' +
              '<div class="mt-6">' +
                '<button type="button" data-action="register-promo" data-category="group" class="w-full py-2.5 bg-vm-surface hover:bg-vm-navy hover:text-white rounded-vm-md text-xs font-sans font-semibold text-vm-navy transition-colors cursor-pointer text-center vm-focus">Tham gia nhóm</button>' +
              '</div>' +
            '</div>' +
            '<div class="bg-vm-subtle p-6 sm:p-7 rounded-vm-lg flex flex-col justify-between">' +
              '<div class="flex items-start justify-between gap-4">' +
                '<div>' +
                  '<div class="inline-block bg-vm-navy text-white font-mono font-bold text-xs px-2 py-0.5 rounded-vm-sm mb-3 vm-tabular">-20%</div>' +
                  '<div class="flex items-center gap-2">' +
                    '<h3 class="text-lg font-display font-bold uppercase tracking-tight text-vm-navy">Ưu đãi thành viên FPT</h3>' +
                  '</div>' +
                  '<p class="text-xs sm:text-sm font-sans text-vm-ink-muted mt-1.5 max-w-sm leading-relaxed">Đặc quyền dành riêng cho cán bộ nhân viên thuộc Tập đoàn FPT trên toàn quốc.</p>' +
                '</div>' +
                '<div class="w-11 h-11 rounded-vm-md bg-vm-surface flex items-center justify-center shrink-0">' + icon('shield-check', 'w-5 h-5 text-vm-navy') + '</div>' +
              '</div>' +
              '<div class="mt-6">' +
                '<button type="button" data-action="register-promo" data-category="fpt" class="w-full py-2.5 bg-vm-surface hover:bg-vm-navy hover:text-white rounded-vm-md text-xs font-sans font-semibold text-vm-navy transition-colors cursor-pointer text-center vm-focus">Đăng ký ưu đãi</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function bindEvents($root) {
    $root.off('.vmPricing');

    $root.on('click.vmPricing', '[data-action="register-tier"]', function () {
      var dist = String($(this).data('distance'));
      if (VM.modals.register) {
        VM.modals.register.open(dist, 'individual');
      }
    });

    $root.on('click.vmPricing', '[data-action="register-promo"]', function () {
      var cat = String($(this).data('category'));
      if (VM.modals.register) {
        VM.modals.register.open('42KM', cat);
      }
    });

    $root.on('click.vmPricing', '[data-action="pricing-go-results"]', function () {
      VM.store.navigateSection('results');
    });

    $root.on('click.vmPricing', '[data-action="add-cart-tier"]', function () {
      var dist = String($(this).data('distance'));
      var price = Number($(this).data('price') || 0);
      var ctx = getViewCtx();
      var isNtDemo = ctx.cityId === 'nhatrang' && Number(ctx.year) === 2026;
      VM.store.addToCart({
        id: 'ticket_' + ctx.cityId + '_' + ctx.year + '_' + dist + '_' + Date.now(),
        type: 'ticket',
        title: 'Vé VM ' + ctx.cityName + ' ' + ctx.year + ' - ' + dist + (isNtDemo ? '' : ' (Minh họa)'),
        subtitle: 'Hạng Cá nhân Early Bird • Đã gồm Racekit',
        distance: dist,
        price: price,
        quantity: 1,
        shirtSize: 'L',
      });
    });
  }

  VM.components.ticketPricing = {
    render: function (selector) {
      currentSelector = selector;
      var $root = $(selector);
      if (!$root.length) return;

      var ctx = getViewCtx();
      $root.html(renderHtml());
      bindEvents($root);

      if (ctx.exists === false || ctx.isCompleted || ctx.isArchiveSeason || (ctx.year && Number(ctx.year) < 2026)) {
        return;
      }

      startTimer();

      VM.services.api.pricing.getTiers().then(function (res) {
        if (res.success) {
          pricingTiers = (res.data || []).filter(function (tier) {
            return String(tier.distance || '').trim().toUpperCase() !== '1KM';
          });
          isLoading = false;
          if (currentSelector) {
            $(currentSelector).find('[data-slot="pricing-grid"]').html(renderGrid());
          }
        }
      });
    },
    destroy: function () {
      clearTimer();
    },
  };
})(window, jQuery);
