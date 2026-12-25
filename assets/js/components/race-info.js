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
    'Quảng trường 2/4',
    'Đường Trần Phú',
    'Cầu Trần Phú',
    'Khu Expo Racekit',
    'Khu vực Về Đích',
  ];

  function renderTimeline() {
    return timelineEvents
      .map(function (ev) {
        var badge =
          ev.badgeType === 'racekit'
            ? 'EXPO'
            : ev.badgeType === 'start'
            ? 'START'
            : ev.badgeType === 'close'
            ? 'COT'
            : 'AWARD';
        return (
          '<div class="border border-zinc-200 bg-zinc-50 hover:bg-white hover:border-zinc-400 p-3.5 rounded transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">' +
          '<div class="flex items-start gap-3">' +
          '<div class="w-12 h-8 rounded bg-zinc-200 border border-zinc-300 flex items-center justify-center text-zinc-700 shrink-0 font-mono font-bold text-[10px]">' +
          badge +
          '</div>' +
          '<div>' +
          '<div class="font-mono text-[11px] text-zinc-500 font-semibold">' + esc(ev.time) + '</div>' +
          '<div class="font-bold text-zinc-900 text-xs sm:text-sm mt-0.5">' + esc(ev.title) + '</div>' +
          '<div class="text-[11px] text-zinc-600 mt-1">' + esc(ev.description) + '</div>' +
          '</div>' +
          '</div>' +
          '<div class="sm:text-right font-mono text-[11px] text-zinc-600 border-t sm:border-t-0 pt-2 sm:pt-0 border-zinc-200 shrink-0">' +
          '<span class="inline-flex items-center gap-1 bg-white border border-zinc-300 px-2 py-1 rounded">' +
          icon('map-pin', 'w-3 h-3 text-zinc-500') +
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
      var thumbsHtml = VENUE_THUMBS.map(function (name) {
        return (
          '<div class="border border-zinc-300 rounded overflow-hidden bg-zinc-50">' +
          '<div class="aspect-[4/3] relative">' +
          VM.components.wireframePlaceholder({
            className: 'w-full h-full border-0',
            showDiagonal: true,
            iconHtml: icon('image', 'w-4 h-4 text-zinc-400'),
          }) +
          '</div>' +
          '<div class="p-1 text-center font-mono text-[9px] text-zinc-600 truncate border-t border-zinc-200">' +
          esc(name) +
          '</div>' +
          '</div>'
        );
      }).join('');

      return (
        '<div>' +
        '<h3 class="text-sm sm:text-base font-black uppercase tracking-wider text-zinc-900 font-mono flex items-center gap-2 border-b border-zinc-200 pb-2 mb-3">' +
        icon('map-pin', 'w-4 h-4 text-zinc-800') +
        '<span>ĐỊA ĐIỂM TỔ CHỨC</span>' +
        '</h3>' +
        '<div class="space-y-1.5 text-xs text-zinc-700 leading-relaxed font-sans">' +
        '<p><strong class="text-zinc-900">Địa điểm:</strong> Quảng trường 2/4 &amp; Khu đô thị ven biển TP. Nha Trang, tỉnh Khánh Hòa.</p>' +
        '<p><strong class="text-zinc-900">Khu vực xuất phát &amp; về đích:</strong> Quảng trường trung tâm, mặt đường rộng rãi, thoáng mát bên bờ biển.</p>' +
        '<p><strong class="text-zinc-900">Địa hình:</strong> Đường nhựa bằng phẳng, chất lượng cao, một số đoạn dốc nhẹ khi lên cầu.</p>' +
        '<p><strong class="text-zinc-900">Cung đường:</strong> Khép kín hoàn toàn, có lực lượng CSGT điều phối giao thông và hơn 800 tình nguyện viên hỗ trợ xuyên suốt.</p>' +
        '</div>' +
        '<div class="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-3 mt-4">' +
        thumbsHtml +
        '</div>' +
        '</div>' +
        '<div class="pt-4 border-t border-zinc-200">' +
        '<h3 class="text-sm sm:text-base font-black uppercase tracking-wider text-zinc-900 font-mono flex items-center gap-2 border-b border-zinc-200 pb-2 mb-4">' +
        icon('clock', 'w-4 h-4 text-zinc-800') +
        '<span>LỊCH TRÌNH SỰ KIỆN</span>' +
        '</h3>' +
        '<div class="space-y-3" data-slot="timeline-list">' + renderTimeline() + '</div>' +
        '</div>'
      );
    }

    if (activeTab === 'rules') {
      return (
        '<div class="space-y-3 text-xs text-zinc-700 leading-relaxed">' +
        '<h3 class="text-sm sm:text-base font-black uppercase tracking-wider text-zinc-900 font-mono border-b border-zinc-200 pb-2">QUY TẮC &amp; ĐIỀU LỆ THI ĐẤU</h3>' +
        '<p>• Vận động viên tham gia cự ly 42KM phải từ 18 tuổi trở lên, cự ly 21KM từ 16 tuổi trở lên tính đến ngày thi đấu.</p>' +
        '<p>• Bắt buộc đeo số BIB ở mặt trước thân áo, không gấp, không xé rời hoặc che chắn chip tính giờ.</p>' +
        '<p>• Nghiêm cấm nhận trợ giúp từ phương tiện cơ giới hoặc tiếp tế ngoài các trạm tiếp tế chính thức của Ban Tổ chức.</p>' +
        '<p>• Tuân thủ nghiêm ngặt thời gian cut-off (COT) từng trạm để đảm bảo công tác an toàn giao thông.</p>' +
        '</div>'
      );
    }

    if (activeTab === 'bib') {
      return (
        '<div class="space-y-3 text-xs text-zinc-700 leading-relaxed">' +
        '<h3 class="text-sm sm:text-base font-black uppercase tracking-wider text-zinc-900 font-mono border-b border-zinc-200 pb-2">HƯỚNG DẪN NHẬN VÀ QUẢN LÝ BIB</h3>' +
        '<p>• Xuất trình mã QR nhận BIB trong email xác nhận cùng CCCD/Hộ chiếu tại quầy phát racekit.</p>' +
        '<p>• Trường hợp ủy quyền nhận hộ cần cung cấp giấy ủy quyền kèm bản sao CCCD của cả hai bên.</p>' +
        '<p>• Kiểm tra chip tính giờ tại bàn kiểm tra kỹ thuật trước khi rời khu vực expo.</p>' +
        '</div>'
      );
    }

    if (activeTab === 'registration-flow') {
      var steps = ['1. Chọn cự ly', '2. Điền hồ sơ runner', '3. Thanh toán trực tuyến', '4. Nhận email xác nhận & QR'];
      return (
        '<div class="space-y-3 text-xs text-zinc-700 leading-relaxed">' +
        '<h3 class="text-sm sm:text-base font-black uppercase tracking-wider text-zinc-900 font-mono border-b border-zinc-200 pb-2">QUY TRÌNH ĐĂNG KÝ VÉ THI ĐẤU</h3>' +
        '<div class="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2">' +
        steps
          .map(function (st) {
            return '<div class="p-3 border border-zinc-300 bg-zinc-50 rounded text-center"><div class="font-mono font-bold text-xs text-zinc-900">' + esc(st) + '</div></div>';
          })
          .join('') +
        '</div>' +
        '</div>'
      );
    }

    return (
      '<div class="space-y-3 text-xs text-zinc-700 leading-relaxed">' +
      '<h3 class="text-sm sm:text-base font-black uppercase tracking-wider text-zinc-900 font-mono border-b border-zinc-200 pb-2">QUY TRÌNH TỔ CHỨC VÀ AN TOÀN</h3>' +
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
        '<button type="button" data-info-tab="' + tab.id + '" class="w-full text-left px-4 py-3 text-xs transition-colors cursor-pointer flex items-center justify-between ' +
        (active
          ? 'bg-white font-bold text-zinc-950 border-l-4 border-l-black shadow-xs'
          : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100/80 font-medium') +
        '">' +
        '<span>' + esc(tab.label) + '</span>' +
        (active ? '<span class="font-mono text-xs text-zinc-400">→</span>' : '') +
        '</button>'
      );
    }).join('');

    return (
      '<section id="race-info" class="w-full bg-white border-b border-zinc-300 py-8 px-4 lg:px-8 scroll-mt-24">' +
      '<div class="max-w-7xl mx-auto space-y-6">' +
      '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-200 pb-3">' +
      '<div>' +
      '<h2 class="text-xl sm:text-2xl font-black uppercase tracking-tight text-zinc-900 font-mono">THÔNG TIN CUỘC ĐUA</h2>' +
      '<p class="text-xs text-zinc-600 mt-0.5">Cẩm nang vận động viên chi tiết: Địa điểm, sơ đồ tập kết, lịch trình xuất phát và điều lệ giải</p>' +
      '</div>' +
      '<div class="text-xs font-mono text-zinc-500">AIMS // IAAF REGULATIONS</div>' +
      '</div>' +
      '<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">' +
      '<div class="lg:col-span-3 border border-zinc-300 bg-zinc-50 rounded overflow-hidden">' +
      '<div class="p-3 bg-zinc-900 text-white text-xs font-bold uppercase tracking-wider font-mono">MỤC LỤC THÔNG TIN</div>' +
      '<div class="divide-y divide-zinc-200">' + tabsHtml + '</div>' +
      '</div>' +
      '<div class="lg:col-span-9 border border-zinc-300 bg-white p-6 rounded space-y-6">' +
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
