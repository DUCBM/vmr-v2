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

  function render() {
    var $root = ensureRoot();
    var p = calcPrice();

    var body = submitted
      ? '<div class="py-8 text-center space-y-3">' +
        '<div class="w-12 h-12 rounded-full border-2 border-zinc-900 bg-zinc-100 flex items-center justify-center mx-auto">' +
        icon('check', 'w-6 h-6 text-zinc-900') +
        '</div>' +
        '<h4 class="text-base font-bold text-zinc-900 uppercase font-mono">ĐĂNG KÝ THÀNH CÔNG!</h4>' +
        '<p class="text-xs text-zinc-600 max-w-xs mx-auto">Hệ thống đã ghi nhận phiếu đăng ký cự ly <strong>' +
        esc(distance) +
        '</strong> cho VĐV <strong>' +
        esc(nameVal) +
        '</strong>. BIB đang ở trạng thái giữ chỗ trong Giỏ hàng.</p>' +
        '<div class="p-3 bg-zinc-100 border border-dashed border-zinc-400 rounded text-xs font-mono text-zinc-700">MÃ ĐĂNG KÝ: #' +
        esc(registeredCode) +
        '</div>' +
        '<div class="flex items-center justify-center gap-2 pt-2">' +
        '<button type="button" class="vm-reg-close px-6 py-2 bg-zinc-900 hover:bg-black text-white text-xs font-bold uppercase tracking-wider rounded transition-colors cursor-pointer font-mono">Xong</button>' +
        '</div></div>'
      : '<form id="vm-quick-reg-form" class="space-y-4 text-xs">' +
        '<div>' +
        '<label class="block text-zinc-700 font-semibold mb-1.5 uppercase font-mono text-[11px]">Hình thức tham gia:</label>' +
        '<div class="grid grid-cols-4 gap-1.5">' +
        CATEGORIES.map(function (cat) {
          var active = category === cat.id;
          return (
            '<button type="button" data-reg-cat="' + cat.id + '" class="py-1.5 px-1 border rounded text-[11px] font-mono transition-colors text-center cursor-pointer ' +
            (active
              ? 'bg-zinc-900 text-white border-zinc-900 font-bold'
              : 'bg-zinc-50 border-zinc-300 text-zinc-700 hover:bg-zinc-100') +
            '">' + cat.label + '</button>'
          );
        }).join('') +
        '</div></div>' +
        '<div>' +
        '<label class="block text-zinc-700 font-semibold mb-1.5 uppercase font-mono text-[11px]">Cự ly thi đấu:</label>' +
        '<div class="grid grid-cols-4 gap-2">' +
        DISTANCES.map(function (dist) {
          var active = distance === dist;
          return (
            '<button type="button" data-reg-dist="' + dist + '" class="py-2 border rounded font-mono text-xs transition-colors cursor-pointer ' +
            (active
              ? 'bg-zinc-900 text-white border-zinc-900 font-bold'
              : 'bg-zinc-50 border-zinc-300 text-zinc-700 hover:bg-zinc-100') +
            '">' + dist + '</button>'
          );
        }).join('') +
        '</div></div>' +
        '<div class="space-y-3">' +
        '<div>' +
        '<label class="block text-zinc-700 font-medium mb-1">Họ và tên VĐV *</label>' +
        '<div class="relative">' +
        '<span class="text-zinc-400 absolute left-3 top-2.5 pointer-events-none">' + icon('user', 'w-4 h-4') + '</span>' +
        '<input id="vm-qreg-name" type="text" required value="' + esc(nameVal) + '" placeholder="NGUYỄN VĂN A" class="w-full pl-9 pr-3 py-2 border border-zinc-300 rounded font-mono text-xs uppercase focus:border-zinc-900 outline-none" />' +
        '</div></div>' +
        '<div class="grid grid-cols-2 gap-3">' +
        '<div>' +
        '<label class="block text-zinc-700 font-medium mb-1">Số điện thoại *</label>' +
        '<div class="relative">' +
        '<span class="text-zinc-400 absolute left-3 top-2.5 pointer-events-none">' + icon('phone', 'w-4 h-4') + '</span>' +
        '<input id="vm-qreg-phone" type="tel" required value="' + esc(phoneVal) + '" placeholder="0912 345 678" class="w-full pl-9 pr-3 py-2 border border-zinc-300 rounded font-mono text-xs focus:border-zinc-900 outline-none" />' +
        '</div></div>' +
        '<div>' +
        '<label class="block text-zinc-700 font-medium mb-1">Email nhận vé *</label>' +
        '<div class="relative">' +
        '<span class="text-zinc-400 absolute left-3 top-2.5 pointer-events-none">' + icon('mail', 'w-4 h-4') + '</span>' +
        '<input id="vm-qreg-email" type="email" required value="' + esc(emailVal) + '" placeholder="runner@email.com" class="w-full pl-9 pr-3 py-2 border border-zinc-300 rounded font-mono text-xs focus:border-zinc-900 outline-none" />' +
        '</div></div></div></div>' +
        (formError
          ? '<div class="p-2 bg-red-50 border border-red-200 text-red-700 text-xs rounded font-mono">' + esc(formError) + '</div>'
          : '') +
        '<div class="p-3 bg-zinc-100 border border-zinc-200 rounded flex items-center justify-between font-mono">' +
        '<div>' +
        '<span class="text-[10px] text-zinc-500 uppercase block">Giá thanh toán:</span>' +
        '<span class="text-base font-bold text-zinc-900">' + fmt(p.finalPrice) + ' VNĐ</span>' +
        '</div>' +
        (p.discount > 0
          ? '<span class="text-[11px] bg-zinc-900 text-white px-2 py-0.5 rounded font-bold">ĐÃ GIẢM ' + p.discount + '%</span>'
          : '') +
        '</div>' +
        '<div class="pt-2 flex items-center gap-2">' +
        '<button type="submit" ' + (isSubmitting ? 'disabled' : '') + ' class="flex-1 py-2.5 bg-zinc-900 hover:bg-black text-white font-mono font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-70">' +
        (isSubmitting
          ? icon('loader-2', 'w-3.5 h-3.5 animate-spin') + '<span>Đang xử lý...</span>'
          : '<span>Tạo đăng ký giữ chỗ</span>') +
        '</button>' +
        '<button type="button" data-action="qreg-add-cart" class="px-4 py-2.5 border border-zinc-300 hover:border-zinc-800 bg-white hover:bg-zinc-50 text-zinc-800 rounded font-mono text-xs font-bold uppercase transition-colors cursor-pointer flex items-center gap-1.5" title="Thêm vào giỏ hàng">' +
        icon('shopping-bag', 'w-3.5 h-3.5') +
        '<span>Giỏ</span></button>' +
        '</div></form>';

    $root.html(
      '<div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs vm-reg-backdrop vm-fade-in">' +
      '<div class="bg-white border-2 border-zinc-800 rounded max-w-lg w-full p-6 shadow-2xl relative overflow-hidden font-sans">' +
      '<div class="flex items-center justify-between border-b border-zinc-300 pb-3 mb-4">' +
      '<div>' +
      '<span class="text-[10px] font-mono uppercase tracking-widest text-zinc-500">ĐĂNG KÝ THI ĐẤU TRỰC TUYẾN</span>' +
      '<h3 class="text-lg font-black uppercase tracking-tight text-zinc-900 font-mono">VNEXPRESS MARATHON NHA TRANG 2026</h3>' +
      '</div>' +
      '<button type="button" class="vm-reg-close p-1 border border-zinc-300 hover:border-zinc-800 text-zinc-500 hover:text-black rounded transition-colors cursor-pointer">' +
      icon('x', 'w-5 h-5') +
      '</button></div>' +
      body +
      '</div></div>'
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
        title: 'Vé VnExpress Marathon Nha Trang 2026 - ' + distance,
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
            registeredCode = 'VMNT-2026-' + Math.floor(100000 + Math.random() * 900000);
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
