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

  var MALE_AVATARS = [
    { src: 'assets/images/avatar-male-1.jpg', cls: 'object-cover object-center scale-[1.12]' },
    { src: 'assets/images/avatar-male-2.jpg', cls: 'object-cover object-center scale-[1.12]' },
    { src: 'assets/images/avatar-male-3.jpg', cls: 'object-cover object-[50%_20%] scale-[1.85] origin-[50%_20%]' },
  ];

  var FEMALE_AVATARS = [
    { src: 'assets/images/avatar-female-1.jpg', cls: 'object-cover object-center scale-[1.12]' },
    { src: 'assets/images/avatar-female-2.jpg', cls: 'object-cover object-center scale-[1.12]' },
    { src: 'assets/images/avatar-female-3.jpg', cls: 'object-cover object-[50%_20%] scale-[1.85] origin-[50%_20%]' },
  ];

  function renderRunnerAvatar(runner, sizeCls, borderCls) {
    var pool = runner.gender === 'F' ? FEMALE_AVATARS : MALE_AVATARS;
    var idx = Math.abs((Number(runner.rank) || 1) - 1) % pool.length;
    var chosen = pool[idx];
    return (
      '<div class="' + sizeCls + ' rounded-full ' + borderCls + ' bg-vm-navy overflow-hidden shrink-0">' +
        '<img src="' + esc(chosen.src) + '" alt="' + esc(runner.name) + '" referrerpolicy="no-referrer" class="w-full h-full ' + chosen.cls + '" />' +
      '</div>'
    );
  }

  function renderPodiumCard(title, list) {
    var p1 = list.find(function (r) { return r.rank === 1; });
    var p2 = list.find(function (r) { return r.rank === 2; });
    var p3 = list.find(function (r) { return r.rank === 3; });
    var maxRank = showTop50 ? 20 : 10;
    var rest = list.filter(function (r) { return r.rank >= 4 && r.rank <= maxRank; });

    var step2 = p2
      ? '<div data-runner-bib="' + esc(p2.bib) + '" class="flex flex-col items-center cursor-pointer group">' +
          '<div class="relative mb-2">' +
            renderRunnerAvatar(p2, 'w-14 h-14 shadow-xs transition-transform group-hover:scale-105', 'border-2 border-slate-400 group-hover:border-vm-navy') +
            '<span class="absolute -top-1.5 -right-1.5 bg-slate-600 text-white font-mono text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold border border-white">2</span>' +
          '</div>' +
          '<div class="text-xs font-sans font-bold text-vm-navy text-center truncate max-w-full">' + esc(p2.name) + '</div>' +
          '<div class="font-mono text-[11px] vm-tabular text-vm-ink-secondary bg-vm-surface border border-vm-line px-1.5 py-0.5 rounded-vm-sm mt-1">' + esc(p2.finishTime) + '</div>' +
          '<div class="w-full h-20 bg-vm-muted border border-vm-line border-b-0 rounded-t-vm-md flex items-center justify-center mt-2">' +
            '<span class="text-3xl font-display font-extrabold text-slate-400">2</span>' +
          '</div>' +
        '</div>'
      : '<div class="h-20 bg-vm-muted rounded-t-vm-md flex items-center justify-center text-xs text-vm-ink-subtle">Trống</div>';

    var step1 = p1
      ? '<div data-runner-bib="' + esc(p1.bib) + '" class="flex flex-col items-center cursor-pointer group -mt-4">' +
          '<div class="relative mb-2">' +
            renderRunnerAvatar(p1, 'w-18 h-18 shadow-sm transition-transform group-hover:scale-105', 'border-2 border-vm-brand') +
            '<div class="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-vm-brand text-white font-mono text-[11px] px-2 py-0.5 rounded-full font-bold flex items-center gap-1 shadow-xs border border-white">' +
              icon('trophy', 'w-3 h-3 text-amber-300') +
              '<span>1</span>' +
            '</div>' +
          '</div>' +
          '<div class="text-sm font-sans font-extrabold text-vm-navy text-center truncate max-w-full">' + esc(p1.name) + '</div>' +
          '<div class="font-mono text-xs vm-tabular font-bold text-vm-brand bg-vm-brand-soft border border-vm-brand-border px-2 py-0.5 rounded-vm-sm mt-1">' + esc(p1.finishTime) + '</div>' +
          '<div class="w-full h-28 bg-vm-navy text-white rounded-t-vm-md flex flex-col items-center justify-center mt-2 shadow-vm-card">' +
            '<span class="text-5xl font-display font-extrabold leading-none">1</span>' +
            '<span class="text-[9px] font-sans font-semibold tracking-wider text-rose-300 uppercase mt-1">Vô địch</span>' +
          '</div>' +
        '</div>'
      : '<div class="h-28 bg-vm-muted rounded-t-vm-md flex items-center justify-center text-xs text-vm-ink-subtle">Trống</div>';

    var step3 = p3
      ? '<div data-runner-bib="' + esc(p3.bib) + '" class="flex flex-col items-center cursor-pointer group">' +
          '<div class="relative mb-2">' +
            renderRunnerAvatar(p3, 'w-12 h-12 shadow-xs transition-transform group-hover:scale-105', 'border-2 border-amber-700/70 group-hover:border-vm-navy') +
            '<span class="absolute -top-1.5 -right-1.5 bg-amber-700 text-white font-mono text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold border border-white">3</span>' +
          '</div>' +
          '<div class="text-xs font-sans font-bold text-vm-navy text-center truncate max-w-full">' + esc(p3.name) + '</div>' +
          '<div class="font-mono text-[11px] vm-tabular text-vm-ink-secondary bg-vm-surface border border-vm-line px-1.5 py-0.5 rounded-vm-sm mt-1">' + esc(p3.finishTime) + '</div>' +
          '<div class="w-full h-16 bg-vm-muted border border-vm-line border-b-0 rounded-t-vm-md flex items-center justify-center mt-2">' +
            '<span class="text-3xl font-display font-extrabold text-slate-400">3</span>' +
          '</div>' +
        '</div>'
      : '<div class="h-16 bg-vm-muted rounded-t-vm-md flex items-center justify-center text-xs text-vm-ink-subtle">Trống</div>';

    var rowsHtml = rest
      .map(function (r) {
        return (
          '<div data-runner-bib="' + esc(r.bib) + '" class="flex items-center justify-between p-2.5 bg-vm-surface border border-vm-line-subtle hover:border-vm-navy rounded-vm-md transition-colors cursor-pointer text-xs">' +
            '<div class="flex items-center gap-2.5">' +
              '<span class="w-6 h-6 rounded-full bg-vm-muted flex items-center justify-center font-mono font-bold text-[11px] vm-tabular text-vm-navy shrink-0">' + r.rank + '</span>' +
              renderRunnerAvatar(r, 'w-8 h-8', 'border border-vm-line') +
              '<div>' +
                '<div class="font-sans font-semibold text-vm-navy">' + esc(r.name) + '</div>' +
                '<div class="text-[10px] font-mono vm-tabular text-vm-ink-subtle">BIB ' + esc(r.bib) + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="text-right font-mono vm-tabular">' +
              '<div class="text-vm-navy font-bold text-xs">' + esc(r.finishTime) + '</div>' +
              '<div class="text-vm-ink-subtle text-[10px]">Pace ' + esc(r.pace) + '</div>' +
            '</div>' +
          '</div>'
        );
      })
      .join('');

    return (
      '<div class="border border-vm-line bg-vm-subtle p-5 rounded-vm-lg flex flex-col shadow-xs">' +
        '<div class="text-center mb-6">' +
          '<h3 class="text-lg font-display font-bold uppercase tracking-wide text-vm-navy flex items-center justify-center gap-2">' +
            icon('trophy', 'w-4 h-4 text-vm-brand') +
            '<span>' + esc(title) + '</span>' +
            '<span class="text-sm text-vm-ink-subtle font-medium">(' + activeDistance + ')</span>' +
          '</h3>' +
        '</div>' +
        '<div class="grid grid-cols-3 gap-2.5 items-end mb-7 pt-4">' +
          step2 +
          step1 +
          step3 +
        '</div>' +
        '<div class="space-y-1.5 border-t border-vm-line-subtle pt-3.5">' + rowsHtml + '</div>' +
        '<button type="button" data-action="toggle-top50" class="mt-4 w-full py-2.5 border border-vm-line hover:border-vm-navy bg-vm-surface hover:bg-vm-muted rounded-vm-md text-xs font-sans font-semibold text-vm-navy transition-colors flex items-center justify-center gap-1 cursor-pointer">' +
          '<span>' + (showTop50 ? 'Thu gọn bảng xếp hạng' : 'Xem thêm top 50') + '</span>' +
          icon(showTop50 ? 'chevron-up' : 'chevron-down', 'w-4 h-4') +
        '</button>' +
      '</div>'
    );
  }

  function renderBody() {
    if (isLoading) {
      return (
        '<div class="grid grid-cols-1 md:grid-cols-2 gap-6">' +
          [1, 2]
            .map(function () {
              return (
                '<div class="border border-vm-line-subtle bg-vm-subtle p-6 rounded-vm-lg space-y-4">' +
                  '<div class="h-5 bg-vm-muted rounded w-1/3 mx-auto"></div>' +
                  '<div class="grid grid-cols-3 gap-2 items-end pt-8">' +
                    '<div class="h-24 bg-vm-muted rounded-t-vm-md"></div>' +
                    '<div class="h-32 bg-vm-muted rounded-t-vm-md"></div>' +
                    '<div class="h-20 bg-vm-muted rounded-t-vm-md"></div>' +
                  '</div>' +
                  '<div class="space-y-2 pt-4">' +
                    '<div class="h-10 bg-vm-muted rounded-vm-md"></div>' +
                    '<div class="h-10 bg-vm-muted rounded-vm-md"></div>' +
                  '</div>' +
                '</div>'
              );
            })
            .join('') +
        '</div>'
      );
    }

    if (errorMsg) {
      return (
        '<div class="p-8 text-center border border-vm-danger-border bg-vm-danger-soft rounded-vm-lg space-y-3">' +
          icon('alert-circle', 'w-8 h-8 text-vm-danger mx-auto') +
          '<p class="text-sm font-sans font-semibold text-vm-danger">' + esc(errorMsg) + '</p>' +
          '<button type="button" data-action="retry-lb" class="inline-flex items-center gap-1.5 px-4 py-2 bg-vm-navy hover:bg-vm-navy-soft text-white text-xs font-sans font-semibold rounded-vm-md transition-colors cursor-pointer">' +
            icon('refresh-cw', 'w-3.5 h-3.5') +
            '<span>Thử lại</span>' +
          '</button>' +
        '</div>'
      );
    }

    if (!runners.length) {
      return (
        '<div class="p-12 text-center border border-vm-line-subtle bg-vm-subtle rounded-vm-lg space-y-2">' +
          icon('trophy', 'w-10 h-10 text-vm-ink-subtle mx-auto') +
          '<h3 class="text-base font-display font-bold uppercase text-vm-navy">Chưa có dữ liệu thành tích cự ly ' + activeDistance + '</h3>' +
          '<p class="text-xs font-sans text-vm-ink-muted">Ban tổ chức đang tổng hợp chip-time từ các trạm checkpoint. Vui lòng quay lại sau ít phút.</p>' +
        '</div>'
      );
    }

    var men = runners.filter(function (r) { return r.gender === 'M'; });
    var women = runners.filter(function (r) { return r.gender === 'F'; });

    return (
      '<div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">' +
        renderPodiumCard('Xếp hạng Nam', men) +
        renderPodiumCard('Xếp hạng Nữ', women) +
      '</div>'
    );
  }

  function renderHtml() {
    var badgeClass = isArchiveMode
      ? 'bg-vm-muted text-vm-ink-secondary border-vm-line'
      : 'bg-vm-brand-soft text-vm-brand border-vm-brand-border';

    var tabsHtml = DISTANCES.map(function (dist) {
      var active = activeDistance === dist;
      return (
        '<button type="button" data-lb-dist="' + dist + '" class="px-3.5 py-1.5 text-xs font-display font-bold uppercase tracking-wide rounded-vm-sm transition-colors cursor-pointer ' +
          (active
            ? 'bg-vm-brand text-white shadow-xs'
            : 'text-vm-ink-secondary hover:text-vm-navy hover:bg-vm-surface') +
        '">' + dist + '</button>'
      );
    }).join('');

    return (
      '<section id="leaderboard" class="w-full bg-vm-canvas border-b border-vm-line-subtle py-10 px-4 lg:px-8 xl:px-10 scroll-mt-24">' +
        '<div class="w-full max-w-[1840px] mx-auto space-y-6">' +
          '<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-vm-line-subtle pb-4">' +
            '<div>' +
              '<div class="inline-block mb-1.5">' +
                '<span class="px-2.5 py-0.5 rounded-vm-sm text-[10px] font-sans font-semibold border ' + badgeClass + '">' +
                  (isArchiveMode ? 'Lưu trữ Podium 2025' : 'Kết quả Podium chính thức 2026') +
                '</span>' +
              '</div>' +
              '<h2 class="text-2xl sm:text-3xl font-display font-extrabold uppercase tracking-tight text-vm-navy">' +
                (isArchiveMode ? 'Bảng xếp hạng mùa giải 2025' : 'Bảng xếp hạng Podium 2026') +
              '</h2>' +
              '<p class="text-xs sm:text-sm font-sans text-vm-ink-muted mt-1">' +
                (isArchiveMode
                  ? 'Vinh danh thành tích các nhà vô địch mùa trước — cột mốc đối chiếu cho mùa 2026'
                  : 'Cập nhật theo hệ thống tính giờ điện tử chip-time tiêu chuẩn AIMS') +
              '</p>' +
            '</div>' +
            '<div class="flex items-center border border-vm-line bg-vm-muted p-1 rounded-vm-md self-start sm:self-auto gap-0.5">' +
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
