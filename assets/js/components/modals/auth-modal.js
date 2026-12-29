(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;

  var $modalRoot = null;
  var activeTab = 'login';
  var selectedAvatar = 'assets/images/avatar-male-1.jpg';
  var authError = '';
  var regSuccess = false;
  var isSubmitting = false;

  function renderBrandMark() {
    if (VM.components && typeof VM.components.brandIcon === 'function') {
      return VM.components.brandIcon({ theme: 'light', className: 'h-6 w-auto shrink-0' });
    }
    return '<span class="w-6 h-6 rounded-vm-sm bg-vm-brand text-white font-display font-bold text-xs flex items-center justify-center shrink-0">VM</span>';
  }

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
      ? '<img src="' + esc(user.avatar) + '" alt="' + esc(user.name) + '" referrerpolicy="no-referrer" class="w-full h-full object-cover" />'
      : esc(String(user.name || 'VM').slice(0, 2).toUpperCase());

    return (
      '<div class="p-5 sm:p-6 overflow-y-auto space-y-5 font-sans">' +
        '<div class="bg-vm-subtle border border-vm-line-subtle rounded-vm-md p-4 space-y-4">' +
          '<div class="flex items-start justify-between gap-3">' +
            '<div class="flex items-center gap-3.5 min-w-0">' +
              '<div class="relative shrink-0">' +
                '<div class="w-14 h-14 rounded-full bg-vm-surface text-vm-ink font-sans font-bold text-base flex items-center justify-center border border-vm-line overflow-hidden">' +
                  avatarInner +
                '</div>' +
              '</div>' +
              '<div class="min-w-0">' +
                '<h3 class="font-sans font-bold text-base text-vm-ink leading-snug truncate">' + esc(user.name) + '</h3>' +
                '<div class="text-xs text-vm-ink-muted flex flex-wrap items-center gap-x-3 gap-y-0.5 mt-0.5">' +
                  '<span class="truncate">' + esc(user.email) + '</span>' +
                  '<span class="font-mono vm-tabular whitespace-nowrap">' + esc(user.phone) + '</span>' +
                '</div>' +
                (user.club
                  ? '<div class="text-xs text-vm-ink-subtle mt-1">CLB: <strong class="font-semibold text-vm-ink-secondary">' + esc(user.club) + '</strong></div>'
                  : '') +
              '</div>' +
            '</div>' +
            '<span class="px-2.5 py-0.5 bg-vm-brand-soft text-vm-brand font-sans text-[11px] font-semibold rounded-vm-sm shrink-0 whitespace-nowrap">Hạng ' +
              esc(user.tier || 'Standard') +
            '</span>' +
          '</div>' +
          '<div class="pt-3.5 border-t border-vm-line-subtle grid grid-cols-2 gap-3">' +
            '<div class="bg-vm-surface border border-vm-line-subtle p-3 rounded-vm-md">' +
              '<span class="text-[11px] text-vm-ink-subtle block">Số BIB chính thức</span>' +
              '<strong class="font-mono vm-tabular text-base font-bold text-vm-ink mt-0.5 block">' + (user.bibNumber ? '#' + esc(user.bibNumber) : 'Đang xếp BIB') + '</strong>' +
            '</div>' +
            '<div class="bg-vm-surface border border-vm-line-subtle p-3 rounded-vm-md">' +
              '<span class="text-[11px] text-vm-ink-subtle block">Cự ly đăng ký</span>' +
              '<strong class="font-display text-lg font-bold text-vm-ink mt-0.5 block leading-tight">' + esc(user.distance || '42KM Full') + '</strong>' +
            '</div>' +
          '</div>' +
          '<div class="p-3 bg-vm-surface border border-dashed border-vm-line rounded-vm-md flex items-center justify-between gap-3">' +
            '<div class="flex items-center gap-2.5 min-w-0">' +
              '<div class="w-9 h-9 rounded-vm-sm bg-vm-subtle flex items-center justify-center shrink-0">' +
                icon('qr-code', 'w-5 h-5 text-vm-ink') +
              '</div>' +
              '<div class="min-w-0">' +
                '<div class="text-xs font-semibold text-vm-ink truncate">Mã check-in nhận Racekit</div>' +
                '<div class="text-[11px] font-mono vm-tabular text-vm-ink-subtle truncate">' + esc(user.qrCode || 'VMNT-2026-' + user.id) + '</div>' +
              '</div>' +
            '</div>' +
            '<span class="inline-flex items-center gap-1 px-2 py-0.5 bg-vm-success-bg text-vm-success-text rounded-vm-sm text-[11px] font-semibold shrink-0 whitespace-nowrap">' +
              icon('check-circle', 'w-3 h-3') +
              '<span>Hợp lệ</span>' +
            '</span>' +
          '</div>' +
        '</div>' +
        '<div class="grid grid-cols-3 gap-2.5 text-center">' +
          '<div class="p-3 bg-vm-subtle border border-vm-line-subtle rounded-vm-md">' +
            '<div class="font-mono vm-tabular text-lg font-bold text-vm-ink">' + esc(user.completedRaces || 4) + '</div>' +
            '<div class="text-[11px] text-vm-ink-subtle mt-0.5">Giải đã chạy</div>' +
          '</div>' +
          '<div class="p-3 bg-vm-subtle border border-vm-line-subtle rounded-vm-md">' +
            '<div class="font-mono vm-tabular text-lg font-bold text-vm-ink">3h42m</div>' +
            '<div class="text-[11px] text-vm-ink-subtle mt-0.5">PR 42KM</div>' +
          '</div>' +
          '<div class="p-3 bg-vm-subtle border border-vm-line-subtle rounded-vm-md">' +
            '<div class="font-mono vm-tabular text-lg font-bold text-vm-ink">1.840</div>' +
            '<div class="text-[11px] text-vm-ink-subtle mt-0.5">Điểm VM</div>' +
          '</div>' +
        '</div>' +
        '<div class="pt-4 flex items-center justify-between gap-3 border-t border-vm-line-subtle">' +
          '<button type="button" id="vm-auth-logout" class="px-4 py-2.5 bg-vm-surface hover:bg-vm-danger-bg border border-vm-line hover:border-vm-danger-border text-vm-ink-secondary hover:text-vm-danger-text text-xs font-semibold rounded-vm-md inline-flex items-center gap-1.5 transition-colors cursor-pointer vm-focus">' +
            icon('log-out', 'w-3.5 h-3.5') +
            '<span>Đăng xuất</span>' +
          '</button>' +
          '<button type="button" class="vm-auth-close px-5 py-2.5 bg-vm-brand hover:bg-vm-brand-hover text-white text-xs font-semibold rounded-vm-md transition-colors cursor-pointer vm-focus">Hoàn tất</button>' +
        '</div>' +
      '</div>'
    );
  }

  function renderAuthForm() {
    var avatars = VM.data.AVATAR_OPTIONS || [];
    var demoProfiles = (VM.data.MOCK_USER_PROFILES || []).slice(0, 3);

    var errorBox = authError
      ? '<div class="p-2.5 bg-vm-danger-bg border border-vm-danger-border text-vm-danger-text rounded-vm-md text-xs flex items-center gap-2">' +
          icon('alert-circle', 'w-4 h-4 shrink-0') +
          '<span>' + esc(authError) + '</span>' +
        '</div>'
      : '';

    var inputCls =
      'w-full px-3.5 py-2.5 bg-vm-surface border border-vm-line rounded-vm-md text-sm text-vm-ink placeholder:text-vm-ink-subtle focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 outline-none transition-colors';

    var body =
      activeTab === 'login'
        ? '<div class="space-y-5">' +
            '<form id="vm-auth-login-form" class="space-y-3.5">' +
              '<div>' +
                '<label for="vm-login-id" class="block text-xs font-semibold text-vm-ink-secondary mb-1.5">Email, số điện thoại hoặc số BIB</label>' +
                '<div class="relative">' +
                  '<input id="vm-login-id" type="text" required placeholder="VD: 0987654321 hoặc long.nguyen@runner.vn" class="' + inputCls + ' pr-10" />' +
                  '<span class="text-vm-ink-subtle absolute right-3 top-3 pointer-events-none">' + icon('user', 'w-4 h-4') + '</span>' +
                '</div>' +
              '</div>' +
              '<div>' +
                '<div class="flex items-center justify-between mb-1.5">' +
                  '<label for="vm-login-pw" class="text-xs font-semibold text-vm-ink-secondary">Mật khẩu</label>' +
                  '<button type="button" data-action="forgot-pw" class="text-xs font-medium text-vm-brand hover:underline cursor-pointer">Quên mật khẩu?</button>' +
                '</div>' +
                '<div class="relative">' +
                  '<input id="vm-login-pw" type="password" required placeholder="••••••••" class="' + inputCls + ' pr-10" />' +
                  '<span class="text-vm-ink-subtle absolute right-3 top-3 pointer-events-none">' + icon('lock', 'w-4 h-4') + '</span>' +
                '</div>' +
              '</div>' +
              errorBox +
              '<button type="submit" ' + (isSubmitting ? 'disabled' : '') + ' class="w-full py-2.5 bg-vm-brand hover:bg-vm-brand-hover active:bg-vm-brand-active text-white font-sans font-semibold text-sm rounded-vm-md transition-colors cursor-pointer disabled:opacity-60 vm-focus">' +
                (isSubmitting ? 'Đang đăng nhập...' : 'Đăng nhập tài khoản VĐV') +
              '</button>' +
            '</form>' +
            '<div class="pt-4 border-t border-vm-line-subtle">' +
              '<div class="text-xs font-medium text-vm-ink-subtle mb-2.5">Chọn nhanh tài khoản mẫu để thử nghiệm</div>' +
              '<div class="space-y-2">' +
                demoProfiles
                  .map(function (p) {
                    return (
                      '<button type="button" data-email="' + esc(p.email) + '" class="vm-auth-demo w-full text-left p-2.5 border border-vm-line-subtle hover:border-vm-brand-border bg-vm-subtle hover:bg-vm-brand-soft/45 rounded-vm-md text-xs transition-colors flex items-center justify-between gap-2 cursor-pointer group vm-focus">' +
                        '<div class="flex items-center gap-2.5 min-w-0">' +
                          '<div class="w-8 h-8 rounded-full bg-vm-muted text-vm-ink flex items-center justify-center overflow-hidden border border-vm-line-subtle shrink-0">' +
                            (p.avatar
                              ? '<img src="' + esc(p.avatar) + '" alt="' + esc(p.name) + '" referrerpolicy="no-referrer" class="w-full h-full object-cover" />'
                              : '<span class="text-xs font-bold">' + esc(p.name.charAt(0)) + '</span>') +
                          '</div>' +
                          '<div class="min-w-0">' +
                            '<div class="font-semibold text-vm-ink truncate">' + esc(p.name) + '</div>' +
                            '<div class="text-[11px] text-vm-ink-subtle font-mono vm-tabular truncate">BIB #' + esc(p.bibNumber) + ' — ' + esc(p.distance) + '</div>' +
                          '</div>' +
                        '</div>' +
                        '<span class="text-xs font-semibold text-vm-brand group-hover:translate-x-0.5 transition-transform shrink-0 whitespace-nowrap inline-flex items-center gap-1">' +
                          '<span>Vào</span>' +
                          icon('chevron-right', 'w-3.5 h-3.5') +
                        '</span>' +
                      '</button>'
                    );
                  })
                  .join('') +
              '</div>' +
            '</div>' +
          '</div>'
        : regSuccess
        ? '<div class="p-6 bg-vm-success-bg border border-vm-success-border rounded-vm-md text-center space-y-2">' +
            '<div class="w-10 h-10 rounded-full bg-vm-surface text-vm-success flex items-center justify-center mx-auto">' +
              icon('check-circle', 'w-6 h-6') +
            '</div>' +
            '<div class="font-sans font-bold text-sm text-vm-success-text">Đăng ký thành công</div>' +
            '<div class="text-xs text-vm-ink-muted">Hệ thống đang đồng bộ hồ sơ vận động viên...</div>' +
          '</div>'
        : '<form id="vm-auth-reg-form" class="space-y-3.5">' +
            '<div>' +
              '<label class="block text-xs font-semibold text-vm-ink-secondary mb-2">Chọn ảnh đại diện</label>' +
              '<div class="flex items-center gap-3 flex-wrap">' +
                avatars
                  .map(function (url, idx) {
                    var active = selectedAvatar === url;
                    return (
                      '<button type="button" data-avatar-url="' + esc(url) + '" class="vm-auth-avatar relative p-0.5 rounded-full cursor-pointer transition-all ' +
                        (active ? 'ring-2 ring-vm-brand ring-offset-2 opacity-100' : 'opacity-65 hover:opacity-100') +
                      '">' +
                        '<img src="' + esc(url) + '" alt="Avatar ' + (idx + 1) + '" referrerpolicy="no-referrer" class="w-10 h-10 rounded-full object-cover border border-vm-line-subtle" />' +
                      '</button>'
                    );
                  })
                  .join('') +
              '</div>' +
            '</div>' +
            '<div>' +
              '<label for="vm-reg-name" class="block text-xs font-semibold text-vm-ink-secondary mb-1.5">Họ và tên vận động viên *</label>' +
              '<input id="vm-reg-name" type="text" required placeholder="VD: Nguyễn Văn An" class="' + inputCls + '" />' +
            '</div>' +
            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
              '<div>' +
                '<label for="vm-reg-email" class="block text-xs font-semibold text-vm-ink-secondary mb-1.5">Email *</label>' +
                '<input id="vm-reg-email" type="email" required placeholder="runner@gmail.com" class="' + inputCls + '" />' +
              '</div>' +
              '<div>' +
                '<label for="vm-reg-phone" class="block text-xs font-semibold text-vm-ink-secondary mb-1.5">Số điện thoại *</label>' +
                '<input id="vm-reg-phone" type="tel" required placeholder="0912 345 678" class="' + inputCls + '" />' +
              '</div>' +
            '</div>' +
            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
              '<div>' +
                '<label for="vm-reg-club" class="block text-xs font-semibold text-vm-ink-secondary mb-1.5">Câu lạc bộ (nếu có)</label>' +
                '<input id="vm-reg-club" type="text" placeholder="VD: SaiGon Runners" class="' + inputCls + '" />' +
              '</div>' +
              '<div>' +
                '<label for="vm-reg-dist" class="block text-xs font-semibold text-vm-ink-secondary mb-1.5">Cự ly dự kiến</label>' +
                '<select id="vm-reg-dist" class="' + inputCls + '">' +
                  '<option value="42KM">42KM — Full Marathon</option>' +
                  '<option value="21KM">21KM — Half Marathon</option>' +
                  '<option value="10KM">10KM</option>' +
                  '<option value="5KM">5KM</option>' +
                '</select>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<label for="vm-reg-pw" class="block text-xs font-semibold text-vm-ink-secondary mb-1.5">Mật khẩu *</label>' +
              '<input id="vm-reg-pw" type="password" required placeholder="Tối thiểu 6 ký tự" class="' + inputCls + '" />' +
            '</div>' +
            '<p class="text-[11px] text-vm-ink-subtle leading-relaxed">Bằng việc tạo tài khoản, bạn đồng ý với Điều lệ thi đấu và Quy chế bảo vệ thông tin VĐV của VnExpress Marathon.</p>' +
            errorBox +
            '<button type="submit" ' + (isSubmitting ? 'disabled' : '') + ' class="w-full py-2.5 bg-vm-brand hover:bg-vm-brand-hover active:bg-vm-brand-active text-white font-sans font-semibold text-sm rounded-vm-md transition-colors cursor-pointer disabled:opacity-60 vm-focus">' +
              (isSubmitting ? 'Đang xử lý...' : 'Hoàn tất đăng ký tài khoản') +
            '</button>' +
          '</form>';

    return (
      '<div class="p-5 sm:p-6 overflow-y-auto space-y-5 font-sans">' +
        '<div class="grid grid-cols-2 bg-vm-muted p-1 rounded-vm-md gap-1">' +
          '<button type="button" data-tab="login" class="vm-auth-tab py-2 rounded-vm-sm text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ' +
            (activeTab === 'login' ? 'bg-vm-surface text-vm-ink shadow-vm-raised' : 'text-vm-ink-muted hover:text-vm-ink') +
          '">Đăng nhập</button>' +
          '<button type="button" data-tab="register" class="vm-auth-tab py-2 rounded-vm-sm text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ' +
            (activeTab === 'register' ? 'bg-vm-surface text-vm-ink shadow-vm-raised' : 'text-vm-ink-muted hover:text-vm-ink') +
          '">Tạo tài khoản mới</button>' +
        '</div>' +
        body +
      '</div>'
    );
  }

  function render() {
    var $root = ensureRoot();
    var user = VM.state.currentUser;

    $root.html(
      '<div class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/45 backdrop-blur-xs font-sans vm-auth-backdrop vm-fade-in">' +
        '<div class="bg-vm-surface border border-vm-line-subtle rounded-vm-lg w-full max-w-md shadow-vm-raised overflow-hidden relative flex flex-col max-h-[92vh]" role="dialog" aria-modal="true">' +
          '<div class="bg-vm-surface border-b border-vm-line-subtle px-5 py-4 flex items-center justify-between gap-3">' +
            '<div class="flex items-center gap-3 min-w-0">' +
              renderBrandMark() +
              '<div class="min-w-0">' +
                '<div class="font-sans text-sm font-bold text-vm-ink truncate leading-snug">' +
                  (user ? 'Tài khoản vận động viên' : 'Cổng vận động viên') +
                '</div>' +
                '<div class="text-xs text-vm-ink-subtle truncate">' +
                  (user ? 'Đang đăng nhập: ' + esc(user.name) : 'Quản lý BIB và đơn đăng ký VnExpress Marathon') +
                '</div>' +
              '</div>' +
            '</div>' +
            '<button type="button" class="vm-auth-close w-8 h-8 flex items-center justify-center text-vm-ink-muted hover:text-vm-ink bg-vm-subtle hover:bg-vm-muted rounded-vm-md transition-colors cursor-pointer shrink-0 vm-focus" aria-label="Đóng">' +
              icon('x', 'w-4 h-4') +
            '</button>' +
          '</div>' +
          (user ? renderProfileView(user) : renderAuthForm()) +
        '</div>' +
      '</div>'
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
