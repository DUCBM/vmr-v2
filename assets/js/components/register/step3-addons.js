(function (window) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;
  var R = VM.register;

  function renderKunBenefits() {
    var s = R.state;
    var items = [
      { title: 'Áo chạy bộ Lof Kun Kids', desc: 'Size ' + (s.kunKidShirtSize || 'SIZE 8') + ' thoáng khí cao cấp', status: 'Đã bao gồm' },
      { title: 'Nón thể thao Lof Kun năng động', desc: 'Chống nắng chuyên dụng cho các bé', status: 'Đã bao gồm' },
      { title: 'Huy chương Kun Finisher 1KM', desc: 'Đúc nổi kim loại lưu niệm tại vạch đích', status: 'Vạch đích' },
      { title: 'Túi rút Finisher & quà dinh dưỡng', desc: 'Sữa lúa mạch Lof Kun & bánh dinh dưỡng', status: 'Đã bao gồm' },
      { title: 'Bảo hiểm tai nạn đường chạy', desc: 'Bảo vệ toàn diện cho bé trong suốt giải', status: 'Đã kích hoạt' },
      { title: 'Ảnh khoảnh khắc về đích', desc: 'Tải miễn phí qua nhận diện khuôn mặt', status: 'Miễn phí' },
    ];
    return (
      '<div class="space-y-5 font-sans">' +
        '<div class="p-5 bg-vm-warning-bg rounded-vm-md text-sm text-vm-warning-text flex items-start gap-3">' +
          icon('heart', 'w-5 h-5 text-vm-warning shrink-0 mt-0.5') +
          '<div><strong class="block font-display font-bold text-lg uppercase tracking-tight">Gói Race-kit miễn phí dành cho bé</strong><span class="text-xs sm:text-sm text-vm-ink-secondary leading-relaxed block mt-1">Khi đăng ký thành công cự ly 1KM Kun Marathon, bé nhận trọn bộ trang thiết bị thi đấu chính hãng Lof Kun tại khu vực Expo.</span></div>' +
        '</div>' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">' +
          items.map(function (it) {
            return (
              '<div class="p-5 bg-vm-subtle rounded-vm-md flex flex-col justify-between gap-3">' +
                '<div class="space-y-1.5">' +
                  '<div class="flex items-center justify-between gap-2 text-xs">' +
                    '<span class="inline-flex items-center gap-1 text-vm-success-text font-semibold">' + icon('check', 'w-3.5 h-3.5') + '<span>' + esc(it.status) + '</span></span>' +
                    '<span class="font-mono vm-tabular font-bold text-vm-warning-text">0 VNĐ</span>' +
                  '</div>' +
                  '<div class="font-semibold text-sm text-vm-navy">' + esc(it.title) + '</div>' +
                  '<div class="text-xs text-vm-ink-muted leading-relaxed">' + esc(it.desc) + '</div>' +
                '</div>' +
              '</div>'
            );
          }).join('') +
        '</div>' +
      '</div>'
    );
  }

  function renderAdultAddons() {
    var s = R.state;
    var prefix = R.getBibPrefix(s.selectedDistance);
    var vipByPrice = R.getVipBibsByPrice();
    var hotels = VM.data.REG_OFFICIAL_HOTELS || [];
    var merch = VM.data.REG_MERCHANDISE_ITEMS || [];

    var vipGrid = Object.keys(vipByPrice)
      .map(function (priceStr) {
        var pVal = Number(priceStr);
        var bibs = vipByPrice[priceStr];
        return (
          '<div class="space-y-2">' +
            '<div class="text-xs font-sans font-semibold text-vm-ink-secondary">Mức phí: <span class="font-mono vm-tabular text-vm-navy">+' + R.formatVnd(pVal) + ' đ</span></div>' +
            '<div class="flex flex-wrap gap-2">' +
              bibs.map(function (bNum) {
                var isSel = s.selectedVipBib === bNum;
                return '<button type="button" data-reg-action="select-vip-bib" data-bib="' + esc(bNum) + '" data-price="' + pVal + '" class="px-3 py-2 rounded-vm-md text-xs font-mono vm-tabular font-bold transition-colors cursor-pointer vm-focus ' +
                  (isSel ? 'bg-vm-brand text-white' : 'bg-vm-surface text-vm-navy hover:bg-vm-navy hover:text-white') + '">' +
                  esc(bNum) + (isSel ? ' ✓' : '') +
                '</button>';
              }).join('') +
            '</div>' +
          '</div>'
        );
      })
      .join('');

    var benefitsList = [
      'Cung đường rào chắn & phân luồng giao thông an toàn',
      'Bảo hiểm tai nạn thể thao trọn gói cho vận động viên',
      'Giám sát đường đua & hệ thống chip tính giờ điện tử',
      'Nước điện giải & trái cây dinh dưỡng toàn cự ly',
      'Túi Racekit chính hãng & quà tặng thương hiệu',
      'Tải toàn bộ ảnh chạy bộ nhận diện AI miễn phí',
      'Đội ngũ tình nguyện viên & trạm y tế túc trực',
    ];

    var hotelsHtml = hotels
      .map(function (hotel) {
        var isHotelSel = s.selectedHotel === hotel.id;
        return (
          '<div class="p-5 rounded-vm-md transition-all space-y-4 font-sans ' + (isHotelSel ? 'bg-vm-brand-soft/35 ring-2 ring-vm-brand' : 'bg-vm-subtle') + '">' +
            '<div class="flex items-start justify-between gap-3">' +
              '<div class="space-y-1">' +
                '<div class="font-display font-bold text-lg text-vm-navy leading-snug">' + esc(hotel.name) + '</div>' +
                '<div class="text-xs font-medium text-vm-info-text inline-flex items-center gap-1">' + icon('map-pin', 'w-3.5 h-3.5') + '<span>' + esc(hotel.distanceToStart) + '</span></div>' +
              '</div>' +
              '<span class="text-xs font-mono vm-tabular font-bold text-vm-warning-text bg-vm-warning-bg px-2.5 py-1 rounded-vm-sm shrink-0">★ ' + esc(hotel.rating) + '</span>' +
            '</div>' +
            '<div class="space-y-1.5 text-xs text-vm-ink-secondary bg-vm-surface/80 p-3.5 rounded-vm-md">' +
              hotel.benefits.map(function (b) {
                return '<div class="flex items-start gap-2">' + icon('check', 'w-3.5 h-3.5 text-vm-success shrink-0 mt-0.5') + '<span>' + esc(b) + '</span></div>';
              }).join('') +
            '</div>' +
            '<div class="space-y-2">' +
              hotel.rooms.map(function (room) {
                var isRoomSel = isHotelSel && s.hotelRoomType === room.type;
                return '<button type="button" data-reg-action="toggle-hotel-room" data-hotel-id="' + esc(hotel.id) + '" data-room-type="' + esc(room.type) + '" data-price="' + room.price + '" class="w-full p-3.5 rounded-vm-md text-left flex items-center justify-between gap-3 text-xs transition-colors cursor-pointer vm-focus border ' +
                  (isRoomSel ? 'bg-vm-brand-soft/50 border-vm-brand-border text-vm-ink' : 'bg-vm-surface border-vm-line-subtle text-vm-ink hover:bg-vm-muted/60') + '">' +
                  '<div><div class="font-semibold text-sm ' + (isRoomSel ? 'text-vm-brand' : '') + '">' + esc(room.label) + '</div><div class="text-[11px] mt-0.5 text-vm-ink-subtle">1 đêm · Đã gồm ăn sáng VĐV</div></div>' +
                  '<div class="font-mono vm-tabular font-bold text-xs sm:text-sm shrink-0 whitespace-nowrap ' + (isRoomSel ? 'text-vm-brand' : 'text-vm-ink') + '">' + (isRoomSel ? 'Đã chọn ✓' : '+' + R.formatVnd(room.price) + ' đ') + '</div>' +
                '</button>';
              }).join('') +
            '</div>' +
          '</div>'
        );
      })
      .join('');

    var merchHtml = merch
      .map(function (item) {
        var qty = s.merchQuantities[item.id] || 0;
        var isAdded = qty > 0;
        return (
          '<div class="p-5 rounded-vm-md flex flex-col justify-between transition-all font-sans ' + (isAdded ? 'bg-vm-brand-soft/35 ring-2 ring-vm-brand' : 'bg-vm-subtle hover:bg-vm-muted/65') + '">' +
            '<div class="space-y-2">' +
              '<div class="flex items-start justify-between gap-2">' +
                '<span class="text-2xl leading-none" aria-hidden="true">' + item.icon + '</span>' +
                '<span class="text-[11px] font-medium text-vm-ink-subtle">' + esc(item.tag) + '</span>' +
              '</div>' +
              '<div class="font-semibold text-sm text-vm-navy pt-1">' + esc(item.name) + '</div>' +
              '<p class="text-xs text-vm-ink-muted leading-relaxed">' + esc(item.desc) + '</p>' +
            '</div>' +
            '<div class="pt-4 mt-4 flex items-center justify-between gap-3">' +
              '<span class="font-mono vm-tabular font-bold text-sm text-vm-navy">' + R.formatVnd(item.price) + ' <span class="text-xs font-sans font-normal text-vm-ink-subtle">đ</span></span>' +
              (isAdded
                ? '<div class="flex items-center gap-1.5">' +
                    '<button type="button" data-reg-action="merch-qty" data-id="' + esc(item.id) + '" data-delta="-1" class="w-8 h-8 bg-vm-surface hover:bg-vm-navy hover:text-white text-vm-navy rounded-vm-md font-bold text-sm cursor-pointer flex items-center justify-center transition-colors vm-focus">-</button>' +
                    '<span class="w-6 text-center font-mono vm-tabular font-bold text-sm text-vm-navy">' + qty + '</span>' +
                    '<button type="button" data-reg-action="merch-qty" data-id="' + esc(item.id) + '" data-delta="1" class="w-8 h-8 bg-vm-surface hover:bg-vm-navy hover:text-white text-vm-navy rounded-vm-md font-bold text-sm cursor-pointer flex items-center justify-center transition-colors vm-focus">+</button>' +
                  '</div>'
                : '<button type="button" data-reg-action="merch-qty" data-id="' + esc(item.id) + '" data-delta="1" class="px-4 py-2 bg-vm-surface border border-vm-line hover:bg-vm-brand hover:border-vm-brand hover:text-white text-vm-ink text-xs font-semibold rounded-vm-md cursor-pointer transition-colors whitespace-nowrap vm-focus">Thêm</button>') +
            '</div>' +
          '</div>'
        );
      })
      .join('');

    return (
      '<div class="space-y-10 font-sans">' +
        '<div class="space-y-5">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<div class="flex items-center gap-2">' + icon('tag', 'w-5 h-5 text-vm-brand') + '<h4 class="font-display font-bold text-xl uppercase tracking-tight text-vm-navy">1. Chọn số BIB thi đấu</h4></div>' +
            '<span class="text-xs text-vm-ink-subtle">Số đẹp · Số ý nghĩa</span>' +
          '</div>' +
          '<div class="grid grid-cols-1 lg:grid-cols-3 gap-6">' +
            '<div class="lg:col-span-2 space-y-3">' +
              '<div data-reg-action="bib-mode" data-mode="random" class="p-4 sm:p-5 rounded-vm-md cursor-pointer transition-all flex items-center justify-between gap-3 ' + (s.bibSelectionMode === 'random' ? 'bg-vm-brand-soft/45 ring-2 ring-vm-brand' : 'bg-vm-subtle hover:bg-vm-muted/70') + '">' +
                '<div class="flex items-center gap-3.5"><input type="radio" name="bib_select_mode" ' + (s.bibSelectionMode === 'random' ? 'checked' : '') + ' class="w-4 h-4 accent-vm-brand cursor-pointer" /><div><div class="font-semibold text-sm text-vm-navy">BIB ngẫu nhiên</div><div class="text-xs text-vm-ink-muted mt-0.5">Ban tổ chức phát số tự động theo cự ly thi đấu</div></div></div>' +
                '<span class="text-xs font-semibold text-vm-success-text shrink-0">Miễn phí</span>' +
              '</div>' +
              '<div data-reg-action="bib-mode" data-mode="favorite" class="p-4 sm:p-5 rounded-vm-md cursor-pointer transition-all space-y-3 ' + (s.bibSelectionMode === 'favorite' ? 'bg-vm-brand-soft/45 ring-2 ring-vm-brand' : 'bg-vm-subtle hover:bg-vm-muted/70') + '">' +
                '<div class="flex items-center justify-between gap-3"><div class="flex items-center gap-3.5"><input type="radio" name="bib_select_mode" ' + (s.bibSelectionMode === 'favorite' ? 'checked' : '') + ' class="w-4 h-4 accent-vm-brand cursor-pointer" /><div><div class="font-semibold text-sm text-vm-navy">Nhập số yêu thích (ngày sinh, số may mắn)</div><div class="text-xs text-vm-ink-muted mt-0.5">Giữ số cá nhân theo tiền tố cự ly</div></div></div><span class="font-mono vm-tabular text-xs sm:text-sm font-bold text-vm-navy shrink-0">+150.000 đ</span></div>' +
                (s.bibSelectionMode === 'favorite'
                  ? '<div class="pl-7 pt-1 flex flex-wrap items-center gap-2.5">' +
                      '<div class="px-3.5 py-2.5 bg-vm-surface border border-vm-line text-vm-ink rounded-vm-md font-mono font-bold text-sm">' + esc(prefix) + '</div>' +
                      '<input type="text" maxlength="4" data-reg-field="favoriteBibInput" value="' + esc(s.favoriteBibInput) + '" placeholder="Nhập 4 số (vd: 8899)" class="px-3.5 py-2.5 bg-vm-surface border border-vm-line rounded-vm-md text-sm font-mono vm-tabular font-bold focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 outline-none w-48" />' +
                      '<button type="button" data-reg-action="check-fav-bib" class="px-5 py-2.5 bg-vm-brand hover:bg-vm-brand-hover text-white text-xs sm:text-sm font-semibold rounded-vm-md cursor-pointer transition-colors vm-focus">Kiểm tra &amp; chọn</button>' +
                    '</div>'
                  : '') +
              '</div>' +
              '<div data-reg-action="bib-mode" data-mode="vip" class="p-4 sm:p-5 rounded-vm-md cursor-pointer transition-all space-y-4 ' + (s.bibSelectionMode === 'vip' ? 'bg-vm-brand-soft/45 ring-2 ring-vm-brand' : 'bg-vm-subtle hover:bg-vm-muted/70') + '">' +
                '<div class="flex items-center justify-between gap-3"><div class="flex items-center gap-3.5"><input type="radio" name="bib_select_mode" ' + (s.bibSelectionMode === 'vip' ? 'checked' : '') + ' class="w-4 h-4 accent-vm-brand cursor-pointer" /><div><div class="font-semibold text-sm text-vm-navy">BIB đẹp / Dãy số phong thủy độc quyền</div><div class="text-xs text-vm-ink-muted mt-0.5">Tứ quý, số lặp, lộc phát, tiến lên</div></div></div><span class="font-mono vm-tabular text-xs sm:text-sm font-bold text-vm-brand shrink-0">Từ 200.000 đ</span></div>' +
                (s.bibSelectionMode === 'vip' ? '<div class="pl-7 space-y-4 pt-1">' + vipGrid + '</div>' : '') +
              '</div>' +
            '</div>' +
            '<div class="p-5 bg-vm-subtle rounded-vm-md space-y-3">' +
              '<div class="font-display font-bold text-base uppercase tracking-tight text-vm-navy">Quyền lợi đi kèm số BIB</div>' +
              benefitsList.map(function (b) {
                return '<div class="flex items-start gap-2 text-xs text-vm-ink-secondary">' + icon('check-circle', 'w-4 h-4 text-vm-success shrink-0 mt-0.5') + '<span class="leading-snug">' + esc(b) + '</span></div>';
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="space-y-4">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<div class="flex items-center gap-2">' + icon('building', 'w-5 h-5 text-vm-brand') + '<h4 class="font-display font-bold text-xl uppercase tracking-tight text-vm-navy">2. Khách sạn đối tác &amp; xe Shuttle Bus</h4></div>' +
            '<span class="text-xs text-vm-ink-subtle">Gần vạch xuất phát</span>' +
          '</div>' +
          '<p class="text-xs sm:text-sm text-vm-ink-muted max-w-3xl">Ban Tổ Chức liên kết với các khách sạn sát vạch xuất phát, phục vụ ăn sáng sớm lúc 02:30 và hỗ trợ Late Check-out 15:00.</p>' +
          '<div class="grid grid-cols-1 md:grid-cols-2 gap-5">' + hotelsHtml + '</div>' +
          '<div class="p-5 bg-vm-subtle rounded-vm-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">' +
            '<div class="space-y-1">' +
              '<div class="font-semibold text-sm text-vm-navy">Vé xe Shuttle Bus đưa đón khứ hồi Ban Tổ Chức</div>' +
              '<p class="text-xs text-vm-ink-muted">Xe 45 chỗ đời mới, đón thẳng tới Expo &amp; vạch xuất phát lúc 02:00 sáng.</p>' +
            '</div>' +
            '<div class="flex items-center gap-4 shrink-0">' +
              '<span class="font-mono vm-tabular font-bold text-sm text-vm-navy">250.000 <span class="text-xs font-sans font-normal text-vm-ink-subtle">đ / vé</span></span>' +
              '<div class="flex items-center gap-1.5">' +
                '<button type="button" data-reg-action="shuttle-qty" data-delta="-1" class="w-9 h-9 bg-vm-surface hover:bg-vm-navy hover:text-white text-vm-navy rounded-vm-md font-bold cursor-pointer flex items-center justify-center transition-colors vm-focus">-</button>' +
                '<span class="w-8 text-center font-mono vm-tabular font-bold text-sm text-vm-navy">' + s.shuttleBusQty + '</span>' +
                '<button type="button" data-reg-action="shuttle-qty" data-delta="1" class="w-9 h-9 bg-vm-surface hover:bg-vm-navy hover:text-white text-vm-navy rounded-vm-md font-bold cursor-pointer flex items-center justify-center transition-colors vm-focus">+</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="space-y-4">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<div class="flex items-center gap-2">' + icon('shopping-bag', 'w-5 h-5 text-vm-brand') + '<h4 class="font-display font-bold text-xl uppercase tracking-tight text-vm-navy">3. Vật phẩm lưu niệm độc quyền</h4></div>' +
            '<span class="text-xs text-vm-ink-subtle">Mũ nón · Cốc · Áo khoác</span>' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">' + merchHtml + '</div>' +
        '</div>' +
      '</div>'
    );
  }

  R.step3 = {
    render: function () {
      var pricing = R.getPricing();
      return (
        '<div class="space-y-6">' +
          '<section class="bg-vm-surface rounded-vm-lg p-6 sm:p-8 space-y-6">' +
            '<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">' +
              '<div>' +
                '<h2 class="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight text-vm-navy">' +
                  (pricing.isKun ? 'Gói quyền lợi &amp; vật phẩm Kun Marathon (0 VNĐ)' : 'Tiện ích gia tăng, chọn số BIB &amp; lưu niệm') +
                '</h2>' +
                '<p class="text-xs sm:text-sm font-sans text-vm-ink-muted mt-1">' +
                  (pricing.isKun ? 'Toàn bộ Race-kit và quà tặng dinh dưỡng cho bé được Lof Kun tài trợ 100%' : 'Các dịch vụ không bắt buộc: chọn số BIB đẹp, khách sạn, xe đưa đón và đồ lưu niệm') +
                '</p>' +
              '</div>' +
              '<span class="text-xs font-sans font-semibold ' + (pricing.isKun ? 'text-vm-warning-text' : 'text-vm-ink-subtle') + '">' +
                (pricing.isKun ? 'Tài trợ miễn phí 100%' : 'Tùy chọn') +
              '</span>' +
            '</div>' +
            (pricing.isKun ? renderKunBenefits() : renderAdultAddons()) +
          '</section>' +
          '<div class="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 sm:p-6 bg-vm-surface rounded-vm-lg">' +
            '<button type="button" data-reg-action="prev-step" class="w-full sm:w-auto px-5 py-2.5 bg-vm-muted hover:bg-vm-navy hover:text-white text-vm-navy rounded-vm-md font-sans font-semibold text-xs sm:text-sm cursor-pointer transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap vm-focus">' +
              icon('arrow-left', 'w-4 h-4') + '<span>Quay lại bước 2</span>' +
            '</button>' +
            '<div class="flex flex-wrap items-center gap-3 w-full sm:w-auto justify-end">' +
              '<button type="button" data-reg-action="next-step" class="px-4 py-2.5 bg-vm-subtle hover:bg-vm-muted text-vm-ink-secondary font-sans font-semibold text-xs sm:text-sm rounded-vm-md transition-colors cursor-pointer whitespace-nowrap vm-focus">Bỏ qua tiện ích</button>' +
              '<div class="text-right hidden md:block px-2">' +
                '<span class="text-[11px] font-sans text-vm-ink-subtle block">Tiện ích đã chọn</span>' +
                '<span class="font-mono vm-tabular text-base font-bold text-vm-navy">+' + R.formatVnd(pricing.totalOptionalServices) + ' đ</span>' +
              '</div>' +
              '<button type="button" data-reg-action="next-step" class="px-6 py-2.5 bg-vm-brand hover:bg-vm-brand-hover active:bg-vm-brand-active text-white font-sans font-semibold text-sm rounded-vm-md transition-colors cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap vm-focus">' +
                '<span>' + (pricing.isKun ? 'Tiếp tục: Xác nhận vé 0đ' : 'Tiếp tục: Điều lệ &amp; giữ chỗ') + '</span>' + icon('chevron-right', 'w-4 h-4') +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    },
  };
})(window);
