(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var fmt = VM.utils.formatVnd;
  var icon = VM.icons;

  var pageState = {
    voucherCode: '',
    discountAmount: 0,
    appliedVoucher: null,
    paymentMethod: 'vietqr',
    isProcessingPayment: false,
  };

  function getTotals() {
    return VM.components.cartSummary.computeTotals(
      VM.state.unpaidBibs,
      VM.state.cartItems,
      pageState.discountAmount
    );
  }

  function renderTopBar(totals) {
    return (
      '<div class="bg-zinc-950 text-white border-b border-zinc-800 sticky top-0 z-40">' +
      '<div class="w-full max-w-[1840px] mx-auto px-4 lg:px-8 xl:px-10 py-3 flex items-center justify-between gap-3">' +
      '<div class="flex items-center gap-3 min-w-0">' +
      '<a href="' + esc(VM.utils.url('')) + '" class="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 hover:border-zinc-500 rounded text-xs font-mono font-bold transition-colors cursor-pointer text-zinc-200 hover:text-white shrink-0">' +
      icon('arrow-left', 'w-3.5 h-3.5') +
      '<span>Quay lại giải đấu</span>' +
      '</a>' +
      '<div class="h-4 w-px bg-zinc-800 hidden sm:block"></div>' +
      '<div class="min-w-0">' +
      '<div class="font-mono text-xs sm:text-sm font-black uppercase tracking-wider text-white truncate">TRANG GIỎ HÀNG &amp; QUẢN LÝ VÉ // VNEXPRESS MARATHON</div>' +
      '<div class="text-[10px] text-zinc-400 font-mono hidden sm:block">Hệ thống theo dõi BIB đã xác nhận, đơn đặt chỗ chờ thanh toán và phụ kiện giải</div>' +
      '</div>' +
      '</div>' +
      '<div class="flex items-center gap-3 font-mono text-xs shrink-0">' +
      '<span class="hidden md:inline text-zinc-400 text-[11px]">Tổng cần thanh toán:</span>' +
      '<span class="px-2.5 py-1 bg-zinc-900 border border-zinc-700 rounded font-bold text-amber-400">' + esc(fmt(totals.finalTotalToPay)) + ' đ</span>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  }

  function renderPage() {
    var $root = $('#vm-cart-root');
    if (!$root.length) return;

    var totals = getTotals();

    var rulesNotice =
      '<div class="p-4 bg-white border-2 border-zinc-900 rounded font-mono text-xs space-y-1.5">' +
      '<div class="font-bold text-zinc-900 flex items-center gap-2 uppercase tracking-wider">' +
      icon('package', 'w-4 h-4 text-zinc-900') +
      '<span>QUY ĐỊNH NHẬN RACE-KIT &amp; VẬT PHẨM ĐÍNH KÈM:</span>' +
      '</div>' +
      '<p class="text-[11px] text-zinc-600 leading-relaxed">' +
      'Toàn bộ vật phẩm thi đấu (BIB, áo đấu, chip timing), phụ kiện mua kèm (mũ nón, cốc lưu niệm, áo khoác...) và các dịch vụ bổ trợ (khách sạn, shuttle bus) đều được hệ thống gắn định danh trực tiếp vào từng gói BIB của Vận động viên ở Bước 3. VĐV hoặc người được ủy quyền sẽ nhận trọn bộ vật phẩm tại gian hàng Expo bằng mã QR Check-in chính thức.' +
      '</p>' +
      '</div>';

    var banner =
      '<div class="bg-white border-2 border-zinc-900 rounded p-4 mb-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-mono text-xs">' +
      '<div class="flex items-center gap-3">' +
      '<div class="w-10 h-10 rounded bg-zinc-900 text-white flex items-center justify-center font-bold text-sm shrink-0">VM</div>' +
      '<div>' +
      '<div class="font-bold text-zinc-950 text-sm">VnExpress Marathon Nha Trang 2026 • Ngày thi đấu: 12/12/2026</div>' +
      '<div class="text-zinc-600 text-[11px] mt-0.5">Vui lòng hoàn tất thanh toán các BIB đang giữ chỗ trước khi hết thời gian quy định để bảo đảm số BIB.</div>' +
      '</div>' +
      '</div>' +
      '<div class="flex items-center gap-2 shrink-0">' +
      '<button type="button" data-action="open-add-bib" class="px-3 py-1.5 bg-zinc-100 hover:bg-zinc-200 border border-zinc-300 rounded font-bold text-zinc-800 transition-colors cursor-pointer">+ Đăng ký thêm BIB khác</button>' +
      '</div>' +
      '</div>';

    $root.html(
      renderTopBar(totals) +
      '<div class="bg-zinc-100 pb-16">' +
      '<div class="w-full max-w-[1840px] mx-auto px-4 lg:px-8 xl:px-10 pt-6">' +
      banner +
      '<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">' +
      '<div class="lg:col-span-8 space-y-6">' +
      VM.components.cartRegisteredBibs.render(VM.state.registeredBibs) +
      VM.components.cartUnpaidBibs.render(VM.state.unpaidBibs) +
      rulesNotice +
      VM.components.cartItems.render(VM.state.cartItems) +
      '</div>' +
      '<div class="lg:col-span-4 lg:sticky lg:top-16">' +
      VM.components.cartSummary.render({
        unpaidBibs: VM.state.unpaidBibs,
        cartItems: VM.state.cartItems,
        voucherCode: pageState.voucherCode,
        discountAmount: pageState.discountAmount,
        appliedVoucher: pageState.appliedVoucher,
        paymentMethod: pageState.paymentMethod,
        isProcessingPayment: pageState.isProcessingPayment,
      }) +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  }

  function handleApplyVoucher() {
    var code = String($('#vm-voucher-input').val() || '').trim().toUpperCase();
    pageState.voucherCode = code;
    if (!code) return;

    var totals = getTotals();
    if (code === 'VM2026' || code === 'RUNNER10') {
      pageState.discountAmount = Math.round(totals.totalBeforeDiscount * 0.1);
      pageState.appliedVoucher = code + ' (-10%)';
      if (VM.components.toast) VM.components.toast.show('Đã áp dụng mã ưu đãi ' + pageState.appliedVoucher);
      renderPage();
    } else if (code === 'EARLYBIRD' || code === 'VM50K') {
      pageState.discountAmount = Math.min(50000, totals.totalBeforeDiscount);
      pageState.appliedVoucher = code + ' (-50.000 đ)';
      if (VM.components.toast) VM.components.toast.show('Đã áp dụng mã ưu đãi ' + pageState.appliedVoucher);
      renderPage();
    } else {
      if (VM.components.toast) {
        VM.components.toast.show('Mã ưu đãi không hợp lệ. Hãy thử: VM2026 hoặc EARLYBIRD');
      }
    }
  }

  function handleCheckout() {
    var totals = getTotals();
    if (!totals.hasItemsToPay || pageState.isProcessingPayment) return;

    var paidTotalSnapshot = totals.finalTotalToPay;
    pageState.isProcessingPayment = true;
    renderPage();

    var bibPromise =
      VM.state.unpaidBibs.length > 0
        ? VM.services.api.registrations.payBibs(
            VM.state.unpaidBibs.map(function (b) { return b.id; })
          )
        : Promise.resolve({ success: true });

    bibPromise
      .then(function () {
        return VM.services.api.cart.checkout({
          total: paidTotalSnapshot,
          paymentMethod: pageState.paymentMethod,
          itemsCount: VM.state.cartItems.length,
        });
      })
      .then(function (checkoutRes) {
        pageState.isProcessingPayment = false;
        pageState.voucherCode = '';
        pageState.discountAmount = 0;
        pageState.appliedVoucher = null;
        VM.store.syncCartFromStorage();
        VM.modals.cart.openPaymentSuccess({
          orderId: checkoutRes.data.orderId,
          total: paidTotalSnapshot,
        });
      })
      .catch(function () {
        pageState.isProcessingPayment = false;
        renderPage();
        if (VM.components.toast) {
          VM.components.toast.show('Đã xảy ra sự cố khi xử lý thanh toán. Vui lòng thử lại.');
        }
      });
  }

  function bindEvents() {
    var $root = $('#vm-cart-root');
    $root.off('.vmCart');

    $root.on('click.vmCart', '[data-action="open-add-bib"]', function () {
      var slug = VM.state.activeCity || 'nhatrang';
      window.location.href = VM.utils.url(slug + '/register');
    });

    $root.on('click.vmCart', '[data-action="view-qr-bib"]', function () {
      var id = String($(this).data('bib-id'));
      var bib = VM.state.registeredBibs.find(function (b) { return b.id === id; });
      if (bib) VM.modals.cart.openQrBib(bib);
    });

    $root.on('click.vmCart', '[data-action="remove-unpaid-bib"]', function () {
      var id = String($(this).data('bib-id'));
      VM.store.removeUnpaidBib(id);
    });

    $root.on('click.vmCart', '[data-action="remove-cart-item"]', function () {
      var id = String($(this).data('item-id'));
      VM.store.removeCartItem(id);
    });

    $root.on('click.vmCart', '[data-action="qty-cart-item"]', function () {
      var id = String($(this).data('item-id'));
      var delta = Number($(this).data('delta') || 0);
      VM.store.updateCartQuantity(id, delta);
    });

    $root.on('click.vmCart', '[data-action="set-pm"]', function () {
      pageState.paymentMethod = String($(this).data('pm'));
      renderPage();
    });

    $root.on('input.vmCart', '#vm-voucher-input', function () {
      pageState.voucherCode = String($(this).val() || '');
    });

    $root.on('submit.vmCart', '#vm-voucher-form', function (e) {
      e.preventDefault();
      handleApplyVoucher();
    });

    $root.on('click.vmCart', '[data-action="confirm-checkout"]', function () {
      handleCheckout();
    });
  }

  function applyWireframeGrid() {
    if (VM.state.wireframeGrid) {
      $('#vm-app-shell').addClass('wireframe-grid-overlay');
    } else {
      $('#vm-app-shell').removeClass('wireframe-grid-overlay');
    }
  }

  VM.pages.cart = {
    init: function () {
      VM.components.header.render('#vm-header-root', { isPageMode: true });
      VM.components.footer.mount('#vm-footer-root');
      applyWireframeGrid();
      renderPage();
      bindEvents();

      VM.services.api.auth.getCurrentUser().then(function (res) {
        if (res.success && res.data) {
          VM.store.setUser(res.data);
        }
      });

      VM.store.subscribe(function (topic) {
        if (topic === 'auth' || topic === 'phase') {
          VM.components.header.render('#vm-header-root', { isPageMode: true });
        } else if (topic === 'grid') {
          applyWireframeGrid();
        } else if (topic === 'cart') {
          VM.components.header.render('#vm-header-root', { isPageMode: true });
          if (VM.state.unpaidBibs.length === 0 && VM.state.cartItems.length === 0) {
            pageState.discountAmount = 0;
            pageState.appliedVoucher = null;
          }
          renderPage();
        }
      });
    },
  };

  $(function () {
    VM.pages.cart.init();
  });
})(window, jQuery);
