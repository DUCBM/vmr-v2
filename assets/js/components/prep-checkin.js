(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var pad2 = VM.utils.pad2;
  var icon = VM.icons;

  var timerId = null;
  var state = {
    searchQuery: '42089',
    currentRunner: null,
    hasSearched: false,
    isSearching: false,
    downloadSuccess: false,
    expoConfig: null,
    timeLeft: { days: 3, hours: 14, minutes: 25, seconds: 40 },
  };
  var currentSelector = null;

  function clearTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function updateClockDom() {
    if (!currentSelector) return;
    var $root = $(currentSelector);
    $root.find('[data-cd="days"]').text(pad2(state.timeLeft.days));
    $root.find('[data-cd="hours"]').text(pad2(state.timeLeft.hours));
    $root.find('[data-cd="minutes"]').text(pad2(state.timeLeft.minutes));
    $root.find('[data-cd="seconds"]').text(pad2(state.timeLeft.seconds));
  }

  function startTimer() {
    clearTimer();
    timerId = setInterval(function () {
      var t = state.timeLeft;
      if (t.seconds > 0) {
        t.seconds -= 1;
      } else if (t.minutes > 0) {
        t.minutes -= 1;
        t.seconds = 59;
      } else if (t.hours > 0) {
        t.hours -= 1;
        t.minutes = 59;
        t.seconds = 59;
      } else if (t.days > 0) {
        t.days -= 1;
        t.hours = 23;
        t.minutes = 59;
        t.seconds = 59;
      }
      updateClockDom();
    }, 1000);
  }

  function renderResultArea() {
    if (state.isSearching) {
      return (
        '<div class="py-12 flex flex-col items-center justify-center gap-3">' +
        icon('loader-2', 'w-8 h-8 animate-spin text-zinc-700') +
        '<span class="text-xs font-mono text-zinc-500">Đang tra cứu dữ liệu từ hệ thống...</span>' +
        '</div>'
      );
    }

    if (state.hasSearched && !state.currentRunner) {
      return (
        '<div class="p-8 text-center border border-zinc-200 bg-zinc-50 rounded-lg space-y-2">' +
        icon('alert-triangle', 'w-8 h-8 text-zinc-400 mx-auto') +
        '<h4 class="text-sm font-bold font-mono text-zinc-800">Không tìm thấy thông tin đăng ký</h4>' +
        '<p class="text-xs text-zinc-500 max-w-md mx-auto">' +
        'Vui lòng kiểm tra lại số BIB hoặc số CCCD chính xác như đã đăng ký trên cổng thông tin vé.' +
        '</p>' +
        '</div>'
      );
    }

    if (!state.currentRunner) return '';

    var r = state.currentRunner;
    var expo = state.expoConfig || {};
    var qrCodeText = 'VMNT26-' + r.bib + '-' + String(r.tshirtSize || '').replace(/\s+/g, '');

    return (
      '<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">' +
      /* Left 8 Cols: Electronic Pass Card */
      '<div class="lg:col-span-8 border-2 border-zinc-900 bg-white rounded-lg overflow-hidden shadow-sm">' +
      '<div class="bg-zinc-900 text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">' +
      '<div class="flex items-center gap-2.5">' +
      '<span class="w-7 h-7 bg-white text-zinc-950 font-mono font-black text-xs flex items-center justify-center rounded">VM</span>' +
      '<div>' +
      '<div class="font-mono font-bold text-xs uppercase tracking-wider">PHIẾU XÁC NHẬN NHẬN RACEKIT // CHECK-IN PASS</div>' +
      '<div class="text-[10px] text-zinc-400 font-mono">VNEXPRESS MARATHON NHA TRANG 2026</div>' +
      '</div>' +
      '</div>' +
      '<div class="flex items-center gap-2">' +
      '<span class="px-2 py-0.5 bg-zinc-800 border border-zinc-700 text-zinc-200 text-[10px] font-mono rounded font-bold">HỢP LỆ</span>' +
      '</div>' +
      '</div>' +
      '<div class="p-5 sm:p-6 space-y-6">' +
      /* Main Identity Row */
      '<div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-200 pb-5">' +
      '<div>' +
      '<span class="text-[10px] font-mono uppercase text-zinc-500 font-bold tracking-wider">VẬN ĐỘNG VIÊN</span>' +
      '<h3 class="text-xl sm:text-2xl font-black font-mono text-zinc-950 uppercase tracking-tight">' +
      esc(r.name) +
      '</h3>' +
      '<div class="flex items-center gap-3 text-xs text-zinc-600 font-mono mt-1 flex-wrap">' +
      '<span>Cự ly: <strong class="text-zinc-900">' + esc(r.distance) + '</strong></span>' +
      '<span>•</span>' +
      '<span>Xuất phát: <strong class="text-zinc-900">' + esc(r.startTime) + '</strong></span>' +
      '</div>' +
      '</div>' +
      '<div class="bg-zinc-100 border-2 border-zinc-900 px-5 py-2.5 rounded text-center shrink-0">' +
      '<span class="text-[10px] font-mono font-bold uppercase text-zinc-600 tracking-widest block">SỐ BIB CHÍNH THỨC</span>' +
      '<span class="text-3xl sm:text-4xl font-black font-mono text-zinc-950 tracking-tight">' +
      esc(r.bib) +
      '</span>' +
      '</div>' +
      '</div>' +
      /* Expo Dispatch & Kit Logistics Row */
      '<div class="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">' +
      '<div class="border border-zinc-300 bg-zinc-50 p-3.5 rounded">' +
      '<span class="text-[10px] text-zinc-500 uppercase font-bold block mb-1">BÀN PHÁT RACEKIT</span>' +
      '<span class="font-bold text-zinc-900 text-sm block">' + esc(r.expoDesk) + '</span>' +
      '<span class="text-[10px] text-zinc-500 mt-0.5 block">Xuất trình CCCD tại bàn</span>' +
      '</div>' +
      '<div class="border border-zinc-300 bg-zinc-50 p-3.5 rounded">' +
      '<span class="text-[10px] text-zinc-500 uppercase font-bold block mb-1">SIZE ÁO ĐĂNG KÝ</span>' +
      '<span class="font-bold text-zinc-900 text-sm block">' + esc(r.tshirtSize) + '</span>' +
      '<span class="text-[10px] text-zinc-500 mt-0.5 block">Đã đóng gói theo BIB</span>' +
      '</div>' +
      '<div class="border border-zinc-300 bg-zinc-50 p-3.5 rounded">' +
      '<span class="text-[10px] text-zinc-500 uppercase font-bold block mb-1">KHU VỰC XUẤT PHÁT</span>' +
      '<span class="font-bold text-zinc-900 text-sm block">' + esc(r.corral) + '</span>' +
      '<span class="text-[10px] text-zinc-500 mt-0.5 block">Tập trung trước 30 phút</span>' +
      '</div>' +
      '</div>' +
      /* QR Code & Check-in Verification Box */
      '<div class="border border-dashed border-zinc-400 bg-zinc-50 p-4 rounded-lg flex flex-col sm:flex-row items-center justify-between gap-4">' +
      '<div class="flex items-center gap-3.5">' +
      '<div class="w-20 h-20 bg-white border border-zinc-300 p-1.5 rounded flex items-center justify-center shrink-0">' +
      icon('qr-code', 'w-full h-full text-zinc-900') +
      '</div>' +
      '<div>' +
      '<div class="font-mono font-bold text-xs text-zinc-900 uppercase">MÃ ĐỐI SOÁT CHECK-IN EXPO</div>' +
      '<div class="font-mono text-[11px] text-zinc-500 mt-0.5">' + esc(qrCodeText) + '</div>' +
      '<div class="text-[10px] text-zinc-500 mt-1 flex items-center gap-1">' +
      icon('check-circle', 'w-3.5 h-3.5 text-zinc-800') +
      '<span>Miễn trừ trách nhiệm: <strong>ĐÃ KÝ ĐIỆN TỬ</strong></span>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '<div class="flex items-center gap-2 w-full sm:w-auto">' +
      '<button type="button" data-action="download-qr" class="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 bg-zinc-900 hover:bg-black text-white font-mono font-bold text-xs rounded transition-colors cursor-pointer">' +
      icon('download', 'w-3.5 h-3.5') +
      '<span>' + (state.downloadSuccess ? 'ĐÃ LƯU ẢNH QR!' : 'LƯU QR CHECK-IN') + '</span>' +
      '</button>' +
      '<a href="#race-info" data-action="go-race-info" class="px-3 py-2 bg-zinc-100 hover:bg-zinc-200 border border-zinc-300 text-zinc-800 font-mono text-xs rounded transition-colors cursor-pointer">' +
      'Xem lịch nhận' +
      '</a>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      /* Right 4 Cols: Essential Expo Guidelines & Checklist */
      '<div class="lg:col-span-4 border border-zinc-300 bg-zinc-50 rounded p-5 space-y-4 text-xs">' +
      '<div class="border-b border-zinc-200 pb-2.5">' +
      '<span class="text-[10px] font-mono font-bold uppercase text-zinc-500 tracking-wider">QUY ĐỊNH NHẬN RACEKIT</span>' +
      '<h3 class="font-bold font-mono text-sm text-zinc-900 mt-0.5">GIẤY TỜ CẦN CHUẨN BỊ KHI ĐẾN EXPO</h3>' +
      '</div>' +
      '<div class="space-y-3">' +
      '<div class="flex items-start gap-2.5">' +
      '<span class="w-5 h-5 rounded-full bg-zinc-900 text-white font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">1</span>' +
      '<div>' +
      '<strong class="text-zinc-900">Giấy tờ tùy thân gốc:</strong>' +
      '<p class="text-zinc-600 mt-0.5 text-[11px]">CCCD / Hộ chiếu bản gốc hoặc ứng dụng VNeID mức 2 trùng khớp tên đăng ký.</p>' +
      '</div>' +
      '</div>' +
      '<div class="flex items-start gap-2.5">' +
      '<span class="w-5 h-5 rounded-full bg-zinc-900 text-white font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">2</span>' +
      '<div>' +
      '<strong class="text-zinc-900">Mã QR Check-in:</strong>' +
      '<p class="text-zinc-600 mt-0.5 text-[11px]">Lưu ảnh QR Code trên phiếu này hoặc mở email xác nhận để quét mã tại bàn phát Racekit.</p>' +
      '</div>' +
      '</div>' +
      '<div class="flex items-start gap-2.5">' +
      '<span class="w-5 h-5 rounded-full bg-zinc-900 text-white font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">3</span>' +
      '<div>' +
      '<strong class="text-zinc-900">Trường hợp nhận hộ / Ủy quyền:</strong>' +
      '<p class="text-zinc-600 mt-0.5 text-[11px]">Cần mang Giấy ủy quyền in có chữ ký người chạy, bản photo CCCD người chạy và CCCD người nhận hộ.</p>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '<div class="bg-white border border-zinc-200 p-3 rounded font-mono text-[11px] space-y-1.5">' +
      '<div class="text-zinc-500 uppercase text-[9px]">KHUNG GIỜ PHÁT RACEKIT:</div>' +
      '<div class="flex justify-between border-b border-zinc-100 pb-1">' +
      '<span>' + esc(expo.timeDay1 || 'Thứ 6 (22/08):') + '</span>' +
      '<span class="font-bold text-zinc-900">08:30 - 18:30</span>' +
      '</div>' +
      '<div class="flex justify-between">' +
      '<span>' + esc(expo.timeDay2 || 'Thứ 7 (23/08):') + '</span>' +
      '<span class="font-bold text-zinc-900">08:00 - 18:00</span>' +
      '</div>' +
      '</div>' +
      '<div class="pt-2 border-t border-zinc-200 text-[11px] text-zinc-500 flex items-center justify-between">' +
      '<span>Hỗ trợ kỹ thuật BIB:</span>' +
      '<span class="font-mono font-bold text-zinc-900">0966.559.155</span>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  }

  function renderHtml() {
    var rkStatus = VM.state.racekitStatus || 'upcoming';
    var badgeLabel =
      rkStatus === 'distributing'
        ? 'ĐANG MỞ CỔNG PHÁT RACEKIT'
        : rkStatus === 'closed'
        ? 'ĐÃ ĐÓNG CỔNG NHẬN KIT'
        : 'CHUẨN BỊ THI ĐẤU & THÔNG TIN EXPO';
    var subNote =
      rkStatus === 'distributing' ? 'Hội chợ Expo Quảng trường 2/4' : 'Đã đóng cổng bán vé';

    var sampleBibs = ['42089', '42195', '21045', '21804', '10512'];
    var samplesHtml = sampleBibs
      .map(function (b) {
        return (
          '<button type="button" data-sample-bib="' + b + '" class="px-2 py-0.5 bg-white border border-dashed border-zinc-400 hover:border-zinc-800 rounded text-zinc-700 hover:text-black transition-colors cursor-pointer">' +
          'BIB #' + b +
          '</button>'
        );
      })
      .join('');

    return (
      '<section id="prep-checkin" class="w-full bg-white border-b border-zinc-300 py-10 px-4 lg:px-8 scroll-mt-24">' +
      '<div class="max-w-7xl mx-auto space-y-8">' +
      /* Top Header & Countdown Grid */
      '<div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-zinc-300 pb-6">' +
      '<div class="space-y-1.5 max-w-2xl">' +
      '<div class="flex items-center gap-2 flex-wrap">' +
      '<span class="w-2.5 h-2.5 bg-zinc-900 rounded-full animate-pulse"></span>' +
      '<span class="text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-900 bg-zinc-100 border border-zinc-300 px-2 py-0.5 rounded">' +
      'GIAI ĐOẠN 2 // ' + badgeLabel +
      '</span>' +
      '<span class="text-[11px] font-mono text-zinc-500 hidden sm:inline">' + subNote + '</span>' +
      '</div>' +
      '<h2 class="text-2xl sm:text-3xl font-black uppercase tracking-tight text-zinc-900 font-mono">' +
      'TRA CỨU BIB & THỦ TỤC CHECK-IN RACEKIT' +
      '</h2>' +
      '<p class="text-xs text-zinc-600 leading-relaxed">' +
      'Vui lòng kiểm tra kỹ thông tin số BIB, size áo, bàn phát Racekit và xuất trình mã QR cá nhân kèm giấy tờ tùy thân (CCCD) tại ngày hội Expo.' +
      '</p>' +
      '</div>' +
      /* Countdown Clock Box */
      '<div class="bg-zinc-950 text-white border border-zinc-800 rounded-lg p-3.5 sm:p-4 shrink-0 shadow-sm flex flex-col items-center sm:items-end">' +
      '<div class="text-[10px] font-mono text-zinc-400 uppercase tracking-widest flex items-center gap-1.5 mb-2">' +
      icon('clock', 'w-3.5 h-3.5 text-zinc-300 animate-pulse') +
      '<span>ĐẾM NGƯỢC GIỜ XUẤT PHÁT 42KM</span>' +
      '</div>' +
      '<div class="flex items-center gap-2 sm:gap-2.5 font-mono">' +
      '<div class="flex flex-col items-center">' +
      '<span data-cd="days" class="text-2xl sm:text-3xl font-black bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded">' + pad2(state.timeLeft.days) + '</span>' +
      '<span class="text-[9px] text-zinc-500 uppercase mt-1">NGÀY</span>' +
      '</div>' +
      '<span class="text-xl font-bold text-zinc-600 mb-4">:</span>' +
      '<div class="flex flex-col items-center">' +
      '<span data-cd="hours" class="text-2xl sm:text-3xl font-black bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded">' + pad2(state.timeLeft.hours) + '</span>' +
      '<span class="text-[9px] text-zinc-500 uppercase mt-1">GIỜ</span>' +
      '</div>' +
      '<span class="text-xl font-bold text-zinc-600 mb-4">:</span>' +
      '<div class="flex flex-col items-center">' +
      '<span data-cd="minutes" class="text-2xl sm:text-3xl font-black bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded">' + pad2(state.timeLeft.minutes) + '</span>' +
      '<span class="text-[9px] text-zinc-500 uppercase mt-1">PHÚT</span>' +
      '</div>' +
      '<span class="text-xl font-bold text-zinc-600 mb-4">:</span>' +
      '<div class="flex flex-col items-center">' +
      '<span data-cd="seconds" class="text-2xl sm:text-3xl font-black bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded text-zinc-200">' + pad2(state.timeLeft.seconds) + '</span>' +
      '<span class="text-[9px] text-zinc-500 uppercase mt-1">GIÂY</span>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      /* Search Bar Block */
      '<div class="border border-zinc-300 bg-zinc-50 p-6 rounded-lg space-y-4">' +
      '<div class="max-w-2xl mx-auto text-center space-y-1">' +
      '<h3 class="text-sm font-bold uppercase tracking-wider text-zinc-900 font-mono">NHẬP SỐ BIB HOẶC SỐ CMND / CCCD ĐỂ TRA CỨU</h3>' +
      '<p class="text-xs text-zinc-500">Hệ thống sẽ hiển thị thẻ nhận Racekit điện tử kèm mã QR check-in tại bàn Expo</p>' +
      '</div>' +
      '<form data-form="prep-search" class="max-w-xl mx-auto flex items-center gap-2">' +
      '<div class="relative flex-1">' +
      icon('search', 'w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2') +
      '<input type="text" data-input="prep-query" value="' + esc(state.searchQuery) + '" placeholder="Nhập BIB (vd: 42089, 42195, 21045) hoặc CCCD..." class="w-full pl-9 pr-3 py-2.5 bg-white border border-zinc-400 focus:border-zinc-900 rounded font-mono text-xs text-zinc-900 outline-none placeholder:text-zinc-400" />' +
      '</div>' +
      '<button type="submit" ' + (state.isSearching ? 'disabled' : '') + ' class="px-5 py-2.5 bg-zinc-900 hover:bg-black text-white font-mono font-bold text-xs rounded uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1.5 disabled:opacity-70 shrink-0">' +
      (state.isSearching
        ? icon('loader-2', 'w-3.5 h-3.5 animate-spin') + '<span>Đang tìm...</span>'
        : '<span>Tra cứu</span>') +
      '</button>' +
      '</form>' +
      '<div class="flex flex-wrap items-center justify-center gap-2 text-[11px] font-mono text-zinc-500 pt-1">' +
      '<span>Mẫu thử nghiệm:</span>' +
      samplesHtml +
      '</div>' +
      '</div>' +
      '<div data-slot="prep-result">' + renderResultArea() + '</div>' +
      '</div>' +
      '</section>'
    );
  }

  function updateResult() {
    if (!currentSelector) return;
    var $root = $(currentSelector);
    $root.find('[data-slot="prep-result"]').html(renderResultArea());
    var $btn = $root.find('form[data-form="prep-search"] button[type="submit"]');
    $btn.prop('disabled', state.isSearching);
    $btn.html(
      state.isSearching
        ? icon('loader-2', 'w-3.5 h-3.5 animate-spin') + '<span>Đang tìm...</span>'
        : '<span>Tra cứu</span>'
    );
  }

  function doSearch(query) {
    var q = String(query || '').trim();
    state.searchQuery = q;
    if (!q) {
      state.currentRunner = null;
      state.hasSearched = true;
      updateResult();
      return;
    }

    state.isSearching = true;
    updateResult();

    VM.services.api.checkin
      .lookup(q)
      .then(function (res) {
        if (res.success && res.data) {
          state.currentRunner = res.data;
        } else {
          state.currentRunner = {
            name: q.toUpperCase(),
            bib: /^\d+$/.test(q) ? q : '42' + Math.floor(100 + Math.random() * 899),
            distance: '42.195KM (Full Marathon)',
            gender: 'Nam',
            birthYear: 1992,
            corral: 'Corral A (Sub 3:30)',
            startTime: '03:00:00 Sáng',
            tshirtSize: 'Nam - Size L',
            expoDesk: 'Bàn 04 // Khu vực 42K',
            emergencyContact: '0912.345.678 (Người thân)',
            waiverSigned: true,
          };
        }
      })
      .catch(function () {
        state.currentRunner = null;
      })
      .then(function () {
        state.isSearching = false;
        state.hasSearched = true;
        updateResult();
      });
  }

  function bindEvents($root) {
    $root.off('.vmPrep');

    $root.on('submit.vmPrep', 'form[data-form="prep-search"]', function (e) {
      e.preventDefault();
      var val = $root.find('[data-input="prep-query"]').val();
      doSearch(val);
    });

    $root.on('click.vmPrep', '[data-sample-bib]', function () {
      var bib = String($(this).data('sample-bib'));
      $root.find('[data-input="prep-query"]').val(bib);
      state.searchQuery = bib;
      state.isSearching = true;
      updateResult();
      VM.services.api.checkin.lookup(bib).then(function (res) {
        state.isSearching = false;
        if (res.success && res.data) {
          state.currentRunner = res.data;
          state.hasSearched = true;
        }
        updateResult();
      });
    });

    $root.on('click.vmPrep', '[data-action="download-qr"]', function () {
      state.downloadSuccess = true;
      updateResult();
      if (VM.components.toast) {
        VM.components.toast.show('Đã lưu ảnh mã QR Check-in Racekit!');
      }
      setTimeout(function () {
        state.downloadSuccess = false;
        updateResult();
      }, 3000);
    });

    $root.on('click.vmPrep', '[data-action="go-race-info"]', function (e) {
      e.preventDefault();
      VM.store.navigateSection('race-info');
    });
  }

  VM.components.prepCheckin = {
    render: function (selector) {
      currentSelector = selector;
      var $root = $(selector);
      if (!$root.length) return;

      $root.html(renderHtml());
      bindEvents($root);
      startTimer();

      VM.services.api.expo.getConfig().then(function (res) {
        if (res.success) {
          state.expoConfig = res.data;
          updateResult();
        }
      });

      if (!state.currentRunner) {
        VM.services.api.checkin.lookup('42089').then(function (res) {
          if (res.success && res.data) {
            state.currentRunner = res.data;
            state.hasSearched = true;
            updateResult();
          }
        });
      }
    },
    destroy: function () {
      clearTimer();
    },
  };
})(window, jQuery);
