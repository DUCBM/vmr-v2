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
      '<div class="bg-zinc-900 text-zinc-200 border-b border-zinc-800 px-4 lg:px-8 xl:px-10 py-2 sticky top-0 z-30 shadow-md">' +
        '<div class="w-full max-w-[1840px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-2.5">' +
          '<div class="flex items-center gap-2 overflow-x-auto text-xs font-mono">' +
            '<a href="' + esc(VM.utils.url(city.id)) + '" class="text-zinc-400 hover:text-white flex items-center gap-1 shrink-0 transition-colors" title="Quay lại trang chủ giải đấu">' +
              icon('arrow-left', 'w-3.5 h-3.5') +
              '<span>Trang chủ</span>' +
            '</a>' +
            '<span class="text-zinc-600">/</span>' +
            '<div class="flex items-center gap-1.5 bg-zinc-950 border border-zinc-700 px-2 py-0.5 rounded text-[11px] text-zinc-300 font-bold">' +
              '<span class="text-zinc-500">Route:</span>' +
              '<span class="text-emerald-400">/' + esc(city.id) + '/register</span>' +
            '</div>' +
            '<span class="text-zinc-600 hidden sm:inline">/</span>' +
            '<span class="text-zinc-400 hidden sm:inline truncate">Đăng ký BIB ' + esc(city.name) + ' 2026</span>' +
          '</div>' +
          '<div class="flex items-center gap-2.5 text-xs font-mono justify-between md:justify-end">' +
            '<div class="flex items-center gap-1">' +
              '<span class="text-zinc-500 text-[10px] uppercase hidden lg:inline">Đổi giải:</span>' +
              '<select data-reg-action="switch-race" class="bg-zinc-950 border border-zinc-700 text-white rounded px-2 py-1 text-[11px] font-mono cursor-pointer focus:border-zinc-400 outline-none">' +
                cityOptions +
              '</select>' +
            '</div>' +
            '<button type="button" data-reg-action="autofill" class="px-2 py-0.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-400 hover:text-white rounded text-[10px] font-mono flex items-center gap-1 cursor-pointer transition-colors" title="Điền dữ liệu mẫu">' +
              icon('zap', 'w-2.5 h-2.5 text-zinc-400') +
              '<span>Test fill</span>' +
            '</button>' +
            '<button type="button" data-reg-action="toggle-spec" class="px-2 py-1 rounded text-[11px] border transition-colors flex items-center gap-1 cursor-pointer ' +
              (s.showWireframeAnnotations ? 'bg-white text-zinc-950 font-bold border-white' : 'bg-zinc-950 text-zinc-400 border-zinc-700 hover:text-white') +
            '" title="Bật / tắt các nhãn chú thích kỹ thuật">' +
              icon('info', 'w-3 h-3') +
              '<span>' + (s.showWireframeAnnotations ? 'Ẩn Spec' : 'Hiện Spec') + '</span>' +
            '</button>' +
            '<a href="' + esc(VM.utils.url('cart')) + '" class="p-1.5 bg-zinc-800 hover:bg-zinc-700 border border-zinc-600 text-white rounded transition-colors inline-flex items-center" title="Mở giỏ hàng">' +
              icon('shopping-bag', 'w-3.5 h-3.5') +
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
      { step: 1, title: '01. CỰ LY & GÓI VÉ', desc: 'Chọn 42K / 21K / 10K / 5K' },
      { step: 2, title: '02. THÔNG TIN VĐV', desc: 'Hồ sơ, Size áo & Custom BIB' },
      { step: 3, title: '03. PHỤ KIỆN GIA TĂNG', desc: 'Khắc huy chương, Ảnh AI' },
      { step: 4, title: '04. ĐIỀU LỆ & GIỮ CHỖ', desc: 'Waiver, Tóm tắt & Check-out' },
    ];

    var stepperHtml = steps
      .map(function (st) {
        var isActive = s.currentStep === st.step;
        var isPassed = s.currentStep > st.step;
        var cls = isActive
          ? 'bg-zinc-900 text-white border-zinc-900 shadow-sm'
          : isPassed
          ? 'bg-zinc-100 text-zinc-800 border-zinc-300 hover:bg-zinc-200 cursor-pointer'
          : 'bg-white text-zinc-400 border-zinc-200 cursor-not-allowed opacity-75';
        return (
          '<button type="button" ' + (isPassed ? 'data-reg-action="jump-step" data-step="' + st.step + '"' : 'disabled') + ' class="p-2.5 rounded border text-left transition-all ' + cls + '">' +
            '<div class="flex items-center justify-between text-xs font-bold">' +
              '<span>' + esc(st.title) + '</span>' +
              (isPassed ? icon('check', 'w-3.5 h-3.5 text-emerald-600') : '') +
            '</div>' +
            '<div class="text-[10px] mt-0.5 truncate ' + (isActive ? 'text-zinc-300' : 'text-zinc-500') + '">' + esc(st.desc) + '</div>' +
          '</button>'
        );
      })
      .join('');

    return (
      '<div class="bg-white border-2 border-zinc-800 rounded-lg p-5 sm:p-6 shadow-xs mb-6 relative overflow-hidden">' +
        '<div class="absolute top-0 right-0 bg-zinc-900 text-white font-mono text-[9px] uppercase px-3 py-1 font-bold tracking-widest rounded-bl">' +
          'FORM WIREFRAME // ID: FORM-BIB-' + esc(city.id.toUpperCase()) +
        '</div>' +
        '<div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-200 pb-4">' +
          '<div>' +
            '<div class="flex flex-wrap items-center gap-2 mb-1">' +
              '<span class="w-2.5 h-2.5 rounded-full bg-zinc-900 inline-block animate-pulse"></span>' +
              '<span class="text-[11px] font-mono uppercase tracking-wider text-zinc-600 font-bold">CỔNG ĐĂNG KÝ VẬN ĐỘNG VIÊN CHÍNH THỨC</span>' +
              '<span class="text-[10px] font-mono bg-zinc-100 border border-zinc-300 px-1.5 py-0.5 rounded text-zinc-800 font-semibold">CHỨNG NHẬN AIMS</span>' +
            '</div>' +
            '<h1 class="text-2xl sm:text-3xl font-black uppercase tracking-tight text-zinc-950 font-mono">VNEXPRESS MARATHON ' + esc(city.name) + ' 2026</h1>' +
            '<p class="text-xs text-zinc-600 mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">' +
              '<span class="flex items-center gap-1">' + icon('calendar', 'w-3.5 h-3.5 text-zinc-700') + '<span>Ngày thi đấu: <strong>' + esc(city.date) + '</strong></span></span>' +
              '<span class="flex items-center gap-1">' + icon('map-pin', 'w-3.5 h-3.5 text-zinc-700') + '<span>Địa điểm: <strong>TP. ' + esc(city.name) + '</strong></span></span>' +
              '<span class="flex items-center gap-1">' + icon('clock', 'w-3.5 h-3.5 text-zinc-700') + '<span>Giờ xuất phát: <strong>03:00 - 05:30 Sáng</strong></span></span>' +
            '</p>' +
          '</div>' +
          (function () {
            var phase = VM.state.eventPhase || 'prep-race';
            var phaseTitle = city.isCompleted
              ? 'ĐÃ KẾT THÚC GIẢI ĐẤU'
              : phase === 'pre-race'
              ? 'SUPER EARLY BIRD'
              : phase === 'post-race'
              ? 'ĐÃ ĐÓNG CỔNG ĐĂNG KÝ'
              : 'EARLY BIRD TẬP TRUNG';
            var soldPct = city.isCompleted || phase === 'post-race' ? 100 : phase === 'pre-race' ? 35 : 82;
            return (
              '<div class="flex flex-col sm:items-end justify-center bg-zinc-50 border border-zinc-300 p-3 rounded shrink-0 font-mono">' +
                '<div class="text-[10px] text-zinc-500 uppercase tracking-wider">GIAI ĐOẠN ĐANG MỞ:</div>' +
                '<div class="text-sm font-black text-zinc-900 uppercase">' + esc(phaseTitle) + '</div>' +
                '<div class="flex items-center gap-2 mt-1 text-[11px] text-zinc-700">' +
                  '<div class="w-24 bg-zinc-200 h-2 rounded-full overflow-hidden"><div class="bg-zinc-900 h-full" style="width:' + soldPct + '%"></div></div>' +
                  '<span>Đã bán ' + soldPct + '%</span>' +
                '</div>' +
              '</div>'
            );
          })() +
        '</div>' +
        '<div class="pt-4"><div class="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono">' + stepperHtml + '</div></div>' +
      '</div>'
    );
  }

  function renderAnnotations() {
    if (!R.state.showWireframeAnnotations) return '';
    return (
      '<div class="mb-6 p-3.5 bg-zinc-950 text-zinc-300 border-2 border-dashed border-zinc-700 rounded text-xs font-mono space-y-1.5">' +
        '<div class="flex items-center justify-between text-white font-bold border-b border-zinc-800 pb-1">' +
          '<span class="flex items-center gap-1.5 text-amber-300">' + icon('info', 'w-3.5 h-3.5') + '<span>CHÚ THÍCH ARCHITECTURE &amp; DATABASE SCHEMA (LARAVEL / PHP 8)</span></span>' +
          '<span class="text-[10px] text-zinc-500 uppercase">Giai đoạn: Thiết kế Wireframe &amp; UI Validation</span>' +
        '</div>' +
        '<p class="text-[11px] text-zinc-400 leading-relaxed">' +
          '• <strong>Flow hoạt động:</strong> Toàn bộ dữ liệu đang chạy qua <code>VM.services.api.registrations.createUnpaidBib()</code> và lưu tạm thời trên Client State / LocalStorage (không ghi vào DB).<br/>' +
          '• <strong>Backend Mapping:</strong> Controller phụ trách là <code>RegistrationController::store()</code> nhận payload qua route <code>POST /api/v1/{racename}/register/hold</code>.<br/>' +
          '• <strong>Bảng cơ sở dữ liệu:</strong> <code>bib_registrations</code> (<code>user_id, race_id, distance, bib_name, shirt_size, corral, waiver_agreed</code>) và bảng phụ <code>registration_addons</code>.' +
        '</p>' +
      '</div>'
    );
  }

  function renderSavedToast() {
    if (!R.state.savedToCartToast) return '';
    return (
      '<div class="mb-6 p-4 bg-zinc-900 text-white border-2 border-zinc-950 rounded-lg font-mono text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">' +
        '<div class="flex items-center gap-2.5">' +
          icon('check-circle', 'w-5 h-5 text-white shrink-0') +
          '<div>' +
            '<span class="font-bold uppercase tracking-wider block text-white">ĐÃ LƯU GÓI BIB VÀO GIỎ HÀNG THÀNH CÔNG!</span>' +
            '<span class="text-zinc-300 text-[11px]">' + esc(R.state.savedToCartToast) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="flex items-center gap-2 shrink-0 self-end sm:self-auto">' +
          '<a href="' + esc(VM.utils.url('cart')) + '" class="px-3 py-1.5 bg-white text-zinc-950 font-bold text-xs rounded hover:bg-zinc-200 transition-colors">Xem Giỏ hàng →</a>' +
          '<button type="button" data-reg-action="dismiss-saved-toast" class="p-1 text-zinc-400 hover:text-white transition-colors cursor-pointer" title="Đóng thông báo">✕</button>' +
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
