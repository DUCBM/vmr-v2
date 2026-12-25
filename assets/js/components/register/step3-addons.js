(function (window) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;
  var R = VM.register;

  function renderKunBenefits() {
    var s = R.state;
    var items = [
      { title: 'Áo chạy bộ Lof Kun Kids', desc: 'Size ' + (s.kunKidShirtSize || 'SIZE 8') + ' thoáng khí cao cấp', status: 'ĐÃ BAO GỒM', badge: '0 VNĐ' },
      { title: 'Nón thể thao Lof Kun năng động', desc: 'Chống nắng chuyên dụng cho các bé', status: 'ĐÃ BAO GỒM', badge: '0 VNĐ' },
      { title: 'Huy chương Kun Finisher 1KM', desc: 'Đúc nổi kim loại mạ vàng lưu niệm', status: 'VẠCH ĐÍCH', badge: '0 VNĐ' },
      { title: 'Túi rút Finisher & Quà dinh dưỡng', desc: 'Sữa lúa mạch Lof Kun & bánh dinh dưỡng', status: 'ĐÃ BAO GỒM', badge: '0 VNĐ' },
      { title: 'Bảo hiểm tai nạn đường chạy', desc: 'Bảo hiểm bảo vệ toàn diện cho bé', status: 'ĐÃ KÍCH HOẠT', badge: '0 VNĐ' },
      { title: 'Ảnh chụp khoảnh khắc về đích', desc: 'Tải miễn phí qua nhận diện khuôn mặt', status: 'MIỄN PHÍ', badge: '0 VNĐ' },
    ];
    return (
      '<div class="space-y-4">' +
        '<div class="p-4 bg-amber-50/60 border border-amber-200 rounded-lg text-xs font-mono text-amber-950 flex items-start gap-3">' +
          icon('heart', 'w-5 h-5 text-amber-600 shrink-0 mt-0.5') +
          '<div><strong class="text-sm block text-amber-900">GÓI RACE-KIT TRỌN GÓI MIỄN PHÍ DÀNH CHO BÉ:</strong><span class="text-[11px] text-zinc-700 leading-relaxed block mt-1">Khi đăng ký thành công cự ly 1KM Kun Marathon, bé sẽ nhận trọn bộ trang thiết bị thi đấu chính hãng Lof Kun tại Expo hoàn toàn miễn phí.</span></div>' +
        '</div>' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 font-mono text-xs">' +
          items.map(function (it) {
            return '<div class="p-3.5 bg-zinc-50 border border-zinc-200 rounded flex flex-col justify-between">' +
              '<div><div class="flex items-center justify-between"><span class="text-[10px] text-emerald-700 font-bold bg-emerald-100 px-1.5 py-0.5 rounded">✓ ' + esc(it.status) + '</span><span class="text-xs font-black text-amber-700">' + esc(it.badge) + '</span></div>' +
              '<div class="font-bold text-zinc-900 mt-2 text-xs">' + esc(it.title) + '</div><div class="text-[11px] text-zinc-500 mt-0.5">' + esc(it.desc) + '</div></div>' +
            '</div>';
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
          '<div class="space-y-1.5">' +
            '<div class="text-[11px] font-bold text-zinc-700">Mức phí: +' + R.formatVnd(pVal) + ' đ</div>' +
            '<div class="flex flex-wrap gap-1.5">' +
              bibs.map(function (bNum) {
                var isSel = s.selectedVipBib === bNum;
                return '<button type="button" data-reg-action="select-vip-bib" data-bib="' + esc(bNum) + '" data-price="' + pVal + '" class="px-2.5 py-1.5 border rounded text-xs font-mono font-bold transition-all cursor-pointer ' +
                  (isSel ? 'bg-zinc-950 text-white border-zinc-950 shadow-xs' : 'bg-white text-zinc-800 border-zinc-300 hover:bg-zinc-100 hover:border-zinc-500') + '">' +
                  esc(bNum) + (isSel ? ' ✓' : '') +
                '</button>';
              }).join('') +
            '</div>' +
          '</div>'
        );
      })
      .join('');

    var benefitsList = [
      'Toàn bộ cung đường được rào chắn & phân luồng giao thông an toàn',
      'Bảo hiểm tai nạn thể thao trọn gói cho vận động viên',
      'Giám sát đường đua & hệ thống chiptiming điện tử',
      'Nước uống điện giải & trái cây dinh dưỡng toàn cự ly',
      'Túi racekit chính hãng & quà tặng thương hiệu',
      'Download toàn bộ ảnh chạy bộ nhận diện AI miễn phí',
      'Đội ngũ tình nguyện viên & trạm y tế cấp cứu túc trực',
    ];

    var hotelsHtml = hotels
      .map(function (hotel) {
        var isHotelSel = s.selectedHotel === hotel.id;
        return (
          '<div class="p-4 border rounded-lg transition-all space-y-3 ' + (isHotelSel ? 'border-2 border-zinc-900 bg-zinc-50/70 shadow-sm' : 'border-zinc-200 bg-white hover:border-zinc-300') + '">' +
            '<div class="flex items-start justify-between gap-2">' +
              '<div><div class="font-bold text-xs text-zinc-950">' + esc(hotel.name) + '</div><div class="text-[11px] text-blue-700 font-bold mt-0.5">📍 ' + esc(hotel.distanceToStart) + '</div></div>' +
              '<span class="text-[10px] text-amber-700 font-bold bg-amber-50 px-2 py-0.5 rounded border border-amber-200 shrink-0">⭐ ' + esc(hotel.rating) + '</span>' +
            '</div>' +
            '<div class="space-y-1 text-[11px] text-zinc-600 bg-white p-2.5 rounded border border-zinc-100">' +
              hotel.benefits.map(function (b) { return '<div class="flex items-center gap-1.5"><span class="text-emerald-600 font-bold">✓</span><span>' + esc(b) + '</span></div>'; }).join('') +
            '</div>' +
            '<div class="space-y-2 pt-1 border-t border-zinc-200">' +
              hotel.rooms.map(function (room) {
                var isRoomSel = isHotelSel && s.hotelRoomType === room.type;
                return '<button type="button" data-reg-action="toggle-hotel-room" data-hotel-id="' + esc(hotel.id) + '" data-room-type="' + esc(room.type) + '" data-price="' + room.price + '" class="w-full p-2.5 rounded border text-left flex items-center justify-between text-xs transition-colors cursor-pointer ' +
                  (isRoomSel ? 'bg-zinc-900 text-white border-zinc-900 font-bold' : 'bg-zinc-50 border-zinc-300 text-zinc-800 hover:bg-zinc-100') + '">' +
                  '<div><div>' + esc(room.label) + '</div><div class="text-[10px] ' + (isRoomSel ? 'text-zinc-300' : 'text-zinc-500') + '">1 đêm (Đã gồm ăn sáng VĐV)</div></div>' +
                  '<div class="font-mono font-bold shrink-0">' + (isRoomSel ? 'ĐÃ CHỌN ✓' : '+' + R.formatVnd(room.price) + ' đ') + '</div>' +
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
          '<div class="p-4 border rounded-lg flex flex-col justify-between transition-all ' + (isAdded ? 'border-2 border-zinc-900 bg-white shadow-xs ring-1 ring-zinc-900/10' : 'border-zinc-200 bg-zinc-50/50 hover:bg-white hover:border-zinc-300') + '">' +
            '<div>' +
              '<div class="flex items-start justify-between"><span class="text-2xl">' + item.icon + '</span><span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-zinc-200 text-zinc-800 uppercase">' + esc(item.tag) + '</span></div>' +
              '<div class="font-bold text-xs text-zinc-950 mt-2">' + esc(item.name) + '</div>' +
              '<p class="text-[11px] text-zinc-500 mt-1 leading-relaxed">' + esc(item.desc) + '</p>' +
            '</div>' +
            '<div class="pt-3 mt-3 border-t border-zinc-200 flex items-center justify-between">' +
              '<span class="font-bold text-xs text-zinc-900">' + R.formatVnd(item.price) + ' đ</span>' +
              (isAdded
                ? '<div class="flex items-center gap-1.5">' +
                    '<button type="button" data-reg-action="merch-qty" data-id="' + esc(item.id) + '" data-delta="-1" class="w-6 h-6 bg-zinc-100 border border-zinc-300 rounded font-bold text-xs hover:bg-zinc-200 cursor-pointer flex items-center justify-center">-</button>' +
                    '<span class="w-5 text-center font-bold text-xs">' + qty + '</span>' +
                    '<button type="button" data-reg-action="merch-qty" data-id="' + esc(item.id) + '" data-delta="1" class="w-6 h-6 bg-zinc-100 border border-zinc-300 rounded font-bold text-xs hover:bg-zinc-200 cursor-pointer flex items-center justify-center">+</button>' +
                  '</div>'
                : '<button type="button" data-reg-action="merch-qty" data-id="' + esc(item.id) + '" data-delta="1" class="px-3 py-1 bg-zinc-900 hover:bg-black text-white text-xs font-bold rounded cursor-pointer transition-colors">+ Thêm</button>') +
            '</div>' +
          '</div>'
        );
      })
      .join('');

    return (
      '<div class="space-y-8 font-mono">' +
        '<div class="border border-zinc-300 rounded-lg p-5 bg-white">' +
          '<div class="flex items-center justify-between border-b border-zinc-200 pb-2 mb-4">' +
            '<div class="flex items-center gap-2">' + icon('tag', 'w-4 h-4 text-zinc-800') + '<h4 class="font-bold text-sm text-zinc-900 uppercase">1. CHỌN SỐ BIB THI ĐẤU (TÙY CHỌN SỐ PHONG THỦY)</h4></div>' +
            '<span class="text-[10px] text-zinc-500 uppercase hidden sm:inline">SỐ ĐẸP • SỐ Ý NGHĨA</span>' +
          '</div>' +
          '<div class="grid grid-cols-1 lg:grid-cols-3 gap-6">' +
            '<div class="lg:col-span-2 space-y-4">' +
              '<div data-reg-action="bib-mode" data-mode="random" class="p-3.5 border rounded-lg cursor-pointer transition-all flex items-center justify-between ' + (s.bibSelectionMode === 'random' ? 'border-2 border-zinc-900 bg-zinc-50 shadow-xs' : 'border-zinc-200 hover:border-zinc-300') + '">' +
                '<div class="flex items-center gap-3"><input type="radio" name="bib_select_mode" ' + (s.bibSelectionMode === 'random' ? 'checked' : '') + ' class="w-4 h-4 accent-zinc-900" /><div><div class="font-bold text-xs text-zinc-900">BIB ngẫu nhiên</div><div class="text-[11px] text-zinc-500">Ban tổ chức phát số tự động theo cự ly thi đấu</div></div></div>' +
                '<span class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">Miễn phí</span>' +
              '</div>' +
              '<div data-reg-action="bib-mode" data-mode="favorite" class="p-3.5 border rounded-lg cursor-pointer transition-all space-y-2.5 ' + (s.bibSelectionMode === 'favorite' ? 'border-2 border-zinc-900 bg-zinc-50 shadow-xs' : 'border-zinc-200 hover:border-zinc-300') + '">' +
                '<div class="flex items-center justify-between"><div class="flex items-center gap-3"><input type="radio" name="bib_select_mode" ' + (s.bibSelectionMode === 'favorite' ? 'checked' : '') + ' class="w-4 h-4 accent-zinc-900" /><div><div class="font-bold text-xs text-zinc-900">Nhập số yêu thích (Ngày sinh, số xe, số may mắn)</div><div class="text-[11px] text-zinc-500">Giữ số cá nhân theo tiền tố cự ly</div></div></div><span class="text-xs font-bold text-zinc-900 shrink-0">+150.000 đ</span></div>' +
                (s.bibSelectionMode === 'favorite'
                  ? '<div class="pl-7 pt-2 flex flex-wrap items-center gap-2">' +
                      '<div class="px-3 py-2 bg-zinc-200 border border-zinc-300 rounded font-bold text-xs">' + esc(prefix) + '</div>' +
                      '<input type="text" maxlength="4" data-reg-field="favoriteBibInput" value="' + esc(s.favoriteBibInput) + '" placeholder="Nhập 4 số (vd: 8899)" class="p-2 bg-white border border-zinc-300 rounded text-xs font-mono outline-none w-44 font-bold" />' +
                      '<button type="button" data-reg-action="check-fav-bib" class="px-3 py-2 bg-zinc-900 hover:bg-black text-white text-xs font-bold rounded cursor-pointer">Chọn</button>' +
                    '</div>'
                  : '') +
              '</div>' +
              '<div data-reg-action="bib-mode" data-mode="vip" class="p-3.5 border rounded-lg cursor-pointer transition-all space-y-3 ' + (s.bibSelectionMode === 'vip' ? 'border-2 border-zinc-900 bg-zinc-50 shadow-xs' : 'border-zinc-200 hover:border-zinc-300') + '">' +
                '<div class="flex items-center justify-between"><div class="flex items-center gap-3"><input type="radio" name="bib_select_mode" ' + (s.bibSelectionMode === 'vip' ? 'checked' : '') + ' class="w-4 h-4 accent-zinc-900" /><div><div class="font-bold text-xs text-zinc-900">BIB đẹp / Dãy số phong thủy độc quyền</div><div class="text-[11px] text-zinc-500">Tứ quý, số lặp, lộc phát, tiến lên</div></div></div><span class="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200 shrink-0">Từ 200.000 đ</span></div>' +
                (s.bibSelectionMode === 'vip' ? '<div class="pl-7 space-y-3 pt-1">' + vipGrid + '</div>' : '') +
              '</div>' +
            '</div>' +
            '<div class="p-4 bg-zinc-50 border border-zinc-200 rounded-lg space-y-2.5 text-xs">' +
              '<div class="font-bold text-zinc-900 uppercase border-b border-zinc-200 pb-1.5">QUYỀN LỢI ĐÍNH KÈM SỐ BIB:</div>' +
              benefitsList.map(function (b) { return '<div class="flex items-start gap-2 text-[11px] text-zinc-700">' + icon('check-circle', 'w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5') + '<span>' + esc(b) + '</span></div>'; }).join('') +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="border border-zinc-300 rounded-lg p-5 bg-white space-y-4">' +
          '<div class="flex items-center justify-between border-b border-zinc-200 pb-2">' +
            '<div class="flex items-center gap-2">' + icon('building', 'w-4 h-4 text-zinc-800') + '<h4 class="font-bold text-sm text-zinc-900 uppercase">2. KHÁCH SẠN ĐỐI TÁC &amp; XE SHUTTLE BUS ĐƯA ĐÓN (OPTIONAL)</h4></div>' +
            '<span class="text-[10px] text-zinc-500 uppercase hidden sm:inline">GẦN VẠCH XUẤT PHÁT</span>' +
          '</div>' +
          '<p class="text-xs text-zinc-500">Ban Tổ Chức liên kết với các khách sạn tiêu chuẩn nằm sát vạch xuất phát, ăn sáng sớm lúc 02:30 và hỗ trợ Late Check-out 15:00.</p>' +
          '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' + hotelsHtml + '</div>' +
          '<div class="p-4 bg-zinc-50 border border-zinc-200 rounded-lg flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">' +
            '<div><div class="font-bold text-zinc-900 flex flex-wrap items-center gap-1.5"><span>🚌 Vé xe Shuttle Bus đưa đón khứ hồi Ban Tổ Chức</span><span class="text-[10px] bg-zinc-200 px-1.5 py-0.5 rounded">KHỨ HỒI</span></div>' +
            '<p class="text-[11px] text-zinc-500 mt-0.5">Xe 45 chỗ đời mới, đón thẳng tới Expo &amp; Vạch xuất phát lúc 02:00 sáng.</p></div>' +
            '<div class="flex items-center gap-3 shrink-0"><span class="font-bold text-zinc-950">250.000 đ / vé</span>' +
              '<div class="flex items-center gap-1.5">' +
                '<button type="button" data-reg-action="shuttle-qty" data-delta="-1" class="w-7 h-7 bg-white border border-zinc-300 rounded font-bold hover:bg-zinc-100 cursor-pointer flex items-center justify-center">-</button>' +
                '<span class="w-6 text-center font-bold text-xs">' + s.shuttleBusQty + '</span>' +
                '<button type="button" data-reg-action="shuttle-qty" data-delta="1" class="w-7 h-7 bg-white border border-zinc-300 rounded font-bold hover:bg-zinc-100 cursor-pointer flex items-center justify-center">+</button>' +
              '</div></div>' +
          '</div>' +
        '</div>' +

        '<div class="border border-zinc-300 rounded-lg p-5 bg-white space-y-4">' +
          '<div class="flex items-center justify-between border-b border-zinc-200 pb-2">' +
            '<div class="flex items-center gap-2">' + icon('shopping-bag', 'w-4 h-4 text-zinc-800') + '<h4 class="font-bold text-sm text-zinc-900 uppercase">3. VẬT PHẨM LƯU NIỆM ĐỘC QUYỀN (OFFICIAL MERCHANDISE)</h4></div>' +
            '<span class="text-[10px] text-zinc-500 uppercase hidden sm:inline">MŨ NÓN • CỐC • ÁO KHOÁC</span>' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">' + merchHtml + '</div>' +
        '</div>' +
      '</div>'
    );
  }

  R.step3 = {
    render: function () {
      var pricing = R.getPricing();
      return (
        '<div class="space-y-6">' +
          '<div class="bg-white border border-zinc-300 rounded-lg p-5">' +
            '<div class="flex items-center justify-between border-b border-zinc-200 pb-2 mb-4">' +
              '<div><h3 class="font-mono font-bold text-sm uppercase tracking-wider text-zinc-900">' +
                (pricing.isKun ? 'GÓI QUYỀN LỢI &amp; VẬT PHẨM TÀI TRỢ KUN MARATHON (0 VNĐ)' : 'DỊCH VỤ GIA TĂNG, CHỌN SỐ BIB &amp; ĐỒ LƯU NIỆM (OPTIONAL)') +
              '</h3><p class="text-xs text-zinc-500">' +
                (pricing.isKun ? 'Toàn bộ race-kit và quà tặng dinh dưỡng cho bé được Lof Kun tài trợ 100%' : 'Các tiện ích không bắt buộc: Chọn số BIB phong thủy, khách sạn, xe bus, đồ lưu niệm') +
              '</p></div>' +
              '<span class="text-[10px] font-mono px-2 py-0.5 rounded uppercase font-bold hidden sm:inline ' + (pricing.isKun ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-zinc-100 text-zinc-700 border border-zinc-300') + '">' +
                (pricing.isKun ? 'TÀI TRỢ 100% MIỄN PHÍ' : 'TÙY CHỌN / OPTIONAL') +
              '</span>' +
            '</div>' +
            (pricing.isKun ? renderKunBenefits() : renderAdultAddons()) +
          '</div>' +
          '<div class="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 bg-white border border-zinc-300 rounded-lg">' +
            '<button type="button" data-reg-action="prev-step" class="w-full sm:w-auto px-4 py-2.5 border border-zinc-300 hover:border-zinc-700 rounded font-mono text-xs uppercase text-zinc-700 cursor-pointer text-center">← Quay lại bước 2</button>' +
            '<div class="flex flex-wrap items-center gap-3 w-full sm:w-auto justify-end">' +
              '<button type="button" data-reg-action="next-step" class="px-4 py-2.5 border border-zinc-400 hover:bg-zinc-100 text-zinc-800 font-mono text-xs uppercase rounded transition-colors cursor-pointer">Bỏ qua tiện ích</button>' +
              '<div class="text-right font-mono hidden md:block"><span class="text-[10px] text-zinc-500 uppercase block">Tiện ích đã chọn:</span><span class="text-sm font-bold text-zinc-950">+' + R.formatVnd(pricing.totalOptionalServices) + ' đ</span></div>' +
              '<button type="button" data-reg-action="next-step" class="px-6 py-2.5 bg-zinc-900 hover:bg-black text-white font-mono font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-sm"><span>' + (pricing.isKun ? 'Tiếp tục: Xác nhận vé 0đ' : 'Tiếp tục: Thanh toán') + '</span>' + icon('chevron-right', 'w-4 h-4') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    },
  };
})(window);
