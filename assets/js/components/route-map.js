(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;

  var activeDistance = '42KM';
  var DISTANCES = ['42KM', '21KM', '10KM', '5KM'];

  function renderHtml() {
    var details = VM.data.ROUTE_DETAILS;
    var currentInfo = details[activeDistance] || details['42KM'];

    var cardsHtml = DISTANCES.map(function (dist) {
      var isSelected = activeDistance === dist;
      var badge = dist === '42KM' ? 'Full' : dist === '21KM' ? 'Half' : 'Road';
      return (
        '<button type="button" data-route-dist="' + dist + '" class="p-3.5 border text-left rounded transition-all cursor-pointer flex flex-col justify-between ' +
        (isSelected
          ? 'border-zinc-950 bg-zinc-900 text-white shadow-md'
          : 'border-zinc-300 bg-white hover:border-zinc-600 hover:bg-zinc-50 text-zinc-900') +
        '">' +
        '<div>' +
        '<div class="flex items-center justify-between">' +
        '<span class="font-mono text-lg sm:text-xl font-black tracking-tight">' + dist + '</span>' +
        '<span class="text-[10px] font-mono px-1.5 py-0.5 rounded ' +
        (isSelected ? 'bg-zinc-800 text-zinc-300' : 'bg-zinc-100 text-zinc-600') +
        '">' + badge + '</span>' +
        '</div>' +
        '<div class="text-xs mt-1 font-medium ' +
        (isSelected ? 'text-zinc-300' : 'text-zinc-600') +
        '">' + esc(details[dist].label) + '</div>' +
        '</div>' +
        '<div class="mt-3 pt-2 border-t text-[11px] font-mono flex items-center justify-between ' +
        (isSelected ? 'border-zinc-800 text-zinc-400' : 'border-zinc-200 text-zinc-500') +
        '">' +
        '<span>Xuất phát:</span>' +
        '<span class="font-bold">' + esc(details[dist].startTime) + '</span>' +
        '</div>' +
        '</button>'
      );
    }).join('');

    var loop42k =
      activeDistance === '42KM'
        ? '<path d="M 200 70 C 230 40, 270 30, 310 50 S 360 80, 380 40" stroke="#a1a1aa" stroke-width="2" stroke-dasharray="3 3" />'
        : '';

    return (
      '<section id="map" class="w-full bg-white border-b border-zinc-300 py-8 px-4 lg:px-8 scroll-mt-24">' +
      '<div class="max-w-7xl mx-auto space-y-6">' +
      /* Section Header */
      '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-200 pb-3">' +
      '<div>' +
      '<h2 class="text-xl sm:text-2xl font-black uppercase tracking-tight text-zinc-900 font-mono">BẢN ĐỒ ĐƯỜNG CHẠY</h2>' +
      '<p class="text-xs text-zinc-600 mt-0.5">Đường chạy đạt chuẩn quốc tế Hiệp hội Marathon Quốc tế (AIMS) và Liên đoàn Điền kinh Việt Nam</p>' +
      '</div>' +
      '<div class="flex items-center gap-2 text-xs font-mono text-zinc-600">' +
      icon('layers', 'w-3.5 h-3.5') +
      '<span>CỰ LY ĐANG XEM: ' + activeDistance + '</span>' +
      '</div>' +
      '</div>' +
      /* Main Map Interactive Box */
      '<div class="border-2 border-zinc-800 bg-zinc-950 rounded overflow-hidden relative shadow-sm">' +
      '<div class="grid grid-cols-1 lg:grid-cols-12 min-h-[420px]">' +
      /* Left Info Overlay Card */
      '<div class="lg:col-span-4 bg-zinc-900 border-r border-zinc-800 p-5 sm:p-6 text-white flex flex-col justify-between z-10">' +
      '<div>' +
      '<div class="text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-1">OFFICIAL COURSE MAP 2026</div>' +
      '<div class="text-xl font-black uppercase tracking-tight text-white font-mono">VNEXPRESS MARATHON</div>' +
      '<div class="text-sm font-bold text-zinc-300 uppercase tracking-wide">NHA TRANG // ' + activeDistance + '</div>' +
      '<div class="mt-5 space-y-3 pt-4 border-t border-zinc-800 text-xs">' +
      '<div class="flex items-center justify-between py-1.5 border-b border-zinc-800/60">' +
      '<span class="text-zinc-400 flex items-center gap-1.5">' + icon('clock', 'w-3.5 h-3.5 text-zinc-300') + '<span>Giờ xuất phát:</span></span>' +
      '<span class="font-mono font-bold text-white">' + esc(currentInfo.startTime) + '</span>' +
      '</div>' +
      '<div class="flex items-center justify-between py-1.5 border-b border-zinc-800/60">' +
      '<span class="text-zinc-400 flex items-center gap-1.5">' + icon('flag', 'w-3.5 h-3.5 text-zinc-300') + '<span>Đóng đường chạy (COT):</span></span>' +
      '<span class="font-mono font-bold text-white">' + esc(currentInfo.cutoffTime) + '</span>' +
      '</div>' +
      '<div class="flex items-center justify-between py-1.5 border-b border-zinc-800/60">' +
      '<span class="text-zinc-400 flex items-center gap-1.5">' + icon('droplets', 'w-3.5 h-3.5 text-zinc-300') + '<span>Tiếp nước &amp; điện giải:</span></span>' +
      '<span class="font-mono font-medium text-white">' + esc(currentInfo.waterStations) + '</span>' +
      '</div>' +
      '<div class="flex items-center justify-between py-1.5 border-b border-zinc-800/60">' +
      '<span class="text-zinc-400 flex items-center gap-1.5">' + icon('heart-pulse', 'w-3.5 h-3.5 text-zinc-300') + '<span>Trạm y tế &amp; cấp cứu:</span></span>' +
      '<span class="font-mono font-medium text-white">' + esc(currentInfo.medicalPoints) + '</span>' +
      '</div>' +
      '<div class="flex items-center justify-between py-1.5 border-b border-zinc-800/60">' +
      '<span class="text-zinc-400 flex items-center gap-1.5">' + icon('navigation', 'w-3.5 h-3.5 text-zinc-300') + '<span>Độ cao tích lũy (Gain):</span></span>' +
      '<span class="font-mono font-bold text-white">' + esc(currentInfo.elevationGain) + '</span>' +
      '</div>' +
      '</div>' +
      '<p class="mt-4 text-xs text-zinc-400 leading-relaxed">' + esc(currentInfo.description) + '</p>' +
      '</div>' +
      '<div class="mt-6 pt-3 border-t border-zinc-800 flex items-center gap-2">' +
      '<button type="button" data-action="download-gpx" class="flex-1 py-2 bg-white hover:bg-zinc-200 text-black text-xs font-bold uppercase tracking-wider rounded transition-colors text-center cursor-pointer">Tải file GPX</button>' +
      '<button type="button" data-action="view-aid" class="px-3 py-2 border border-zinc-700 hover:border-zinc-500 text-zinc-300 text-xs rounded transition-colors cursor-pointer">Trạm tiếp tế</button>' +
      '</div>' +
      '</div>' +
      /* Right Map Canvas Schematic View */
      '<div class="lg:col-span-8 bg-zinc-950 relative flex items-center justify-center p-6 overflow-hidden">' +
      '<div class="absolute inset-0 opacity-15">' +
      '<svg class="w-full h-full" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><pattern id="map-coord-grid" width="30" height="30" patternUnits="userSpaceOnUse">' +
      '<path d="M 30 0 L 0 0 0 30" fill="none" stroke="white" stroke-width="0.5" />' +
      '</pattern></defs>' +
      '<rect width="100%" height="100%" fill="url(#map-coord-grid)" />' +
      '</svg>' +
      '</div>' +
      '<div class="relative z-10 w-full h-full flex flex-col items-center justify-center">' +
      '<div class="w-full max-w-xl aspect-[16/9] relative border border-zinc-800 bg-zinc-900/90 rounded p-4 flex flex-col justify-between">' +
      '<div class="flex items-center justify-between text-[11px] font-mono text-zinc-400">' +
      '<span class="flex items-center gap-1">' + icon('compass', 'w-3 h-3') + '<span>VỊNH NHA TRANG (BIỂN ĐÔNG)</span></span>' +
      '<span class="border border-zinc-700 px-1.5 py-0.5 rounded">TỈ LỆ 1:25.000</span>' +
      '</div>' +
      '<div class="relative w-full h-44 flex items-center justify-center my-2">' +
      '<svg class="w-full h-full" viewBox="0 0 400 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<path d="M 10 140 Q 90 90, 160 110 T 280 60 T 390 20" stroke="#3f3f46" stroke-width="1.5" stroke-dasharray="4 4" />' +
      '<path d="M 30 135 C 80 110, 140 100, 200 70 S 300 40, 370 25" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" />' +
      loop42k +
      '<g transform="translate(30, 135)">' +
      '<circle cx="0" cy="0" r="7" fill="#ffffff" stroke="#18181b" stroke-width="2" />' +
      '<circle cx="0" cy="0" r="3" fill="#18181b" />' +
      '<text x="12" y="4" fill="#ffffff" font-size="9" font-family="monospace" font-weight="bold">START/FINISH</text>' +
      '</g>' +
      '<g transform="translate(140, 100)">' +
      '<circle cx="0" cy="0" r="4" fill="#a1a1aa" />' +
      '<text x="6" y="-6" fill="#a1a1aa" font-size="8" font-family="monospace">KM 10</text>' +
      '</g>' +
      '<g transform="translate(260, 50)">' +
      '<circle cx="0" cy="0" r="4" fill="#a1a1aa" />' +
      '<text x="6" y="-6" fill="#a1a1aa" font-size="8" font-family="monospace">KM 21</text>' +
      '</g>' +
      '<g transform="translate(370, 25)">' +
      '<rect x="-5" y="-5" width="10" height="10" fill="#ffffff" />' +
      '<text x="-40" y="-10" fill="#ffffff" font-size="8" font-family="monospace">QUAY ĐẦU (U-TURN)</text>' +
      '</g>' +
      '</svg>' +
      '</div>' +
      '<div class="border-t border-zinc-800 pt-2 flex items-center justify-between text-[10px] font-mono text-zinc-400">' +
      '<div>TRẦN PHÚ (KM 0)</div>' +
      '<div class="flex-1 mx-3 h-1 bg-zinc-800 rounded relative">' +
      '<div class="h-full bg-zinc-500 rounded w-3/4"></div>' +
      '</div>' +
      '<div>ĐÈO LƯƠNG SƠN (KM 25)</div>' +
      '</div>' +
      '</div>' +
      '<div class="text-[11px] font-mono text-zinc-500 mt-2">[ SƠ ĐỒ KỸ THUẬT: ĐƯỜNG CHẠY VEN BIỂN NHA TRANG KHÉP KÍN 100% ]</div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      /* 4 Distance Cards Below Main Map */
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
