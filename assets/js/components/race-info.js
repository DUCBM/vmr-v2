(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;

  var activeTab = 'schedule';
  var timelineEvents = [];
  var currentSelector = null;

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
            ? 'bg-vm-warning-soft text-vm-warning border border-vm-warning-border'
            : 'bg-vm-success-soft text-vm-success border border-vm-success-border';
        return (
          '<div class="border border-vm-line-subtle bg-vm-subtle hover:bg-vm-surface hover:border-vm-line p-4 rounded-vm-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">' +
            '<div class="flex items-start gap-3">' +
              '<div class="min-w-[58px] h-7 px-2 rounded-vm-sm flex items-center justify-center shrink-0 font-sans font-bold text-[10px] tracking-wide ' + badgeStyle + '">' +
                badgeLabel +
              '</div>' +
              '<div>' +
                '<div class="font-mono text-[11px] vm-tabular text-vm-brand font-semibold">' + esc(ev.time) + '</div>' +
                '<div class="font-sans font-bold text-vm-navy text-sm mt-0.5">' + esc(ev.title) + '</div>' +
                '<div class="text-xs font-sans text-vm-ink-muted mt-1 leading-relaxed">' + esc(ev.description) + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="sm:text-right font-sans text-[11px] text-vm-ink-secondary border-t sm:border-t-0 pt-2 sm:pt-0 border-vm-line-subtle shrink-0">' +
              '<span class="inline-flex items-center gap-1.5 bg-vm-surface border border-vm-line-subtle px-2.5 py-1 rounded-vm-md">' +
                icon('map-pin', 'w-3.5 h-3.5 text-vm-brand shrink-0') +
                '<span>' + esc(ev.location) + '</span>' +
              '</span>' +
            '</div>' +
          '</div>'
        );
      })
      .join('');
  }

  function renderPanel() {
    if (activeTab === 'schedule') {
      var thumbsHtml = VENUE_THUMBS.map(function (venue) {
        return (
          '<div class="border border-vm-line-subtle rounded-vm-md overflow-hidden bg-vm-surface group">' +
            '<div class="aspect-[4/3] relative bg-vm-navy overflow-hidden">' +
              '<img src="' + esc(venue.img) + '" alt="' + esc(venue.name) + '" referrerpolicy="no-referrer" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />' +
            '</div>' +
            '<div class="px-2 py-1.5 text-center font-sans font-medium text-[11px] text-vm-ink-secondary truncate border-t border-vm-line-subtle">' +
              esc(venue.name) +
            '</div>' +
          '</div>'
        );
      }).join('');

      return (
        '<div>' +
          '<h3 class="text-lg font-display font-bold uppercase tracking-wide text-vm-navy flex items-center gap-2 border-b border-vm-line-subtle pb-2.5 mb-3.5">' +
            icon('map-pin', 'w-4 h-4 text-vm-brand') +
            '<span>Địa điểm tổ chức</span>' +
          '</h3>' +
          '<div class="space-y-2 text-xs sm:text-sm text-vm-ink-secondary leading-relaxed font-sans">' +
            '<p><strong class="text-vm-navy">Địa điểm:</strong> Quảng trường 2/4 &amp; Khu đô thị ven biển TP. Nha Trang, tỉnh Khánh Hòa.</p>' +
            '<p><strong class="text-vm-navy">Khu vực xuất phát &amp; về đích:</strong> Quảng trường trung tâm, mặt đường rộng rãi, thoáng mát bên bờ biển.</p>' +
            '<p><strong class="text-vm-navy">Địa hình:</strong> Đường nhựa bằng phẳng, chất lượng cao, một số đoạn dốc nhẹ khi lên cầu.</p>' +
            '<p><strong class="text-vm-navy">Cung đường:</strong> Khép kín hoàn toàn, có lực lượng CSGT điều phối giao thông và hơn 800 tình nguyện viên hỗ trợ xuyên suốt.</p>' +
          '</div>' +
          '<div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-3 mt-4">' +
            thumbsHtml +
          '</div>' +
        '</div>' +
        '<div class="pt-5 border-t border-vm-line-subtle">' +
          '<h3 class="text-lg font-display font-bold uppercase tracking-wide text-vm-navy flex items-center gap-2 border-b border-vm-line-subtle pb-2.5 mb-4">' +
            icon('clock', 'w-4 h-4 text-vm-brand') +
            '<span>Lịch trình sự kiện</span>' +
          '</h3>' +
          '<div class="space-y-3" data-slot="timeline-list">' + renderTimeline() + '</div>' +
        '</div>'
      );
    }

    if (activeTab === 'rules') {
      return (
        '<div class="space-y-3 text-xs sm:text-sm font-sans text-vm-ink-secondary leading-relaxed">' +
          '<h3 class="text-lg font-display font-bold uppercase tracking-wide text-vm-navy border-b border-vm-line-subtle pb-2.5">Quy tắc &amp; điều lệ thi đấu</h3>' +
          '<p>• Vận động viên tham gia cự ly 42KM phải từ 18 tuổi trở lên, cự ly 21KM từ 16 tuổi trở lên tính đến ngày thi đấu.</p>' +
          '<p>• Bắt buộc đeo số BIB ở mặt trước thân áo, không gấp, không xé rời hoặc che chắn chip tính giờ.</p>' +
          '<p>• Nghiêm cấm nhận trợ giúp từ phương tiện cơ giới hoặc tiếp tế ngoài các trạm tiếp tế chính thức của Ban Tổ chức.</p>' +
          '<p>• Tuân thủ nghiêm ngặt thời gian cut-off (COT) từng trạm để đảm bảo công tác an toàn giao thông.</p>' +
        '</div>'
      );
    }

    if (activeTab === 'bib') {
      return (
        '<div class="space-y-3 text-xs sm:text-sm font-sans text-vm-ink-secondary leading-relaxed">' +
          '<h3 class="text-lg font-display font-bold uppercase tracking-wide text-vm-navy border-b border-vm-line-subtle pb-2.5">Hướng dẫn nhận và quản lý BIB</h3>' +
          '<p>• Xuất trình mã QR nhận BIB trong email xác nhận cùng CCCD/Hộ chiếu tại quầy phát Racekit.</p>' +
          '<p>• Trường hợp ủy quyền nhận hộ cần cung cấp giấy ủy quyền kèm bản sao CCCD của cả hai bên.</p>' +
          '<p>• Kiểm tra chip tính giờ tại bàn kiểm tra kỹ thuật trước khi rời khu vực Expo.</p>' +
        '</div>'
      );
    }

    if (activeTab === 'registration-flow') {
      var steps = ['1. Chọn cự ly', '2. Điền hồ sơ runner', '3. Thanh toán trực tuyến', '4. Nhận email & mã QR'];
      return (
        '<div class="space-y-3 text-xs sm:text-sm font-sans text-vm-ink-secondary leading-relaxed">' +
          '<h3 class="text-lg font-display font-bold uppercase tracking-wide text-vm-navy border-b border-vm-line-subtle pb-2.5">Quy trình đăng ký vé thi đấu</h3>' +
          '<div class="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2">' +
            steps
              .map(function (st) {
                return '<div class="p-4 border border-vm-line bg-vm-subtle rounded-vm-md text-center"><div class="font-sans font-semibold text-xs text-vm-navy">' + esc(st) + '</div></div>';
              })
              .join('') +
          '</div>' +
        '</div>'
      );
    }

    return (
      '<div class="space-y-3 text-xs sm:text-sm font-sans text-vm-ink-secondary leading-relaxed">' +
        '<h3 class="text-lg font-display font-bold uppercase tracking-wide text-vm-navy border-b border-vm-line-subtle pb-2.5">Quy trình tổ chức và an toàn</h3>' +
        '<p>• Lực lượng xe cấp cứu và nhân viên y tế bố trí dọc tuyến đường và tại các điểm nóng.</p>' +
        '<p>• Khu vực gửi đồ mở cửa từ 01:30 sáng và đóng cửa lúc 10:30 sáng ngày thi đấu.</p>' +
        '<p>• Trạm phục hồi cơ, ngâm chân đá lạnh và khu vực ẩm thực chào đón tất cả finisher.</p>' +
      '</div>'
    );
  }

  function renderHtml() {
    var tabsHtml = TABS.map(function (tab) {
      var active = activeTab === tab.id;
      return (
        '<button type="button" data-info-tab="' + tab.id + '" class="w-full text-left px-4 py-3 text-xs font-sans font-semibold transition-colors cursor-pointer flex items-center justify-between gap-2 ' +
          (active
            ? 'bg-vm-brand-soft text-vm-brand'
            : 'text-vm-ink-secondary hover:text-vm-navy hover:bg-vm-subtle') +
        '">' +
          '<span>' + esc(tab.label) + '</span>' +
          '<span class="w-3 shrink-0 text-right text-xs text-vm-brand ' + (active ? 'opacity-100' : 'opacity-0') + '" aria-hidden="true">→</span>' +
        '</button>'
      );
    }).join('');

    return (
      '<section id="race-info" class="w-full bg-vm-surface border-b border-vm-line-subtle py-10 px-4 lg:px-8 xl:px-10 scroll-mt-24">' +
        '<div class="w-full max-w-[1840px] mx-auto space-y-6">' +
          '<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-vm-line-subtle pb-4">' +
            '<div>' +
              '<h2 class="text-2xl sm:text-3xl font-display font-extrabold uppercase tracking-tight text-vm-navy">Thông tin cuộc đua</h2>' +
              '<p class="text-xs sm:text-sm font-sans text-vm-ink-muted mt-1">Cẩm nang vận động viên: Địa điểm, khu vực Expo, lịch trình xuất phát và điều lệ giải</p>' +
            '</div>' +
            '<div class="text-xs font-sans font-medium text-vm-ink-subtle">Quy chuẩn AIMS &amp; World Athletics</div>' +
          '</div>' +
          '<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">' +
            '<div class="lg:col-span-3 border border-vm-line bg-vm-surface rounded-vm-lg overflow-hidden shadow-xs">' +
              '<div class="px-4 py-3 bg-vm-navy text-white text-xs font-display font-bold uppercase tracking-wider">Mục lục thông tin</div>' +
              '<div class="divide-y divide-vm-line-subtle">' + tabsHtml + '</div>' +
            '</div>' +
            '<div class="lg:col-span-9 border border-vm-line bg-vm-surface p-5 sm:p-6 rounded-vm-lg space-y-6 shadow-xs">' +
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
  }

  VM.components.raceInfo = {
    render: function (selector) {
      currentSelector = selector;
      var $root = $(selector);
      if (!$root.length) return;
      $root.html(renderHtml());
      bindEvents($root, selector);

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
