(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var fmt = VM.utils.formatVnd;
  var icon = VM.icons;

  var $modalRoot = null;
  var distance = '42KM';
  var category = 'individual';
  var nameVal = '';
  var phoneVal = '';
  var emailVal = '';
  var formError = '';
  var isSubmitting = false;
  var submitted = false;
  var registeredCode = '';

  var CATEGORIES = [
    { id: 'individual', label: 'Cá nhân' },
    { id: 'group', label: 'Nhóm (-25%)' },
    { id: 'kun', label: 'KUN Kid' },
    { id: 'fpt', label: 'FPT (-20%)' },
  ];

  var DISTANCES = ['42KM', '21KM', '10KM', '5KM'];

  function renderBrandMark() {
    if (VM.components && typeof VM.components.brandIcon === 'function') {
      return VM.components.brandIcon({ theme: 'light', className: 'h-6 w-auto shrink-0' });
    }
    return '';
  }

  function ensureRoot() {
    if (!$modalRoot || !$modalRoot.length) {
      $modalRoot = $('#vm-modal-register');
      if (!$modalRoot.length) {
        $modalRoot = $('<div id="vm-modal-register"></div>').appendTo('body');
      }
    }
    return $modalRoot;
  }

  function close() {
    submitted = false;
    formError = '';
    isSubmitting = false;
    if ($modalRoot) $modalRoot.empty();
  }

  function calcPrice() {
    var tiers = VM.data.PRICING_DATA || [];
    var tier =
      tiers.find(function (p) { return p.distance === distance; }) ||
      { distance: '42KM', price: '990.000', priceNum: 990000 };
    var raw = tier.priceNum || 990000;
    var discount = category === 'group' ? 25 : category === 'fpt' ? 20 : 0;
    return {
      discount: discount,
      finalPrice: Math.round(raw * (1 - discount / 100)),
    };
  }

  function getEditionCtx() {
    var ctx = VM.components.header && typeof VM.components.header.getViewContext === 'function'
      ? VM.components.header.getViewContext()
      : null;
    if (ctx && ctx.exists !== false) {
      return {
        cityId: ctx.cityId,
        cityName: ctx.cityName,
        year: ctx.year,
        isNtDemo: ctx.cityId === 'nhatrang' && Number(ctx.year) === 2026,
      };
    }
    return {
      cityId: VM.state.activeCity || 'nhatrang',
      cityName: 'NHA TRANG',
      year: 2026,
      isNtDemo: true,
    };
  }

  function render() {
    var $root = ensureRoot();
    var p = calcPrice();
    var ed = getEditionCtx();
    var edLabel = 'VnExpress Marathon ' + ed.cityName + ' ' + ed.year;

    var inputCls =
      'w-full pl-9 pr-3.5 py-2.5 bg-vm-surface border border-vm-line rounded-vm-md text-sm text-vm-ink placeholder:text-vm-ink-subtle focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 outline-none transition-colors';

    var body = submitted
      ? '<div class="p-6 sm:p-8 text-center space-y-4">' +
          '<div class="w-12 h-12 rounded-full bg-vm-success-bg text-vm-success flex items-center justify-center mx-auto">' +
            icon('check-circle', 'w-6 h-6') +
          '</div>' +
          '<div class="space-y-1.5">' +
            '<h4 class="text-lg font-sans font-bold text-vm-ink">Đăng ký giữ chỗ thành công</h4>' +
            '<p class="text-sm text-vm-ink-muted max-w-sm mx-auto leading-relaxed">Hệ thống đã ghi nhận phiếu đăng ký cự ly <strong class="font-semibold text-vm-ink">' +
              esc(distance) +
              '</strong> cho VĐV <strong class="font-semibold text-vm-ink">' +
              esc(nameVal) +
              '</strong>. BIB đang ở trạng thái giữ chỗ trong Giỏ hàng.</p>' +
          '</div>' +
          '<div class="p-3.5 bg-vm-subtle border border-dashed border-vm-line rounded-vm-md inline-flex flex-col items-center gap-0.5 min-w-[240px]">' +
            '<span class="text-[11px] text-vm-ink-subtle">Mã đăng ký tạm</span>' +
            '<span class="font-mono vm-tabular text-sm font-bold text-vm-ink">#' + esc(registeredCode) + '</span>' +
          '</div>' +
          '<div class="pt-2 flex items-center justify-center gap-2.5">' +
            '<a href="' + esc(VM.utils.url('cart')) + '" class="px-5 py-2.5 bg-vm-brand hover:bg-vm-brand-hover text-white text-xs font-semibold rounded-vm-md transition-colors whitespace-nowrap vm-focus">Mở giỏ hàng</a>' +
            '<button type="button" class="vm-reg-close px-5 py-2.5 bg-vm-surface border border-vm-line hover:bg-vm-subtle text-vm-ink text-xs font-semibold rounded-vm-md transition-colors cursor-pointer whitespace-nowrap vm-focus">Đóng</button>' +
          '</div>' +
        '</div>'
      : '<form id="vm-quick-reg-form" class="p-5 sm:p-6 space-y-5 font-sans">' +
          (!ed.isNtDemo
            ? '<div class="p-3 bg-vm-warning-bg text-vm-warning-text text-xs rounded-vm-md flex items-start gap-2">' +
                icon('info', 'w-4 h-4 shrink-0 mt-0.5') +
                '<span>Giá vé hiển thị là <strong>dữ liệu minh họa (tham khảo Nha Trang 2026)</strong>. Biểu giá chính thức của ' + esc(ed.cityName + ' ' + ed.year) + ' đang cập nhật.</span>' +
              '</div>'
            : '') +
          '<div>' +
            '<label class="block text-xs font-semibold text-vm-ink-secondary mb-2">Hình thức tham gia</label>' +
            '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2">' +
              CATEGORIES.map(function (cat) {
                var active = category === cat.id;
                return (
                  '<button type="button" data-reg-cat="' + cat.id + '" class="py-2 px-2 rounded-vm-md text-xs font-semibold transition-colors text-center cursor-pointer whitespace-nowrap vm-focus ' +
                    (active
                      ? 'bg-vm-brand-soft border border-vm-brand text-vm-brand'
                      : 'bg-vm-subtle border border-vm-line-subtle text-vm-ink-secondary hover:bg-vm-muted hover:text-vm-ink') +
                  '">' + cat.label + '</button>'
                );
              }).join('') +
            '</div>' +
          '</div>' +
          '<div>' +
            '<label class="block text-xs font-semibold text-vm-ink-secondary mb-2">Cự ly thi đấu</label>' +
            '<div class="grid grid-cols-4 gap-2">' +
              DISTANCES.map(function (dist) {
                var active = distance === dist;
                return (
                  '<button type="button" data-reg-dist="' + dist + '" class="py-2.5 rounded-vm-md font-display font-bold text-base tracking-tight transition-colors cursor-pointer vm-focus ' +
                    (active
                      ? 'bg-vm-brand-soft border border-vm-brand text-vm-brand'
                      : 'bg-vm-subtle border border-vm-line-subtle text-vm-ink hover:bg-vm-muted') +
                  '">' + dist + '</button>'
                );
              }).join('') +
            '</div>' +
          '</div>' +
          '<div class="space-y-3.5">' +
            '<div>' +
              '<label for="vm-qreg-name" class="block text-xs font-semibold text-vm-ink-secondary mb-1.5">Họ và tên vận động viên *</label>' +
              '<div class="relative">' +
                '<span class="text-vm-ink-subtle absolute left-3 top-3 pointer-events-none">' + icon('user', 'w-4 h-4') + '</span>' +
                '<input id="vm-qreg-name" type="text" required value="' + esc(nameVal) + '" placeholder="Nguyễn Văn A" class="' + inputCls + '" />' +
              '</div>' +
            '</div>' +
            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">' +
              '<div>' +
                '<label for="vm-qreg-phone" class="block text-xs font-semibold text-vm-ink-secondary mb-1.5">Số điện thoại *</label>' +
                '<div class="relative">' +
                  '<span class="text-vm-ink-subtle absolute left-3 top-3 pointer-events-none">' + icon('phone', 'w-4 h-4') + '</span>' +
                  '<input id="vm-qreg-phone" type="tel" required value="' + esc(phoneVal) + '" placeholder="0912 345 678" class="' + inputCls + '" />' +
                '</div>' +
              '</div>' +
              '<div>' +
                '<label for="vm-qreg-email" class="block text-xs font-semibold text-vm-ink-secondary mb-1.5">Email nhận vé *</label>' +
                '<div class="relative">' +
                  '<span class="text-vm-ink-subtle absolute left-3 top-3 pointer-events-none">' + icon('mail', 'w-4 h-4') + '</span>' +
                  '<input id="vm-qreg-email" type="email" required value="' + esc(emailVal) + '" placeholder="runner@email.com" class="' + inputCls + '" />' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          (formError
            ? '<div class="p-2.5 bg-vm-danger-bg border border-vm-danger-border text-vm-danger-text text-xs rounded-vm-md flex items-center gap-2">' +
                icon('alert-circle', 'w-4 h-4 shrink-0') +
                '<span>' + esc(formError) + '</span>' +
              '</div>'
            : '') +
          '<div class="p-4 bg-vm-subtle border border-vm-line-subtle rounded-vm-md flex items-center justify-between gap-3">' +
            '<div>' +
              '<span class="text-xs text-vm-ink-subtle block">Tạm tính thanh toán</span>' +
              '<span class="font-mono vm-tabular text-lg font-bold text-vm-ink">' + fmt(p.finalPrice) + ' <span class="text-xs font-sans font-medium text-vm-ink-muted">VNĐ</span></span>' +
            '</div>' +
            (p.discount > 0
              ? '<span class="px-2.5 py-1 bg-vm-success-bg text-vm-success-text rounded-vm-sm text-xs font-semibold whitespace-nowrap">Đã giảm ' + p.discount + '%</span>'
              : '<span class="text-xs text-vm-ink-subtle whitespace-nowrap">Giá hiện hành</span>') +
          '</div>' +
          '<div class="pt-1 flex items-center gap-2.5">' +
            '<button type="submit" ' + (isSubmitting ? 'disabled' : '') + ' class="flex-1 py-2.5 px-5 bg-vm-brand hover:bg-vm-brand-hover active:bg-vm-brand-active text-white font-sans font-semibold text-sm rounded-vm-md transition-colors cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60 vm-focus">' +
              (isSubmitting
                ? icon('loader-2', 'w-4 h-4 animate-spin') + '<span>Đang xử lý...</span>'
                : '<span>Tạo đăng ký giữ chỗ</span>') +
            '</button>' +
            '<button type="button" data-action="qreg-add-cart" class="px-4 py-2.5 bg-vm-surface border border-vm-line hover:bg-vm-subtle text-vm-ink rounded-vm-md text-sm font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 vm-focus" title="Thêm vào giỏ hàng">' +
              icon('shopping-bag', 'w-4 h-4') +
              '<span>Thêm giỏ</span>' +
            '</button>' +
          '</div>' +
        '</form>';

    $root.html(
      '<div class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/45 backdrop-blur-xs vm-reg-backdrop vm-fade-in">' +
        '<div class="bg-vm-surface border border-vm-line-subtle rounded-vm-lg max-w-lg w-full shadow-vm-raised relative overflow-hidden font-sans max-h-[92vh] flex flex-col" role="dialog" aria-modal="true">' +
          '<div class="bg-vm-surface border-b border-vm-line-subtle px-5 sm:px-6 py-4 flex items-center justify-between gap-3 shrink-0">' +
            '<div class="flex items-center gap-3 min-w-0">' +
              renderBrandMark() +
              '<div class="min-w-0">' +
                '<div class="text-[11px] font-semibold text-vm-brand truncate">Đăng ký nhanh trực tuyến</div>' +
                '<h3 class="text-base font-sans font-bold text-vm-ink leading-snug truncate">' + esc(edLabel) + (ed.isNtDemo ? '' : ' (Minh họa)') + '</h3>' +
              '</div>' +
            '</div>' +
            '<button type="button" class="vm-reg-close w-8 h-8 flex items-center justify-center bg-vm-subtle hover:bg-vm-muted text-vm-ink-muted hover:text-vm-ink rounded-vm-md transition-colors cursor-pointer shrink-0 vm-focus" aria-label="Đóng">' +
              icon('x', 'w-4 h-4') +
            '</button>' +
          '</div>' +
          '<div class="overflow-y-auto">' + body + '</div>' +
        '</div>' +
      '</div>'
    );

    $root.off('.vmQreg');
    $root.on('click.vmQreg', '.vm-reg-close', close);
    $root.on('click.vmQreg', '.vm-reg-backdrop', function (e) {
      if (e.target === this) close();
    });
    $root.on('input.vmQreg', '#vm-qreg-name', function () { nameVal = String($(this).val() || ''); });
    $root.on('input.vmQreg', '#vm-qreg-phone', function () { phoneVal = String($(this).val() || ''); });
    $root.on('input.vmQreg', '#vm-qreg-email', function () { emailVal = String($(this).val() || ''); });
    $root.on('click.vmQreg', '[data-reg-cat]', function () {
      category = String($(this).data('reg-cat'));
      render();
    });
    $root.on('click.vmQreg', '[data-reg-dist]', function () {
      distance = String($(this).data('reg-dist'));
      render();
    });
    $root.on('click.vmQreg', '[data-action="qreg-add-cart"]', function () {
      var cur = calcPrice();
      var item = {
        id: 'ticket_' + distance + '_' + Date.now(),
        type: 'ticket',
        title: 'Vé ' + edLabel + ' - ' + distance + (ed.isNtDemo ? '' : ' (Minh họa)'),
        subtitle:
          'Hạng: ' +
          (category === 'group' ? 'Nhóm CLB (-25%)' : category === 'fpt' ? 'FPT (-20%)' : 'Cá nhân Early Bird'),
        distance: distance,
        category: category,
        price: cur.finalPrice,
        quantity: 1,
        runnerName: nameVal || 'Vận động viên',
        shirtSize: 'L',
      };
      VM.services.api.cart.addItem(item).then(function () {
        VM.store.addToCart(item);
        close();
      });
    });
    $root.on('submit.vmQreg', '#vm-quick-reg-form', function (e) {
      e.preventDefault();
      var n = String($('#vm-qreg-name').val() || '').trim();
      var ph = String($('#vm-qreg-phone').val() || '').trim();
      var em = String($('#vm-qreg-email').val() || '').trim();
      nameVal = n;
      phoneVal = ph;
      emailVal = em;
      if (!n) {
        formError = 'Vui lòng nhập họ và tên vận động viên';
        render();
        return;
      }
      if (!ph) {
        formError = 'Vui lòng nhập số điện thoại';
        render();
        return;
      }
      formError = '';
      isSubmitting = true;
      render();
      var cur = calcPrice();
      VM.services.api.registrations
        .createUnpaidBib({
          runnerName: n,
          distance: distance,
          category: category,
          price: cur.finalPrice,
          shirtSize: 'L',
        })
        .then(function (res) {
          isSubmitting = false;
          if (res.success && res.data) {
            VM.state.unpaidBibs = [res.data].concat(VM.state.unpaidBibs);
            VM.store.emit('cart');
            registeredCode = 'VM-' + String(ed.cityId).toUpperCase() + '-' + ed.year + '-' + Math.floor(100000 + Math.random() * 900000);
            submitted = true;
            render();
          }
        })
        .catch(function () {
          isSubmitting = false;
          formError = 'Đã có lỗi xảy ra khi tạo đăng ký. Vui lòng thử lại.';
          render();
        });
    });
  }

  VM.modals.register = {
    open: function (dist, cat) {
      distance = dist || '42KM';
      category = cat || 'individual';
      submitted = false;
      formError = '';
      render();
    },
    close: close,
  };
})(window, jQuery);
