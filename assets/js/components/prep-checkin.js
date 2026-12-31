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

  function renderCompactBrand() {
    if (VM.components.brandLogo) {
      return VM.components.brandLogo({ theme: 'light', compact: true, showSubtitle: false });
    }
    return '<svg viewBox="0 0 53 46" class="h-6 w-auto shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M39.3024 0H13.1008L0 23L13.1008 46H39.3024L52.4017 23L39.3024 0ZM10.1942 35.7938L5.82872 28.1232L11.6418 17.917L16.0059 25.5818L10.1942 35.7938ZM13.1079 15.3468L17.4776 7.67769L26.2016 23.0058L34.9298 7.67769L39.2953 15.341L26.2016 38.341L13.1079 15.3468ZM36.3958 25.5861L40.7599 17.9213L46.573 28.1276L42.2089 35.7923L36.3958 25.5861Z" fill="#9F1239"/></svg>';
  }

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

  function getViewCtx() {
    var ctx = VM.components.header && typeof VM.components.header.getViewContext === 'function'
      ? VM.components.header.getViewContext()
      : null;
    if (ctx) return ctx;
    return {
      cityId: VM.state.activeCity || 'nhatrang',
      cityName: 'NHA TRANG',
      year: 2026,
      date: '23/08/2026',
      status: 'upcoming',
      isCompleted: false,
      exists: true,
      hasDedicatedContent: true,
      isArchiveSeason: false,
    };
  }

  function renderResultArea() {
    var ctx = getViewCtx();
    var isNtDemo = ctx.exists !== false && ctx.cityId === 'nhatrang' && Number(ctx.year) === 2026;
    if (state.isSearching) {
      return (
        '<div class="py-12 flex flex-col items-center justify-center gap-3">' +
          icon('loader-2', 'w-7 h-7 animate-spin text-vm-brand') +
          '<span class="text-xs font-sans text-vm-ink-muted">Đang tra cứu thông tin đăng ký...</span>' +
        '</div>'
      );
    }

    if (state.hasSearched && !state.currentRunner) {
      return (
        '<div class="p-10 text-center bg-vm-subtle rounded-vm-lg space-y-2">' +
          icon('alert-triangle', 'w-8 h-8 text-vm-warning mx-auto') +
          '<h4 class="text-sm font-bold font-sans text-vm-ink">Không tìm thấy thông tin đăng ký</h4>' +
          '<p class="text-xs font-sans text-vm-ink-muted max-w-md mx-auto">' +
            'Vui lòng kiểm tra lại số BIB hoặc số CCCD chính xác như đã đăng ký trên cổng thông tin vé.' +
          '</p>' +
        '</div>'
      );
    }

    if (!state.currentRunner) return '';

    var r = state.currentRunner;
    var expo = state.expoConfig || {};
    var qrCodeText = (isNtDemo ? 'VMNT26-' : 'DEMO-') + r.bib + '-' + String(r.tshirtSize || '').replace(/\s+/g, '');

    return (
      '<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">' +
        '<div class="lg:col-span-8 bg-vm-subtle border-t-2 border-t-vm-brand rounded-vm-lg overflow-hidden flex flex-col">' +
          '<div class="bg-vm-muted/60 px-6 py-4 flex flex-wrap items-center justify-between gap-3">' +
            '<div class="flex items-center gap-3 min-w-0">' +
              renderCompactBrand() +
              '<span class="w-px h-7 bg-vm-line shrink-0" aria-hidden="true"></span>' +
              '<div class="min-w-0">' +
                '<div class="font-sans font-bold text-xs text-vm-ink leading-tight">Phiếu xác nhận nhận Racekit</div>' +
                '<div class="text-[11px] text-vm-ink-muted font-sans mt-0.5">' + esc(ctx.cityName + ' ' + ctx.year) + (isNtDemo ? '' : ' · Minh họa') + '</div>' +
              '</div>' +
            '</div>' +
            '<span class="inline-flex items-center gap-1 px-2.5 py-1 bg-vm-success-bg text-vm-success-text text-[11px] font-sans font-semibold rounded-vm-sm whitespace-nowrap shrink-0">' +
              icon('check-circle', 'w-3 h-3 shrink-0') +
              '<span>' + (isNtDemo ? 'Hợp lệ' : 'Mẫu minh họa') + '</span>' +
            '</span>' +
          '</div>' +
          '<div class="p-6 flex-1 flex flex-col justify-between gap-6">' +
            '<div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">' +
              '<div class="min-w-0">' +
                '<span class="text-[11px] font-sans font-medium text-vm-ink-subtle">Vận động viên</span>' +
                '<h3 class="text-2xl sm:text-3xl font-display font-extrabold text-vm-navy uppercase tracking-tight leading-tight mt-1">' + esc(r.name) + '</h3>' +
                '<div class="flex items-center gap-3 text-xs text-vm-ink-muted font-sans mt-2 flex-wrap">' +
                  '<span>Cự ly: <strong class="text-vm-ink">' + esc(r.distance) + '</strong></span>' +
                  '<span class="text-vm-line">·</span>' +
                  '<span>Xuất phát: <strong class="font-mono vm-tabular text-vm-ink">' + esc(r.startTime) + '</strong></span>' +
                '</div>' +
              '</div>' +
              '<div class="bg-vm-brand-soft px-6 py-3 rounded-vm-md text-center shrink-0">' +
                '<span class="text-[10px] font-sans font-semibold uppercase text-vm-brand tracking-wider block">Số BIB</span>' +
                '<span class="text-3xl sm:text-4xl font-display font-extrabold vm-tabular text-vm-brand leading-none mt-1 block">' + esc(r.bib) + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">' +
              '<div class="bg-vm-surface p-4 rounded-vm-md flex flex-col justify-between gap-1">' +
                '<span class="text-[11px] font-sans text-vm-ink-subtle block">Bàn phát Racekit</span>' +
                '<span class="font-sans font-bold text-vm-navy text-sm block">' + esc(r.expoDesk) + '</span>' +
                '<span class="text-[11px] font-sans text-vm-ink-muted block">Xuất trình CCCD tại bàn</span>' +
              '</div>' +
              '<div class="bg-vm-surface p-4 rounded-vm-md flex flex-col justify-between gap-1">' +
                '<span class="text-[11px] font-sans text-vm-ink-subtle block">Size áo đăng ký</span>' +
                '<span class="font-sans font-bold text-vm-navy text-sm block">' + esc(r.tshirtSize) + '</span>' +
                '<span class="text-[11px] font-sans text-vm-ink-muted block">Đã đóng gói theo BIB</span>' +
              '</div>' +
              '<div class="bg-vm-surface p-4 rounded-vm-md flex flex-col justify-between gap-1">' +
                '<span class="text-[11px] font-sans text-vm-ink-subtle block">Khu vực xuất phát</span>' +
                '<span class="font-sans font-bold text-vm-navy text-sm block">' + esc(r.corral) + '</span>' +
                '<span class="text-[11px] font-sans text-vm-ink-muted block">Tập trung trước 30 phút</span>' +
              '</div>' +
            '</div>' +
            '<div class="bg-vm-surface p-4 rounded-vm-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">' +
              '<div class="flex items-center gap-4 min-w-0">' +
                '<div class="w-20 h-20 bg-vm-subtle p-1.5 rounded-vm-md flex items-center justify-center shrink-0">' +
                  icon('qr-code', 'w-full h-full text-vm-navy') +
                '</div>' +
                '<div class="min-w-0 space-y-1">' +
                  '<div class="font-sans font-bold text-xs text-vm-navy">Mã đối soát Check-in Expo</div>' +
                  '<div class="font-mono text-xs text-vm-ink-secondary vm-tabular truncate">' + esc(qrCodeText) + '</div>' +
                  '<div class="text-[11px] font-sans text-vm-success-text pt-0.5 flex items-center gap-1.5 font-medium">' +
                    icon('check-circle', 'w-3.5 h-3.5 shrink-0') +
                    '<span>Đã ký miễn trừ trách nhiệm điện tử</span>' +
                  '</div>' +
                '</div>' +
              '</div>' +
              '<div class="flex flex-wrap items-center gap-2 w-full sm:w-auto shrink-0">' +
                '<button type="button" data-action="download-qr" class="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2.5 bg-vm-brand hover:bg-vm-brand-hover text-white font-sans font-semibold text-xs rounded-vm-md transition-colors cursor-pointer whitespace-nowrap vm-focus">' +
                  icon('download', 'w-3.5 h-3.5 shrink-0') +
                  '<span>' + (state.downloadSuccess ? 'Đã lưu ảnh QR' : 'Lưu QR check-in') + '</span>' +
                '</button>' +
                '<a href="#race-info" data-action="go-race-info" class="flex-1 sm:flex-initial flex items-center justify-center px-4 py-2.5 bg-vm-muted hover:bg-vm-navy text-vm-navy hover:text-white font-sans font-semibold text-xs rounded-vm-md transition-colors cursor-pointer whitespace-nowrap vm-focus">Xem lịch nhận</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="lg:col-span-4 bg-vm-subtle rounded-vm-lg p-6 flex flex-col justify-between gap-6 text-xs font-sans">' +
          '<div class="space-y-5">' +
            '<div>' +
              '<span class="text-[11px] font-semibold text-vm-brand">Quy định nhận Racekit</span>' +
              '<h3 class="font-display font-bold text-lg text-vm-navy uppercase mt-0.5 leading-tight">Giấy tờ cần chuẩn bị</h3>' +
            '</div>' +
            '<div class="space-y-4">' +
              '<div class="flex items-start gap-3">' +
                '<span class="w-5 h-5 rounded-full bg-vm-navy text-white font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">1</span>' +
                '<div class="min-w-0"><strong class="text-vm-ink">Giấy tờ tùy thân gốc</strong><p class="text-vm-ink-muted mt-0.5 text-[11px] leading-relaxed">CCCD / Hộ chiếu bản gốc hoặc ứng dụng VNeID mức 2 trùng khớp tên đăng ký.</p></div>' +
              '</div>' +
              '<div class="flex items-start gap-3">' +
                '<span class="w-5 h-5 rounded-full bg-vm-navy text-white font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">2</span>' +
                '<div class="min-w-0"><strong class="text-vm-ink">Mã QR Check-in</strong><p class="text-vm-ink-muted mt-0.5 text-[11px] leading-relaxed">Lưu ảnh QR trên phiếu này hoặc mở email xác nhận để quét tại quầy.</p></div>' +
              '</div>' +
              '<div class="flex items-start gap-3">' +
                '<span class="w-5 h-5 rounded-full bg-vm-navy text-white font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">3</span>' +
                '<div class="min-w-0"><strong class="text-vm-ink">Nhận hộ / Ủy quyền</strong><p class="text-vm-ink-muted mt-0.5 text-[11px] leading-relaxed">Mang giấy ủy quyền có chữ ký, bản sao CCCD người chạy và CCCD người nhận hộ.</p></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="space-y-3">' +
            '<div class="bg-vm-surface p-4 rounded-vm-md text-xs space-y-2.5">' +
              '<div class="text-vm-ink-subtle font-medium text-[11px]">Khung giờ phát Racekit</div>' +
              (function () {
                function splitExpoSlot(raw, fallbackLabel, fallbackTime) {
                  var text = String(raw || '').trim();
                  var m = text.match(/^(\d{2}:\d{2}\s*[-–]\s*\d{2}:\d{2})\s*\(([^)]+)\)$/);
                  if (m) return { label: m[2].trim(), time: m[1].replace('-', '–') };
                  if (text) return { label: text, time: '' };
                  return { label: fallbackLabel, time: fallbackTime };
                }
                var d1 = splitExpoSlot(expo.timeDay1, 'Ngày 1 (Chờ xác nhận)', '08:30 – 18:30');
                var d2 = splitExpoSlot(expo.timeDay2, 'Ngày 2 (Chờ xác nhận)', '08:30 – 18:00');
                return (
                  '<div class="flex items-center justify-between gap-3"><span class="text-vm-ink-secondary">' + esc(d1.label) + '</span><span class="font-mono font-bold vm-tabular text-vm-navy shrink-0">' + esc(d1.time) + '</span></div>' +
                  '<div class="flex items-center justify-between gap-3"><span class="text-vm-ink-secondary">' + esc(d2.label) + '</span><span class="font-mono font-bold vm-tabular text-vm-navy shrink-0">' + esc(d2.time) + '</span></div>'
                );
              })() +
            '</div>' +
            '<div class="px-1 text-xs text-vm-ink-muted flex items-center justify-between gap-2">' +
              '<span>Hỗ trợ BIB:</span>' +
              '<span class="font-mono font-bold vm-tabular text-vm-navy">0966 559 155</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderHtml() {
    var ctx = getViewCtx();
    if (ctx.exists === false) {
      return (
        '<section id="prep-checkin" class="w-full bg-vm-surface py-12 px-4 lg:px-8 xl:px-10 scroll-mt-24">' +
          '<div class="w-full max-w-[1840px] mx-auto bg-vm-subtle rounded-vm-lg p-6 text-center text-xs sm:text-sm font-sans text-vm-ink-muted">' +
            'Chưa có thông tin nhận Racekit cho chặng/mùa đã chọn.' +
          '</div>' +
        '</section>'
      );
    }

    var isArchive = !!(ctx.isCompleted || ctx.isArchiveSeason || (ctx.year && Number(ctx.year) < 2026));
    if (isArchive) {
      return (
        '<section id="prep-checkin" class="w-full bg-vm-surface py-12 lg:py-14 px-4 lg:px-8 xl:px-10 scroll-mt-24">' +
          '<div class="w-full max-w-[1840px] mx-auto bg-vm-subtle rounded-vm-lg p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">' +
            '<div class="space-y-1.5">' +
              '<div class="text-xs font-sans font-semibold text-vm-ink-muted">Dữ liệu lưu trữ · ' + esc(ctx.cityName + ' ' + ctx.year) + '</div>' +
              '<h2 class="text-xl sm:text-2xl font-display font-extrabold uppercase tracking-tight text-vm-navy">Cổng nhận Racekit đã đóng</h2>' +
              '<p class="text-xs sm:text-sm font-sans text-vm-ink-muted">Giải đã diễn ra ngày <span class="font-mono vm-tabular">' + esc(ctx.date || '') + '</span>. Bạn có thể xem lại kết quả và thư viện ảnh lưu trữ bên dưới.</p>' +
            '</div>' +
            '<button type="button" data-action="go-results" class="px-5 py-2.5 bg-vm-navy hover:bg-vm-navy-soft text-white rounded-vm-md text-xs font-sans font-semibold cursor-pointer shrink-0 vm-focus">Xem kết quả ' + esc(String(ctx.year)) + '</button>' +
          '</div>' +
        '</section>'
      );
    }

    var isFutureSelling = Number(ctx.year) > 2026;
    if (isFutureSelling) {
      var regHref = VM.components.header && typeof VM.components.header.getRegisterUrl === 'function'
        ? VM.components.header.getRegisterUrl(ctx.cityId, ctx.year)
        : VM.utils.editionUrl(ctx.cityId, ctx.year, true);
      return (
        '<section id="prep-checkin" class="w-full bg-vm-surface py-12 lg:py-14 px-4 lg:px-8 xl:px-10 scroll-mt-24">' +
          '<div class="w-full max-w-[1840px] mx-auto bg-vm-subtle rounded-vm-lg p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">' +
            '<div class="space-y-1.5">' +
              '<div class="text-xs font-sans font-semibold text-vm-success-text">Mở bán sớm · ' + esc(ctx.cityName + ' ' + ctx.year) + '</div>' +
              '<h2 class="text-xl sm:text-2xl font-display font-extrabold uppercase tracking-tight text-vm-navy">Cổng nhận Racekit chưa mở</h2>' +
              '<p class="text-xs sm:text-sm font-sans text-vm-ink-muted">Chặng <strong class="text-vm-ink">' + esc(ctx.cityName + ' ' + ctx.year) + '</strong> dự kiến thi đấu ngày <span class="font-mono vm-tabular">' + esc(ctx.date || 'Đang cập nhật') + '</span>. Hiện đang mở bán vé sớm (lịch Expo &amp; giá chi tiết đang cập nhật).</p>' +
            '</div>' +
            '<a href="' + esc(regHref) + '" class="px-5 py-2.5 bg-vm-brand hover:bg-vm-brand-hover text-white rounded-vm-md text-xs font-sans font-semibold cursor-pointer shrink-0 whitespace-nowrap vm-focus">Đăng ký vé ' + esc(String(ctx.year)) + '</a>' +
          '</div>' +
        '</section>'
      );
    }

    var isNtDemo = ctx.cityId === 'nhatrang' && Number(ctx.year) === 2026;
    var rkStatus = VM.state.racekitStatus || 'upcoming';
    var badgeLabel =
      rkStatus === 'distributing'
        ? 'Đang mở cổng phát Racekit'
        : rkStatus === 'closed'
        ? 'Đã đóng cổng nhận Kit'
        : 'Chuẩn bị thi đấu & Expo';
    var subNote = isNtDemo
      ? (rkStatus === 'distributing' ? 'Hội chợ Expo Quảng trường 2/4' : 'Đã đóng cổng bán vé')
      : 'Dữ liệu minh họa (Nha Trang 2026) · ' + ctx.cityName + ' ' + ctx.year + ' đang cập nhật';

    var sampleBibs = ['42089', '42195', '21045', '21804', '10512'];
    var samplesHtml = sampleBibs
      .map(function (b) {
        return (
          '<button type="button" data-sample-bib="' + b + '" class="px-3 py-1 bg-vm-surface hover:bg-vm-navy hover:text-white rounded-vm-md text-vm-ink-secondary font-mono text-[11px] vm-tabular transition-colors cursor-pointer">' +
            'BIB ' + b +
          '</button>'
        );
      })
      .join('');

    return (
      '<section id="prep-checkin" class="w-full bg-vm-surface py-14 lg:py-16 px-4 lg:px-8 xl:px-10 scroll-mt-24">' +
        '<div class="w-full max-w-[1840px] mx-auto space-y-10">' +
          '<div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6">' +
            '<div class="space-y-2 max-w-2xl">' +
              '<div class="flex items-center gap-2.5 flex-wrap">' +
                '<span class="text-[11px] font-sans font-semibold text-vm-brand">' + badgeLabel + '</span>' +
                '<span class="text-vm-line">·</span>' +
                '<span class="text-xs font-sans text-vm-ink-subtle">' + subNote + '</span>' +
              '</div>' +
              '<h2 class="text-2xl sm:text-3xl font-display font-extrabold uppercase tracking-tight text-vm-navy">Tra cứu BIB &amp; thủ tục nhận Racekit</h2>' +
              '<p class="text-xs sm:text-sm font-sans text-vm-ink-muted leading-relaxed">' +
                'Kiểm tra số BIB, size áo, bàn phát Racekit và xuất trình mã QR cá nhân kèm giấy tờ tùy thân tại ngày hội Expo.' +
              '</p>' +
            '</div>' +
            '<div class="bg-vm-navy text-white rounded-vm-lg p-5 shrink-0 flex flex-col items-center sm:items-end">' +
              '<div class="text-[11px] font-sans text-slate-300 flex items-center gap-1.5 mb-2.5">' +
                icon('clock', 'w-3.5 h-3.5 text-rose-400') +
                '<span>Đếm ngược xuất phát 42KM</span>' +
              '</div>' +
              '<div class="flex items-center gap-2 font-mono vm-tabular">' +
                '<div class="flex flex-col items-center"><span data-cd="days" class="text-2xl sm:text-3xl font-bold bg-vm-navy-soft px-3 py-1.5 rounded-vm-md">' + pad2(state.timeLeft.days) + '</span><span class="text-[9px] font-sans text-slate-400 mt-1">Ngày</span></div>' +
                '<span class="text-lg font-bold text-slate-500 mb-4">:</span>' +
                '<div class="flex flex-col items-center"><span data-cd="hours" class="text-2xl sm:text-3xl font-bold bg-vm-navy-soft px-3 py-1.5 rounded-vm-md">' + pad2(state.timeLeft.hours) + '</span><span class="text-[9px] font-sans text-slate-400 mt-1">Giờ</span></div>' +
                '<span class="text-lg font-bold text-slate-500 mb-4">:</span>' +
                '<div class="flex flex-col items-center"><span data-cd="minutes" class="text-2xl sm:text-3xl font-bold bg-vm-navy-soft px-3 py-1.5 rounded-vm-md">' + pad2(state.timeLeft.minutes) + '</span><span class="text-[9px] font-sans text-slate-400 mt-1">Phút</span></div>' +
                '<span class="text-lg font-bold text-slate-500 mb-4">:</span>' +
                '<div class="flex flex-col items-center"><span data-cd="seconds" class="text-2xl sm:text-3xl font-bold bg-vm-navy-soft px-3 py-1.5 rounded-vm-md text-rose-300">' + pad2(state.timeLeft.seconds) + '</span><span class="text-[9px] font-sans text-slate-400 mt-1">Giây</span></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="bg-vm-subtle p-7 sm:p-8 rounded-vm-lg space-y-5">' +
            '<div class="max-w-2xl mx-auto text-center space-y-1">' +
              '<h3 class="text-base font-display font-bold uppercase tracking-wide text-vm-navy">Nhập số BIB hoặc CMND / CCCD</h3>' +
              '<p class="text-xs font-sans text-vm-ink-muted">Hiển thị thẻ nhận Racekit điện tử kèm mã QR check-in tại quầy Expo</p>' +
            '</div>' +
            '<form data-form="prep-search" class="max-w-xl mx-auto flex items-center gap-2">' +
              '<div class="relative flex-1">' +
                icon('search', 'w-4 h-4 text-vm-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2') +
                '<input type="text" data-input="prep-query" value="' + esc(state.searchQuery) + '" placeholder="Nhập BIB (vd: 42089, 21045) hoặc số CCCD..." class="w-full pl-10 pr-3 py-3 bg-vm-surface border border-vm-line focus:border-vm-brand rounded-vm-md font-sans text-sm text-vm-ink outline-none placeholder:text-vm-ink-subtle" />' +
              '</div>' +
              '<button type="submit" ' + (state.isSearching ? 'disabled' : '') + ' class="px-5 py-3 bg-vm-brand hover:bg-vm-brand-hover text-white font-sans font-semibold text-xs rounded-vm-md transition-colors cursor-pointer flex items-center gap-1.5 disabled:opacity-70 shrink-0 vm-focus">' +
                (state.isSearching ? icon('loader-2', 'w-3.5 h-3.5 animate-spin') + '<span>Đang tìm...</span>' : '<span>Tra cứu</span>') +
              '</button>' +
            '</form>' +
            '<div class="flex flex-wrap items-center justify-center gap-2 text-[11px] font-sans text-vm-ink-muted">' +
              '<span>Tra cứu nhanh:</span>' +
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
            expoDesk: 'Bàn 04 · Khu vực 42K',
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

    $root.on('click.vmPrep', '[data-action="go-results"]', function () {
      VM.store.navigateSection('results');
    });
  }

  VM.components.prepCheckin = {
    render: function (selector) {
      currentSelector = selector;
      var $root = $(selector);
      if (!$root.length) return;

      var ctx = getViewCtx();
      $root.html(renderHtml());
      bindEvents($root);

      var skipLive = ctx.exists === false || ctx.isCompleted || ctx.isArchiveSeason || Number(ctx.year) !== 2026;
      if (skipLive) {
        clearTimer();
        return;
      }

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
