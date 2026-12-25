(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;

  var $modalRoot = null;
  var activeTab = 'login';
  var selectedAvatar =
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80';
  var authError = '';
  var regSuccess = false;
  var isSubmitting = false;

  function ensureRoot() {
    if (!$modalRoot || !$modalRoot.length) {
      $modalRoot = $('#vm-modal-auth');
      if (!$modalRoot.length) {
        $modalRoot = $('<div id="vm-modal-auth"></div>').appendTo('body');
      }
    }
    return $modalRoot;
  }

  function close() {
    authError = '';
    regSuccess = false;
    isSubmitting = false;
    if ($modalRoot) $modalRoot.empty();
  }

  function renderProfileView(user) {
    var avatarInner = user.avatar
      ? '<img src="' + esc(user.avatar) + '" alt="' + esc(user.name) + '" class="w-full h-full object-cover" />'
      : esc(String(user.name || 'VM').slice(0, 2).toUpperCase());

    return (
      '<div class="p-5 overflow-y-auto space-y-4">' +
      '<div class="border border-zinc-300 bg-zinc-50 rounded p-4 relative">' +
      '<div class="flex items-start justify-between gap-2">' +
      '<div class="flex items-center gap-3 min-w-0">' +
      '<div class="relative shrink-0">' +
      '<div class="w-14 h-14 rounded-full bg-zinc-900 text-white font-mono font-black text-base flex items-center justify-center border-2 border-zinc-700 overflow-hidden shadow-xs">' +
      avatarInner +
      '</div>' +
      '<span class="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white"></span>' +
      '</div>' +
      '<div class="min-w-0">' +
      '<h3 class="font-mono font-bold text-sm text-zinc-900 leading-tight truncate">' + esc(user.name) + '</h3>' +
      '<div class="text-xs text-zinc-600 flex items-center gap-2 mt-0.5 flex-wrap">' +
      '<span>' + esc(user.email) + '</span><span>•</span><span>' + esc(user.phone) + '</span>' +
      '</div>' +
      (user.club
        ? '<div class="text-[11px] font-mono text-zinc-500 mt-0.5">CLB: <strong>' + esc(user.club) + '</strong></div>'
        : '') +
      '</div></div>' +
      '<span class="px-2 py-0.5 bg-zinc-900 text-white font-mono text-[10px] font-bold uppercase rounded shrink-0">Hạng ' +
      esc(user.tier || 'Standard') +
      '</span></div>' +
      '<div class="mt-4 pt-3 border-t border-zinc-200 grid grid-cols-2 gap-2 text-xs font-mono">' +
      '<div class="bg-white border border-zinc-200 p-2 rounded">' +
      '<span class="text-[10px] text-zinc-500 uppercase block">Số BIB chính thức</span>' +
      '<strong class="text-base text-zinc-900">' + (user.bibNumber ? '#' + esc(user.bibNumber) : 'Đang xếp BIB') + '</strong>' +
      '</div>' +
      '<div class="bg-white border border-zinc-200 p-2 rounded">' +
      '<span class="text-[10px] text-zinc-500 uppercase block">Cự ly đăng ký</span>' +
      '<strong class="text-base text-zinc-900">' + esc(user.distance || '42KM Full') + '</strong>' +
      '</div></div>' +
      '<div class="mt-3 p-3 bg-white border border-dashed border-zinc-400 rounded flex items-center justify-between gap-3">' +
      '<div class="space-y-0.5">' +
      '<div class="text-[11px] font-mono font-bold text-zinc-900 flex items-center gap-1.5">' +
      icon('qr-code', 'w-3.5 h-3.5 text-zinc-700') +
      'MÃ CHECK-IN NHẬN RACEKIT</div>' +
      '<div class="text-[10px] font-mono text-zinc-500">' + esc(user.qrCode || 'VMNT-2026-' + user.id) + '</div>' +
      '</div>' +
      '<span class="px-2 py-1 bg-emerald-100 text-emerald-800 border border-emerald-300 rounded font-mono text-[10px] font-bold">HỢP LỆ</span>' +
      '</div></div>' +
      '<div class="grid grid-cols-3 gap-2 text-center text-xs font-mono">' +
      '<div class="p-2 border border-zinc-200 rounded bg-zinc-50">' +
      '<div class="text-lg font-black text-zinc-900">' + esc(user.completedRaces || 4) + '</div>' +
      '<div class="text-[10px] text-zinc-500">Giải đã chạy</div></div>' +
      '<div class="p-2 border border-zinc-200 rounded bg-zinc-50">' +
      '<div class="text-lg font-black text-zinc-900">3h42m</div>' +
      '<div class="text-[10px] text-zinc-500">PR 42KM</div></div>' +
      '<div class="p-2 border border-zinc-200 rounded bg-zinc-50">' +
      '<div class="text-lg font-black text-zinc-900">1.840</div>' +
      '<div class="text-[10px] text-zinc-500">Điểm VM Point</div></div>' +
      '</div>' +
      '<div class="pt-2 flex items-center justify-between gap-2 border-t border-zinc-200">' +
      '<button type="button" id="vm-auth-logout" class="px-4 py-2 border border-red-300 text-red-700 hover:bg-red-50 text-xs font-mono font-bold rounded flex items-center gap-1.5 transition-colors cursor-pointer">' +
      icon('log-out', 'w-3.5 h-3.5') +
      'Đăng xuất</button>' +
      '<button type="button" class="vm-auth-close px-5 py-2 bg-zinc-900 hover:bg-black text-white text-xs font-mono font-bold uppercase rounded transition-colors cursor-pointer">Hoàn tất</button>' +
      '</div></div>'
    );
  }

  function renderAuthForm() {
    var avatars = VM.data.AVATAR_OPTIONS || [];
    var demoProfiles = (VM.data.MOCK_USER_PROFILES || []).slice(0, 3);

    var errorBox = authError
      ? '<div class="p-2 bg-red-50 border border-red-200 text-red-700 rounded text-[11px] font-mono">' + esc(authError) + '</div>'
      : '';

    var body =
      activeTab === 'login'
        ? '<div class="space-y-4">' +
          '<form id="vm-auth-login-form" class="space-y-3">' +
          '<div>' +
          '<label class="block text-xs font-mono font-bold text-zinc-700 mb-1">EMAIL / SỐ ĐIỆN THOẠI / SỐ BIB</label>' +
          '<div class="relative">' +
          '<input id="vm-login-id" type="text" required placeholder="VD: 0987654321 hoặc long.nguyen@runner.vn" class="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded text-xs font-mono focus:outline-none focus:border-zinc-900 focus:bg-white" />' +
          '<span class="text-zinc-400 absolute right-3 top-2.5 pointer-events-none">' + icon('user', 'w-3.5 h-3.5') + '</span>' +
          '</div></div>' +
          '<div>' +
          '<div class="flex items-center justify-between mb-1">' +
          '<label class="text-xs font-mono font-bold text-zinc-700">MẬT KHẨU</label>' +
          '<button type="button" data-action="forgot-pw" class="text-[11px] font-mono text-zinc-500 hover:underline cursor-pointer">Quên mật khẩu?</button>' +
          '</div>' +
          '<div class="relative">' +
          '<input id="vm-login-pw" type="password" required placeholder="••••••••" class="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded text-xs font-mono focus:outline-none focus:border-zinc-900 focus:bg-white" />' +
          '<span class="text-zinc-400 absolute right-3 top-2.5 pointer-events-none">' + icon('lock', 'w-3.5 h-3.5') + '</span>' +
          '</div></div>' +
          errorBox +
          '<button type="submit" ' + (isSubmitting ? 'disabled' : '') + ' class="w-full py-2.5 bg-zinc-900 hover:bg-black text-white font-mono font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer disabled:opacity-70">' +
          (isSubmitting ? 'Đang đăng nhập...' : 'Đăng nhập tài khoản VĐV') +
          '</button></form>' +
          '<div class="pt-3 border-t border-zinc-200">' +
          '<div class="flex items-center justify-between mb-2">' +
          '<span class="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-wider">HOẶC CHỌN NHANH TÀI KHOẢN MẪU (1-CLICK TEST):</span>' +
          icon('sparkles', 'w-3 h-3 text-amber-500') +
          '</div>' +
          '<div class="space-y-1.5">' +
          demoProfiles
            .map(function (p) {
              return (
                '<button type="button" data-email="' + esc(p.email) + '" class="vm-auth-demo w-full text-left p-2 border border-zinc-200 hover:border-zinc-800 bg-zinc-50 hover:bg-zinc-100 rounded text-xs font-mono transition-colors flex items-center justify-between cursor-pointer group">' +
                '<div class="flex items-center gap-2.5 truncate">' +
                '<div class="relative shrink-0">' +
                '<div class="w-7 h-7 rounded-full bg-zinc-800 text-white flex items-center justify-center overflow-hidden border border-zinc-400">' +
                (p.avatar
                  ? '<img src="' + esc(p.avatar) + '" alt="' + esc(p.name) + '" class="w-full h-full object-cover" />'
                  : '<span class="text-[10px] font-bold">' + esc(p.name.charAt(0)) + '</span>') +
                '</div>' +
                '<span class="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 border border-white"></span>' +
                '</div>' +
                '<div class="truncate">' +
                '<span class="font-bold text-zinc-900 group-hover:text-black">' + esc(p.name) + '</span>' +
                '<span class="text-zinc-500 text-[11px] ml-2">(BIB #' + esc(p.bibNumber) + ' • ' + esc(p.distance) + ')</span>' +
                '</div></div>' +
                '<span class="text-[10px] px-2 py-0.5 bg-zinc-900 text-white rounded uppercase font-bold shrink-0">Vào ngay →</span>' +
                '</button>'
              );
            })
            .join('') +
          '</div></div></div>'
        : regSuccess
        ? '<div class="p-4 bg-emerald-50 border border-emerald-300 rounded text-center space-y-1">' +
          icon('check-circle', 'w-6 h-6 text-emerald-600 mx-auto') +
          '<div class="font-mono font-bold text-xs text-emerald-800 uppercase">ĐĂNG KÝ THÀNH CÔNG!</div>' +
          '<div class="text-[11px] text-emerald-700">Hệ thống đang đồng bộ hồ sơ VĐV...</div></div>'
        : '<form id="vm-auth-reg-form" class="space-y-3">' +
          '<div>' +
          '<label class="block text-[11px] font-mono font-bold text-zinc-700 mb-1.5 uppercase">CHỌN ẢNH ĐẠI DIỆN VẬN ĐỘNG VIÊN</label>' +
          '<div class="flex items-center gap-3">' +
          avatars
            .map(function (url, idx) {
              var active = selectedAvatar === url;
              return (
                '<button type="button" data-avatar-url="' + esc(url) + '" class="vm-auth-avatar relative p-0.5 rounded-full cursor-pointer transition-all ' +
                (active ? 'ring-2 ring-zinc-950 scale-105' : 'opacity-60 hover:opacity-100') +
                '">' +
                '<img src="' + esc(url) + '" alt="Avatar ' + (idx + 1) + '" class="w-10 h-10 rounded-full object-cover border border-zinc-300" />' +
                (active ? '<span class="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white"></span>' : '') +
                '</button>'
              );
            })
            .join('') +
          '</div></div>' +
          '<div>' +
          '<label class="block text-xs font-mono font-bold text-zinc-700 mb-1">HỌ VÀ TÊN VẬN ĐỘNG VIÊN *</label>' +
          '<input id="vm-reg-name" type="text" required placeholder="VD: Nguyễn Văn An" class="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded text-xs font-mono focus:outline-none focus:border-zinc-900 focus:bg-white" />' +
          '</div>' +
          '<div class="grid grid-cols-2 gap-2">' +
          '<div>' +
          '<label class="block text-xs font-mono font-bold text-zinc-700 mb-1">EMAIL *</label>' +
          '<input id="vm-reg-email" type="email" required placeholder="runner@gmail.com" class="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded text-xs font-mono focus:outline-none focus:border-zinc-900 focus:bg-white" />' +
          '</div>' +
          '<div>' +
          '<label class="block text-xs font-mono font-bold text-zinc-700 mb-1">SỐ ĐIỆN THOẠI *</label>' +
          '<input id="vm-reg-phone" type="tel" required placeholder="0912.345.678" class="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded text-xs font-mono focus:outline-none focus:border-zinc-900 focus:bg-white" />' +
          '</div></div>' +
          '<div class="grid grid-cols-2 gap-2">' +
          '<div>' +
          '<label class="block text-xs font-mono font-bold text-zinc-700 mb-1">CÂU LẠC BỘ (NẾU CÓ)</label>' +
          '<input id="vm-reg-club" type="text" placeholder="VD: SaiGon Runners" class="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded text-xs font-mono focus:outline-none focus:border-zinc-900 focus:bg-white" />' +
          '</div>' +
          '<div>' +
          '<label class="block text-xs font-mono font-bold text-zinc-700 mb-1">CỰ LY DỰ KIẾN</label>' +
          '<select id="vm-reg-dist" class="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded text-xs font-mono focus:outline-none focus:border-zinc-900 focus:bg-white">' +
          '<option value="42KM">42KM - Full Marathon</option>' +
          '<option value="21KM">21KM - Half Marathon</option>' +
          '<option value="10KM">10KM</option>' +
          '<option value="5KM">5KM</option>' +
          '</select></div></div>' +
          '<div>' +
          '<label class="block text-xs font-mono font-bold text-zinc-700 mb-1">MẬT KHẨU *</label>' +
          '<input id="vm-reg-pw" type="password" required placeholder="Tối thiểu 6 ký tự" class="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded text-xs font-mono focus:outline-none focus:border-zinc-900 focus:bg-white" />' +
          '</div>' +
          '<div class="text-[10px] text-zinc-500 font-mono">Bằng việc tạo tài khoản, bạn đồng ý với Điều lệ thi đấu và Quy chế bảo vệ thông tin VĐV của VnExpress Marathon.</div>' +
          errorBox +
          '<button type="submit" ' + (isSubmitting ? 'disabled' : '') + ' class="w-full py-2.5 bg-zinc-900 hover:bg-black text-white font-mono font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer disabled:opacity-70">' +
          (isSubmitting ? 'Đang xử lý...' : 'Hoàn tất đăng ký tài khoản VĐV') +
          '</button></form>';

    return (
      '<div class="p-5 overflow-y-auto space-y-4">' +
      '<div class="grid grid-cols-2 border border-zinc-300 rounded bg-zinc-100 p-0.5 text-xs font-mono">' +
      '<button type="button" data-tab="login" class="vm-auth-tab py-1.5 rounded font-bold transition-all cursor-pointer ' +
      (activeTab === 'login' ? 'bg-white text-zinc-950 shadow-xs' : 'text-zinc-500 hover:text-zinc-900') +
      '">ĐĂNG NHẬP VĐV</button>' +
      '<button type="button" data-tab="register" class="vm-auth-tab py-1.5 rounded font-bold transition-all cursor-pointer ' +
      (activeTab === 'register' ? 'bg-white text-zinc-950 shadow-xs' : 'text-zinc-500 hover:text-zinc-900') +
      '">TẠO TÀI KHOẢN MỚI</button>' +
      '</div>' +
      body +
      '</div>'
    );
  }

  function render() {
    var $root = ensureRoot();
    var user = VM.state.currentUser;

    $root.html(
      '<div class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-xs font-sans vm-auth-backdrop vm-fade-in">' +
      '<div class="bg-white border-2 border-zinc-900 rounded w-full max-w-md shadow-2xl overflow-hidden relative flex flex-col max-h-[92vh]">' +
      '<div class="bg-zinc-950 text-white px-4 py-3 flex items-center justify-between border-b border-zinc-800">' +
      '<div class="flex items-center gap-2 min-w-0">' +
      '<div class="w-6 h-6 border border-zinc-700 bg-zinc-900 flex items-center justify-center font-mono text-[11px] font-bold shrink-0">VM</div>' +
      '<div class="min-w-0">' +
      '<div class="font-mono text-xs font-bold uppercase tracking-wider truncate">' +
      (user ? 'TÀI KHOẢN VẬN ĐỘNG VIÊN' : 'CỔNG VẬN ĐỘNG VIÊN // VNEXPRESS MARATHON') +
      '</div>' +
      '<div class="text-[10px] text-zinc-400 font-mono truncate">' +
      (user ? 'Đang đăng nhập: ' + esc(user.name) : 'Hệ thống quản lý BIB &amp; Đơn đăng ký') +
      '</div></div></div>' +
      '<button type="button" class="vm-auth-close p-1 text-zinc-400 hover:text-white border border-zinc-700 rounded hover:border-zinc-500 transition-colors cursor-pointer shrink-0" aria-label="Đóng">' +
      icon('x', 'w-4 h-4') +
      '</button></div>' +
      (user ? renderProfileView(user) : renderAuthForm()) +
      '</div></div>'
    );

    $root.off('.vmAuth');
    $root.on('click.vmAuth', '.vm-auth-close', close);
    $root.on('click.vmAuth', '.vm-auth-backdrop', function (e) {
      if (e.target === this) close();
    });
    $root.on('click.vmAuth', '.vm-auth-tab', function () {
      activeTab = String($(this).data('tab'));
      authError = '';
      render();
    });
    $root.on('click.vmAuth', '.vm-auth-avatar', function () {
      selectedAvatar = String($(this).data('avatar-url'));
      render();
    });
    $root.on('click.vmAuth', '[data-action="forgot-pw"]', function () {
      if (VM.components.toast) {
        VM.components.toast.show('Mã OTP khôi phục mật khẩu đã được gửi đến số điện thoại / email của bạn.');
      }
    });
    $root.on('click.vmAuth', '#vm-auth-logout', function () {
      VM.services.api.auth.logout().then(function () {
        VM.store.setUser(null);
        if (VM.components.toast) VM.components.toast.show('Đã đăng xuất tài khoản.');
        close();
      });
    });
    $root.on('click.vmAuth', '.vm-auth-demo', function () {
      var email = String($(this).data('email'));
      isSubmitting = true;
      VM.services.api.auth.login(email).then(function (res) {
        isSubmitting = false;
        if (res.success && res.data) {
          VM.store.setUser(res.data);
          if (VM.components.toast) VM.components.toast.show('Xin chào ' + res.data.name + '!');
          close();
        }
      });
    });
    $root.on('submit.vmAuth', '#vm-auth-login-form', function (e) {
      e.preventDefault();
      var id = String($('#vm-login-id').val() || '').trim();
      var pw = String($('#vm-login-pw').val() || '');
      if (!id) {
        authError = 'Vui lòng nhập email hoặc số điện thoại';
        render();
        return;
      }
      authError = '';
      isSubmitting = true;
      VM.services.api.auth
        .login(id, pw)
        .then(function (res) {
          if (res.success && res.data) {
            VM.store.setUser(res.data);
            if (VM.components.toast) VM.components.toast.show('Đăng nhập thành công!');
            close();
          }
        })
        .catch(function () {
          authError = 'Không thể đăng nhập. Vui lòng thử lại.';
          isSubmitting = false;
          render();
        });
    });
    $root.on('submit.vmAuth', '#vm-auth-reg-form', function (e) {
      e.preventDefault();
      var name = String($('#vm-reg-name').val() || '').trim();
      var email = String($('#vm-reg-email').val() || '').trim();
      if (!name || !email) {
        authError = 'Vui lòng điền đủ họ tên và email';
        render();
        return;
      }
      authError = '';
      isSubmitting = true;
      VM.services.api.auth
        .register({
          name: name,
          email: email,
          phone: String($('#vm-reg-phone').val() || '').trim(),
          club: String($('#vm-reg-club').val() || '').trim() || 'Tự do',
          distance: String($('#vm-reg-dist').val() || '42KM'),
          avatar: selectedAvatar,
        })
        .then(function (res) {
          if (res.success && res.data) {
            VM.store.setUser(res.data);
            regSuccess = true;
            isSubmitting = false;
            render();
            setTimeout(function () {
              regSuccess = false;
              close();
            }, 1200);
          }
        })
        .catch(function () {
          authError = 'Đăng ký không thành công. Vui lòng thử lại.';
          isSubmitting = false;
          render();
        });
    });
  }

  VM.modals.auth = {
    open: function () {
      activeTab = 'login';
      authError = '';
      regSuccess = false;
      render();
    },
    close: close,
  };
})(window, jQuery);
