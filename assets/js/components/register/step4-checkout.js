(function (window) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;
  var R = VM.register;

  function renderErr(msg) {
    return msg ? '<span class="text-[11px] text-red-600 block mt-1 font-bold">' + esc(msg) + '</span>' : '';
  }

  R.step4 = {
    render: function () {
      var s = R.state;
      var p = R.getPricing();
      var errs = s.validationErrors;
      var merchList = VM.data.REG_MERCHANDISE_ITEMS || [];

      var merchSummary = Object.keys(s.merchQuantities)
        .filter(function (id) { return (s.merchQuantities[id] || 0) > 0; })
        .map(function (id) {
          var it = merchList.find(function (m) { return m.id === id; });
          return it ? it.name + ' (x' + s.merchQuantities[id] + ')' : '';
        })
        .filter(Boolean)
        .join(', ');

      var discountLabel = s.selectedCategory === 'fpt'
        ? 'FPT (-20%)'
        : s.selectedCategory === 'b2b'
        ? 'B2B (-' + ((s.corporateVerifiedData && s.corporateVerifiedData.discountPercent) || 15) + '%)'
        : 'Nhóm';

      return (
        '<div class="space-y-6">' +
          '<div class="bg-white border border-zinc-300 rounded-lg p-5 space-y-3 font-mono">' +
            '<div class="flex items-center justify-between border-b border-zinc-200 pb-2">' +
              '<div class="flex items-center gap-2">' + icon('file-text', 'w-4 h-4 text-zinc-700') +
                '<h3 class="font-bold text-sm uppercase tracking-wider text-zinc-900">' +
                  (p.isKun ? 'A. BẢN CAM KẾT GIÁM HỘ &amp; ĐỒNG THUẬN CHO BÉ THAM GIA KUN MARATHON (1KM)' : 'A. BẢN CAM KẾT SỨC KHỎE, MIỄN TRỪ TRÁCH NHIỆM &amp; BẢO MẬT DỮ LIỆU') +
                '</h3>' +
              '</div>' +
              '<span class="text-[10px] text-zinc-400 uppercase hidden sm:inline">BẮT BUỘC ĐỒNG Ý</span>' +
            '</div>' +
            '<label class="flex items-start gap-3 p-3.5 bg-zinc-50 border border-zinc-300 rounded hover:bg-zinc-100 cursor-pointer transition-colors">' +
              '<input type="checkbox" data-reg-check="waiverTermsAgreed"' + (s.waiverTermsAgreed ? ' checked' : '') + ' class="w-4 h-4 mt-0.5 accent-zinc-900 rounded cursor-pointer" />' +
              '<span class="text-zinc-900 font-bold text-xs leading-relaxed">Tôi đồng ý với Miễn trừ trách nhiệm và Chính sách bảo mật dữ liệu cá nhân dưới đây.</span>' +
            '</label>' + renderErr(errs.waiverTerms) +
            '<div class="p-4 bg-zinc-50 border border-zinc-300 rounded h-36 overflow-y-auto text-xs text-zinc-600 leading-relaxed font-sans space-y-2">' +
              '<p class="font-bold text-zinc-800">Tôi, Vận động viên hay Bố mẹ/ người bảo hộ của trẻ, đã hiểu và đồng ý:</p>' +
              '<p><strong>I/ Bảo mật dữ liệu cá nhân</strong><br/>Bằng việc đăng ký mua BIB tham dự giải chạy VnExpress Marathon, bạn cho phép BTC thu thập, xử lý và lưu trữ dữ liệu phục vụ công tác tổ chức, bảo hiểm, y tế và truyền thông sự kiện.</p>' +
              '<p><strong>II/ Miễn trừ trách nhiệm &amp; An toàn y tế</strong><br/>Tôi tự nguyện tham gia giải chạy và hiểu rõ các rủi ro thể lực trên đường chạy cự ly dài. Tôi cam kết đã kiểm tra sức khỏe tổng quát và tuân thủ mọi hướng dẫn của Ban Tổ Chức, trọng tài và đội ngũ y tế.</p>' +
              '<p><strong>III/ Quy định Cut-Off Time &amp; Doping</strong><br/>Vận động viên chấp thuận tuân thủ thời gian cut-off (COT) từng trạm tiếp sức và vạch đích.</p>' +
            '</div>' +
            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1">' +
              '<div><label class="flex items-start gap-2 p-2 bg-zinc-50 border border-zinc-200 rounded cursor-pointer">' +
                '<input type="checkbox" data-reg-check="waiverHealthAgreed"' + (s.waiverHealthAgreed ? ' checked' : '') + ' class="mt-0.5 accent-zinc-900 cursor-pointer" />' +
                '<span>Xác nhận đủ thể lực &amp; không mắc bệnh tim mạch/hô hấp nguy hiểm.</span>' +
              '</label>' + renderErr(errs.waiverHealth) + '</div>' +
              '<div><label class="flex items-start gap-2 p-2 bg-zinc-50 border border-zinc-200 rounded cursor-pointer">' +
                '<input type="checkbox" data-reg-check="waiverAccurateAgreed"' + (s.waiverAccurateAgreed ? ' checked' : '') + ' class="mt-0.5 accent-zinc-900 cursor-pointer" />' +
                '<span>Xác nhận thông tin CCCD &amp; SĐT khai báo là hoàn toàn chính xác.</span>' +
              '</label>' + renderErr(errs.waiverAccurate) + '</div>' +
            '</div>' +
          '</div>' +

          (!p.isKun
            ? '<div class="bg-white border border-zinc-300 rounded-lg p-5 space-y-4 font-mono">' +
                '<label class="flex items-center gap-2.5 cursor-pointer">' +
                  '<input type="checkbox" data-reg-check="isVatInvoice"' + (s.isVatInvoice ? ' checked' : '') + ' class="w-4 h-4 accent-zinc-900 cursor-pointer" />' +
                  '<span class="font-bold text-xs text-zinc-900 uppercase">Xuất hóa đơn doanh nghiệp, tổ chức (Hóa đơn GTGT điện tử)</span>' +
                '</label>' +
                (s.isVatInvoice
                  ? '<div class="space-y-3.5 pt-2 border-t border-zinc-200">' +
                      '<div class="p-3 bg-amber-50 border border-amber-300 rounded text-xs text-amber-900 leading-relaxed font-sans"><strong>Lưu ý:</strong> Hệ thống xuất hóa đơn tự động. Sau khi xuất, thông tin không thể thay đổi.</div>' +
                      '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">' +
                        '<div><label class="block text-zinc-800 font-bold mb-1">Mã số thuế *</label><input type="text" data-reg-field="vatTaxCode" value="' + esc(s.vatTaxCode) + '" placeholder="Ví dụ: 0101248141" class="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded focus:bg-white focus:border-zinc-900 outline-none" />' + renderErr(errs.vatTaxCode) + '</div>' +
                        '<div><label class="block text-zinc-800 font-bold mb-1">Tên công ty *</label><input type="text" data-reg-field="vatCompanyName" value="' + esc(s.vatCompanyName) + '" placeholder="Công ty Cổ phần..." class="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded focus:bg-white focus:border-zinc-900 outline-none uppercase" />' + renderErr(errs.vatCompanyName) + '</div>' +
                      '</div>' +
                      '<div><label class="block text-zinc-800 font-bold mb-1 text-xs">Địa chỉ *</label><textarea rows="2" data-reg-field="vatAddress" placeholder="Nhập địa chỉ đầy đủ..." class="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded text-xs focus:bg-white focus:border-zinc-900 outline-none">' + esc(s.vatAddress) + '</textarea>' + renderErr(errs.vatAddress) + '</div>' +
                    '</div>'
                  : '') +
              '</div>' +
              '<div class="bg-white border border-zinc-300 rounded-lg p-5 font-mono">' +
                '<div class="max-w-md space-y-2">' +
                  '<label class="text-xs font-bold text-zinc-800 flex items-center gap-1.5 uppercase">🎟 Nhập mã ưu đãi:</label>' +
                  '<div class="flex items-center gap-2">' +
                    '<input type="text" data-reg-field="couponCodeInput" value="' + esc(s.couponCodeInput) + '" placeholder="Mã voucher giảm giá..." class="p-2.5 bg-zinc-50 border border-zinc-300 rounded text-xs flex-1 uppercase focus:bg-white focus:border-zinc-900 outline-none" />' +
                    '<button type="button" data-reg-action="apply-coupon" class="px-4 py-2.5 bg-zinc-900 hover:bg-black text-white text-xs font-bold rounded cursor-pointer transition-colors">Áp dụng</button>' +
                  '</div>' +
                  (s.couponMsg ? '<div class="text-xs ' + (s.couponMsg.type === 'success' ? 'text-emerald-700 font-bold' : 'text-red-600') + '">' + esc(s.couponMsg.text) + '</div>' : '') +
                  '<div class="text-[11px] text-zinc-400">Gợi ý thử nghiệm: <code>VMVIP2026</code> (giảm 100k) hoặc <code>EARLY10</code> (giảm 10%)</div>' +
                '</div>' +
              '</div>'
            : '') +

          '<div class="bg-white border border-zinc-300 rounded-lg p-5 font-mono">' +
            '<h3 class="font-bold text-sm uppercase tracking-wider text-zinc-900 border-b border-zinc-200 pb-2 mb-3">Số tiền bạn cần thanh toán:</h3>' +
            '<div class="space-y-2 text-xs">' +
              '<div class="flex items-center justify-between pb-1">' +
                '<div><span class="font-bold text-zinc-900">Vé chạy (' + esc(p.effectiveDistance) + '):</span>' +
                  '<span class="block text-[11px] text-zinc-500">• VĐV: ' + esc((p.isKun ? s.kunKidName : s.runnerName) || 'Vận động viên') + ' • Áo: ' + esc(p.isKun ? (s.kunKidShirtSize || '--') : ((s.shirtType === 'singlet' ? 'Singlet' : 'T-Shirt') + ' ' + (s.shirtSize || '--'))) +
                  (!p.isKun && (s.selectedDistance === '21KM' || s.selectedDistance === '42KM') && s.finisherShirtSize ? ' • Finisher: ' + esc(s.finisherShirtSize) : '') +
                  ' • Tên BIB: ' + esc((p.isKun ? s.kunKidBibName || s.kunKidName : s.bibCustomName || s.runnerName) || 'N/A') + '</span></div>' +
                '<span class="font-bold text-zinc-900">' + (p.isKun ? '0 đ' : R.formatVnd(p.basePrice) + ' đ') + '</span>' +
              '</div>' +
              (!p.isKun && p.bibExtraTotal > 0
                ? '<div class="flex items-center justify-between text-zinc-900 pb-1"><div><span class="font-bold">BIB số đẹp:</span><span class="block text-[11px] text-zinc-500">• Số đã chọn: #' + esc(s.selectedVipBib || (R.getBibPrefix(s.selectedDistance) + s.favoriteBibInput)) + '</span></div><span class="font-bold">+' + R.formatVnd(p.bibExtraTotal) + ' đ</span></div>'
                : '') +
              (!p.isKun && p.hotelTotal + p.shuttleTotal > 0
                ? '<div class="flex items-center justify-between text-zinc-800 pb-1"><div><span class="font-bold">Lưu trú &amp; Di chuyển:</span><span class="block text-[11px] text-zinc-500">' +
                    (p.hotelTotal > 0 ? '• Khách sạn: ' + R.formatVnd(p.hotelTotal) + ' đ ' : '') +
                    (p.shuttleTotal > 0 ? '• Xe bus (' + s.shuttleBusQty + ' vé): ' + R.formatVnd(p.shuttleTotal) + ' đ' : '') +
                  '</span></div><span class="font-bold text-zinc-900">+' + R.formatVnd(p.hotelTotal + p.shuttleTotal) + ' đ</span></div>'
                : '') +
              (!p.isKun && p.merchTotal > 0
                ? '<div class="flex items-center justify-between text-zinc-800 pb-1"><div><span class="font-bold">Vật phẩm lưu niệm:</span><span class="block text-[11px] text-zinc-500">' + esc(merchSummary) + '</span></div><span class="font-bold text-zinc-900">+' + R.formatVnd(p.merchTotal) + ' đ</span></div>'
                : '') +
              (!p.isKun && p.discountRate > 0
                ? '<div class="flex items-center justify-between text-emerald-700 pb-1"><span>• Chiết khấu ưu đãi ' + esc(discountLabel) + ':</span><span class="font-bold">-' + R.formatVnd(p.discountAmount) + ' đ</span></div>'
                : '') +
              (!p.isKun && s.appliedCoupon && p.couponDiscountAmount > 0
                ? '<div class="flex items-center justify-between text-emerald-700 pb-1"><span>• Mã giảm giá (' + esc(s.appliedCoupon.code) + '):</span><span class="font-bold">-' + R.formatVnd(p.couponDiscountAmount) + ' đ</span></div>'
                : '') +
              '<div class="pt-3 border-t-2 border-zinc-900 flex flex-col sm:flex-row sm:items-center justify-between gap-1">' +
                '<span class="font-bold text-xs uppercase text-zinc-800">Tổng số tiền cần thanh toán:</span>' +
                '<div class="text-right"><div class="text-xl font-bold font-mono text-red-600">• ' + R.formatVnd(p.finalTotalAmount) + 'đ / $' + esc(p.usdAmount) + '</div><div class="text-[10px] text-zinc-500 italic">(Tỷ giá hối đoái có thể dao động)</div></div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="bg-white border-2 border-zinc-900 rounded-lg p-5 font-mono space-y-3">' +
            '<div class="flex items-center justify-between border-b border-zinc-200 pb-2">' +
              '<h3 class="font-bold text-sm uppercase tracking-wider text-zinc-900 flex items-center gap-2">' + icon('credit-card', 'w-4 h-4 text-zinc-700') + '<span>' + (p.isKun ? 'CỔNG XÁC NHẬN VÉ KUN MIỄN PHÍ' : 'PHƯƠNG THỨC THANH TOÁN TẬP TRUNG TẠI GIỎ HÀNG') + '</span></h3>' +
              '<span class="text-[10px] text-zinc-400 uppercase hidden sm:inline">BẢO MẬT SSL 256-BIT</span>' +
            '</div>' +
            (p.isKun
              ? '<div class="p-4 bg-zinc-50 border border-zinc-300 rounded text-xs text-zinc-900 flex items-center gap-3">' + icon('check-circle', 'w-5 h-5 text-zinc-900 shrink-0') + '<div><strong>Vé Kun Marathon 1KM hoàn toàn miễn phí (0 VNĐ):</strong> Hệ thống sẽ xuất phiếu xác nhận trực tiếp ngay sau khi bấm xác nhận.</div></div>'
              : '<div class="p-4 bg-zinc-50 border border-zinc-300 rounded space-y-2 text-xs">' +
                  '<div class="font-bold text-zinc-900 flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-zinc-900"></span><span>Thanh toán tập trung 1 lần duy nhất cho toàn bộ đơn hàng</span></div>' +
                  '<p class="text-zinc-600 leading-relaxed">Hình thức thanh toán (VietQR 24/7, ATM Napas, Visa/Master/JCB, MoMo/VNPay) sẽ được chọn <strong>1 lần duy nhất tại trang Giỏ hàng</strong> với thời hạn giữ chỗ <strong>30 phút</strong>.</p>' +
                  '<div class="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-zinc-600">' +
                    '<span class="px-2 py-0.5 bg-white border border-zinc-300 rounded font-bold text-zinc-900">QR / Chuyển khoản VietQR 24/7</span>' +
                    '<span class="px-2 py-0.5 bg-white border border-zinc-300 rounded font-bold text-zinc-900">Napas ATM (39 ngân hàng)</span>' +
                    '<span class="px-2 py-0.5 bg-white border border-zinc-300 rounded font-bold text-zinc-900">Visa / Master / JCB</span>' +
                    '<span class="px-2 py-0.5 bg-white border border-zinc-300 rounded font-bold text-zinc-900">Ví MoMo / VNPay</span>' +
                  '</div>' +
                '</div>') +
          '</div>' +

          (errs.submit ? '<div class="p-3 bg-red-50 border border-red-300 text-red-700 rounded text-xs font-mono font-bold">' + esc(errs.submit) + '</div>' : '') +

          '<div class="p-5 bg-white border-2 border-zinc-900 rounded-lg flex flex-col sm:flex-row items-center justify-between gap-4 font-mono">' +
            '<button type="button" data-reg-action="prev-step" class="px-4 py-2.5 border border-zinc-300 hover:border-zinc-700 rounded text-xs uppercase text-zinc-700 cursor-pointer w-full sm:w-auto text-center">← Quay lại bước 3</button>' +
            '<div class="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">' +
              (!p.isKun
                ? '<button type="button" data-reg-action="add-another" ' + (s.isSubmitting ? 'disabled ' : '') + 'class="w-full sm:w-auto px-5 py-3 border-2 border-zinc-900 hover:bg-zinc-100 rounded text-xs font-bold uppercase transition-colors cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60">' +
                    icon('shopping-bag', 'w-4 h-4') + '<span>Lưu vào Giỏ &amp; Đăng ký thêm BIB</span>' +
                  '</button>'
                : '') +
              '<button type="button" data-reg-action="confirm-reservation" ' + (s.isSubmitting ? 'disabled ' : '') + 'class="w-full sm:w-auto px-8 py-3 bg-zinc-950 hover:bg-black text-white font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-md disabled:opacity-70">' +
                (s.isSubmitting
                  ? icon('loader-2', 'w-4 h-4 animate-spin') + '<span>Đang xử lý...</span>'
                  : icon('check', 'w-4 h-4') + '<span>' + (p.isKun ? 'XÁC NHẬN ĐĂNG KÝ VÉ KUN (0 VNĐ)' : 'XÁC NHẬN &amp; TIẾN HÀNH THANH TOÁN →') + '</span>') +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    },
  };
})(window);
