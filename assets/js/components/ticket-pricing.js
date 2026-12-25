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
  var timeLeft = { days: 14, hours: 30, minutes: 30, seconds: 29 };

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
        '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">' +
        [1, 2, 3, 4]
          .map(function () {
            return '<div class="h-64 bg-zinc-100 border border-zinc-200 rounded p-5"></div>';
          })
          .join('') +
        '</div>'
      );
    }

    var cardsHtml = pricingTiers
      .map(function (tier) {
        var cardBorder = tier.highlight
          ? 'border-2 border-zinc-900 shadow-sm'
          : 'border-zinc-300 hover:border-zinc-600';
        var btnClass = tier.highlight
          ? 'bg-zinc-900 hover:bg-black text-white'
          : 'bg-zinc-100 hover:bg-zinc-900 hover:text-white border border-zinc-300 text-zinc-900';

        return (
          '<div class="border rounded p-5 flex flex-col justify-between transition-all bg-white ' + cardBorder + '">' +
          '<div>' +
          '<div class="flex items-center justify-between">' +
          '<span class="font-mono text-2xl font-black text-zinc-900">' + esc(tier.distance) + '</span>' +
          '<span class="text-[10px] font-mono uppercase bg-zinc-100 border border-zinc-300 px-2 py-0.5 rounded text-zinc-700">AIMS Track</span>' +
          '</div>' +
          '<div class="mt-4 pb-3 border-b border-zinc-200">' +
          '<div class="text-2xl font-bold font-mono text-zinc-900">' +
          esc(tier.price) +
          ' <span class="text-xs font-normal text-zinc-500 uppercase">vnđ</span>' +
          '</div>' +
          '<div class="text-[11px] text-zinc-500 mt-1">Đã bao gồm VAT &amp; phí racekit</div>' +
          '</div>' +
          '<div class="mt-4 space-y-2 text-xs text-zinc-600">' +
          '<div class="flex items-center gap-2">' + icon('check', 'w-3.5 h-3.5 text-zinc-800 shrink-0') + '<span>Áo thi đấu chính thức (Singlet/T-shirt)</span></div>' +
          '<div class="flex items-center gap-2">' + icon('check', 'w-3.5 h-3.5 text-zinc-800 shrink-0') + '<span>BIB điện tử tích hợp chip tính giờ</span></div>' +
          '<div class="flex items-center gap-2">' + icon('check', 'w-3.5 h-3.5 text-zinc-800 shrink-0') + '<span>Huy chương hoàn thành sau khi về đích</span></div>' +
          '<div class="flex items-center gap-2">' + icon('check', 'w-3.5 h-3.5 text-zinc-800 shrink-0') + '<span>Bảo hiểm &amp; tiếp tế đường chạy tiêu chuẩn</span></div>' +
          '</div>' +
          '</div>' +
          '<div class="mt-6 pt-3 border-t border-zinc-200 flex items-center gap-2">' +
          '<button type="button" data-action="register-tier" data-distance="' + esc(tier.distance) + '" class="flex-1 py-2.5 rounded text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer text-center font-mono ' + btnClass + '">Đăng ký</button>' +
          '<button type="button" data-action="add-cart-tier" data-distance="' + esc(tier.distance) + '" data-price="' + Number(tier.priceNum || 0) + '" class="p-2.5 border border-zinc-300 hover:border-zinc-900 bg-white hover:bg-zinc-100 rounded text-zinc-700 hover:text-black transition-colors cursor-pointer shrink-0" title="Thêm vé ' + esc(tier.distance) + ' vào giỏ hàng">' +
          icon('shopping-bag', 'w-4 h-4') +
          '</button>' +
          '</div>' +
          '</div>'
        );
      })
      .join('');

    return '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">' + cardsHtml + '</div>';
  }

  function renderHtml() {
    return (
      '<section id="pricing" class="w-full bg-white border-b border-zinc-300 py-8 px-4 lg:px-8 scroll-mt-24">' +
      '<div class="max-w-7xl mx-auto space-y-6">' +
      /* Section Header */
      '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-200 pb-3">' +
      '<div>' +
      '<h2 class="text-xl sm:text-2xl font-black uppercase tracking-tight text-zinc-900 font-mono">BẢNG GIÁ VÉ</h2>' +
      '<p class="text-xs text-zinc-600 mt-0.5">Giai đoạn đăng ký chính thức với ưu đãi vé Early Bird cho cá nhân và nhóm chạy</p>' +
      '</div>' +
      '<div class="text-xs font-mono text-zinc-500">GIẢI: NHA TRANG 2026</div>' +
      '</div>' +
      /* Stage Timeline Ribbon & Live Countdown */
      '<div class="border border-zinc-400 bg-zinc-50 rounded p-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">' +
      '<div class="flex flex-wrap items-center gap-4">' +
      '<div class="bg-zinc-900 text-white px-4 py-2 rounded">' +
      '<div class="text-[10px] font-mono uppercase tracking-widest text-zinc-400">GIAI ĐOẠN ĐANG MỞ</div>' +
      '<div class="text-sm font-black uppercase font-mono">EARLY BIRD</div>' +
      '<div class="text-[11px] text-zinc-300 font-mono">1/2 → 28/2/2026</div>' +
      '</div>' +
      '<div class="flex items-center gap-1.5 font-mono">' +
      '<div class="bg-white border border-zinc-300 px-2.5 py-1.5 rounded text-center min-w-[48px]">' +
      '<div data-pt="days" class="text-base font-bold text-zinc-900">' + timeLeft.days + '</div>' +
      '<div class="text-[9px] text-zinc-500 uppercase">ngày</div>' +
      '</div>' +
      '<span class="text-zinc-400 font-bold">:</span>' +
      '<div class="bg-white border border-zinc-300 px-2.5 py-1.5 rounded text-center min-w-[48px]">' +
      '<div data-pt="hours" class="text-base font-bold text-zinc-900">' + pad2(timeLeft.hours) + '</div>' +
      '<div class="text-[9px] text-zinc-500 uppercase">giờ</div>' +
      '</div>' +
      '<span class="text-zinc-400 font-bold">:</span>' +
      '<div class="bg-white border border-zinc-300 px-2.5 py-1.5 rounded text-center min-w-[48px]">' +
      '<div data-pt="minutes" class="text-base font-bold text-zinc-900">' + pad2(timeLeft.minutes) + '</div>' +
      '<div class="text-[9px] text-zinc-500 uppercase">phút</div>' +
      '</div>' +
      '<span class="text-zinc-400 font-bold">:</span>' +
      '<div class="bg-white border border-zinc-300 px-2.5 py-1.5 rounded text-center min-w-[48px]">' +
      '<div data-pt="seconds" class="text-base font-bold text-zinc-900">' + pad2(timeLeft.seconds) + '</div>' +
      '<div class="text-[9px] text-zinc-500 uppercase">giây</div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      /* Subsequent Phases Indicator */
      '<div class="flex items-center gap-3 overflow-x-auto text-xs font-mono text-zinc-500 pt-2 lg:pt-0 border-t lg:border-t-0 border-zinc-200">' +
      '<div class="p-2 border border-zinc-300 rounded bg-white shrink-0">' +
      '<div class="font-bold text-zinc-800">REGULAR</div>' +
      '<div class="text-[10px] text-zinc-500">1/2 → 28/2/2026</div>' +
      '</div>' +
      '<div class="p-2 border border-zinc-300 rounded bg-white shrink-0">' +
      '<div class="font-bold text-zinc-800">LATE</div>' +
      '<div class="text-[10px] text-zinc-500">1/2 → 28/2/2026</div>' +
      '</div>' +
      '<div class="p-2 border border-dashed border-zinc-300 rounded bg-zinc-100 opacity-60 shrink-0">' +
      '<div class="font-bold text-zinc-600 line-through">SUPER EARLY BIRD</div>' +
      '<div class="text-[10px] text-zinc-400">Hết hạn</div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      /* Pricing Grid */
      '<div data-slot="pricing-grid">' + renderGrid() + '</div>' +
      /* Promotional Discount Cards */
      '<div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">' +
      '<div class="border border-zinc-300 bg-white p-5 rounded relative overflow-hidden flex flex-col justify-between">' +
      '<div class="flex items-start justify-between">' +
      '<div>' +
      '<div class="inline-block bg-zinc-900 text-white font-mono font-bold text-xs px-2 py-0.5 rounded mb-2">-25%</div>' +
      '<h3 class="text-base font-black uppercase tracking-tight text-zinc-900 font-mono">ĐĂNG KÝ THEO NHÓM</h3>' +
      '<p class="text-xs text-zinc-600 mt-1 max-w-sm">Dành cho các câu lạc bộ (CLB), doanh nghiệp và đội nhóm chạy từ 10 thành viên trở lên.</p>' +
      '</div>' +
      icon('users', 'w-8 h-8 text-zinc-400 shrink-0 ml-3') +
      '</div>' +
      '<div class="mt-5 pt-3 border-t border-zinc-200">' +
      '<button type="button" data-action="register-promo" data-category="group" class="w-full py-2.5 border border-zinc-400 hover:border-zinc-900 bg-zinc-50 hover:bg-zinc-100 rounded text-xs font-bold uppercase tracking-wider text-zinc-900 transition-colors cursor-pointer text-center">Tham gia nhóm</button>' +
      '</div>' +
      '</div>' +
      '<div class="border border-zinc-300 bg-white p-5 rounded relative overflow-hidden flex flex-col justify-between">' +
      '<div class="flex items-start justify-between">' +
      '<div>' +
      '<div class="inline-block bg-zinc-900 text-white font-mono font-bold text-xs px-2 py-0.5 rounded mb-2">-20%</div>' +
      '<div class="flex items-center gap-2 mb-1">' +
      '<span class="font-black font-mono text-sm tracking-widest text-zinc-900 border border-zinc-400 px-1.5 py-[1px] rounded">FPT</span>' +
      '<h3 class="text-base font-black uppercase tracking-tight text-zinc-900 font-mono">THÀNH VIÊN FPT</h3>' +
      '</div>' +
      '<p class="text-xs text-zinc-600 mt-1 max-w-sm">Đặc quyền dành riêng cho cán bộ nhân viên thuộc Tập đoàn FPT trên toàn quốc.</p>' +
      '</div>' +
      icon('shield-check', 'w-8 h-8 text-zinc-400 shrink-0 ml-3') +
      '</div>' +
      '<div class="mt-5 pt-3 border-t border-zinc-200">' +
      '<button type="button" data-action="register-promo" data-category="fpt" class="w-full py-2.5 border border-zinc-400 hover:border-zinc-900 bg-zinc-50 hover:bg-zinc-100 rounded text-xs font-bold uppercase tracking-wider text-zinc-900 transition-colors cursor-pointer text-center">Đăng ký chạy</button>' +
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

    $root.on('click.vmPricing', '[data-action="add-cart-tier"]', function () {
      var dist = String($(this).data('distance'));
      var price = Number($(this).data('price') || 0);
      VM.store.addToCart({
        id: 'ticket_' + dist + '_' + Date.now(),
        type: 'ticket',
        title: 'Vé VM Nha Trang 2026 - ' + dist,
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

      $root.html(renderHtml());
      bindEvents($root);
      startTimer();

      VM.services.api.pricing.getTiers().then(function (res) {
        if (res.success) {
          pricingTiers = res.data;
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
