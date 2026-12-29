(function (window) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;
  var R = VM.register;

  function renderTopBar() {
    var s = R.state;
    var city = R.getCurrentCity();
    var cityOptions = s.cities
      .map(function (c) {
        var sel = c.id === city.id ? ' selected' : '';
        var arch = c.isCompleted ? ' [Lưu trữ]' : '';
        return '<option value="' + esc(c.id) + '"' + sel + '>' + esc(c.name) + ' (' + esc(c.date) + ')' + arch + '</option>';
      })
      .join('');

    return (
      '<div class="bg-vm-navy/95 backdrop-blur-md text-vm-ink-inverse-muted px-4 lg:px-8 xl:px-10 py-2.5 sticky top-0 z-30 shadow-vm-raised">' +
        '<div class="w-full max-w-[1840px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-2.5">' +
          '<div class="flex items-center gap-2.5 overflow-x-auto scrollbar-none text-xs font-sans min-w-0">' +
            '<a href="' + esc(VM.utils.url(city.id)) + '" class="text-slate-300 hover:text-white inline-flex items-center gap-1.5 shrink-0 transition-colors whitespace-nowrap font-medium vm-focus rounded-vm-md px-1 py-0.5" title="Quay lại trang chủ giải đấu">' +
              icon('arrow-left', 'w-3.5 h-3.5') +
              '<span>Trang chủ</span>' +
            '</a>' +
            '<span class="text-slate-600 shrink-0" aria-hidden="true">/</span>' +
            '<span class="font-mono vm-tabular bg-vm-navy-soft text-emerald-300 px-2 py-0.5 rounded-vm-sm text-[11px] font-medium shrink-0 whitespace-nowrap">/' + esc(city.id) + '/register</span>' +
            '<span class="text-slate-600 hidden sm:inline shrink-0" aria-hidden="true">·</span>' +
            '<span class="text-slate-300 hidden sm:inline truncate">Đăng ký BIB ' + esc(city.name) + ' 2026</span>' +
          '</div>' +
          '<div class="flex items-center gap-2 text-xs font-sans justify-between md:justify-end shrink-0">' +
            '<div class="flex items-center gap-2">' +
              '<label class="text-slate-400 text-[11px] hidden lg:inline whitespace-nowrap shrink-0">Đổi giải</label>' +
              '<select data-reg-action="switch-race" class="bg-vm-navy-soft hover:bg-vm-navy-border text-white rounded-vm-md px-2.5 py-1.5 text-xs font-sans font-medium cursor-pointer outline-none vm-focus transition-colors">' +
                cityOptions +
              '</select>' +
            '</div>' +
            '<button type="button" data-reg-action="autofill" class="px-2.5 py-1.5 bg-vm-navy-soft hover:bg-vm-navy-border text-slate-200 hover:text-white rounded-vm-md text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap shrink-0 vm-focus" title="Điền nhanh dữ liệu mẫu">' +
              icon('zap', 'w-3.5 h-3.5 text-amber-300') +
              '<span>Điền mẫu</span>' +
            '</button>' +
            '<button type="button" data-reg-action="toggle-spec" class="px-2.5 py-1.5 rounded-vm-md text-xs font-medium transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 vm-focus ' +
              (s.showWireframeAnnotations ? 'bg-vm-brand text-white' : 'bg-vm-navy-soft text-slate-200 hover:bg-vm-navy-border hover:text-white') +
            '" title="Bật / tắt ghi chú kỹ thuật">' +
              icon('info', 'w-3.5 h-3.5') +
              '<span>' + (s.showWireframeAnnotations ? 'Ẩn Spec' : 'Hiện Spec') + '</span>' +
            '</button>' +
            '<a href="' + esc(VM.utils.url('cart')) + '" class="px-2.5 py-1.5 bg-vm-navy-soft hover:bg-vm-navy-border text-white rounded-vm-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 vm-focus" title="Mở giỏ hàng">' +
              icon('shopping-bag', 'w-3.5 h-3.5') +
              '<span class="hidden sm:inline text-xs font-medium">Giỏ hàng</span>' +
            '</a>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderRaceCard() {
    var s = R.state;
    var city = R.getCurrentCity();
    var steps = [
      { step: 1, num: '01', title: 'Cự ly & gói vé', desc: 'Chọn đối tượng và cự ly thi đấu' },
      { step: 2, num: '02', title: 'Thông tin VĐV', desc: 'Hồ sơ cá nhân, size áo và BIB' },
      { step: 3, num: '03', title: 'Tiện ích gia tăng', desc: 'Số BIB đẹp, lưu trú, lưu niệm' },
      { step: 4, num: '04', title: 'Điều lệ & giữ chỗ', desc: 'Cam kết, hóa đơn và xác nhận' },
    ];

    var phase = VM.state.eventPhase || 'prep-race';
    var phaseTitle = city.isCompleted
      ? 'Đã kết thúc giải đấu'
      : phase === 'pre-race'
      ? 'Super Early Bird'
      : phase === 'post-race'
      ? 'Đã đóng cổng đăng ký'
      : 'Early Bird tập trung';
    var soldPct = city.isCompleted || phase === 'post-race' ? 100 : phase === 'pre-race' ? 35 : 82;

    var stepperHtml = steps
      .map(function (st) {
        var isActive = s.currentStep === st.step;
        var isPassed = s.currentStep > st.step;
        var cls = isActive
          ? 'bg-vm-brand text-white'
          : isPassed
          ? 'bg-vm-subtle hover:bg-vm-muted text-vm-navy cursor-pointer'
          : 'bg-vm-subtle/60 text-vm-ink-subtle cursor-not-allowed opacity-75';
        var numCls = isActive
          ? 'text-rose-200'
          : isPassed
          ? 'text-vm-success-text'
          : 'text-vm-ink-subtle';
        var descCls = isActive ? 'text-rose-100' : 'text-vm-ink-muted';
        return (
          '<button type="button" ' + (isPassed ? 'data-reg-action="jump-step" data-step="' + st.step + '"' : 'disabled') + ' class="p-3.5 sm:p-4 rounded-vm-md text-left transition-colors vm-focus flex flex-col justify-between gap-1 ' + cls + '">' +
            '<div class="flex items-center justify-between gap-2 w-full">' +
              '<span class="font-display font-bold text-base sm:text-lg tracking-tight leading-tight"><span class="font-mono vm-tabular text-xs font-bold mr-1.5 ' + numCls + '">' + esc(st.num) + '</span>' + esc(st.title) + '</span>' +
              (isPassed ? '<span class="text-vm-success shrink-0">' + icon('check', 'w-4 h-4') + '</span>' : '') +
            '</div>' +
            '<div class="text-[11px] font-sans leading-snug ' + descCls + '">' + esc(st.desc) + '</div>' +
          '</button>'
        );
      })
      .join('');

    return (
      '<section class="bg-vm-surface rounded-vm-lg overflow-hidden mb-6">' +
        '<div class="bg-vm-navy text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">' +
          '<div class="space-y-2.5 max-w-3xl">' +
            '<div class="flex flex-wrap items-center gap-2 text-xs font-sans text-slate-300">' +
              '<span class="font-semibold text-rose-300">Cổng đăng ký vận động viên chính thức</span>' +
              '<span aria-hidden="true">·</span>' +
              '<span>Chứng nhận AIMS</span>' +
            '</div>' +
            '<h1 class="font-display font-extrabold text-[clamp(2rem,4vw,3rem)] leading-[1.04] tracking-tight uppercase text-white vm-balance">VnExpress Marathon ' + esc(city.name) + ' 2026</h1>' +
            '<div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-sans text-vm-ink-inverse-muted pt-0.5">' +
              '<span class="inline-flex items-center gap-1.5">' + icon('calendar', 'w-4 h-4 text-rose-300') + '<span>Ngày thi đấu: <strong class="text-white font-semibold font-mono vm-tabular">' + esc(city.date) + '</strong></span></span>' +
              '<span class="inline-flex items-center gap-1.5">' + icon('map-pin', 'w-4 h-4 text-rose-300') + '<span>Địa điểm: <strong class="text-white font-semibold">TP. ' + esc(city.name) + '</strong></span></span>' +
              '<span class="inline-flex items-center gap-1.5">' + icon('clock', 'w-4 h-4 text-rose-300') + '<span>Xuất phát: <strong class="text-white font-semibold font-mono vm-tabular">03:00 - 05:30</strong></span></span>' +
            '</div>' +
          '</div>' +
          '<div class="bg-vm-navy-soft rounded-vm-md p-4 sm:p-5 shrink-0 min-w-[230px] space-y-2.5">' +
            '<div class="text-[11px] font-sans text-slate-300">Giai đoạn mở bán hiện tại</div>' +
            '<div class="font-display font-extrabold text-xl uppercase tracking-wide text-white leading-tight">' + esc(phaseTitle) + '</div>' +
            '<div class="space-y-1.5">' +
              '<div class="flex items-center justify-between text-xs font-sans text-slate-300">' +
                '<span>Tiến độ phân phối vé</span>' +
                '<span class="font-mono vm-tabular font-bold text-white">' + soldPct + '%</span>' +
              '</div>' +
              '<div class="w-full bg-vm-navy-border h-2 rounded-vm-sm overflow-hidden">' +
                '<div class="bg-vm-brand h-full transition-all" style="width:' + soldPct + '%"></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="p-4 sm:p-5 bg-vm-surface">' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">' + stepperHtml + '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderAnnotations() {
    if (!R.state.showWireframeAnnotations) return '';
    return (
      '<aside class="mb-6 p-5 bg-vm-navy text-vm-ink-inverse-muted rounded-vm-lg space-y-2.5 text-xs font-sans">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<span class="inline-flex items-center gap-2 font-display font-bold text-sm uppercase tracking-wide text-amber-300">' +
            icon('info', 'w-4 h-4') +
            '<span>Ghi chú kiến trúc &amp; ánh xạ dữ liệu</span>' +
          '</span>' +
          '<span class="text-[11px] text-slate-400">Chế độ xem thông số kỹ thuật</span>' +
        '</div>' +
        '<div class="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1 text-[11px] leading-relaxed text-slate-300">' +
          '<div><strong class="text-white block mb-0.5">Luồng xử lý client</strong>Dữ liệu chạy qua <code class="font-mono text-rose-200">VM.services.api.registrations.createUnpaidBib()</code> và lưu tạm trên LocalStorage.</div>' +
          '<div><strong class="text-white block mb-0.5">Ánh xạ Backend</strong>Controller <code class="font-mono text-rose-200">RegistrationController::store()</code> qua <code class="font-mono text-rose-200">POST /api/v1/{racename}/register/hold</code>.</div>' +
          '<div><strong class="text-white block mb-0.5">Bảng dữ liệu</strong><code class="font-mono text-rose-200">bib_registrations</code> và bảng phụ <code class="font-mono text-rose-200">registration_addons</code>.</div>' +
        '</div>' +
      '</aside>'
    );
  }

  function renderSavedToast() {
    if (!R.state.savedToCartToast) return '';
    return (
      '<div class="mb-6 p-4 sm:p-5 bg-vm-navy text-white rounded-vm-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">' +
        '<div class="flex items-start sm:items-center gap-3">' +
          '<span class="w-9 h-9 rounded-vm-md bg-vm-success text-white flex items-center justify-center shrink-0">' +
            icon('check-circle', 'w-5 h-5') +
          '</span>' +
          '<div>' +
            '<span class="font-display font-bold text-base uppercase tracking-wide block text-white">Đã lưu gói BIB vào giỏ hàng</span>' +
            '<span class="text-slate-300 text-xs font-sans block mt-0.5">' + esc(R.state.savedToCartToast) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="flex items-center gap-2 shrink-0 self-end sm:self-auto">' +
          '<a href="' + esc(VM.utils.url('cart')) + '" class="px-4 py-2 bg-vm-brand hover:bg-vm-brand-hover text-white font-sans font-semibold text-xs rounded-vm-md transition-colors whitespace-nowrap vm-focus">Xem giỏ hàng</a>' +
          '<button type="button" data-reg-action="dismiss-saved-toast" class="p-2 bg-vm-navy-soft hover:bg-vm-navy-border text-slate-300 hover:text-white rounded-vm-md transition-colors cursor-pointer vm-focus" title="Đóng thông báo" aria-label="Đóng thông báo">✕</button>' +
        '</div>' +
      '</div>'
    );
  }

  R.headerView = {
    renderTopBar: renderTopBar,
    renderRaceCard: renderRaceCard,
    renderAnnotations: renderAnnotations,
    renderSavedToast: renderSavedToast,
  };
})(window);
