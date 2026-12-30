(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;

  var activeTab = 'schedule';
  var timelineEvents = [];
  var currentSelector = null;

  var rulesModalState = {
    open: false,
    search: '',
    expandedIds: {},
    allExpanded: false,
  };

  var venueLightboxState = {
    open: false,
    index: 0,
  };
  var $venueTrigger = null;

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

  var TABS = [
    { id: 'schedule', label: 'Địa điểm & Lịch trình' },
    { id: 'rules', label: 'Quy tắc điều lệ' },
    { id: 'bib', label: 'Thông tin BIB' },
    { id: 'registration-flow', label: 'Quy trình đăng ký' },
    { id: 'operations', label: 'Quy trình tổ chức' },
  ];

  var VENUE_THUMBS = [
    { name: 'Quảng trường 2/4', img: 'assets/images/hero-start-night.jpg' },
    { name: 'Đường Trần Phú', img: 'assets/images/ds-hero-marathon.jpg' },
    { name: 'Cầu Trần Phú', img: 'assets/images/news-coastal-bridge.jpg' },
    { name: 'Khu Expo Racekit', img: 'assets/images/hero-expo-festival.jpg' },
    { name: 'Khu vực Về Đích', img: 'assets/images/hero-finish-medal.jpg' },
  ];

  // Single HTML source mimicking 1 Word/Google Docs paste into CMS.
  // Editors only use standard <h2> headings for chapters; the UI automatically
  // extracts the homepage quick-index and builds the searchable Accordion modal.
  var RULES_RAW_HTML =
    '<p>Điều lệ này áp dụng cho toàn bộ vận động viên tham gia VnExpress Marathon Nha Trang 2026 (ngày thi đấu 23/08/2026). Vui lòng đọc kỹ trước khi hoàn tất đăng ký và nhận bộ Race-kit tại khu vực Expo.</p>' +
    '<h2>1. Đối tượng tham gia &amp; Độ tuổi</h2>' +
    '<ul>' +
      '<li>Cự ly <strong>42KM (Full Marathon)</strong>: VĐV từ đủ 18 tuổi trở lên tính đến ngày thi đấu chính thức.</li>' +
      '<li>Cự ly <strong>21KM (Half Marathon)</strong>: VĐV từ đủ 16 tuổi trở lên; VĐV dưới 18 tuổi phải có người giám hộ ký cam kết.</li>' +
      '<li>Cự ly <strong>10KM</strong>: VĐV từ đủ 12 tuổi trở lên; cự ly <strong>5KM</strong> dành cho VĐV từ đủ 6 tuổi trở lên.</li>' +
      '<li>VĐV phải đủ sức khỏe, không mắc bệnh lý chống chỉ định với hoạt động chạy đường dài.</li>' +
    '</ul>' +
    '<h2>2. Đăng ký, Thay đổi &amp; Chuyển nhượng BIB</h2>' +
    '<ul>' +
      '<li>Phí đăng ký sau khi thanh toán thành công sẽ không được hoàn lại trong bất kỳ trường hợp nào trừ khi giải đấu bị hủy do bất khả kháng.</li>' +
      '<li>VĐV được phép chuyển nhượng suất chạy hoặc đổi cự ly theo thời hạn BTC công bố trên cổng thông tin chính thức (có áp dụng phí xử lý và chênh lệch giá vé nếu nâng cự ly).</li>' +
      '<li>Thông tin cá nhân, kích cỡ áo và thông tin liên hệ khẩn cấp cần được kiểm tra chính xác trước khi khóa dữ liệu in ấn.</li>' +
    '</ul>' +
    '<h2>3. Số BIB, Chip tính giờ &amp; Khu vực xuất phát</h2>' +
    '<ul>' +
      '<li>Bắt buộc đeo số BIB ở mặt trước thân áo, dễ nhìn trong suốt quá trình thi đấu; tuyệt đối không gấp, cắt rời hoặc che chắn chip tính giờ.</li>' +
      '<li>Chip tính giờ chỉ ghi nhận thành tích khi VĐV đi qua đúng thảm điện tử tại vạch xuất phát, các mốc kiểm soát và vạch đích.</li>' +
      '<li>VĐV xuất phát đúng nhóm (Corral) phân bổ theo thời gian dự kiến; trường hợp xuất phát sớm hơn giờ quy định sẽ không được công nhận thành tích.</li>' +
    '</ul>' +
    '<h2>4. Thời gian giới hạn (COT) &amp; Trạm tiếp tế</h2>' +
    '<ul>' +
      '<li>Thời gian hoàn thành tối đa (COT): <strong>42KM</strong> là 6 giờ 30 phút, <strong>21KM</strong> là 3 giờ 30 phút, <strong>10KM</strong> là 2 giờ 00 phút và <strong>5KM</strong> là 1 giờ 15 phút.</li>' +
      '<li>BTC bố trí trạm nước lọc, điện giải và hoa quả dọc cung đường cách nhau trung bình 2km; VĐV vui lòng bỏ ly rác đúng khu vực sau trạm.</li>' +
      '<li>VĐV vượt quá mốc COT từng chặng phải tuân theo điều phối của trọng tài và lên xe thu hồi để đảm bảo an toàn giao thông.</li>' +
    '</ul>' +
    '<h2>5. Hành vi bị nghiêm cấm &amp; Xử lý vi phạm</h2>' +
    '<ul>' +
      '<li>Nghiêm cấm sử dụng số BIB của người khác, chạy hộ hoặc để người khác đeo hộ chip tính giờ dưới mọi hình thức.</li>' +
      '<li>Nghiêm cấm nhận trợ giúp từ phương tiện cơ giới, chạy tắt hoặc tiếp tế ngoài khu vực trạm chính thức của BTC.</li>' +
      '<li>BTC có quyền hủy kết quả thi đấu và từ chối đăng ký các mùa giải tiếp theo đối với trường hợp gian lận thành tích.</li>' +
    '</ul>' +
    '<h2>6. An toàn y tế, Bảo hiểm &amp; Miễn trừ trách nhiệm</h2>' +
    '<ul>' +
      '<li>Mọi VĐV đã đăng ký hợp lệ đều được bảo hiểm tai nạn thi đấu trong khung giờ sự kiện theo quy định của đối tác bảo hiểm.</li>' +
      '<li>Đội ngũ y tế và xe cấp cứu túc trực dọc cung đường; nhân viên y tế có quyền yêu cầu VĐV dừng cuộc đua nếu nhận thấy dấu hiệu nguy hiểm tới sức khỏe.</li>' +
      '<li>Khi nhấn xác nhận đăng ký, VĐV cam kết đã hiểu rõ rủi ro thể thao sức bền và tuân thủ mọi hướng dẫn an toàn của Ban Tổ chức.</li>' +
    '</ul>';

  var parsedRulesCache = null;

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .trim();
  }

  function parseSectionsFromHtml(rawHtml) {
    var $box = $('<div></div>').html(rawHtml || '');
    $box.find('script, style, iframe').remove();

    var introParts = [];
    var sections = [];
    var current = null;

    $box.children().each(function () {
      var $node = $(this);
      var tag = String(this.tagName || '').toLowerCase();

      if (tag === 'h2') {
        if (current) sections.push(current);
        var idx = sections.length + 1;
        current = {
          id: 'rule-sec-' + idx,
          index: idx < 10 ? '0' + idx : String(idx),
          title: $.trim($node.text()),
          htmlParts: [],
          plainTextParts: [$.trim($node.text())],
        };
      } else if (current) {
        current.htmlParts.push($node.prop('outerHTML'));
        current.plainTextParts.push($.trim($node.text()));
      } else {
        introParts.push($node.prop('outerHTML'));
      }
    });

    if (current) sections.push(current);

    return {
      introHtml: introParts.join(''),
      sections: sections.map(function (s) {
        return {
          id: s.id,
          index: s.index,
          title: s.title,
          contentHtml: s.htmlParts.join(''),
          searchText: normalizeText(s.plainTextParts.join(' ')),
        };
      }),
    };
  }

  function getParsedRules() {
    if (!parsedRulesCache) {
      parsedRulesCache = parseSectionsFromHtml(RULES_RAW_HTML);
    }
    return parsedRulesCache;
  }

  function formatRuleContent(html) {
    var $wrap = $('<div></div>').html(html || '');
    $wrap.find('ul').addClass('list-disc pl-5 space-y-2 text-xs sm:text-sm text-vm-ink-secondary leading-relaxed');
    $wrap.find('ol').addClass('list-decimal pl-5 space-y-2 text-xs sm:text-sm text-vm-ink-secondary leading-relaxed');
    $wrap.find('p').addClass('text-xs sm:text-sm text-vm-ink-secondary leading-relaxed');
    $wrap.find('strong').addClass('font-semibold text-vm-ink');
    return $wrap.html();
  }

  function renderTimeline() {
    return timelineEvents
      .map(function (ev) {
        var badgeLabel =
          ev.badgeType === 'racekit'
            ? 'EXPO'
            : ev.badgeType === 'start'
            ? 'START'
            : ev.badgeType === 'close'
            ? 'COT'
            : 'TRAO GIẢI';
        var badgeStyle =
          ev.badgeType === 'start'
            ? 'bg-vm-brand text-white'
            : ev.badgeType === 'racekit'
            ? 'bg-vm-navy text-white'
            : ev.badgeType === 'close'
            ? 'bg-vm-warning-bg text-vm-warning-text'
            : 'bg-vm-success-bg text-vm-success-text';
        return (
          '<div class="bg-vm-surface hover:bg-white p-4 sm:p-5 rounded-vm-md transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">' +
            '<div class="flex items-start gap-3.5">' +
              '<div class="min-w-[58px] h-7 px-2 rounded-vm-sm flex items-center justify-center shrink-0 font-sans font-bold text-[10px] tracking-wide ' + badgeStyle + '">' +
                badgeLabel +
              '</div>' +
              '<div>' +
                '<div class="font-mono text-[11px] vm-tabular text-vm-brand font-semibold">' + esc(ev.time) + '</div>' +
                '<div class="font-sans font-bold text-vm-navy text-sm mt-0.5">' + esc(ev.title) + '</div>' +
                '<div class="text-xs font-sans text-vm-ink-muted mt-1 leading-relaxed">' + esc(ev.description) + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="sm:text-right font-sans text-[11px] text-vm-ink-secondary pt-1 sm:pt-0 shrink-0">' +
              '<span class="inline-flex items-center gap-1.5 bg-vm-subtle px-2.5 py-1 rounded-vm-sm">' +
                icon('map-pin', 'w-3.5 h-3.5 text-vm-brand shrink-0') +
                '<span>' + esc(ev.location) + '</span>' +
              '</span>' +
            '</div>' +
          '</div>'
        );
      })
      .join('');
  }

  function renderRulesSummaryPanel() {
    var parsed = getParsedRules();
    var cardsHtml = parsed.sections
      .map(function (sec) {
        return (
          '<button type="button" data-action="open-rule-section" data-section-id="' + esc(sec.id) + '" class="group w-full text-left p-3.5 bg-vm-surface border border-vm-line-subtle hover:border-vm-brand-border hover:bg-vm-brand-soft/35 rounded-vm-md transition-colors cursor-pointer flex items-center justify-between gap-3 vm-focus">' +
            '<div class="flex items-center gap-3 min-w-0">' +
              '<span class="font-mono vm-tabular text-xs font-bold text-vm-brand shrink-0">' + esc(sec.index) + '</span>' +
              '<span class="font-sans text-xs sm:text-sm font-semibold text-vm-ink leading-snug truncate">' + esc(sec.title.replace(/^\d+\.\s*/, '')) + '</span>' +
            '</div>' +
            '<span class="text-vm-ink-subtle group-hover:text-vm-brand group-hover:translate-x-0.5 transition-all shrink-0">' +
              icon('chevron-right', 'w-4 h-4') +
            '</span>' +
          '</button>'
        );
      })
      .join('');

    return (
      '<div class="space-y-5 font-sans">' +
        '<div class="flex flex-col sm:flex-row sm:items-start justify-between gap-2">' +
          '<div class="space-y-1">' +
            '<h3 class="text-lg font-display font-bold uppercase tracking-wide text-vm-navy">Quy tắc &amp; điều lệ thi đấu</h3>' +
            '<p class="text-xs text-vm-ink-subtle">Cập nhật gần nhất: <span class="font-mono vm-tabular text-vm-ink-secondary">23/08/2026</span></p>' +
          '</div>' +
          '<span class="text-xs text-vm-ink-subtle whitespace-nowrap">' + parsed.sections.length + ' chương · Tự tách mục lục</span>' +
        '</div>' +
        '<div class="text-xs sm:text-sm text-vm-ink-secondary leading-relaxed">' +
          parsed.introHtml +
        '</div>' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' +
          cardsHtml +
        '</div>' +
        '<div class="pt-1 flex flex-wrap items-center gap-2.5">' +
          '<button type="button" data-action="open-rules-modal" class="px-4 py-2.5 bg-vm-brand hover:bg-vm-brand-hover text-white rounded-vm-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer inline-flex items-center gap-2 whitespace-nowrap vm-focus">' +
            icon('file-text', 'w-4 h-4') +
            '<span>Xem toàn văn điều lệ</span>' +
          '</button>' +
          '<button type="button" data-action="print-rules" class="px-4 py-2.5 bg-vm-surface border border-vm-line hover:bg-vm-subtle text-vm-ink rounded-vm-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer inline-flex items-center gap-2 whitespace-nowrap vm-focus">' +
            icon('download', 'w-4 h-4 text-vm-ink-secondary') +
            '<span>In / Lưu PDF</span>' +
          '</button>' +
        '</div>' +
      '</div>'
    );
  }

  function renderRulesModalBody() {
    var parsed = getParsedRules();
    var q = normalizeText(rulesModalState.search);
    var filtered = q
      ? parsed.sections.filter(function (s) {
          return s.searchText.indexOf(q) !== -1;
        })
      : parsed.sections;

    if (!filtered.length) {
      return (
        '<div class="py-12 px-4 text-center space-y-3 bg-vm-subtle border border-dashed border-vm-line rounded-vm-md">' +
          '<p class="text-sm text-vm-ink-muted">Không tìm thấy điều khoản nào khớp với từ khóa "<strong class="font-semibold text-vm-ink">' + esc(rulesModalState.search) + '</strong>".</p>' +
          '<button type="button" data-action="clear-rules-search" class="px-4 py-2 bg-vm-surface border border-vm-line hover:bg-vm-muted text-vm-ink rounded-vm-md text-xs font-semibold transition-colors cursor-pointer">Xóa từ khóa</button>' +
        '</div>'
      );
    }

    var itemsHtml = filtered
      .map(function (sec) {
        var isOpen = q ? true : Boolean(rulesModalState.expandedIds[sec.id]);
        return (
          '<div class="border border-vm-line-subtle rounded-vm-md overflow-hidden bg-vm-surface">' +
            '<button type="button" data-action="toggle-rule-sec" data-section-id="' + esc(sec.id) + '" aria-expanded="' + (isOpen ? 'true' : 'false') + '" class="w-full px-4 sm:px-5 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-vm-subtle transition-colors cursor-pointer">' +
              '<div class="flex items-center gap-3 min-w-0">' +
                '<span class="font-mono vm-tabular text-xs font-bold text-vm-brand shrink-0">' + esc(sec.index) + '</span>' +
                '<span class="font-sans text-sm font-bold text-vm-ink leading-snug">' + esc(sec.title.replace(/^\d+\.\s*/, '')) + '</span>' +
              '</div>' +
              '<span class="text-vm-ink-muted shrink-0">' +
                icon(isOpen ? 'chevron-up' : 'chevron-down', 'w-4 h-4') +
              '</span>' +
            '</button>' +
            (isOpen
              ? '<div class="px-4 sm:px-5 py-4 border-t border-vm-line-subtle bg-vm-subtle/60">' +
                  formatRuleContent(sec.contentHtml) +
                '</div>'
              : '') +
          '</div>'
        );
      })
      .join('');

    return (
      '<div class="space-y-4">' +
        (!q
          ? '<div class="text-xs sm:text-sm text-vm-ink-muted leading-relaxed">' + parsed.introHtml + '</div>'
          : '<div class="text-xs text-vm-ink-subtle">Tìm thấy <strong class="font-mono vm-tabular text-vm-ink">' + filtered.length + '/' + parsed.sections.length + '</strong> chương phù hợp</div>') +
        '<div class="space-y-2.5">' + itemsHtml + '</div>' +
      '</div>'
    );
  }

  function ensureRulesModalRoot() {
    var $m = $('#vm-modal-rules');
    if (!$m.length) {
      $m = $('<div id="vm-modal-rules"></div>').appendTo('body');
    }
    return $m;
  }

  function closeRulesModal() {
    rulesModalState.open = false;
    $('#vm-modal-rules').empty();
  }

  function renderRulesModal() {
    var $m = ensureRulesModalRoot();
    if (!rulesModalState.open) {
      $m.empty();
      return;
    }

    var brandMark =
      VM.components && typeof VM.components.brandIcon === 'function'
        ? VM.components.brandIcon({ theme: 'light', className: 'h-6 w-auto shrink-0' })
        : '';

    var ctx = getViewCtx();
    var isNtDemo = ctx.exists !== false && ctx.cityId === 'nhatrang' && Number(ctx.year) === 2026;
    var modalSubTitle = isNtDemo
      ? 'VnExpress Marathon Nha Trang 2026'
      : 'VnExpress Marathon ' + ctx.cityName + ' ' + ctx.year + ' (Điều lệ minh họa)';

    $m.html(
      '<div class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/45 backdrop-blur-xs vm-rules-backdrop vm-fade-in">' +
        '<div class="bg-vm-surface border border-vm-line-subtle rounded-vm-lg max-w-3xl w-full max-h-[88vh] flex flex-col shadow-vm-raised overflow-hidden font-sans" role="dialog" aria-modal="true">' +
          '<div class="px-5 sm:px-6 py-4 bg-vm-surface border-b border-vm-line-subtle flex items-center justify-between gap-3 shrink-0">' +
            '<div class="flex items-center gap-3 min-w-0">' +
              brandMark +
              '<div class="min-w-0">' +
                '<h3 class="text-sm sm:text-base font-bold text-vm-ink truncate">Điều lệ thi đấu chính thức</h3>' +
                '<div class="text-xs text-vm-ink-subtle truncate">' + esc(modalSubTitle) + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="flex items-center gap-2 shrink-0">' +
              '<button type="button" data-action="print-rules" class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-vm-surface border border-vm-line hover:bg-vm-subtle text-vm-ink rounded-vm-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap">' +
                icon('download', 'w-3.5 h-3.5 text-vm-ink-secondary') +
                '<span>In / Lưu PDF</span>' +
              '</button>' +
              '<button type="button" data-action="close-rules-modal" class="w-8 h-8 flex items-center justify-center bg-vm-subtle hover:bg-vm-muted text-vm-ink-muted hover:text-vm-ink rounded-vm-md transition-colors cursor-pointer" aria-label="Đóng">' +
                icon('x', 'w-4 h-4') +
              '</button>' +
            '</div>' +
          '</div>' +
          '<div class="px-5 sm:px-6 py-3 bg-vm-subtle border-b border-vm-line-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shrink-0">' +
            '<div class="relative flex-1">' +
              '<span class="absolute left-3 top-2.5 text-vm-ink-subtle pointer-events-none">' + icon('search', 'w-3.5 h-3.5') + '</span>' +
              '<input id="vm-rules-search" type="text" value="' + esc(rulesModalState.search) + '" placeholder="Tìm nhanh: tuổi, chuyển nhượng, COT, chip, y tế..." class="w-full pl-8 pr-3 py-2 bg-vm-surface border border-vm-line rounded-vm-md text-xs text-vm-ink placeholder:text-vm-ink-subtle focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 outline-none transition-colors" />' +
            '</div>' +
            '<button type="button" data-action="rules-toggle-all" class="px-3.5 py-2 bg-vm-surface border border-vm-line hover:bg-vm-muted text-vm-ink rounded-vm-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0">' +
              (rulesModalState.allExpanded ? 'Thu gọn tất cả' : 'Mở tất cả') +
            '</button>' +
          '</div>' +
          '<div class="p-5 sm:p-6 overflow-y-auto flex-1" data-slot="rules-modal-body">' +
            renderRulesModalBody() +
          '</div>' +
          '<div class="px-5 sm:px-6 py-3.5 bg-vm-subtle border-t border-vm-line-subtle flex items-center justify-between gap-3 text-xs shrink-0">' +
            '<span class="text-vm-ink-subtle">Nội dung trích xuất tự động từ 1 bài viết điều lệ duy nhất.</span>' +
            '<button type="button" data-action="close-rules-modal" class="px-4 py-2 bg-vm-surface border border-vm-line hover:bg-vm-muted text-vm-ink rounded-vm-md font-semibold transition-colors cursor-pointer whitespace-nowrap">Đóng</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );

    $m.off('.vmRulesModal');
    $m.on('click.vmRulesModal', '[data-action="close-rules-modal"]', closeRulesModal);
    $m.on('click.vmRulesModal', '.vm-rules-backdrop', function (e) {
      if (e.target === this) closeRulesModal();
    });
    $m.on('input.vmRulesModal', '#vm-rules-search', function () {
      rulesModalState.search = String($(this).val() || '');
      $m.find('[data-slot="rules-modal-body"]').html(renderRulesModalBody());
    });
    $m.on('click.vmRulesModal', '[data-action="clear-rules-search"]', function () {
      rulesModalState.search = '';
      $m.find('#vm-rules-search').val('');
      $m.find('[data-slot="rules-modal-body"]').html(renderRulesModalBody());
    });
    $m.on('click.vmRulesModal', '[data-action="toggle-rule-sec"]', function () {
      var sid = String($(this).data('section-id'));
      rulesModalState.expandedIds[sid] = !rulesModalState.expandedIds[sid];
      $m.find('[data-slot="rules-modal-body"]').html(renderRulesModalBody());
    });
    $m.on('click.vmRulesModal', '[data-action="rules-toggle-all"]', function () {
      var parsed = getParsedRules();
      rulesModalState.allExpanded = !rulesModalState.allExpanded;
      rulesModalState.expandedIds = {};
      if (rulesModalState.allExpanded) {
        parsed.sections.forEach(function (s) {
          rulesModalState.expandedIds[s.id] = true;
        });
      }
      renderRulesModal();
    });
    $m.on('click.vmRulesModal', '[data-action="print-rules"]', function () {
      var parsed = getParsedRules();
      rulesModalState.allExpanded = true;
      rulesModalState.expandedIds = {};
      parsed.sections.forEach(function (s) {
        rulesModalState.expandedIds[s.id] = true;
      });
      $m.find('[data-slot="rules-modal-body"]').html(renderRulesModalBody());
      if (VM.components.toast) {
        VM.components.toast.show('Đã mở toàn bộ chương để in / lưu PDF.');
      }
      if (typeof window.print === 'function') window.print();
    });
  }

  function openRulesModal(sectionId) {
    var parsed = getParsedRules();
    rulesModalState.open = true;
    rulesModalState.search = '';
    rulesModalState.allExpanded = false;
    rulesModalState.expandedIds = {};
    if (sectionId) {
      rulesModalState.expandedIds[sectionId] = true;
    } else if (parsed.sections.length > 0) {
      rulesModalState.expandedIds[parsed.sections[0].id] = true;
    }
    renderRulesModal();
  }

  function getVenueModalEl() {
    var $m = $('#vm-modal-venue');
    if (!$m.length) {
      $m = $('<div id="vm-modal-venue"></div>').appendTo('body');
    }
    return $m;
  }

  function closeVenueModal() {
    venueLightboxState.open = false;
    $(document).off('keydown.vmVenueModal');
    $('#vm-modal-venue').empty();
    if ($venueTrigger && $venueTrigger.length) {
      var triggerNode = $venueTrigger[0];
      var inDom = true;
      try {
        if (window.document && window.document.documentElement) {
          inDom = $.contains(window.document.documentElement, triggerNode);
        }
      } catch (e) {
        inDom = true;
      }
      if (inDom && typeof $venueTrigger.trigger === 'function') {
        $venueTrigger.trigger('focus');
      }
    }
    $venueTrigger = null;
  }

  function renderVenueModal(animateOpen, focusSelector) {
    var $m = getVenueModalEl();
    if (!venueLightboxState.open || !VENUE_THUMBS.length) {
      $m.empty();
      return;
    }

    var total = VENUE_THUMBS.length;
    var idx = ((venueLightboxState.index % total) + total) % total;
    venueLightboxState.index = idx;
    var active = VENUE_THUMBS[idx];

    var thumbStrip = VENUE_THUMBS.map(function (v, i) {
      var isAct = i === idx;
      return (
        '<button type="button" data-venue-select="' + i + '" class="relative rounded-vm-md overflow-hidden aspect-[16/9] w-full sm:w-24 min-w-0 transition-all cursor-pointer bg-vm-navy-soft vm-focus ' +
          (isAct ? 'ring-2 ring-vm-brand opacity-100' : 'opacity-60 hover:opacity-100') +
        '" aria-label="Xem ảnh ' + (i + 1) + ': ' + esc(v.name) + '"' + (isAct ? ' aria-current="true"' : '') + '>' +
          '<img src="' + esc(v.img) + '" alt="' + esc(v.name) + '" referrerpolicy="no-referrer" class="w-full h-full object-cover" />' +
        '</button>'
      );
    }).join('');

    $m.html(
      '<div class="fixed inset-0 z-[80] flex items-center justify-center p-2.5 sm:p-6 bg-[#0B192C]/90 backdrop-blur-md overflow-y-auto vm-venue-backdrop' + (animateOpen ? ' vm-fade-in' : '') + '">' +
        '<div class="relative max-w-4xl w-full max-h-[92vh] my-auto bg-vm-navy rounded-vm-lg overflow-hidden shadow-vm-raised flex flex-col" role="dialog" aria-modal="true" aria-label="Xem ảnh địa điểm tổ chức" tabindex="-1">' +
          '<div class="flex items-center justify-between px-4 sm:px-5 py-3 sm:py-3.5 bg-vm-navy-soft text-white text-xs gap-3 shrink-0">' +
            '<div class="flex items-center gap-2.5 min-w-0">' +
              icon('map-pin', 'w-4 h-4 text-rose-400 shrink-0') +
              '<span class="font-sans font-semibold text-sm text-white truncate">' + esc(active.name) + '</span>' +
              '<span class="font-mono text-[11px] text-slate-400 vm-tabular shrink-0">' + (idx + 1) + ' / ' + total + '</span>' +
            '</div>' +
            '<button type="button" data-action="close-venue-modal" data-venue-close-top="true" class="p-1.5 bg-vm-navy hover:bg-vm-navy-border rounded-vm-md text-slate-300 hover:text-white cursor-pointer transition-colors shrink-0 vm-focus" aria-label="Đóng">' +
              icon('x', 'w-4 h-4') +
            '</button>' +
          '</div>' +
          '<div class="relative aspect-[16/9] max-h-[54vh] sm:max-h-[68vh] min-h-0 flex-1 bg-[#081220] flex items-center justify-center overflow-hidden">' +
            '<img src="' + esc(active.img) + '" alt="' + esc(active.name) + '" referrerpolicy="no-referrer" class="w-full h-full object-cover" />' +
            '<button type="button" data-action="venue-prev" class="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 p-2 bg-vm-navy/75 hover:bg-vm-navy text-white rounded-full transition-colors cursor-pointer vm-focus" aria-label="Ảnh trước">' +
              icon('chevron-left', 'w-5 h-5') +
            '</button>' +
            '<button type="button" data-action="venue-next" class="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 p-2 bg-vm-navy/75 hover:bg-vm-navy text-white rounded-full transition-colors cursor-pointer vm-focus" aria-label="Ảnh tiếp theo">' +
              icon('chevron-right', 'w-5 h-5') +
            '</button>' +
          '</div>' +
          '<div class="px-3 sm:px-5 py-3 sm:py-3.5 bg-vm-navy flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-3 shrink-0">' +
            '<div class="grid grid-cols-5 gap-1.5 sm:gap-2 w-full sm:w-auto min-w-0">' + thumbStrip + '</div>' +
            '<button type="button" data-action="close-venue-modal" class="px-4 py-1.5 bg-vm-navy-soft hover:bg-vm-navy-border text-slate-200 hover:text-white rounded-vm-md text-xs font-sans font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 vm-focus">Đóng</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );

    $m.off('.vmVenueModal');
    $m.on('click.vmVenueModal', '[data-action="close-venue-modal"]', closeVenueModal);
    $m.on('click.vmVenueModal', '.vm-venue-backdrop', function (e) {
      if (e.target === this) closeVenueModal();
    });
    $m.on('click.vmVenueModal', '[data-action="venue-prev"]', function () {
      venueLightboxState.index -= 1;
      renderVenueModal(false, '[data-action="venue-prev"]');
    });
    $m.on('click.vmVenueModal', '[data-action="venue-next"]', function () {
      venueLightboxState.index += 1;
      renderVenueModal(false, '[data-action="venue-next"]');
    });
    $m.on('click.vmVenueModal', '[data-venue-select]', function () {
      var nextIdx = Number($(this).data('venue-select')) || 0;
      venueLightboxState.index = nextIdx;
      renderVenueModal(false, '[data-venue-select="' + nextIdx + '"]');
    });

    if (focusSelector) {
      var $targetFocus = $m.find(focusSelector).first();
      if ($targetFocus.length) {
        $targetFocus.trigger('focus');
      } else {
        $m.find('[role="dialog"]').first().trigger('focus');
      }
    }
  }

  function openVenueModal(index, $trigger) {
    $venueTrigger = ($trigger && $trigger.length) ? $trigger : null;
    venueLightboxState.open = true;
    venueLightboxState.index = Number(index) || 0;
    renderVenueModal(true, '[data-venue-close-top="true"]');
    $(document).off('keydown.vmVenueModal').on('keydown.vmVenueModal', function (e) {
      if (!venueLightboxState.open) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeVenueModal();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        venueLightboxState.index -= 1;
        renderVenueModal(false, '[data-action="venue-prev"]');
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        venueLightboxState.index += 1;
        renderVenueModal(false, '[data-action="venue-next"]');
      } else if (e.key === 'Tab') {
        var $m = $('#vm-modal-venue');
        var $focusable = $m
          .find('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
          .filter(':visible');
        if (!$focusable.length) {
          e.preventDefault();
          return;
        }
        var first = $focusable[0];
        var last = $focusable[$focusable.length - 1];
        var modalNode = $m[0];
        var targetInModal = modalNode && e.target && $.contains(modalNode, e.target);
        if (e.shiftKey) {
          if (!targetInModal || e.target === first) {
            e.preventDefault();
            $(last).trigger('focus');
          }
        } else {
          if (!targetInModal || e.target === last) {
            e.preventDefault();
            $(first).trigger('focus');
          }
        }
      }
    });
  }

  function renderPanel() {
    if (activeTab === 'schedule') {
      var thumbsHtml = VENUE_THUMBS.map(function (venue, idx) {
        return (
          '<button type="button" data-venue-idx="' + idx + '" class="rounded-vm-md overflow-hidden bg-vm-surface group text-left cursor-pointer vm-focus transition-shadow hover:shadow-vm-raised" aria-label="Xem ảnh lớn: ' + esc(venue.name) + '">' +
            '<div class="aspect-[4/3] relative bg-vm-navy overflow-hidden">' +
              '<img src="' + esc(venue.img) + '" alt="' + esc(venue.name) + '" referrerpolicy="no-referrer" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />' +
              '<span class="absolute top-2 right-2 p-1.5 bg-vm-navy/75 text-white rounded-vm-sm opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" aria-hidden="true">' +
                icon('maximize-2', 'w-3 h-3') +
              '</span>' +
            '</div>' +
            '<div class="px-2 py-2 text-center font-sans font-medium text-[11px] text-vm-ink-secondary group-hover:text-vm-brand transition-colors truncate">' +
              esc(venue.name) +
            '</div>' +
          '</button>'
        );
      }).join('');

      return (
        '<div>' +
          '<h3 class="text-lg font-display font-bold uppercase tracking-wide text-vm-navy flex items-center gap-2 mb-4">' +
            icon('map-pin', 'w-4 h-4 text-vm-brand') +
            '<span>Địa điểm tổ chức</span>' +
          '</h3>' +
          '<div class="space-y-2 text-xs sm:text-sm text-vm-ink-secondary leading-relaxed font-sans">' +
            '<p><strong class="text-vm-navy">Địa điểm:</strong> Quảng trường 2/4 &amp; Khu đô thị ven biển TP. Nha Trang, tỉnh Khánh Hòa.</p>' +
            '<p><strong class="text-vm-navy">Khu vực xuất phát &amp; về đích:</strong> Quảng trường trung tâm, mặt đường rộng rãi, thoáng mát bên bờ biển.</p>' +
            '<p><strong class="text-vm-navy">Địa hình:</strong> Đường nhựa bằng phẳng, chất lượng cao, một số đoạn dốc nhẹ khi lên cầu.</p>' +
            '<p><strong class="text-vm-navy">Cung đường:</strong> Khép kín hoàn toàn, có lực lượng CSGT điều phối giao thông và hơn 800 tình nguyện viên hỗ trợ xuyên suốt.</p>' +
          '</div>' +
          '<div class="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-5">' +
            thumbsHtml +
          '</div>' +
        '</div>' +
        '<div class="pt-4">' +
          '<h3 class="text-lg font-display font-bold uppercase tracking-wide text-vm-navy flex items-center gap-2 mb-4">' +
            icon('clock', 'w-4 h-4 text-vm-brand') +
            '<span>Lịch trình sự kiện</span>' +
          '</h3>' +
          '<div class="space-y-2.5" data-slot="timeline-list">' + renderTimeline() + '</div>' +
        '</div>'
      );
    }

    if (activeTab === 'rules') {
      return renderRulesSummaryPanel();
    }

    if (activeTab === 'bib') {
      return (
        '<div class="space-y-3 text-xs sm:text-sm font-sans text-vm-ink-secondary leading-relaxed">' +
          '<h3 class="text-lg font-display font-bold uppercase tracking-wide text-vm-navy mb-2">Hướng dẫn nhận và quản lý BIB</h3>' +
          '<p>• Xuất trình mã QR nhận BIB trong email xác nhận cùng CCCD/Hộ chiếu tại quầy phát Racekit.</p>' +
          '<p>• Trường hợp ủy quyền nhận hộ cần cung cấp giấy ủy quyền kèm bản sao CCCD của cả hai bên.</p>' +
          '<p>• Kiểm tra chip tính giờ tại bàn kiểm tra kỹ thuật trước khi rời khu vực Expo.</p>' +
        '</div>'
      );
    }

    if (activeTab === 'registration-flow') {
      var steps = ['1. Chọn cự ly', '2. Điền hồ sơ runner', '3. Thanh toán trực tuyến', '4. Nhận email & mã QR'];
      return (
        '<div class="space-y-4 text-xs sm:text-sm font-sans text-vm-ink-secondary leading-relaxed">' +
          '<h3 class="text-lg font-display font-bold uppercase tracking-wide text-vm-navy">Quy trình đăng ký vé thi đấu</h3>' +
          '<div class="grid grid-cols-1 sm:grid-cols-4 gap-3">' +
            steps
              .map(function (st) {
                return '<div class="p-4 sm:p-5 bg-vm-surface rounded-vm-md text-center"><div class="font-sans font-semibold text-xs text-vm-navy">' + esc(st) + '</div></div>';
              })
              .join('') +
          '</div>' +
        '</div>'
      );
    }

    return (
      '<div class="space-y-3 text-xs sm:text-sm font-sans text-vm-ink-secondary leading-relaxed">' +
        '<h3 class="text-lg font-display font-bold uppercase tracking-wide text-vm-navy mb-2">Quy trình tổ chức và an toàn</h3>' +
        '<p>• Lực lượng xe cấp cứu và nhân viên y tế bố trí dọc tuyến đường và tại các điểm nóng.</p>' +
        '<p>• Khu vực gửi đồ mở cửa từ 01:30 sáng và đóng cửa lúc 10:30 sáng ngày thi đấu.</p>' +
        '<p>• Trạm phục hồi cơ, ngâm chân đá lạnh và khu vực ẩm thực chào đón tất cả finisher.</p>' +
      '</div>'
    );
  }

  function renderHtml() {
    var ctx = getViewCtx();
    if (ctx.exists === false) {
      return (
        '<section id="race-info" class="w-full bg-vm-surface py-12 px-4 lg:px-8 xl:px-10 scroll-mt-24">' +
          '<div class="w-full max-w-[1840px] mx-auto bg-vm-subtle rounded-vm-lg p-6 text-center text-xs sm:text-sm font-sans text-vm-ink-muted">' +
            'Chưa có thông tin tổ chức cho chặng/mùa đã chọn.' +
          '</div>' +
        '</section>'
      );
    }

    var isNtDemo = ctx.cityId === 'nhatrang' && Number(ctx.year) === 2026;
    var demoBanner = isNtDemo
      ? ''
      : '<div class="bg-vm-warning-bg text-vm-warning-text px-4 py-2.5 rounded-vm-md text-xs font-sans flex items-center gap-2">' +
          icon('info', 'w-4 h-4 shrink-0') +
          '<span>Địa điểm, ảnh, lịch trình &amp; điều lệ bên dưới là <strong>dữ liệu minh họa (Nha Trang 2026)</strong>. Thông tin chính thức của <strong>' + esc(ctx.cityName + ' ' + ctx.year) + '</strong> đang cập nhật.</span>' +
        '</div>';

    var tabsHtml = TABS.map(function (tab) {
      var active = activeTab === tab.id;
      return (
        '<button type="button" data-info-tab="' + tab.id + '" class="w-full text-left px-3.5 py-2.5 rounded-vm-sm text-xs font-sans font-semibold transition-colors cursor-pointer flex items-center justify-between gap-2 ' +
          (active
            ? 'bg-vm-brand-soft text-vm-brand'
            : 'text-vm-ink-secondary hover:text-vm-navy hover:bg-vm-surface') +
        '">' +
          '<span>' + esc(tab.label) + '</span>' +
          '<span class="w-3 shrink-0 text-right text-xs text-vm-brand ' + (active ? 'opacity-100' : 'opacity-0') + '" aria-hidden="true">→</span>' +
        '</button>'
      );
    }).join('');

    return (
      '<section id="race-info" class="w-full bg-vm-surface py-14 lg:py-16 px-4 lg:px-8 xl:px-10 scroll-mt-24">' +
        '<div class="w-full max-w-[1840px] mx-auto space-y-8">' +
          '<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">' +
            '<div>' +
              '<h2 class="text-2xl sm:text-3xl font-display font-extrabold uppercase tracking-tight text-vm-navy">Thông tin cuộc đua</h2>' +
              '<p class="text-xs sm:text-sm font-sans text-vm-ink-muted mt-1">Cẩm nang vận động viên: Địa điểm, khu vực Expo, lịch trình xuất phát và điều lệ giải</p>' +
            '</div>' +
            '<div class="text-xs font-sans font-medium text-vm-ink-subtle">Quy chuẩn AIMS &amp; World Athletics</div>' +
          '</div>' +
          '<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">' +
            '<div class="lg:col-span-3 bg-vm-surface border border-vm-line-subtle rounded-vm-lg overflow-hidden">' +
              '<div class="px-4 py-3.5 bg-vm-subtle border-b border-vm-line-subtle text-vm-ink text-xs font-sans font-bold uppercase tracking-wide">Mục lục thông tin</div>' +
              '<div class="space-y-0.5 p-2">' + tabsHtml + '</div>' +
            '</div>' +
            '<div class="lg:col-span-9 bg-vm-subtle p-6 sm:p-8 rounded-vm-lg space-y-8">' +
              demoBanner +
              renderPanel() +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function bindEvents($root, selector) {
    $root.off('.vmInfo');
    $root.on('click.vmInfo', '[data-info-tab]', function () {
      activeTab = String($(this).data('info-tab'));
      $root.html(renderHtml());
      bindEvents($root, selector);
    });
    $root.on('click.vmInfo', '[data-action="open-rules-modal"]', function () {
      openRulesModal();
    });
    $root.on('click.vmInfo', '[data-action="open-rule-section"]', function () {
      var sid = String($(this).data('section-id') || '');
      openRulesModal(sid);
    });
    $root.on('click.vmInfo', '[data-venue-idx]', function () {
      openVenueModal(Number($(this).data('venue-idx')) || 0, $(this));
    });
    $root.on('click.vmInfo', '[data-action="print-rules"]', function () {
      openRulesModal();
      var parsed = getParsedRules();
      rulesModalState.allExpanded = true;
      rulesModalState.expandedIds = {};
      parsed.sections.forEach(function (s) {
        rulesModalState.expandedIds[s.id] = true;
      });
      renderRulesModal();
      if (VM.components.toast) {
        VM.components.toast.show('Đã mở toàn bộ chương để in / lưu PDF.');
      }
      if (typeof window.print === 'function') window.print();
    });
  }

  VM.components.raceInfo = {
    render: function (selector) {
      currentSelector = selector;
      var $root = $(selector);
      if (!$root.length) return;
      $root.html(renderHtml());
      bindEvents($root, selector);

      var ctx = getViewCtx();
      if (ctx.exists === false) return;

      VM.services.api.timeline.getSchedule().then(function (res) {
        if (res.success) {
          timelineEvents = res.data;
          if (currentSelector && activeTab === 'schedule') {
            $(currentSelector).find('[data-slot="timeline-list"]').html(renderTimeline());
          }
        }
      });
    },
  };
})(window, jQuery);
