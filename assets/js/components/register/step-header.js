(function (window) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;
  var R = VM.register;

  function renderTopBar() {
    var s = R.state;
    var city = R.getCurrentCity();
    var cityOptions = VM.data.EDITIONS.filter(function (ed) { return ed.year === s.editionYear; })
      .map(function (c) {
        var sel = c.id === city.id ? ' selected' : '';
        var arch = c.isCompleted ? ' [Lưu trữ]' : '';
        return '<option value="' + esc(c.id) + '"' + sel + '>' + esc(c.name) + ' (' + esc(c.date) + ')' + arch + '</option>';
      })
      .join('');

    return (
      '<div class="bg-vm-surface/95 backdrop-blur-md border-b border-vm-line-subtle text-vm-ink-muted px-4 sm:px-6 lg:px-8 py-2.5 sticky top-0 z-30">' +
        '<div class="w-full max-w-[1440px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-2.5">' +
          '<div class="flex items-center gap-2.5 overflow-x-auto scrollbar-none text-xs font-sans min-w-0">' +
            '<a href="' + esc(VM.utils.editionUrl(city.id, city.year)) + '" class="px-3 py-1.5 bg-vm-surface border border-vm-line-subtle hover:border-vm-line hover:bg-vm-subtle text-vm-ink-secondary hover:text-vm-ink inline-flex items-center gap-1.5 shrink-0 transition-colors whitespace-nowrap font-semibold vm-focus rounded-vm-md" title="Quay lại trang chủ giải đấu">' +
              icon('arrow-left', 'w-3.5 h-3.5') +
              '<span>Trang chủ</span>' +
            '</a>' +
            '<div class="h-4 w-px bg-vm-line-subtle shrink-0 hidden sm:block"></div>' +
            '<span class="font-mono vm-tabular bg-vm-subtle text-vm-ink-secondary px-2 py-0.5 rounded-vm-sm text-[11px] font-medium shrink-0 whitespace-nowrap">/' + esc(city.id) + '/' + city.year + '/register/</span>' +
            '<span class="text-vm-ink font-semibold hidden sm:inline truncate">Đăng ký BIB ' + esc(city.name) + ' ' + city.year + '</span>' +
          '</div>' +
          '<div class="flex items-center gap-2 text-xs font-sans justify-between md:justify-end shrink-0">' +
            '<div class="flex items-center gap-2">' +
              '<label class="text-vm-ink-subtle text-[11px] hidden lg:inline whitespace-nowrap shrink-0">Đổi giải</label>' +
              '<select data-reg-action="switch-race" class="bg-vm-surface border border-vm-line hover:border-vm-ink-subtle text-vm-ink rounded-vm-md px-2.5 py-1.5 text-xs font-sans font-medium cursor-pointer outline-none vm-focus transition-colors">' +
                cityOptions +
              '</select>' +
            '</div>' +
            '<button type="button" data-reg-action="autofill" class="px-2.5 py-1.5 bg-vm-surface border border-vm-line-subtle hover:border-vm-line hover:bg-vm-subtle text-vm-ink-secondary hover:text-vm-ink rounded-vm-md text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap shrink-0 vm-focus" title="Điền nhanh dữ liệu mẫu">' +
              icon('zap', 'w-3.5 h-3.5 text-vm-warning') +
              '<span>Điền mẫu</span>' +
            '</button>' +
            '<button type="button" data-reg-action="toggle-spec" class="px-2.5 py-1.5 rounded-vm-md text-xs font-medium transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 vm-focus border ' +
              (s.showWireframeAnnotations ? 'bg-vm-brand-soft border-vm-brand-border text-vm-brand' : 'bg-vm-surface border-vm-line-subtle text-vm-ink-secondary hover:border-vm-line hover:bg-vm-subtle hover:text-vm-ink') +
            '" title="Bật / tắt ghi chú kỹ thuật">' +
              icon('info', 'w-3.5 h-3.5') +
              '<span>' + (s.showWireframeAnnotations ? 'Ẩn Spec' : 'Hiện Spec') + '</span>' +
            '</button>' +
            '<a href="' + esc(VM.utils.url('cart')) + '" class="px-2.5 py-1.5 bg-vm-surface border border-vm-line-subtle hover:border-vm-line hover:bg-vm-subtle text-vm-ink rounded-vm-md transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 vm-focus" title="Mở giỏ hàng">' +
              icon('shopping-bag', 'w-3.5 h-3.5 text-vm-ink-secondary') +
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
          ? 'bg-vm-brand-soft/55 border border-vm-brand-border border-t-2 border-t-vm-brand text-vm-ink'
          : isPassed
          ? 'bg-vm-surface border border-vm-line-subtle hover:bg-vm-subtle text-vm-ink cursor-pointer'
          : 'bg-vm-subtle border border-transparent text-vm-ink-subtle cursor-not-allowed';
        var numCls = isActive
          ? 'text-vm-brand'
          : isPassed
          ? 'text-vm-success-text'
          : 'text-vm-ink-subtle';
        var descCls = isActive ? 'text-vm-ink-secondary' : 'text-vm-ink-muted';
        return (
          '<button type="button" ' + (isPassed ? 'data-reg-action="jump-step" data-step="' + st.step + '"' : 'disabled') + ' class="p-3.5 rounded-vm-md text-left transition-colors vm-focus flex flex-col justify-between gap-1 ' + cls + '">' +
            '<div class="flex items-center justify-between gap-2 w-full">' +
              '<span class="font-sans font-bold text-sm leading-snug"><span class="font-mono vm-tabular text-xs font-bold mr-1.5 ' + numCls + '">' + esc(st.num) + '</span>' + esc(st.title) + '</span>' +
              (isPassed ? '<span class="text-vm-success shrink-0">' + icon('check', 'w-4 h-4') + '</span>' : '') +
            '</div>' +
            '<div class="text-[11px] font-sans leading-snug ' + descCls + '">' + esc(st.desc) + '</div>' +
          '</button>'
        );
      })
      .join('');

    return (
      '<section class="bg-vm-surface border border-vm-line-subtle border-t-2 border-t-vm-brand rounded-vm-lg overflow-hidden mb-6">' +
        '<div class="p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-vm-line-subtle">' +
          '<div class="space-y-2 max-w-3xl">' +
            '<div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-sans">' +
              '<span class="font-semibold text-vm-brand whitespace-nowrap">Cổng đăng ký vận động viên chính thức</span>' +
              '<span class="text-vm-ink-subtle whitespace-nowrap">Chứng nhận AIMS</span>' +
            '</div>' +
            '<h1 class="font-display font-extrabold text-[clamp(1.85rem,3.4vw,2.6rem)] leading-[1.06] tracking-tight uppercase text-vm-ink vm-balance">VnExpress Marathon ' + esc(city.name) + ' ' + city.year + '</h1>' +
            '<div class="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs sm:text-sm font-sans text-vm-ink-muted pt-0.5">' +
              '<span class="inline-flex items-center gap-1.5 whitespace-nowrap">' + icon('calendar', 'w-4 h-4 text-vm-ink-subtle') + '<span>Ngày thi đấu: <strong class="text-vm-ink font-semibold font-mono vm-tabular">' + esc(city.date) + '</strong></span></span>' +
              '<span class="inline-flex items-center gap-1.5 whitespace-nowrap">' + icon('map-pin', 'w-4 h-4 text-vm-ink-subtle') + '<span>Địa điểm: <strong class="text-vm-ink font-semibold">TP. ' + esc(city.name) + '</strong></span></span>' +
              '<span class="inline-flex items-center gap-1.5 whitespace-nowrap">' + icon('clock', 'w-4 h-4 text-vm-ink-subtle') + '<span>Xuất phát: <strong class="text-vm-ink font-semibold font-mono vm-tabular">03:00 - 05:30</strong></span></span>' +
            '</div>' +
          '</div>' +
          '<div class="bg-vm-subtle border border-vm-line-subtle rounded-vm-md p-4 shrink-0 min-w-[230px] space-y-2">' +
            '<div class="text-[11px] font-sans text-vm-ink-subtle">Giai đoạn mở bán hiện tại</div>' +
            '<div class="font-sans font-bold text-base text-vm-ink leading-tight">' + esc(phaseTitle) + '</div>' +
            '<div class="space-y-1.5 pt-0.5">' +
              '<div class="flex items-center justify-between text-xs font-sans text-vm-ink-muted">' +
                '<span>Tiến độ phân phối vé</span>' +
                '<span class="font-mono vm-tabular font-semibold text-vm-ink">' + soldPct + '%</span>' +
              '</div>' +
              '<div class="w-full bg-vm-muted h-1.5 rounded-vm-sm overflow-hidden">' +
                '<div class="bg-vm-brand h-full transition-all" style="width:' + soldPct + '%"></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="p-4 sm:p-5 bg-vm-subtle/60">' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">' + stepperHtml + '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderAnnotations() {
    if (!R.state.showWireframeAnnotations) return '';
    return (
      '<aside class="mb-6 p-5 bg-vm-info-bg border border-vm-info-border text-vm-info-text rounded-vm-lg space-y-2.5 text-xs font-sans">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<span class="inline-flex items-center gap-2 font-sans font-bold text-sm">' +
            icon('info', 'w-4 h-4') +
            '<span>Ghi chú kiến trúc &amp; ánh xạ dữ liệu</span>' +
          '</span>' +
          '<span class="text-[11px] opacity-80">Chế độ xem thông số kỹ thuật</span>' +
        '</div>' +
        '<div class="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1 text-[11px] leading-relaxed text-vm-ink-secondary">' +
          '<div><strong class="text-vm-ink block mb-0.5">Luồng xử lý client</strong>Dữ liệu chạy qua <code class="font-mono text-vm-brand">VM.services.api.registrations.createUnpaidBib()</code> và lưu tạm trên LocalStorage.</div>' +
          '<div><strong class="text-vm-ink block mb-0.5">Ánh xạ Backend</strong>Controller <code class="font-mono text-vm-brand">RegistrationController::store()</code> qua <code class="font-mono text-vm-brand">POST /api/v1/{racename}/register/hold</code>.</div>' +
          '<div><strong class="text-vm-ink block mb-0.5">Bảng dữ liệu</strong><code class="font-mono text-vm-brand">bib_registrations</code> và bảng phụ <code class="font-mono text-vm-brand">registration_addons</code>.</div>' +
        '</div>' +
      '</aside>'
    );
  }

  function renderSavedToast() {
    if (!R.state.savedToCartToast) return '';
    return (
      '<div class="mb-6 p-4 sm:p-5 bg-vm-success-bg border border-vm-success-border text-vm-ink rounded-vm-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">' +
        '<div class="flex items-start sm:items-center gap-3">' +
          '<span class="w-9 h-9 rounded-vm-md bg-vm-success text-white flex items-center justify-center shrink-0">' +
            icon('check-circle', 'w-5 h-5') +
          '</span>' +
          '<div>' +
            '<span class="font-sans font-bold text-sm block text-vm-success-text">Đã lưu gói BIB vào giỏ hàng</span>' +
            '<span class="text-vm-ink-secondary text-xs font-sans block mt-0.5">' + esc(R.state.savedToCartToast) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="flex items-center gap-2 shrink-0 self-end sm:self-auto">' +
          '<a href="' + esc(VM.utils.url('cart')) + '" class="px-4 py-2 bg-vm-brand hover:bg-vm-brand-hover text-white font-sans font-semibold text-xs rounded-vm-md transition-colors whitespace-nowrap vm-focus">Xem giỏ hàng</a>' +
          '<button type="button" data-reg-action="dismiss-saved-toast" class="p-2 bg-vm-surface border border-vm-line-subtle hover:bg-vm-subtle text-vm-ink-muted hover:text-vm-ink rounded-vm-md transition-colors cursor-pointer vm-focus" title="Đóng thông báo" aria-label="Đóng thông báo">✕</button>' +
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
