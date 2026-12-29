(function (window) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;
  var R = VM.register;

  function renderErr(msg) {
    return msg
      ? '<span class="text-xs font-sans font-medium text-vm-danger-text block mt-1.5">' + esc(msg) + '</span>'
      : '';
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

      var inputCls = 'w-full px-3.5 py-2.5 bg-vm-surface border border-vm-line rounded-vm-md text-sm text-vm-ink placeholder:text-vm-ink-subtle focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 outline-none transition-colors';

      return (
        '<div class="space-y-6 font-sans">' +
          '<section class="bg-vm-surface rounded-vm-lg p-6 sm:p-8 space-y-5">' +
            '<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">' +
              '<div class="flex items-start gap-2.5">' +
                icon('file-text', 'w-5 h-5 text-vm-brand shrink-0 mt-1') +
                '<div>' +
                  '<h2 class="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight text-vm-navy">' +
                    (p.isKun ? 'Cam kết giám hộ Kun Marathon (1KM)' : 'Cam kết sức khỏe, miễn trừ &amp; bảo mật dữ liệu') +
                  '</h2>' +
                  '<p class="text-xs sm:text-sm text-vm-ink-muted mt-1">Vui lòng đọc kỹ và đánh dấu đầy đủ các mục xác nhận trước khi hoàn tất</p>' +
                '</div>' +
              '</div>' +
              '<span class="text-xs font-semibold text-vm-brand">Bắt buộc đồng ý</span>' +
            '</div>' +
            '<label class="flex items-start gap-3 p-4 bg-vm-subtle hover:bg-vm-muted/70 rounded-vm-md cursor-pointer transition-colors">' +
              '<input type="checkbox" data-reg-check="waiverTermsAgreed"' + (s.waiverTermsAgreed ? ' checked' : '') + ' class="w-4 h-4 mt-0.5 accent-vm-brand cursor-pointer shrink-0" />' +
              '<span class="text-vm-navy font-semibold text-sm leading-relaxed">Tôi đồng ý với Miễn trừ trách nhiệm và Chính sách bảo mật dữ liệu cá nhân dưới đây.</span>' +
            '</label>' + renderErr(errs.waiverTerms) +
            '<div class="p-5 bg-vm-subtle rounded-vm-md h-40 overflow-y-auto scrollbar-thin text-xs sm:text-sm text-vm-ink-secondary leading-relaxed space-y-3">' +
              '<p class="font-semibold text-vm-navy">Tôi, Vận động viên hay Bố mẹ / người bảo hộ của trẻ, đã hiểu và đồng ý:</p>' +
              '<p><strong class="text-vm-ink">I. Bảo mật dữ liệu cá nhân</strong><br/>Bằng việc đăng ký mua BIB tham dự giải chạy VnExpress Marathon, bạn cho phép BTC thu thập, xử lý và lưu trữ dữ liệu phục vụ công tác tổ chức, bảo hiểm, y tế và truyền thông sự kiện.</p>' +
              '<p><strong class="text-vm-ink">II. Miễn trừ trách nhiệm &amp; An toàn y tế</strong><br/>Tôi tự nguyện tham gia giải chạy và hiểu rõ các rủi ro thể lực trên đường chạy cự ly dài. Tôi cam kết đã kiểm tra sức khỏe tổng quát và tuân thủ mọi hướng dẫn của Ban Tổ Chức, trọng tài và đội ngũ y tế.</p>' +
              '<p><strong class="text-vm-ink">III. Quy định Cut-Off Time &amp; Doping</strong><br/>Vận động viên chấp thuận tuân thủ thời gian cut-off (COT) từng trạm tiếp sức và vạch đích.</p>' +
            '</div>' +
            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs sm:text-sm">' +
              '<div><label class="flex items-start gap-3 p-4 bg-vm-subtle hover:bg-vm-muted/70 rounded-vm-md cursor-pointer transition-colors">' +
                '<input type="checkbox" data-reg-check="waiverHealthAgreed"' + (s.waiverHealthAgreed ? ' checked' : '') + ' class="w-4 h-4 mt-0.5 accent-vm-brand cursor-pointer shrink-0" />' +
                '<span class="text-vm-ink-secondary leading-snug">Xác nhận đủ thể lực &amp; không mắc bệnh tim mạch / hô hấp nguy hiểm.</span>' +
              '</label>' + renderErr(errs.waiverHealth) + '</div>' +
              '<div><label class="flex items-start gap-3 p-4 bg-vm-subtle hover:bg-vm-muted/70 rounded-vm-md cursor-pointer transition-colors">' +
                '<input type="checkbox" data-reg-check="waiverAccurateAgreed"' + (s.waiverAccurateAgreed ? ' checked' : '') + ' class="w-4 h-4 mt-0.5 accent-vm-brand cursor-pointer shrink-0" />' +
                '<span class="text-vm-ink-secondary leading-snug">Xác nhận thông tin CCCD &amp; SĐT khai báo là hoàn toàn chính xác.</span>' +
              '</label>' + renderErr(errs.waiverAccurate) + '</div>' +
            '</div>' +
          '</section>' +

          (!p.isKun
            ? '<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">' +
                '<section class="bg-vm-surface rounded-vm-lg p-6 sm:p-8 space-y-4">' +
                  '<label class="flex items-center gap-3 cursor-pointer">' +
                    '<input type="checkbox" data-reg-check="isVatInvoice"' + (s.isVatInvoice ? ' checked' : '') + ' class="w-4 h-4 accent-vm-brand cursor-pointer shrink-0" />' +
                    '<span class="font-display font-bold text-lg uppercase tracking-tight text-vm-navy">Xuất hóa đơn GTGT điện tử</span>' +
                  '</label>' +
                  (s.isVatInvoice
                    ? '<div class="space-y-4 pt-1">' +
                        '<div class="p-3.5 bg-vm-warning-bg text-vm-warning-text rounded-vm-md text-xs leading-relaxed"><strong>Lưu ý:</strong> Hệ thống xuất hóa đơn tự động. Sau khi phát hành, thông tin không thể thay đổi.</div>' +
                        '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">' +
                          '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">Mã số thuế *</label><input type="text" data-reg-field="vatTaxCode" value="' + esc(s.vatTaxCode) + '" placeholder="0101248141" class="' + inputCls + ' font-mono vm-tabular" />' + renderErr(errs.vatTaxCode) + '</div>' +
                          '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">Tên công ty *</label><input type="text" data-reg-field="vatCompanyName" value="' + esc(s.vatCompanyName) + '" placeholder="Công ty Cổ phần..." class="' + inputCls + ' uppercase" />' + renderErr(errs.vatCompanyName) + '</div>' +
                        '</div>' +
                        '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">Địa chỉ xuất hóa đơn *</label><textarea rows="2" data-reg-field="vatAddress" placeholder="Nhập địa chỉ đầy đủ..." class="' + inputCls + '">' + esc(s.vatAddress) + '</textarea>' + renderErr(errs.vatAddress) + '</div>' +
                      '</div>'
                    : '<p class="text-xs text-vm-ink-muted pl-7">Đánh dấu chọn nếu doanh nghiệp hoặc tổ chức cần xuất hóa đơn tài chính điện tử.</p>') +
                '</section>' +
                '<section class="bg-vm-surface rounded-vm-lg p-6 sm:p-8 space-y-4">' +
                  '<label class="font-display font-bold text-lg uppercase tracking-tight text-vm-navy block">Mã ưu đãi / Voucher</label>' +
                  '<div class="flex items-center gap-2.5">' +
                    '<input type="text" data-reg-field="couponCodeInput" value="' + esc(s.couponCodeInput) + '" placeholder="Nhập mã giảm giá..." class="' + inputCls + ' flex-1 font-mono uppercase font-semibold" />' +
                    '<button type="button" data-reg-action="apply-coupon" class="px-5 py-2.5 bg-vm-muted hover:bg-slate-200 text-vm-ink text-xs sm:text-sm font-semibold rounded-vm-md cursor-pointer transition-colors shrink-0 whitespace-nowrap vm-focus">Áp dụng</button>' +
                  '</div>' +
                  (s.couponMsg
                    ? '<div class="p-3 rounded-vm-md text-xs font-medium ' + (s.couponMsg.type === 'success' ? 'bg-vm-success-bg text-vm-success-text' : 'bg-vm-danger-bg text-vm-danger-text') + '">' + esc(s.couponMsg.text) + '</div>'
                    : '') +
                  '<div class="text-xs text-vm-ink-subtle">Gợi ý dùng thử: <code class="font-mono font-semibold text-vm-navy">VMVIP2026</code> (giảm 100.000 đ) · <code class="font-mono font-semibold text-vm-navy">EARLY10</code> (giảm 10%)</div>' +
                '</section>' +
              '</div>'
            : '') +

          '<section class="bg-vm-surface rounded-vm-lg p-6 sm:p-8 space-y-5">' +
            '<h3 class="font-display font-extrabold text-2xl uppercase tracking-tight text-vm-navy">Chi tiết số tiền cần thanh toán</h3>' +
            '<div class="space-y-3 text-sm">' +
              '<div class="flex items-start justify-between gap-4 p-4 bg-vm-subtle rounded-vm-md">' +
                '<div class="space-y-1">' +
                  '<span class="font-semibold text-vm-navy">Vé chạy cự ly ' + esc(p.effectiveDistance) + '</span>' +
                  '<div class="text-xs text-vm-ink-muted">' +
                    esc((p.isKun ? s.kunKidName : s.runnerName) || 'Vận động viên') + ' · Áo ' + esc(p.isKun ? (s.kunKidShirtSize || '--') : ((s.shirtType === 'singlet' ? 'Singlet' : 'T-Shirt') + ' ' + (s.shirtSize || '--'))) +
                    (!p.isKun && (s.selectedDistance === '21KM' || s.selectedDistance === '42KM') && s.finisherShirtSize ? ' · Finisher ' + esc(s.finisherShirtSize) : '') +
                    ' · Tên BIB: ' + esc((p.isKun ? s.kunKidBibName || s.kunKidName : s.bibCustomName || s.runnerName) || 'N/A') +
                  '</div>' +
                '</div>' +
                '<span class="font-mono vm-tabular font-bold text-vm-navy shrink-0">' + (p.isKun ? '0 đ' : R.formatVnd(p.basePrice) + ' đ') + '</span>' +
              '</div>' +
              (!p.isKun && p.bibExtraTotal > 0
                ? '<div class="flex items-center justify-between gap-4 px-4 py-2.5">' +
                    '<div><span class="font-medium text-vm-ink">BIB số đẹp</span><span class="block text-xs text-vm-ink-muted">Số đã chọn: <strong class="font-mono">#' + esc(s.selectedVipBib || (R.getBibPrefix(s.selectedDistance) + s.favoriteBibInput)) + '</strong></span></div>' +
                    '<span class="font-mono vm-tabular font-semibold text-vm-navy shrink-0">+' + R.formatVnd(p.bibExtraTotal) + ' đ</span>' +
                  '</div>'
                : '') +
              (!p.isKun && p.hotelTotal + p.shuttleTotal > 0
                ? '<div class="flex items-center justify-between gap-4 px-4 py-2.5">' +
                    '<div><span class="font-medium text-vm-ink">Lưu trú &amp; di chuyển</span><span class="block text-xs text-vm-ink-muted">' +
                      (p.hotelTotal > 0 ? 'Khách sạn: ' + R.formatVnd(p.hotelTotal) + ' đ' : '') +
                      (p.hotelTotal > 0 && p.shuttleTotal > 0 ? ' · ' : '') +
                      (p.shuttleTotal > 0 ? 'Xe bus (' + s.shuttleBusQty + ' vé): ' + R.formatVnd(p.shuttleTotal) + ' đ' : '') +
                    '</span></div>' +
                    '<span class="font-mono vm-tabular font-semibold text-vm-navy shrink-0">+' + R.formatVnd(p.hotelTotal + p.shuttleTotal) + ' đ</span>' +
                  '</div>'
                : '') +
              (!p.isKun && p.merchTotal > 0
                ? '<div class="flex items-center justify-between gap-4 px-4 py-2.5">' +
                    '<div><span class="font-medium text-vm-ink">Vật phẩm lưu niệm</span><span class="block text-xs text-vm-ink-muted">' + esc(merchSummary) + '</span></div>' +
                    '<span class="font-mono vm-tabular font-semibold text-vm-navy shrink-0">+' + R.formatVnd(p.merchTotal) + ' đ</span>' +
                  '</div>'
                : '') +
              (!p.isKun && p.discountRate > 0
                ? '<div class="flex items-center justify-between gap-4 px-4 py-2.5 bg-vm-success-bg rounded-vm-md text-vm-success-text">' +
                    '<span class="font-medium">Chiết khấu ưu đãi ' + esc(discountLabel) + '</span>' +
                    '<span class="font-mono vm-tabular font-bold shrink-0">-' + R.formatVnd(p.discountAmount) + ' đ</span>' +
                  '</div>'
                : '') +
              (!p.isKun && s.appliedCoupon && p.couponDiscountAmount > 0
                ? '<div class="flex items-center justify-between gap-4 px-4 py-2.5 bg-vm-success-bg rounded-vm-md text-vm-success-text">' +
                    '<span class="font-medium">Mã giảm giá (<span class="font-mono font-bold">' + esc(s.appliedCoupon.code) + '</span>)</span>' +
                    '<span class="font-mono vm-tabular font-bold shrink-0">-' + R.formatVnd(p.couponDiscountAmount) + ' đ</span>' +
                  '</div>'
                : '') +
              '<div class="pt-5 mt-2 border-t border-vm-line-subtle flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 px-1">' +
                '<div>' +
                  '<span class="font-sans font-bold text-base text-vm-ink block">Tổng số tiền cần thanh toán</span>' +
                  '<span class="text-xs text-vm-ink-subtle">Tỷ giá hối đoái USD chỉ mang tính tham khảo</span>' +
                '</div>' +
                '<div class="text-left sm:text-right">' +
                  '<div class="font-mono vm-tabular text-2xl sm:text-3xl font-bold text-vm-ink">' + R.formatVnd(p.finalTotalAmount) + ' <span class="text-sm font-sans font-medium text-vm-ink-subtle">VNĐ</span></div>' +
                  '<div class="font-mono vm-tabular text-xs text-vm-ink-muted">≈ $' + esc(p.usdAmount) + ' USD</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</section>' +

          '<section class="bg-vm-surface rounded-vm-lg p-6 sm:p-8 space-y-4">' +
            '<div class="flex flex-wrap items-center justify-between gap-2">' +
              '<h3 class="font-display font-bold text-xl uppercase tracking-tight text-vm-navy flex items-center gap-2">' +
                icon('credit-card', 'w-5 h-5 text-vm-brand') +
                '<span>' + (p.isKun ? 'Cổng xác nhận vé Kun miễn phí' : 'Thanh toán tập trung tại Giỏ hàng') + '</span>' +
              '</h3>' +
              '<span class="text-xs font-sans text-vm-ink-subtle inline-flex items-center gap-1">' + icon('shield-check', 'w-3.5 h-3.5 text-vm-success') + '<span>Bảo mật SSL 256-bit</span></span>' +
            '</div>' +
            (p.isKun
              ? '<div class="p-4 bg-vm-success-bg rounded-vm-md text-sm text-vm-success-text flex items-center gap-3">' +
                  icon('check-circle', 'w-5 h-5 shrink-0') +
                  '<span><strong>Vé Kun Marathon 1KM hoàn toàn miễn phí (0 VNĐ):</strong> Hệ thống xuất phiếu xác nhận ngay sau khi bấm hoàn tất.</span>' +
                '</div>'
              : '<div class="p-5 bg-vm-subtle rounded-vm-md space-y-4">' +
                  '<p class="text-xs sm:text-sm text-vm-ink-secondary leading-relaxed">Hình thức thanh toán sẽ được chọn <strong class="text-vm-navy">1 lần duy nhất tại trang Giỏ hàng</strong> cho toàn bộ đơn hàng với thời hạn giữ chỗ <strong class="text-vm-brand font-mono vm-tabular">30 phút</strong>.</p>' +
                  '<div class="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-semibold text-vm-navy">' +
                    '<div class="p-3 bg-vm-surface rounded-vm-md text-center">VietQR 24/7</div>' +
                    '<div class="p-3 bg-vm-surface rounded-vm-md text-center">Napas ATM (39 ngân hàng)</div>' +
                    '<div class="p-3 bg-vm-surface rounded-vm-md text-center">Visa / Master / JCB</div>' +
                    '<div class="p-3 bg-vm-surface rounded-vm-md text-center">Ví MoMo / VNPay</div>' +
                  '</div>' +
                '</div>') +
          '</section>' +

          (errs.submit
            ? '<div class="p-4 bg-vm-danger-bg text-vm-danger-text rounded-vm-md text-sm font-medium flex items-center gap-2">' +
                icon('alert-triangle', 'w-4 h-4 shrink-0') + '<span>' + esc(errs.submit) + '</span>' +
              '</div>'
            : '') +

          '<div class="p-5 sm:p-6 bg-vm-surface rounded-vm-lg flex flex-col sm:flex-row items-center justify-between gap-4">' +
            '<button type="button" data-reg-action="prev-step" class="px-5 py-2.5 bg-vm-muted hover:bg-vm-navy hover:text-white text-vm-navy rounded-vm-md text-xs sm:text-sm font-semibold cursor-pointer w-full sm:w-auto text-center transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap vm-focus">' +
              icon('arrow-left', 'w-4 h-4') + '<span>Quay lại bước 3</span>' +
            '</button>' +
            '<div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">' +
              (!p.isKun
                ? '<button type="button" data-reg-action="add-another" ' + (s.isSubmitting ? 'disabled ' : '') + 'class="w-full sm:w-auto px-5 py-3 bg-vm-surface border border-vm-line hover:bg-vm-subtle text-vm-ink rounded-vm-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer inline-flex items-center justify-center gap-2 disabled:opacity-60 whitespace-nowrap vm-focus">' +
                    icon('shopping-bag', 'w-4 h-4 text-vm-ink-secondary') + '<span>Lưu giỏ &amp; thêm BIB khác</span>' +
                  '</button>'
                : '') +
              '<button type="button" data-reg-action="confirm-reservation" ' + (s.isSubmitting ? 'disabled ' : '') + 'class="w-full sm:w-auto px-7 py-3 bg-vm-brand hover:bg-vm-brand-hover active:bg-vm-brand-active text-white font-semibold text-xs sm:text-sm rounded-vm-md transition-colors cursor-pointer inline-flex items-center justify-center gap-2 disabled:opacity-70 whitespace-nowrap vm-focus">' +
                (s.isSubmitting
                  ? icon('loader-2', 'w-4 h-4 animate-spin') + '<span>Đang xử lý...</span>'
                  : icon('check', 'w-4 h-4') + '<span>' + (p.isKun ? 'Xác nhận đăng ký vé Kun (0 VNĐ)' : 'Xác nhận &amp; thanh toán') + '</span>') +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    },
  };
})(window);
