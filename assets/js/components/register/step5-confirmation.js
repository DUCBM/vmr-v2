(function (window) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;
  var R = VM.register;

  R.step5 = {
    render: function () {
      var s = R.state;
      var city = R.getCurrentCity();
      var p = R.getPricing();
      var prefix = R.getBibPrefix(s.selectedDistance);
      var codeSuffix = String((s.createdHoldBib && s.createdHoldBib.id) || 'HOLD12345').slice(-6);
      var refCode = (p.isKun ? '#KUN-' : '#VM-') + city.id.toUpperCase() + '-' + codeSuffix;

      var bibDisplay = p.isKun
        ? 'KUN-<span>889</span>'
        : s.selectedVipBib
        ? esc(s.selectedVipBib)
        : s.favoriteBibInput && s.bibSelectionMode === 'favorite'
        ? esc(prefix + s.favoriteBibInput)
        : esc(prefix) + '<span class="text-zinc-400">8889</span>';

      var runnerDisplay = p.isKun
        ? s.kunKidBibName.trim() ? s.kunKidBibName.toUpperCase() : s.kunKidName
        : s.bibCustomName.trim() ? s.bibCustomName.toUpperCase() : s.runnerName;

      var detailsHtml = p.isKun
        ? '<div><span class="text-[10px] text-zinc-500 uppercase block">VĐV Nhí:</span><strong class="text-zinc-900">' + esc(s.kunKidName) + '</strong></div>' +
          '<div><span class="text-[10px] text-zinc-500 uppercase block">Ngày sinh của bé:</span><strong class="text-zinc-900">' + esc(s.kunKidDob || '2018-05-15') + '</strong></div>' +
          '<div><span class="text-[10px] text-zinc-500 uppercase block">Phụ huynh / Giám hộ:</span><strong class="text-zinc-900">' + esc(s.kunParentName + ' (' + s.kunParentRelationship + ')') + '</strong></div>' +
          '<div><span class="text-[10px] text-zinc-500 uppercase block">SĐT Phụ huynh:</span><strong class="text-zinc-900">' + esc(s.kunParentPhone || '0912 345 678') + '</strong></div>' +
          '<div><span class="text-[10px] text-zinc-500 uppercase block">CCCD Phụ huynh:</span><strong class="text-zinc-900">' + esc(s.kunParentIdCard || '079091008899') + '</strong></div>' +
          '<div><span class="text-[10px] text-zinc-500 uppercase block">Tài trợ:</span><strong class="text-zinc-900 font-bold">Lof Kun 100% Free</strong></div>'
        : '<div><span class="text-[10px] text-zinc-500 uppercase block">Vận động viên:</span><strong class="text-zinc-900">' + esc(s.runnerName) + '</strong></div>' +
          '<div><span class="text-[10px] text-zinc-500 uppercase block">Số CCCD / Hộ chiếu:</span><strong class="text-zinc-900">' + esc(s.idCardNumber || '079091008899') + '</strong></div>' +
          '<div><span class="text-[10px] text-zinc-500 uppercase block">Số điện thoại:</span><strong class="text-zinc-900">' + esc(s.phone || '0912 345 678') + '</strong></div>' +
          '<div><span class="text-[10px] text-zinc-500 uppercase block">Email xác nhận:</span><strong class="text-zinc-900 truncate block">' + esc(s.email || 'runner@vnexpress.vn') + '</strong></div>' +
          '<div><span class="text-[10px] text-zinc-500 uppercase block">Nhóm / Câu lạc bộ:</span><strong class="text-zinc-900">' + esc(s.selectedGroup ? s.selectedGroup.name + ' (#' + s.selectedGroup.code + ')' : s.runningClub || 'VĐV Tự do') + '</strong></div>' +
          '<div><span class="text-[10px] text-zinc-500 uppercase block">Nhóm máu / Cấp cứu:</span><strong class="text-zinc-900">' + esc((s.bloodType || '--') + ' (' + (s.emergencyPhone || '09xx') + ')') + '</strong></div>';

      return (
        '<div class="space-y-6">' +
          '<div class="bg-white border-2 border-zinc-900 rounded-lg p-5 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono">' +
            '<div class="flex items-center gap-3">' +
              '<div class="w-10 h-10 rounded-full bg-zinc-900 text-white flex items-center justify-center shrink-0">' + icon('check', 'w-6 h-6') + '</div>' +
              '<div><h3 class="font-bold text-base text-zinc-950 uppercase">' + (p.isKun ? 'ĐÃ ĐĂNG KÝ VÉ KUN MARATHON (1KM) THÀNH CÔNG!' : 'ĐÃ TẠO PHIẾU GIỮ CHỖ BIB THÀNH CÔNG!') + '</h3>' +
                '<p class="text-xs text-zinc-700 mt-0.5">' +
                  (p.isKun
                    ? 'Hệ thống đã xác nhận suất chạy 1KM miễn phí cho bé <strong>' + esc(s.kunKidName) + '</strong>. Mã QR Check-in đã gửi về email <strong>' + esc(s.kunParentEmail) + '</strong>.'
                    : 'Hệ thống đã khóa suất chạy cự ly <strong>' + esc(s.selectedDistance) + '</strong> cho VĐV <strong>' + esc(s.runnerName) + '</strong> trong vòng 30 phút.') +
                '</p></div>' +
            '</div>' +
            '<div class="bg-zinc-50 border border-zinc-400 px-4 py-2 rounded text-center shrink-0 font-mono shadow-2xs">' +
              '<span class="text-[10px] text-zinc-500 uppercase block">' + (p.isKun ? 'TRẠNG THÁI VÉ:' : 'Thời gian giữ chỗ còn:') + '</span>' +
              '<span id="vm-hold-timer" class="text-xl font-black text-zinc-950">' + (p.isKun ? 'MIỄN PHÍ 100%' : R.formatTimer(s.holdTimer)) + '</span>' +
            '</div>' +
          '</div>' +

          '<div class="max-w-xl mx-auto bg-white border-2 border-zinc-900 rounded-xl overflow-hidden shadow-2xl font-mono relative">' +
            '<div class="bg-zinc-950 text-white p-4 flex items-center justify-between border-b border-zinc-800">' +
              '<div class="flex items-center gap-2">' +
                '<div class="w-7 h-7 bg-white text-zinc-950 font-black flex items-center justify-center text-xs">' + (p.isKun ? 'KUN' : 'VM') + '</div>' +
                '<div><div class="font-black text-xs uppercase tracking-tight">' + (p.isKun ? 'KUN MARATHON ' : 'VNEXPRESS MARATHON ') + esc(city.name) + ' 2026</div>' +
                '<div class="text-[10px] text-zinc-400">' + (p.isKun ? 'PHIẾU VÉ ĐIỆN TỬ DÀNH CHO BÉ' : 'PHIẾU XÁC NHẬN GIỮ CHỖ TRỰC TUYẾN') + '</div></div>' +
              '</div>' +
              '<span class="px-2 py-0.5 font-bold text-[10px] rounded uppercase bg-zinc-900 text-white">' + (p.isKun ? 'VÉ CHÍNH THỨC' : 'ĐANG GIỮ CHỖ') + '</span>' +
            '</div>' +
            '<div class="p-6 space-y-5">' +
              '<div class="border-2 border-dashed border-zinc-300 p-4 rounded text-center bg-zinc-50/50">' +
                '<div class="text-[10px] text-zinc-500 uppercase tracking-widest">' + (p.isKun ? 'SỐ BIB THI ĐẤU CỦA BÉ (1KM)' : 'SỐ BIB DỰ KIẾN (CHIP AIMS)') + '</div>' +
                '<div class="text-4xl sm:text-5xl font-black tracking-widest text-zinc-950 mt-1">' + bibDisplay + '</div>' +
                '<div class="text-base font-black text-zinc-900 uppercase mt-1">' + esc(runnerDisplay) + '</div>' +
                '<div class="mt-2 flex flex-wrap items-center justify-center gap-2 text-xs">' +
                  '<span class="bg-zinc-900 text-white px-2.5 py-0.5 rounded font-bold">' + (p.isKun ? '1KM KUN KIDS' : esc(s.selectedDistance)) + '</span>' +
                  '<span class="bg-zinc-200 text-zinc-800 px-2.5 py-0.5 rounded font-bold">GIỚI TÍNH: ' + esc(p.isKun ? (s.kunKidGender === 'M' ? 'NAM' : s.kunKidGender === 'F' ? 'NỮ' : '--') : (s.gender === 'M' ? 'NAM' : s.gender === 'F' ? 'NỮ' : '--')) + '</span>' +
                  '<span class="bg-zinc-900 text-white px-2.5 py-0.5 rounded font-bold">ÁO ĐẤU: ' + esc(p.isKun ? (s.kunKidShirtSize || '--') : (s.shirtSize ? (s.shirtType === 'singlet' ? 'Singlet ' : 'T-Shirt ') + s.shirtSize : '--')) + '</span>' +
                '</div>' +
              '</div>' +
              '<div class="grid grid-cols-2 gap-3 text-xs bg-zinc-100 p-3.5 rounded border border-zinc-200">' + detailsHtml + '</div>' +
              '<div class="border border-zinc-300 p-3 rounded flex items-center justify-between gap-3">' +
                '<div><span class="text-[10px] text-zinc-500 uppercase block">' + (p.isKun ? 'Mã vé Kun Marathon:' : 'Mã giữ chỗ:') + '</span><span class="text-sm font-bold text-zinc-900">' + esc(refCode) + '</span></div>' +
                '<div class="flex items-center gap-2">' +
                  '<button type="button" data-reg-action="copy-code" data-code="' + esc(refCode) + '" class="px-2.5 py-1 bg-zinc-100 hover:bg-zinc-200 border border-zinc-300 rounded text-[11px] font-mono cursor-pointer">' + (s.copiedCode ? '✓ Đã sao chép' : 'Sao chép mã') + '</button>' +
                  '<div class="w-10 h-10 bg-zinc-900 text-white flex items-center justify-center rounded">' + icon('qr-code', 'w-6 h-6') + '</div>' +
                '</div>' +
              '</div>' +
              '<div class="p-3 bg-zinc-900 text-white rounded flex items-center justify-between">' +
                '<div><span class="text-[10px] text-zinc-400 uppercase block">' + (p.isKun ? 'Chi phí vé:' : 'Tổng tiền cần thanh toán:') + '</span><span class="text-lg font-black">' + R.formatVnd(p.finalTotalAmount) + ' VNĐ' + (p.isKun ? ' (MIỄN PHÍ)' : '') + '</span></div>' +
                '<span class="text-[10px] bg-zinc-800 px-2 py-1 rounded text-zinc-300">' + (p.isKun ? 'Tài trợ: Lof Kun' : 'Cổng: VIETQR') + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="p-4 bg-zinc-50 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">' +
              '<button type="button" data-reg-action="register-another" class="w-full sm:w-auto px-4 py-2.5 border border-zinc-300 hover:border-zinc-800 bg-white rounded font-mono font-bold uppercase cursor-pointer text-center">+ Đăng ký thêm BIB khác</button>' +
              '<a href="' + esc(VM.utils.url('cart')) + '" class="w-full sm:w-auto px-6 py-2.5 bg-zinc-950 hover:bg-black text-white rounded font-mono font-bold uppercase transition-colors text-center flex items-center justify-center gap-1.5 shadow-sm">' + icon('shopping-bag', 'w-3.5 h-3.5') + '<span>Xem Giỏ hàng &amp; Thanh toán →</span></a>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    },
  };
})(window);
