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

  function renderHtml() {
    var details = VM.data.ROUTE_DETAILS;
    var currentInfo = details[activeDistance] || details['42KM'];
    var routeStroke = activeDistance === '10KM' ? '#14B8A6' : activeDistance === '21KM' ? '#60A5FA' : activeDistance === '5KM' ? '#CBD5E1' : '#E11D48';

    var cardsHtml = DISTANCES.map(function (dist) {
      var isSelected = activeDistance === dist;
      var badge = dist === '42KM' ? 'Full' : dist === '21KM' ? 'Half' : 'Road';
      var accentColor = DIST_COLORS[dist] || '#0B192C';
      return (
        '<button type="button" data-route-dist="' + dist + '" class="p-4 border text-left rounded-vm-lg transition-all cursor-pointer flex flex-col justify-between border-t-[3px] ' +
          (isSelected
            ? 'border-vm-navy bg-vm-navy text-white shadow-vm-card'
            : 'border-vm-line bg-vm-surface hover:border-vm-navy text-vm-ink') +
        '" style="border-top-color:' + (isSelected ? '#E11D48' : accentColor) + ';">' +
          '<div>' +
            '<div class="flex items-center justify-between">' +
              '<span class="font-display text-2xl font-extrabold tracking-tight leading-none">' + dist + '</span>' +
              '<span class="text-[10px] font-sans font-semibold px-2 py-0.5 rounded-vm-sm ' +
                (isSelected ? 'bg-vm-navy-soft text-slate-200' : 'bg-vm-subtle text-vm-ink-muted border border-vm-line-subtle') +
              '">' + badge + '</span>' +
            '</div>' +
            '<div class="text-xs mt-1.5 font-sans font-medium ' + (isSelected ? 'text-slate-200' : 'text-vm-ink-secondary') + '">' + esc(details[dist].label) + '</div>' +
          '</div>' +
          '<div class="mt-3 pt-2.5 border-t text-[11px] font-sans flex items-center justify-between ' +
            (isSelected ? 'border-vm-navy-border text-slate-300' : 'border-vm-line-subtle text-vm-ink-subtle') +
          '">' +
            '<span>Xuất phát</span>' +
            '<span class="font-mono font-bold vm-tabular ' + (isSelected ? 'text-white' : 'text-vm-navy') + '">' + esc(details[dist].startTime) + '</span>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    var loop42k =
      activeDistance === '42KM'
        ? '<path d="M 200 72 C 232 36, 274 28, 314 48 S 358 76, 378 36" stroke="#F8FAFC" stroke-width="2" stroke-dasharray="4 4" stroke-linecap="round" opacity="0.7" />'
        : '';

    return (
      '<section id="map" class="w-full bg-vm-canvas border-b border-vm-line-subtle py-10 px-4 lg:px-8 xl:px-10 scroll-mt-24">' +
        '<div class="w-full max-w-[1840px] mx-auto space-y-6">' +
          '<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-vm-line-subtle pb-4">' +
            '<div>' +
              '<h2 class="text-2xl sm:text-3xl font-display font-extrabold uppercase tracking-tight text-vm-navy">Bản đồ đường chạy</h2>' +
              '<p class="text-xs sm:text-sm font-sans text-vm-ink-muted mt-1">Đường chạy đạt chuẩn Hiệp hội Marathon Quốc tế (AIMS) và Liên đoàn Điền kinh Việt Nam</p>' +
            '</div>' +
            '<div class="flex items-center gap-1.5 text-xs font-sans font-semibold text-vm-brand">' +
              icon('layers', 'w-4 h-4') +
              '<span>Đang xem cự ly ' + activeDistance + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="border border-vm-navy-border bg-vm-navy rounded-vm-lg overflow-hidden relative shadow-vm-card">' +
            '<div class="grid grid-cols-1 lg:grid-cols-12 min-h-[420px]">' +
              '<div class="lg:col-span-4 bg-vm-navy-soft border-b lg:border-b-0 lg:border-r border-vm-navy-border p-5 sm:p-6 text-white flex flex-col justify-between z-10">' +
                '<div>' +
                  '<div class="text-[11px] font-sans font-medium text-rose-300 mb-1">Sơ đồ chính thức 2026</div>' +
                  '<div class="text-2xl font-display font-extrabold uppercase tracking-tight text-white">Nha Trang · ' + activeDistance + '</div>' +
                  '<div class="mt-5 space-y-2.5 pt-4 border-t border-vm-navy-border text-xs font-sans">' +
                    '<div class="flex items-center justify-between py-1.5 border-b border-vm-navy-border/60">' +
                      '<span class="text-slate-300 flex items-center gap-2">' + icon('clock', 'w-3.5 h-3.5 text-rose-400') + '<span>Giờ xuất phát</span></span>' +
                      '<span class="font-mono font-bold vm-tabular text-white">' + esc(currentInfo.startTime) + '</span>' +
                    '</div>' +
                    '<div class="flex items-center justify-between py-1.5 border-b border-vm-navy-border/60">' +
                      '<span class="text-slate-300 flex items-center gap-2">' + icon('flag', 'w-3.5 h-3.5 text-rose-400') + '<span>Đóng đường (COT)</span></span>' +
                      '<span class="font-mono font-bold vm-tabular text-white">' + esc(currentInfo.cutoffTime) + '</span>' +
                    '</div>' +
                    '<div class="flex items-center justify-between py-1.5 border-b border-vm-navy-border/60">' +
                      '<span class="text-slate-300 flex items-center gap-2">' + icon('droplets', 'w-3.5 h-3.5 text-sky-400') + '<span>Tiếp nước &amp; điện giải</span></span>' +
                      '<span class="font-sans font-semibold text-white">' + esc(currentInfo.waterStations) + '</span>' +
                    '</div>' +
                    '<div class="flex items-center justify-between py-1.5 border-b border-vm-navy-border/60">' +
                      '<span class="text-slate-300 flex items-center gap-2">' + icon('heart-pulse', 'w-3.5 h-3.5 text-emerald-400') + '<span>Trạm y tế</span></span>' +
                      '<span class="font-sans font-semibold text-white">' + esc(currentInfo.medicalPoints) + '</span>' +
                    '</div>' +
                    '<div class="flex items-center justify-between py-1.5 border-b border-vm-navy-border/60">' +
                      '<span class="text-slate-300 flex items-center gap-2">' + icon('navigation', 'w-3.5 h-3.5 text-amber-400') + '<span>Độ cao tích lũy</span></span>' +
                      '<span class="font-mono font-bold vm-tabular text-white">' + esc(currentInfo.elevationGain) + '</span>' +
                    '</div>' +
                  '</div>' +
                  '<p class="mt-4 text-xs text-slate-300 leading-relaxed font-sans">' + esc(currentInfo.description) + '</p>' +
                '</div>' +
                '<div class="mt-6 pt-3.5 border-t border-vm-navy-border flex items-center gap-2">' +
                  '<button type="button" data-action="download-gpx" class="flex-1 py-2.5 bg-vm-brand hover:bg-vm-brand-hover text-white text-xs font-sans font-semibold rounded-vm-md transition-colors text-center cursor-pointer vm-focus">Tải file GPX</button>' +
                  '<button type="button" data-action="view-aid" class="px-3.5 py-2.5 border border-vm-navy-border hover:border-slate-300 text-slate-200 hover:text-white text-xs font-sans font-medium rounded-vm-md transition-colors cursor-pointer">Trạm tiếp tế</button>' +
                '</div>' +
              '</div>' +
              '<div class="lg:col-span-8 bg-[#091526] relative flex items-center justify-center p-5 sm:p-8 overflow-hidden">' +
                '<div class="absolute inset-0 opacity-10">' +
                  '<svg class="w-full h-full" xmlns="http://www.w3.org/2000/svg">' +
                    '<defs><pattern id="map-coord-grid" width="32" height="32" patternUnits="userSpaceOnUse">' +
                      '<path d="M 32 0 L 0 0 0 32" fill="none" stroke="#94A3B8" stroke-width="0.6" />' +
                    '</pattern></defs>' +
                    '<rect width="100%" height="100%" fill="url(#map-coord-grid)" />' +
                  '</svg>' +
                '</div>' +
                '<div class="relative z-10 w-full max-w-2xl flex flex-col gap-3">' +
                  '<div class="aspect-[16/9] relative border border-vm-navy-border bg-gradient-to-br from-[#0F2440] via-[#0B192C] to-[#081220] rounded-vm-lg p-4 sm:p-5 flex flex-col justify-between shadow-inner">' +
                    '<div class="flex items-center justify-between text-[11px] font-sans text-slate-300">' +
                      '<span class="flex items-center gap-1.5 font-medium">' + icon('compass', 'w-3.5 h-3.5 text-sky-400') + '<span>Vịnh Nha Trang · Biển Đông</span></span>' +
                      '<span class="font-mono text-[10px] text-slate-400 vm-tabular">Tỉ lệ 1:25.000</span>' +
                    '</div>' +
                    '<div class="relative w-full h-48 sm:h-56 flex items-center justify-center my-1">' +
                      '<svg class="w-full h-full" viewBox="0 0 400 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
                        '<defs>' +
                          '<linearGradient id="bayFill" x1="0" y1="0" x2="1" y2="1">' +
                            '<stop offset="0%" stop-color="#0284C7" stop-opacity="0.18" />' +
                            '<stop offset="100%" stop-color="#0B192C" stop-opacity="0" />' +
                          '</linearGradient>' +
                        '</defs>' +
                        '<path d="M 0 160 L 0 140 Q 90 90, 160 110 T 280 60 T 400 18 L 400 160 Z" fill="url(#bayFill)" />' +
                        '<path d="M 10 140 Q 90 90, 160 110 T 280 60 T 390 20" stroke="#38BDF8" stroke-opacity="0.4" stroke-width="1.5" stroke-dasharray="4 4" />' +
                        '<path d="M 30 135 C 80 110, 140 100, 200 70 S 300 40, 370 25" stroke="' + routeStroke + '" stroke-width="4" stroke-linecap="round" />' +
                        loop42k +
                        '<g transform="translate(30, 135)">' +
                          '<circle cx="0" cy="0" r="8" fill="#FFFFFF" stroke="' + routeStroke + '" stroke-width="2.5" />' +
                          '<circle cx="0" cy="0" r="3" fill="#0B192C" />' +
                          '<text x="13" y="4" fill="#FFFFFF" font-size="9" font-family="sans-serif" font-weight="700">XUẤT PHÁT / ĐÍCH</text>' +
                        '</g>' +
                        '<g transform="translate(140, 100)">' +
                          '<circle cx="0" cy="0" r="4.5" fill="#F8FAFC" />' +
                          '<text x="7" y="-7" fill="#CBD5E1" font-size="8.5" font-family="monospace" font-weight="600">KM 10</text>' +
                        '</g>' +
                        '<g transform="translate(260, 50)">' +
                          '<circle cx="0" cy="0" r="4.5" fill="#F8FAFC" />' +
                          '<text x="7" y="-7" fill="#CBD5E1" font-size="8.5" font-family="monospace" font-weight="600">KM 21</text>' +
                        '</g>' +
                        '<g transform="translate(370, 25)">' +
                          '<rect x="-5" y="-5" width="10" height="10" rx="2" fill="#FFFFFF" stroke="' + routeStroke + '" stroke-width="1.5" />' +
                          '<text x="-52" y="-11" fill="#FFFFFF" font-size="8.5" font-family="sans-serif" font-weight="700">QUAY ĐẦU</text>' +
                        '</g>' +
                      '</svg>' +
                    '</div>' +
                    '<div class="border-t border-vm-navy-border pt-2.5 flex items-center justify-between text-[10px] font-sans text-slate-300">' +
                      '<span class="font-medium">Trần Phú · KM 0</span>' +
                      '<div class="flex-1 mx-4 h-1.5 bg-vm-navy-border rounded-full overflow-hidden">' +
                        '<div class="h-full rounded-full w-3/4" style="background:' + routeStroke + ';"></div>' +
                      '</div>' +
                      '<span class="font-medium">Đèo Lương Sơn · KM 25</span>' +
                    '</div>' +
                  '</div>' +
                  '<div class="text-xs font-sans text-slate-400 text-center">Cung đường ven biển Nha Trang khép kín 100%, an toàn với sự điều phối của CSGT và hơn 800 tình nguyện viên</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">' +
            cardsHtml +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function bindEvents($root, selector) {
    $root.off('.vmRoute');

    $root.on('click.vmRoute', '[data-route-dist]', function () {
      activeDistance = String($(this).data('route-dist'));
      VM.components.routeMap.render(selector);
    });

    $root.on('click.vmRoute', '[data-action="download-gpx"]', function () {
      if (VM.components.toast) {
        VM.components.toast.show('Đang tải sơ đồ GPX cự ly ' + activeDistance);
      }
    });

    $root.on('click.vmRoute', '[data-action="view-aid"]', function () {
      if (VM.components.toast) {
        VM.components.toast.show('Đang mở chi tiết trạm tiếp tế cự ly ' + activeDistance);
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
