(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;

  var activeDistance = '42K';
  var showTop50 = false;
  var runners = [];
  var isLoading = true;
  var errorMsg = null;
  var isArchiveMode = false;
  var currentSelector = null;

  var DISTANCES = ['42K', '21K', '10K', '5K'];

  function renderPodiumCard(title, list) {
    var p1 = list.find(function (r) { return r.rank === 1; });
    var p2 = list.find(function (r) { return r.rank === 2; });
    var p3 = list.find(function (r) { return r.rank === 3; });
    var maxRank = showTop50 ? 20 : 10;
    var rest = list.filter(function (r) { return r.rank >= 4 && r.rank <= maxRank; });

    var step2 = p2
      ? '<div data-runner-bib="' + esc(p2.bib) + '" class="flex flex-col items-center cursor-pointer group">' +
        '<div class="w-14 h-14 rounded-full border-2 border-zinc-400 bg-white flex items-center justify-center relative mb-2 shadow-xs group-hover:border-zinc-800 transition-colors">' +
        icon('user', 'w-7 h-7 text-zinc-400') +
        '<span class="absolute -top-1.5 -right-1.5 bg-zinc-800 text-white font-mono text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">2</span>' +
        '</div>' +
        '<div class="text-xs font-bold text-zinc-900 text-center truncate max-w-full">' + esc(p2.name) + '</div>' +
        '<div class="font-mono text-[11px] text-zinc-600 bg-white border border-zinc-300 px-1.5 py-0.5 rounded mt-1">' + esc(p2.finishTime) + '</div>' +
        '<div class="w-full h-20 bg-zinc-200 border-2 border-zinc-300 border-b-0 rounded-t flex items-center justify-center mt-2">' +
        '<span class="text-3xl font-black font-mono text-zinc-400">2</span>' +
        '</div></div>'
      : '<div class="h-20 bg-zinc-100 rounded-t flex items-center justify-center text-xs text-zinc-400">Trống</div>';

    var step1 = p1
      ? '<div data-runner-bib="' + esc(p1.bib) + '" class="flex flex-col items-center cursor-pointer group -mt-4">' +
        '<div class="w-18 h-18 rounded-full border-2 border-zinc-900 bg-white flex items-center justify-center relative mb-2 shadow-sm group-hover:scale-105 transition-transform">' +
        icon('user', 'w-9 h-9 text-zinc-800') +
        '<div class="absolute -top-2 bg-zinc-900 text-white font-mono text-xs px-2 py-0.5 rounded-full font-bold flex items-center gap-1 border border-zinc-700">' +
        icon('trophy', 'w-3 h-3 text-amber-400') +
        '<span>1</span>' +
        '</div></div>' +
        '<div class="text-sm font-black text-zinc-900 text-center truncate max-w-full">' + esc(p1.name) + '</div>' +
        '<div class="font-mono text-xs font-bold text-zinc-900 bg-zinc-200 border border-zinc-400 px-2 py-0.5 rounded mt-1">' + esc(p1.finishTime) + '</div>' +
        '<div class="w-full h-28 bg-zinc-900 text-white border-2 border-zinc-900 border-b-0 rounded-t flex flex-col items-center justify-center mt-2 shadow-md">' +
        '<span class="text-4xl font-black font-mono">1</span>' +
        '<span class="text-[9px] font-mono tracking-widest text-zinc-400 uppercase">CHAMPION</span>' +
        '</div></div>'
      : '<div class="h-28 bg-zinc-200 rounded-t flex items-center justify-center text-xs text-zinc-400">Trống</div>';

    var step3 = p3
      ? '<div data-runner-bib="' + esc(p3.bib) + '" class="flex flex-col items-center cursor-pointer group">' +
        '<div class="w-12 h-12 rounded-full border-2 border-zinc-300 bg-white flex items-center justify-center relative mb-2 shadow-xs group-hover:border-zinc-800 transition-colors">' +
        icon('user', 'w-6 h-6 text-zinc-400') +
        '<span class="absolute -top-1.5 -right-1.5 bg-zinc-700 text-white font-mono text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">3</span>' +
        '</div>' +
        '<div class="text-xs font-bold text-zinc-900 text-center truncate max-w-full">' + esc(p3.name) + '</div>' +
        '<div class="font-mono text-[11px] text-zinc-600 bg-white border border-zinc-300 px-1.5 py-0.5 rounded mt-1">' + esc(p3.finishTime) + '</div>' +
        '<div class="w-full h-16 bg-zinc-200 border-2 border-zinc-300 border-b-0 rounded-t flex items-center justify-center mt-2">' +
        '<span class="text-3xl font-black font-mono text-zinc-400">3</span>' +
        '</div></div>'
      : '<div class="h-16 bg-zinc-100 rounded-t flex items-center justify-center text-xs text-zinc-400">Trống</div>';

    var rowsHtml = rest
      .map(function (r) {
        return (
          '<div data-runner-bib="' + esc(r.bib) + '" class="flex items-center justify-between p-2.5 bg-white border border-zinc-200 hover:border-zinc-500 rounded transition-colors cursor-pointer text-xs">' +
          '<div class="flex items-center gap-2.5">' +
          '<span class="w-5 h-5 rounded-full bg-zinc-100 border border-zinc-300 flex items-center justify-center font-mono font-bold text-[11px] text-zinc-700 shrink-0">' + r.rank + '</span>' +
          '<div class="w-6 h-6 rounded-full bg-zinc-100 border border-zinc-300 flex items-center justify-center shrink-0">' +
          icon('user', 'w-3.5 h-3.5 text-zinc-500') +
          '</div>' +
          '<div>' +
          '<div class="font-semibold text-zinc-900">' + esc(r.name) + '</div>' +
          '<div class="text-[10px] font-mono text-zinc-500">BIB ' + esc(r.bib) + '</div>' +
          '</div></div>' +
          '<div class="text-right font-mono text-[11px]">' +
          '<div class="text-zinc-900 font-bold">Finish: ' + esc(r.finishTime) + '</div>' +
          '<div class="text-zinc-500 text-[10px]">Pace: ' + esc(r.pace) + '</div>' +
          '</div></div>'
        );
      })
      .join('');

    return (
      '<div class="border border-zinc-300 bg-zinc-50/70 p-5 rounded flex flex-col">' +
      '<div class="text-center mb-6">' +
      '<h3 class="text-sm sm:text-base font-black uppercase tracking-wider text-zinc-900 font-mono flex items-center justify-center gap-2">' +
      icon('trophy', 'w-4 h-4 text-zinc-700') +
      '<span>' + esc(title) + '</span>' +
      '<span class="text-xs text-zinc-500 font-normal">(' + activeDistance + ')</span>' +
      '</h3></div>' +
      '<div class="grid grid-cols-3 gap-2 items-end mb-8 pt-4">' +
      step2 +
      step1 +
      step3 +
      '</div>' +
      '<div class="space-y-1.5 border-t border-zinc-300 pt-3">' + rowsHtml + '</div>' +
      '<button type="button" data-action="toggle-top50" class="mt-4 w-full py-2 border border-zinc-300 hover:border-zinc-500 bg-white hover:bg-zinc-100 rounded text-xs font-semibold text-zinc-800 transition-colors flex items-center justify-center gap-1 cursor-pointer">' +
      '<span>' + (showTop50 ? 'Thu gọn bảng xếp hạng' : 'Xem thêm bảng xếp hạng top 50') + '</span>' +
      icon(showTop50 ? 'chevron-up' : 'chevron-down', 'w-4 h-4') +
      '</button>' +
      '</div>'
    );
  }

  function renderBody() {
    if (isLoading) {
      return (
        '<div class="grid grid-cols-1 md:grid-cols-2 gap-6 animate-pulse">' +
        [1, 2]
          .map(function () {
            return (
              '<div class="border border-zinc-200 bg-zinc-50 p-6 rounded space-y-4">' +
              '<div class="h-5 bg-zinc-200 rounded w-1/3 mx-auto"></div>' +
              '<div class="grid grid-cols-3 gap-2 items-end pt-8">' +
              '<div class="h-24 bg-zinc-200 rounded-t"></div>' +
              '<div class="h-32 bg-zinc-300 rounded-t"></div>' +
              '<div class="h-20 bg-zinc-200 rounded-t"></div>' +
              '</div>' +
              '<div class="space-y-2 pt-4">' +
              '<div class="h-10 bg-zinc-200 rounded"></div>' +
              '<div class="h-10 bg-zinc-200 rounded"></div>' +
              '<div class="h-10 bg-zinc-200 rounded"></div>' +
              '</div></div>'
            );
          })
          .join('') +
        '</div>'
      );
    }

    if (errorMsg) {
      return (
        '<div class="p-8 text-center border border-red-200 bg-red-50 rounded space-y-3">' +
        icon('alert-circle', 'w-8 h-8 text-red-500 mx-auto') +
        '<p class="text-sm font-semibold text-red-700">' + esc(errorMsg) + '</p>' +
        '<button type="button" data-action="retry-lb" class="inline-flex items-center gap-1.5 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-mono font-bold rounded transition-colors cursor-pointer">' +
        icon('refresh-cw', 'w-3.5 h-3.5') +
        '<span>Thử lại</span>' +
        '</button></div>'
      );
    }

    if (!runners.length) {
      return (
        '<div class="p-12 text-center border border-zinc-200 bg-zinc-50 rounded space-y-3">' +
        icon('trophy', 'w-10 h-10 text-zinc-400 mx-auto') +
        '<h3 class="text-sm font-bold uppercase font-mono text-zinc-800">Chưa có dữ liệu thành tích cho cự ly ' + activeDistance + '</h3>' +
        '<p class="text-xs text-zinc-500">Ban tổ chức đang tổng hợp chip-time từ các trạm checkpoint. Vui lòng quay lại sau ít phút.</p>' +
        '</div>'
      );
    }

    var men = runners.filter(function (r) { return r.gender === 'M'; });
    var women = runners.filter(function (r) { return r.gender === 'F'; });

    return (
      '<div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">' +
      renderPodiumCard('XẾP HẠNG NAM', men) +
      renderPodiumCard('XẾP HẠNG NỮ', women) +
      '</div>'
    );
  }

  function renderHtml() {
    var badgeClass = isArchiveMode
      ? 'bg-zinc-100 text-zinc-700 border-zinc-300'
      : 'bg-zinc-900 text-white border-zinc-900';

    var tabsHtml = DISTANCES.map(function (dist) {
      var active = activeDistance === dist;
      return (
        '<button type="button" data-lb-dist="' + dist + '" class="px-3 py-1 text-xs font-mono font-bold uppercase rounded transition-colors cursor-pointer ' +
        (active
          ? 'bg-zinc-900 text-white shadow-xs'
          : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200') +
        '">' + dist + '</button>'
      );
    }).join('');

    return (
      '<section id="leaderboard" class="w-full bg-white border-b border-zinc-300 py-8 px-4 lg:px-8 scroll-mt-24">' +
      '<div class="max-w-7xl mx-auto space-y-6">' +
      '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 pb-3">' +
      '<div>' +
      '<div class="inline-block mb-1">' +
      '<span class="px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider border ' + badgeClass + '">' +
      (isArchiveMode ? 'LƯU TRỮ PODIUM 2025' : 'KẾT QUẢ PODIUM CHÍNH THỨC 2026') +
      '</span></div>' +
      '<h2 class="text-xl sm:text-2xl font-black uppercase tracking-tight text-zinc-900 font-mono">' +
      (isArchiveMode ? 'BẢNG XẾP HẠNG MÙA GIẢI 2025' : 'BẢNG XẾP HẠNG PODIUM 2026') +
      '</h2>' +
      '<p class="text-xs text-zinc-600 mt-0.5">' +
      (isArchiveMode
        ? 'Vinh danh thành tích các nhà vô địch mùa giải trước - Cột mốc đối chiếu thành tích cho runner mùa 2026'
        : 'Kết quả cập nhật theo hệ thống tính giờ điện tử chiptime tiêu chuẩn AIMS') +
      '</p>' +
      '</div>' +
      '<div class="flex items-center border border-zinc-400 bg-zinc-100 p-0.5 rounded self-start sm:self-auto">' +
      tabsHtml +
      '</div>' +
      '</div>' +
      '<div data-slot="lb-body">' + renderBody() + '</div>' +
      '</div>' +
      '</section>'
    );
  }

  function loadData() {
    isLoading = true;
    errorMsg = null;
    if (currentSelector) {
      $(currentSelector).find('[data-slot="lb-body"]').html(renderBody());
    }
    VM.services.api.leaderboard
      .getResults({ distance: activeDistance })
      .then(function (res) {
        if (res.success) {
          runners = res.data;
        } else {
          errorMsg = res.message || 'Không thể tải bảng xếp hạng';
        }
      })
      .catch(function () {
        errorMsg = 'Đã xảy ra lỗi khi kết nối tới máy chủ';
      })
      .then(function () {
        isLoading = false;
        if (currentSelector) {
          $(currentSelector).find('[data-slot="lb-body"]').html(renderBody());
        }
      });
  }

  function bindEvents($root) {
    $root.off('.vmLb');

    $root.on('click.vmLb', '[data-lb-dist]', function () {
      activeDistance = String($(this).data('lb-dist'));
      $root.html(renderHtml());
      bindEvents($root);
      loadData();
    });

    $root.on('click.vmLb', '[data-action="toggle-top50"]', function () {
      showTop50 = !showTop50;
      $root.find('[data-slot="lb-body"]').html(renderBody());
    });

    $root.on('click.vmLb', '[data-action="retry-lb"]', function () {
      loadData();
    });

    $root.on('click.vmLb', '[data-runner-bib]', function () {
      var bib = String($(this).data('runner-bib'));
      var found = runners.find(function (r) { return r.bib === bib; });
      if (found && VM.modals.result) {
        VM.modals.result.open(found);
      }
    });
  }

  VM.components.leaderboard = {
    render: function (selector, opts) {
      currentSelector = selector;
      isArchiveMode = !!(opts && opts.isArchiveMode);
      var $root = $(selector);
      if (!$root.length) return;
      $root.html(renderHtml());
      bindEvents($root);
      loadData();
    },
  };
})(window, jQuery);
