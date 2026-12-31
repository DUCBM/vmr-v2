(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;

  var activeDistance = '42KM';
  var DISTANCES = ['42KM', '21KM', '10KM', '5KM'];

  var DIST_COLORS = {
    '42KM': '#9F1239',
    '21KM': '#0B192C',
    '10KM': '#0F766E',
    '5KM': '#334155',
  };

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
      exists: true,
    };
  }

  function renderHtml() {
    var ctx = getViewCtx();
    if (ctx.exists === false) {
      return (
        '<section id="map" class="w-full bg-vm-canvas py-12 px-4 lg:px-8 xl:px-10 scroll-mt-24">' +
        '<div class="w-full max-w-[1840px] mx-auto bg-vm-surface rounded-vm-lg p-6 text-center text-xs sm:text-sm font-sans text-vm-ink-muted">' +
        'Chưa có sơ đồ đường chạy cho chặng/mùa đã chọn.' +
        '</div>' +
        '</section>'
      );
    }

    var details = VM.data.ROUTE_DETAILS;
    var currentInfo = details[activeDistance] || details['42KM'];
    var hasMapImage = Boolean(currentInfo.mapImage);

    var cardsHtml = DISTANCES.map(function (dist) {
      var isSelected = activeDistance === dist;
      var badge = dist === '42KM' ? 'Full' : dist === '21KM' ? 'Half' : 'Road';
      var accentColor = DIST_COLORS[dist] || '#0B192C';
      return (
        '<button type="button" data-route-dist="' + dist + '" class="p-4 sm:p-5 text-left rounded-vm-md transition-colors cursor-pointer flex flex-col justify-between border-t-[3px] ' +
        (isSelected
          ? 'bg-vm-navy text-white'
          : 'bg-vm-surface hover:bg-vm-subtle text-vm-ink') +
        '" style="border-top-color:' + (isSelected ? '#E11D48' : accentColor) + ';">' +
        '<div>' +
        '<div class="flex items-center justify-between">' +
        '<span class="font-display text-2xl font-extrabold tracking-tight leading-none">' + dist + '</span>' +
        '<span class="text-[10px] font-sans font-semibold px-2 py-0.5 rounded-vm-sm ' +
        (isSelected ? 'bg-vm-navy-soft text-slate-200' : 'bg-vm-muted text-vm-ink-muted') +
        '">' + badge + '</span>' +
        '</div>' +
        '<div class="text-xs mt-1.5 font-sans font-medium ' + (isSelected ? 'text-slate-200' : 'text-vm-ink-secondary') + '">' + esc(details[dist].label) + '</div>' +
        '</div>' +
        '<div class="mt-4 text-[11px] font-sans flex items-center justify-between ' +
        (isSelected ? 'text-slate-300' : 'text-vm-ink-subtle') +
        '">' +
        '<span>Xuất phát</span>' +
        '<span class="font-mono font-bold vm-tabular ' + (isSelected ? 'text-white' : 'text-vm-navy') + '">' + esc(details[dist].startTime) + '</span>' +
        '</div>' +
        '</button>'
      );
    }).join('');

    var eyebrowLabel = !hasMapImage
      ? 'Đang cập nhật bản đồ · ' + ctx.year
      : 'Bản đồ chính thức ' + ctx.year;

    var leftActionsHtml = hasMapImage
      ? '<div class="mt-8 flex items-center gap-2.5">' +
          '<button type="button" data-action="zoom-map" class="flex-1 py-2.5 px-4 bg-vm-brand hover:bg-vm-brand-hover text-white text-xs font-sans font-semibold rounded-vm-md transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap vm-focus">' +
            icon('maximize-2', 'w-3.5 h-3.5 shrink-0') +
            '<span>Phóng to bản đồ</span>' +
          '</button>' +
          '<a href="' + esc(currentInfo.mapImage) + '" download="' + esc(currentInfo.mapFileName || ('ban-do-' + activeDistance.toLowerCase() + '.jpg')) + '" class="px-4 py-2.5 bg-vm-navy hover:bg-vm-navy-border text-slate-200 hover:text-white text-xs font-sans font-medium rounded-vm-md transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap vm-focus">' +
            icon('download', 'w-3.5 h-3.5 shrink-0') +
            '<span>Tải ảnh</span>' +
          '</a>' +
        '</div>'
      : '<div class="mt-8 flex items-center gap-2.5">' +
          '<button type="button" data-action="map-pending" class="flex-1 py-2.5 px-4 bg-vm-navy text-slate-300 text-xs font-sans font-medium rounded-vm-md cursor-pointer inline-flex items-center justify-center gap-1.5 whitespace-nowrap">' +
            icon('clock', 'w-3.5 h-3.5 shrink-0') +
            '<span>Bản đồ đang cập nhật</span>' +
          '</button>' +
        '</div>';

    var rightPanelHtml = hasMapImage
      ? '<div class="lg:col-span-8 bg-vm-surface p-4 sm:p-6 flex">' +
          '<button type="button" data-action="zoom-map" aria-label="Phóng to ' + esc(currentInfo.mapAlt || ('bản đồ đường chạy ' + activeDistance)) + '" class="group relative w-full flex-1 bg-vm-subtle rounded-vm-md p-3 sm:p-4 flex items-center justify-center cursor-pointer vm-focus overflow-hidden">' +
            '<img src="' + esc(currentInfo.mapImage) + '" alt="' + esc(currentInfo.mapAlt || ('Bản đồ đường chạy ' + activeDistance)) + '" class="w-auto max-w-full max-h-[62vh] block mx-auto rounded-vm-sm" />' +
            '<span class="absolute bottom-2 right-2 px-2.5 py-1.5 bg-vm-navy/85 hover:bg-vm-navy text-white text-[11px] font-sans font-semibold rounded-vm-sm inline-flex items-center gap-1.5 transition-colors">' +
              icon('maximize-2', 'w-3.5 h-3.5 shrink-0') +
              '<span>Phóng to</span>' +
            '</span>' +
          '</button>' +
        '</div>'
      : '<div class="lg:col-span-8 bg-vm-surface p-5 sm:p-6 flex">' +
          '<div class="flex-1 min-h-[420px] bg-vm-subtle border border-dashed border-vm-line rounded-vm-md p-6 sm:p-8 flex flex-col items-center justify-center text-center gap-3">' +
            '<div class="w-12 h-12 rounded-vm-md bg-vm-muted text-vm-ink-subtle flex items-center justify-center">' +
              icon('image', 'w-6 h-6') +
            '</div>' +
            '<div class="space-y-1.5 max-w-md">' +
              '<div class="font-sans text-sm sm:text-base font-bold text-vm-ink">Chưa có ảnh bản đồ cho cự ly ' + esc(activeDistance) + '</div>' +
              '<p class="font-sans text-xs sm:text-sm text-vm-ink-muted leading-relaxed">Ban tổ chức sẽ tải lên ảnh sơ đồ đường chạy chính thức cho cự ly này. Các thông tin giờ xuất phát, COT và trạm tiếp tế đã sẵn sàng ở cột bên trái.</p>' +
            '</div>' +
          '</div>' +
        '</div>';

    return (
      '<section id="map" class="w-full bg-vm-canvas py-14 lg:py-16 px-4 lg:px-8 xl:px-10 scroll-mt-24">' +
      '<div class="w-full max-w-[1840px] mx-auto space-y-8">' +
      '<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">' +
      '<div>' +
      '<h2 class="text-2xl sm:text-3xl font-display font-extrabold uppercase tracking-tight text-vm-navy">Bản đồ đường chạy</h2>' +
      '<p class="text-xs sm:text-sm font-sans text-vm-ink-muted mt-1">Đường chạy đạt chuẩn Hiệp hội Marathon Quốc tế (AIMS) và Liên đoàn Điền kinh Việt Nam</p>' +
      '</div>' +
      '<div class="flex items-center gap-1.5 text-xs font-sans font-semibold text-vm-brand">' +
      icon('layers', 'w-4 h-4') +
      '<span>Đang xem cự ly ' + activeDistance + '</span>' +
      '</div>' +
      '</div>' +
      '<div class="bg-vm-surface rounded-vm-lg overflow-hidden">' +
      '<div class="grid grid-cols-1 lg:grid-cols-12 min-h-[420px]">' +
      '<div class="lg:col-span-4 bg-vm-navy-soft p-6 sm:p-8 text-white flex flex-col justify-between">' +
      '<div>' +
      '<div class="text-[11px] font-sans font-medium text-rose-300 mb-1">' + esc(eyebrowLabel) + '</div>' +
      '<div class="text-2xl font-display font-extrabold uppercase tracking-tight text-white">' + esc(ctx.cityName) + ' · ' + activeDistance + '</div>' +
      '<div class="mt-6 space-y-1 text-xs font-sans">' +
      '<div class="flex items-center justify-between gap-3 py-2">' +
      '<span class="text-slate-300 flex items-center gap-2">' + icon('clock', 'w-3.5 h-3.5 text-rose-400 shrink-0') + '<span>Giờ xuất phát</span></span>' +
      '<span class="font-mono font-bold vm-tabular text-white whitespace-nowrap">' + esc(currentInfo.startTime) + '</span>' +
      '</div>' +
      '<div class="flex items-center justify-between gap-3 py-2">' +
      '<span class="text-slate-300 flex items-center gap-2">' + icon('flag', 'w-3.5 h-3.5 text-rose-400 shrink-0') + '<span>Đóng đường (COT)</span></span>' +
      '<span class="font-mono font-bold vm-tabular text-white whitespace-nowrap">' + esc(currentInfo.cutoffTime) + '</span>' +
      '</div>' +
      '<div class="flex items-center justify-between gap-3 py-2">' +
      '<span class="text-slate-300 flex items-center gap-2">' + icon('droplets', 'w-3.5 h-3.5 text-sky-400 shrink-0') + '<span>Tiếp nước &amp; điện giải</span></span>' +
      '<span class="font-sans font-semibold text-white whitespace-nowrap">' + esc(currentInfo.waterStations) + '</span>' +
      '</div>' +
      '<div class="flex items-center justify-between gap-3 py-2">' +
      '<span class="text-slate-300 flex items-center gap-2">' + icon('heart-pulse', 'w-3.5 h-3.5 text-emerald-400 shrink-0') + '<span>Trạm y tế</span></span>' +
      '<span class="font-sans font-semibold text-white whitespace-nowrap">' + esc(currentInfo.medicalPoints) + '</span>' +
      '</div>' +
      '<div class="flex items-center justify-between gap-3 py-2">' +
      '<span class="text-slate-300 flex items-center gap-2">' + icon('navigation', 'w-3.5 h-3.5 text-amber-400 shrink-0') + '<span>Độ cao tích lũy</span></span>' +
      '<span class="font-mono font-bold vm-tabular text-white whitespace-nowrap">' + esc(currentInfo.elevationGain) + '</span>' +
      '</div>' +
      '</div>' +
      '<p class="mt-5 text-xs text-slate-300 leading-relaxed font-sans">' + esc(currentInfo.description) + '</p>' +
      '</div>' +
      leftActionsHtml +
      '</div>' +
      rightPanelHtml +
      '</div>' +
      '</div>' +
      '<div class="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">' +
      cardsHtml +
      '</div>' +
      '</div>' +
      '</section>'
    );
  }

  function closeMapModal() {
    $(document).off('keydown.vmRouteModal');
    $('#vm-modal-route-map').remove();
  }

  function openMapModal() {
    var ctx = getViewCtx();
    var currentInfo = (VM.data.ROUTE_DETAILS && VM.data.ROUTE_DETAILS[activeDistance]) || null;
    if (!currentInfo || !currentInfo.mapImage) return;

    closeMapModal();

    var subtitle = currentInfo.label;

    var $modal = $(
      '<div id="vm-modal-route-map" class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-vm-navy/90 backdrop-blur-sm vm-fade-in" role="dialog" aria-modal="true" aria-label="Xem bản đồ đường chạy">' +
        '<div class="bg-vm-surface rounded-vm-lg max-w-7xl w-full max-h-[92vh] flex flex-col shadow-vm-raised overflow-hidden">' +
          '<div class="px-5 sm:px-6 py-3.5 bg-vm-subtle flex items-center justify-between gap-3 shrink-0">' +
            '<div class="min-w-0">' +
              '<h3 class="font-display text-lg sm:text-xl font-extrabold uppercase tracking-tight text-vm-navy truncate">Bản đồ ' + esc(ctx.cityName) + ' · ' + esc(activeDistance) + '</h3>' +
              '<p class="font-sans text-xs text-vm-ink-muted truncate">' + esc(subtitle) + '</p>' +
            '</div>' +
            '<div class="flex items-center gap-2 shrink-0">' +
              '<a href="' + esc(currentInfo.mapImage) + '" download="' + esc(currentInfo.mapFileName || ('ban-do-' + activeDistance.toLowerCase() + '.jpg')) + '" class="px-3.5 py-2 bg-vm-muted hover:bg-vm-navy text-vm-navy hover:text-white rounded-vm-md font-sans text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap vm-focus">' +
                icon('download', 'w-3.5 h-3.5 shrink-0') +
                '<span>Tải ảnh</span>' +
              '</a>' +
              '<button type="button" data-action="close-map-modal" aria-label="Đóng bản đồ" class="w-8 h-8 flex items-center justify-center bg-vm-muted hover:bg-vm-navy text-vm-navy hover:text-white rounded-vm-md transition-colors cursor-pointer shrink-0 vm-focus">' +
                icon('x', 'w-4 h-4') +
              '</button>' +
            '</div>' +
          '</div>' +
          '<div class="p-3 sm:p-5 overflow-y-auto flex-1 bg-vm-canvas flex items-center justify-center">' +
            '<img src="' + esc(currentInfo.mapImage) + '" alt="' + esc(currentInfo.mapAlt || ('Bản đồ đường chạy ' + activeDistance)) + '" class="w-auto max-w-full max-h-[88vh] block mx-auto" />' +
          '</div>' +
        '</div>' +
      '</div>'
    );

    $modal.on('click', function (e) {
      if (e.target === this) closeMapModal();
    });
    $modal.on('click', '[data-action="close-map-modal"]', closeMapModal);

    $(document).on('keydown.vmRouteModal', function (e) {
      if (e.key === 'Escape') closeMapModal();
    });

    $('body').append($modal);
  }

  function bindEvents($root, selector) {
    $root.off('.vmRoute');

    $root.on('click.vmRoute', '[data-route-dist]', function () {
      activeDistance = String($(this).data('route-dist'));
      VM.components.routeMap.render(selector);
    });

    $root.on('click.vmRoute', '[data-action="zoom-map"]', openMapModal);

    $root.on('click.vmRoute', '[data-action="map-pending"]', function () {
      if (VM.components.toast) {
        VM.components.toast.show('Ban tổ chức đang cập nhật ảnh bản đồ cho cự ly ' + activeDistance);
      }
    });
  }

  VM.components.routeMap = {
    render: function (selector) {
      var $root = $(selector);
      if (!$root.length) return;
      $root.html(renderHtml());
      bindEvents($root, selector);
    },
  };
})(window, jQuery);
