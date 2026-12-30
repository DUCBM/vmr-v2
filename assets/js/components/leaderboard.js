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
          '<div class="font-mono text-[11px] vm-tabular text-vm-ink-secondary bg-vm-subtle px-1.5 py-0.5 rounded-vm-sm mt-1">' + esc(p2.finishTime) + '</div>' +
          '<div class="w-full h-20 bg-vm-muted rounded-t-vm-sm flex items-center justify-center mt-2">' +
            '<span class="text-3xl font-display font-extrabold text-slate-400">2</span>' +
          '</div>' +
        '</div>'
      : '<div class="h-20 bg-vm-muted rounded-t-vm-sm flex items-center justify-center text-xs text-vm-ink-subtle">Trống</div>';

    var step1 = p1
      ? '<div data-runner-bib="' + esc(p1.bib) + '" class="flex flex-col items-center cursor-pointer group -mt-4">' +
          '<div class="relative mb-2">' +
            renderRunnerAvatar(p1, 'w-18 h-18 transition-transform group-hover:scale-105', 'border-2 border-vm-brand') +
            '<div class="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-vm-brand text-white font-mono text-[11px] px-2 py-0.5 rounded-full font-bold flex items-center gap-1">' +
              icon('trophy', 'w-3 h-3 text-amber-300') +
              '<span>1</span>' +
            '</div>' +
          '</div>' +
          '<div class="text-sm font-sans font-extrabold text-vm-navy text-center truncate max-w-full">' + esc(p1.name) + '</div>' +
          '<div class="font-mono text-xs vm-tabular font-bold text-vm-brand bg-vm-brand-soft px-2 py-0.5 rounded-vm-sm mt-1">' + esc(p1.finishTime) + '</div>' +
          '<div class="w-full h-28 bg-vm-navy text-white rounded-t-vm-sm flex flex-col items-center justify-center mt-2">' +
            '<span class="text-5xl font-display font-extrabold leading-none">1</span>' +
            '<span class="text-[9px] font-sans font-semibold tracking-wider text-rose-300 uppercase mt-1">Vô địch</span>' +
          '</div>' +
        '</div>'
      : '<div class="h-28 bg-vm-muted rounded-t-vm-sm flex items-center justify-center text-xs text-vm-ink-subtle">Trống</div>';

    var step3 = p3
      ? '<div data-runner-bib="' + esc(p3.bib) + '" class="flex flex-col items-center cursor-pointer group">' +
          '<div class="relative mb-2">' +
            renderRunnerAvatar(p3, 'w-12 h-12 transition-transform group-hover:scale-105', 'border-2 border-amber-700/70 group-hover:border-vm-navy') +
            '<span class="absolute -top-1.5 -right-1.5 bg-amber-700 text-white font-mono text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold border border-white">3</span>' +
          '</div>' +
          '<div class="text-xs font-sans font-bold text-vm-navy text-center truncate max-w-full">' + esc(p3.name) + '</div>' +
          '<div class="font-mono text-[11px] vm-tabular text-vm-ink-secondary bg-vm-subtle px-1.5 py-0.5 rounded-vm-sm mt-1">' + esc(p3.finishTime) + '</div>' +
          '<div class="w-full h-16 bg-vm-muted rounded-t-vm-sm flex items-center justify-center mt-2">' +
            '<span class="text-3xl font-display font-extrabold text-slate-400">3</span>' +
          '</div>' +
        '</div>'
      : '<div class="h-16 bg-vm-muted rounded-t-vm-sm flex items-center justify-center text-xs text-vm-ink-subtle">Trống</div>';

    var rowsHtml = rest
      .map(function (r) {
        return (
          '<div data-runner-bib="' + esc(r.bib) + '" class="flex items-center justify-between p-2.5 bg-vm-subtle hover:bg-vm-muted/70 rounded-vm-sm transition-colors cursor-pointer text-xs">' +
            '<div class="flex items-center gap-2.5">' +
              '<span class="w-6 h-6 rounded-full bg-vm-surface flex items-center justify-center font-mono font-bold text-[11px] vm-tabular text-vm-navy shrink-0">' + r.rank + '</span>' +
              renderRunnerAvatar(r, 'w-8 h-8', '') +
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
      '<div class="bg-vm-surface p-6 sm:p-7 rounded-vm-lg flex flex-col">' +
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
        '<div class="space-y-1.5 pt-1">' + rowsHtml + '</div>' +
        '<button type="button" data-action="toggle-top50" class="mt-5 w-full py-2.5 bg-vm-muted hover:bg-vm-navy text-vm-navy hover:text-white rounded-vm-md text-xs font-sans font-semibold transition-colors flex items-center justify-center gap-1 cursor-pointer">' +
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
                '<div class="bg-vm-surface p-6 rounded-vm-lg space-y-4">' +
                  '<div class="h-5 bg-vm-muted rounded-vm-sm w-1/3 mx-auto"></div>' +
                  '<div class="grid grid-cols-3 gap-2 items-end pt-8">' +
                    '<div class="h-24 bg-vm-muted rounded-t-vm-sm"></div>' +
                    '<div class="h-32 bg-vm-muted rounded-t-vm-sm"></div>' +
                    '<div class="h-20 bg-vm-muted rounded-t-vm-sm"></div>' +
                  '</div>' +
                  '<div class="space-y-2 pt-4">' +
                    '<div class="h-10 bg-vm-muted rounded-vm-sm"></div>' +
                    '<div class="h-10 bg-vm-muted rounded-vm-sm"></div>' +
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
        '<div class="p-8 text-center bg-vm-danger-soft rounded-vm-lg space-y-3">' +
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
        '<div class="p-12 text-center bg-vm-surface rounded-vm-lg space-y-2">' +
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

  function getViewCtx() {
    var ctx = VM.components.header && typeof VM.components.header.getViewContext === 'function'
      ? VM.components.header.getViewContext()
      : null;
    if (ctx) return ctx;
    return {
      cityId: VM.state.activeCity || 'nhatrang',
      cityName: 'NHA TRANG',
      year: 2026,
      exists: true,
      isCompleted: false,
      isArchiveSeason: false,
    };
  }

  function renderHtml() {
    var ctx = getViewCtx();
    if (ctx.exists === false) {
      return (
        '<section id="leaderboard" class="w-full bg-vm-canvas py-12 px-4 lg:px-8 xl:px-10 scroll-mt-24">' +
          '<div class="w-full max-w-[1840px] mx-auto bg-vm-surface rounded-vm-lg p-6 text-center text-xs sm:text-sm font-sans text-vm-ink-muted">' +
            'Chưa có bảng xếp hạng cho chặng/mùa đã chọn.' +
          '</div>' +
        '</section>'
      );
    }

    var isArchiveEdition = !!(ctx.isCompleted || ctx.isArchiveSeason || (ctx.year && Number(ctx.year) < 2026));
    var effectiveArchive = isArchiveMode || isArchiveEdition;
    var activeYear = Number(ctx.year) || 2026;
    var displayYear = isArchiveEdition ? activeYear : (isArchiveMode ? activeYear - 1 : activeYear);
    var isNtDemo = ctx.cityId === 'nhatrang' && displayYear === 2026;

    var badgeClass = effectiveArchive
      ? 'text-vm-ink-muted'
      : 'text-vm-brand';

    var tabsHtml = DISTANCES.map(function (dist) {
      var active = activeDistance === dist;
      return (
        '<button type="button" data-lb-dist="' + dist + '" class="px-3.5 py-1.5 text-xs font-display font-bold uppercase tracking-wide rounded-vm-sm transition-colors cursor-pointer ' +
          (active
            ? 'bg-vm-brand text-white'
            : 'text-vm-ink-secondary hover:text-vm-navy hover:bg-vm-surface') +
        '">' + dist + '</button>'
      );
    }).join('');

    var demoNote = !isNtDemo
      ? '<div class="bg-vm-warning-bg text-vm-warning-text px-4 py-2.5 rounded-vm-md text-xs font-sans flex items-center gap-2">' +
          icon('info', 'w-4 h-4 shrink-0') +
          '<span>Danh sách Podium bên dưới là <strong>dữ liệu minh họa</strong> (chưa phải thành tích thật của <strong>' + esc(ctx.cityName + ' ' + displayYear) + '</strong>).</span>' +
        '</div>'
      : '';

    return (
      '<section id="leaderboard" class="w-full bg-vm-canvas py-14 lg:py-16 px-4 lg:px-8 xl:px-10 scroll-mt-24">' +
        '<div class="w-full max-w-[1840px] mx-auto space-y-8">' +
          '<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">' +
            '<div>' +
              '<div class="mb-1 text-[11px] font-sans font-semibold tracking-wide ' + badgeClass + '">' +
                (effectiveArchive ? 'Lưu trữ Podium ' + displayYear : 'Kết quả Podium ' + displayYear) + ' · ' + esc(ctx.cityName) + (isNtDemo ? '' : ' (Minh họa)') +
              '</div>' +
              '<h2 class="text-2xl sm:text-3xl font-display font-extrabold uppercase tracking-tight text-vm-navy">' +
                (effectiveArchive ? 'Bảng xếp hạng mùa giải ' + displayYear : 'Bảng xếp hạng Podium ' + displayYear) +
              '</h2>' +
              '<p class="text-xs sm:text-sm font-sans text-vm-ink-muted mt-1">' +
                (effectiveArchive
                  ? 'Vinh danh thành tích các nhà vô địch mùa ' + displayYear + (isArchiveEdition ? '' : ' — cột mốc đối chiếu cho mùa ' + activeYear)
                  : 'Cập nhật theo hệ thống tính giờ điện tử chip-time tiêu chuẩn AIMS') +
              '</p>' +
            '</div>' +
            '<div class="flex items-center bg-vm-muted p-1 rounded-vm-md self-start sm:self-auto gap-0.5">' +
              tabsHtml +
            '</div>' +
          '</div>' +
          demoNote +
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
      var ctx = getViewCtx();
      if (ctx.exists === false) return;
      loadData();
    },
  };
})(window, jQuery);
