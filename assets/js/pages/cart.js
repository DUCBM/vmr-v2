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
    activeTab: 'unpaid',
    expandedUnpaid: {},
    regSearch: '',
    regDistance: 'all',
    regShowAll: false,
    unpaidSearch: '',
    unpaidDistance: 'all',
    unpaidShowAll: false,
  };

  function getTotals() {
    return VM.components.cartSummary.computeTotals(
      VM.state.unpaidBibs,
      VM.state.cartItems,
      pageState.discountAmount
    );
  }

  function getRegOpts() {
    return {
      search: pageState.regSearch,
      distance: pageState.regDistance,
      showAll: pageState.regShowAll,
      limit: 5,
    };
  }

  function getUnpaidOpts() {
    return {
      search: pageState.unpaidSearch,
      distance: pageState.unpaidDistance,
      showAll: pageState.unpaidShowAll,
      expandedMap: pageState.expandedUnpaid,
      limit: 8,
    };
  }

  function renderTopBar() {
    var regCount = (VM.state.registeredBibs || []).length;
    var unpaidCount = (VM.state.unpaidBibs || []).length;
    return (
      '<div class="bg-vm-surface/95 backdrop-blur-md border-b border-vm-line-subtle sticky top-0 z-40">' +
      '<div class="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">' +
      '<div class="flex items-center gap-3 min-w-0">' +
      '<a href="' + esc(VM.utils.url('')) + '" class="inline-flex items-center gap-1.5 px-3 py-1.5 bg-vm-surface border border-vm-line-subtle hover:border-vm-line hover:bg-vm-subtle rounded-vm-md text-xs font-sans font-semibold transition-colors cursor-pointer text-vm-ink-secondary hover:text-vm-ink shrink-0 whitespace-nowrap">' +
      icon('arrow-left', 'w-3.5 h-3.5') +
      '<span>Quay lại giải đấu</span>' +
      '</a>' +
      '<div class="h-4 w-px bg-vm-line-subtle hidden sm:block"></div>' +
      '<div class="font-sans text-sm font-bold text-vm-ink truncate">Giỏ hàng &amp; Quản lý vé</div>' +
      '</div>' +
      '<div class="hidden sm:flex items-center gap-4 text-xs font-sans text-vm-ink-muted shrink-0">' +
      '<button type="button" data-action="switch-tab" data-tab="unpaid" class="whitespace-nowrap hover:text-vm-ink transition-colors cursor-pointer"><strong class="font-mono vm-tabular text-vm-warning-text">' + unpaidCount + '</strong> chờ thanh toán</button>' +
      '<button type="button" data-action="switch-tab" data-tab="registered" class="whitespace-nowrap hover:text-vm-ink transition-colors cursor-pointer"><strong class="font-mono vm-tabular text-vm-ink">' + regCount + '</strong> đã xác nhận</button>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  }

  function renderTabsBar() {
    var unpaidCount = (VM.state.unpaidBibs || []).length;
    var itemsCount = (VM.state.cartItems || []).length;
    var regCount = (VM.state.registeredBibs || []).length;
    var isUnpaid = pageState.activeTab !== 'registered';

    return (
      '<div class="bg-vm-muted p-1 rounded-vm-md grid grid-cols-2 gap-1" role="tablist" aria-label="Phân loại BIB trong giỏ hàng">' +
        '<button type="button" role="tab" aria-selected="' + (isUnpaid ? 'true' : 'false') + '" data-action="switch-tab" data-tab="unpaid" class="py-2.5 px-3 rounded-vm-sm text-xs sm:text-sm font-sans font-semibold transition-colors cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap ' +
          (isUnpaid ? 'bg-vm-surface text-vm-ink shadow-vm-raised' : 'text-vm-ink-muted hover:text-vm-ink') +
        '">' +
          '<span class="w-2 h-2 rounded-full bg-vm-warning shrink-0"></span>' +
          '<span>Chờ thanh toán</span>' +
          '<span class="font-mono vm-tabular text-xs ' + (isUnpaid ? 'text-vm-warning-text' : 'text-vm-ink-subtle') + '">(' + unpaidCount + (itemsCount > 0 ? ' + ' + itemsCount : '') + ')</span>' +
        '</button>' +
        '<button type="button" role="tab" aria-selected="' + (!isUnpaid ? 'true' : 'false') + '" data-action="switch-tab" data-tab="registered" class="py-2.5 px-3 rounded-vm-sm text-xs sm:text-sm font-sans font-semibold transition-colors cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap ' +
          (!isUnpaid ? 'bg-vm-surface text-vm-ink shadow-vm-raised' : 'text-vm-ink-muted hover:text-vm-ink') +
        '">' +
          '<span class="w-2 h-2 rounded-full bg-vm-success shrink-0"></span>' +
          '<span>Đã đăng ký</span>' +
          '<span class="font-mono vm-tabular text-xs ' + (!isUnpaid ? 'text-vm-success-text' : 'text-vm-ink-subtle') + '">(' + regCount + ')</span>' +
        '</button>' +
      '</div>'
    );
  }

  function renderPage() {
    var $root = $('#vm-cart-root');
    if (!$root.length) return;

    var brandMark =
      VM.components && typeof VM.components.brandIcon === 'function'
        ? VM.components.brandIcon({ theme: 'light', className: 'h-8 w-auto shrink-0' })
        : '<span class="font-display font-extrabold text-lg text-vm-brand shrink-0">VM</span>';

    var rulesNotice =
      '<div class="p-5 sm:p-6 bg-vm-subtle border border-vm-line-subtle rounded-vm-lg space-y-2">' +
      '<div class="flex items-center gap-2.5">' +
      '<span class="text-vm-info-text shrink-0">' + icon('info', 'w-4 h-4') + '</span>' +
      '<div class="font-sans font-bold text-sm text-vm-ink">Quy định nhận Race-kit &amp; vật phẩm đính kèm</div>' +
      '</div>' +
      '<p class="font-sans text-xs sm:text-[13px] text-vm-ink-muted leading-relaxed">' +
      'Toàn bộ vật phẩm thi đấu (BIB, áo đấu, chip timing), phụ kiện mua kèm (mũ nón, cốc lưu niệm, áo khoác...) và các dịch vụ bổ trợ (khách sạn, shuttle bus) đều được hệ thống gắn định danh trực tiếp vào từng gói BIB của Vận động viên ở Bước 3. VĐV hoặc người được ủy quyền sẽ nhận trọn bộ vật phẩm tại gian hàng Expo bằng mã QR Check-in chính thức.' +
      '</p>' +
      '</div>';

    var banner =
      '<div class="bg-vm-surface border border-vm-line-subtle border-t-2 border-t-vm-brand rounded-vm-lg p-5 sm:p-6 mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">' +
      '<div class="flex items-start sm:items-center gap-4 min-w-0">' +
      '<div class="w-11 h-11 rounded-vm-md bg-vm-subtle border border-vm-line-subtle flex items-center justify-center shrink-0">' +
      brandMark +
      '</div>' +
      '<div class="min-w-0 space-y-1">' +
      '<div class="font-display font-extrabold text-vm-ink text-xl sm:text-2xl uppercase tracking-tight leading-tight">VnExpress Marathon Nha Trang 2026</div>' +
      '<div class="font-sans text-xs sm:text-sm text-vm-ink-muted flex flex-wrap items-center gap-x-4 gap-y-1">' +
      '<span class="whitespace-nowrap">Ngày thi đấu: <strong class="text-vm-ink font-mono vm-tabular font-semibold">23/08/2026</strong></span>' +
      '<span>Hoàn tất thanh toán trước khi hết thời gian giữ chỗ để bảo đảm số BIB.</span>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '<div class="flex items-center gap-2 shrink-0 w-full md:w-auto">' +
      '<button type="button" data-action="open-add-bib" class="w-full md:w-auto px-4 py-2.5 bg-vm-surface hover:bg-vm-subtle border border-vm-line hover:border-vm-ink-subtle rounded-vm-md font-sans text-xs sm:text-sm font-semibold text-vm-ink transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 whitespace-nowrap">' +
      icon('plus', 'w-4 h-4 text-vm-brand') +
      '<span>Đăng ký thêm BIB khác</span>' +
      '</button>' +
      '</div>' +
      '</div>';

    var tabContent =
      pageState.activeTab === 'registered'
        ? VM.components.cartRegisteredBibs.render(VM.state.registeredBibs, getRegOpts()) +
          rulesNotice
        : VM.components.cartUnpaidBibs.render(VM.state.unpaidBibs, getUnpaidOpts()) +
          VM.components.cartItems.render(VM.state.cartItems) +
          rulesNotice;

    $root.html(
      renderTopBar() +
      '<div class="bg-vm-canvas pb-16 min-h-[70vh]">' +
      '<div class="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">' +
      banner +
      '<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">' +
      '<div class="lg:col-span-8 space-y-5">' +
      renderTabsBar() +
      tabContent +
      '</div>' +
      '<div class="lg:col-span-4 lg:sticky lg:top-20">' +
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
        pageState.expandedUnpaid = {};
        VM.store.syncCartFromStorage();
        if (VM.state.unpaidBibs.length === 0 && VM.state.cartItems.length === 0) {
          pageState.activeTab = 'registered';
          renderPage();
        }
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

    $root.on('click.vmCart', '[data-action="switch-tab"]', function () {
      var tab = String($(this).data('tab') || 'unpaid');
      if (tab !== 'registered') tab = 'unpaid';
      pageState.activeTab = tab;
      renderPage();
    });

    $root.on('input.vmCart', '#vm-cart-reg-search', function () {
      pageState.regSearch = String($(this).val() || '');
      $root.find('[data-slot="reg-list"]').html(
        VM.components.cartRegisteredBibs.renderList(VM.state.registeredBibs, getRegOpts())
      );
    });

    $root.on('click.vmCart', '[data-action="filter-reg-dist"]', function () {
      pageState.regDistance = String($(this).data('dist') || 'all');
      renderPage();
    });

    $root.on('click.vmCart', '[data-action="toggle-reg-all"]', function () {
      pageState.regShowAll = !pageState.regShowAll;
      renderPage();
    });

    $root.on('click.vmCart', '[data-action="clear-reg-filter"]', function () {
      pageState.regSearch = '';
      pageState.regDistance = 'all';
      renderPage();
    });

    $root.on('input.vmCart', '#vm-cart-unpaid-search', function () {
      pageState.unpaidSearch = String($(this).val() || '');
      $root.find('[data-slot="unpaid-list"]').html(
        VM.components.cartUnpaidBibs.renderList(VM.state.unpaidBibs, getUnpaidOpts())
      );
    });

    $root.on('click.vmCart', '[data-action="filter-unpaid-dist"]', function () {
      pageState.unpaidDistance = String($(this).data('dist') || 'all');
      renderPage();
    });

    $root.on('click.vmCart', '[data-action="toggle-unpaid-all"]', function () {
      pageState.unpaidShowAll = !pageState.unpaidShowAll;
      renderPage();
    });

    $root.on('click.vmCart', '[data-action="clear-unpaid-filter"]', function () {
      pageState.unpaidSearch = '';
      pageState.unpaidDistance = 'all';
      renderPage();
    });

    $root.on('click.vmCart', '[data-action="toggle-unpaid-detail"]', function () {
      var id = String($(this).data('bib-id'));
      var listLen = (VM.state.unpaidBibs || []).length;
      var current =
        typeof pageState.expandedUnpaid[id] === 'boolean'
          ? pageState.expandedUnpaid[id]
          : listLen === 1;
      pageState.expandedUnpaid[id] = !current;
      $root.find('[data-slot="unpaid-list"]').html(
        VM.components.cartUnpaidBibs.renderList(VM.state.unpaidBibs, getUnpaidOpts())
      );
    });

    $root.on('click.vmCart', '[data-action="open-add-bib"]', function () {
      var bib = VM.state.unpaidBibs.concat(VM.state.registeredBibs).find(function (b) {
        return VM.data.EDITIONS.some(function (ed) { return ed.id === b.cityId && ed.year === b.editionYear; });
      });
      var city = VM.data.EDITIONS.find(function (ed) {
        return bib ? ed.id === bib.cityId && ed.year === bib.editionYear : ed.id === VM.state.activeCity && ed.primary;
      });
      window.location.href = VM.utils.editionUrl(city.id, city.year, true);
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
