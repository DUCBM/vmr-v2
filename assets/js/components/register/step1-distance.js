(function (window) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;
  var R = VM.register;

  function renderCategoryCards() {
    var s = R.state;
    var cats = VM.data.REG_CATEGORIES || [];
    return cats
      .map(function (cat) {
        var isSel = s.selectedCategory === cat.id;
        return (
          '<button type="button" data-reg-action="select-category" data-category="' + esc(cat.id) + '" class="p-3.5 border rounded-lg text-left transition-all cursor-pointer flex flex-col justify-between ' +
            (isSel
              ? 'bg-zinc-900 text-white border-zinc-900 shadow-md ring-2 ring-zinc-900/30'
              : 'bg-zinc-50 border-zinc-300 hover:border-zinc-500 hover:bg-white text-zinc-800') +
          '">' +
            '<div>' +
              '<div class="flex items-center justify-between gap-1">' +
                '<span class="font-mono font-bold text-xs uppercase">' + esc(cat.title) + '</span>' +
                '<span class="text-[9px] font-mono px-1.5 py-0.5 rounded font-bold shrink-0 ' + (isSel ? 'bg-white text-zinc-900' : 'bg-zinc-900 text-white') + '">' + esc(cat.discount) + '</span>' +
              '</div>' +
              '<p class="text-[11px] mt-2 leading-relaxed ' + (isSel ? 'text-zinc-300' : 'text-zinc-600') + '">' + esc(cat.desc) + '</p>' +
            '</div>' +
            '<div class="mt-3 pt-2 border-t border-zinc-700/30 flex items-center justify-between text-[10px] font-mono">' +
              '<span>' + (isSel ? '✓ Đang chọn' : 'Bấm để chọn') + '</span>' +
              icon('chevron-right', 'w-3 h-3') +
            '</div>' +
          '</button>'
        );
      })
      .join('');
  }

  function renderGroupPanel() {
    var s = R.state;
    var filteredGroups = R.getFilteredGroups();

    var policyTable =
      '<div class="bg-white border border-zinc-300 rounded-lg overflow-hidden shadow-2xs font-mono">' +
        '<div class="bg-zinc-900 text-white px-3.5 py-2 flex items-center justify-between text-xs font-bold uppercase tracking-wider">' +
          '<div class="flex items-center gap-2">' + icon('file-spreadsheet', 'w-3.5 h-3.5 text-amber-400') + '<span>BẢNG CHÍNH SÁCH CHIẾT KHẤU NHÓM &amp; QUY ĐỊNH GIAO DỊCH</span></div>' +
          '<span class="text-[10px] text-zinc-300 font-normal">BTC VNEXPRESS MARATHON</span>' +
        '</div>' +
        '<div class="overflow-x-auto">' +
          '<table class="w-full text-left text-xs border-collapse">' +
            '<thead><tr class="bg-zinc-100 border-b border-zinc-200 text-zinc-700 font-bold uppercase text-[11px]">' +
              '<th class="py-2.5 px-3 border-r border-zinc-200 w-1/4">Số lượng thành viên</th>' +
              '<th class="py-2.5 px-3 border-r border-zinc-200 w-1/5 text-center">Chiết khấu</th>' +
              '<th class="py-2.5 px-3">Ghi chú &amp; Quy chế thanh toán</th>' +
            '</tr></thead>' +
            '<tbody class="divide-y divide-zinc-200 text-zinc-800 text-[11px]">' +
              '<tr class="hover:bg-zinc-50">' +
                '<td class="py-2 px-3 border-r border-zinc-200 font-bold">Từ 20 Đến 50 thành viên</td>' +
                '<td class="py-2 px-3 border-r border-zinc-200 text-center font-bold text-emerald-700">Giảm 5 %</td>' +
                '<td class="py-2 px-3 text-zinc-600 font-sans" rowspan="5">' +
                  '<div class="space-y-1 text-[11px]">' +
                    '<p><strong>1.</strong> Giá vé áp dụng theo mức vé bán tại từng giai đoạn.</p>' +
                    '<p class="text-zinc-900 bg-amber-50 p-1 rounded border border-amber-200"><strong>2. QUAN TRỌNG:</strong> Chiết khấu khuyến mãi cho nhóm áp dụng trên <strong>MỖI GIAO DỊCH THANH TOÁN</strong> (không cộng dồn). Toàn bộ danh sách thành viên phải do Đội trưởng chốt và thanh toán 1 lần duy nhất (Bulk Checkout).</p>' +
                    '<p><strong>3.</strong> Thời hạn đăng ký: theo từng giai đoạn, cho tới ngày đóng cổng bán vé.</p>' +
                    '<p><strong>4.</strong> Lưu ý: Trưởng nhóm hoàn tất thanh toán sớm nhất có thể, BTC sẽ ngưng nhận đăng ký khi đủ số lượng.</p>' +
                  '</div>' +
                '</td>' +
              '</tr>' +
              '<tr class="hover:bg-zinc-50"><td class="py-2 px-3 border-r border-zinc-200 font-bold">Từ 51 Đến 100 thành viên</td><td class="py-2 px-3 border-r border-zinc-200 text-center font-bold text-emerald-700">Giảm 10 %</td></tr>' +
              '<tr class="hover:bg-zinc-50"><td class="py-2 px-3 border-r border-zinc-200 font-bold">Từ 101 Đến 500 thành viên</td><td class="py-2 px-3 border-r border-zinc-200 text-center font-bold text-emerald-700">Giảm 15 %</td></tr>' +
              '<tr class="hover:bg-zinc-50"><td class="py-2 px-3 border-r border-zinc-200 font-bold">Từ 501 Đến 1000 thành viên</td><td class="py-2 px-3 border-r border-zinc-200 text-center font-bold text-emerald-700">Giảm 20 %</td></tr>' +
              '<tr class="hover:bg-zinc-50"><td class="py-2 px-3 border-r border-zinc-200 font-bold">Từ 1001 Đến 10000 thành viên</td><td class="py-2 px-3 border-r border-zinc-200 text-center font-bold text-emerald-700">Giảm 25 %</td></tr>' +
              '<tr class="bg-zinc-50 border-t-2 border-zinc-300 font-bold">' +
                '<td class="py-2 px-3 border-r border-zinc-200 text-orange-950">Nhóm doanh nghiệp thuộc Tập đoàn FPT</td>' +
                '<td class="py-2 px-3 border-r border-zinc-200 text-center text-orange-800">Giảm 20 %</td>' +
                '<td class="py-2 px-3 text-zinc-600 font-sans font-normal text-[11px]">Đăng ký qua Tổng hội/VP các công ty của Tập đoàn để được hưởng chính sách ưu đãi nội bộ hoặc liên hệ: <strong>vmarathon@vnexpress.net</strong></td>' +
              '</tr>' +
            '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>';

    var leaderBanner =
      '<div class="bg-zinc-900 text-white rounded-lg p-4 border-2 border-zinc-950 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-md font-mono">' +
        '<div class="space-y-1">' +
          '<div class="flex flex-wrap items-center gap-2">' +
            '<span class="w-2 h-2 rounded-full bg-amber-400 animate-ping inline-block"></span>' +
            '<span class="text-xs font-bold text-amber-300 uppercase tracking-wider">DÀNH CHO ĐỘI TRƯỞNG (LEADER CONSOLE)</span>' +
            '<span class="text-[10px] bg-zinc-800 border border-zinc-700 px-2 py-0.5 rounded text-zinc-300">QUẢN TRỊ BẢO MẬT BẰNG PIN</span>' +
          '</div>' +
          '<p class="text-xs text-zinc-200 font-sans leading-relaxed"><strong>Bảo vệ Đội trưởng:</strong> Đội trưởng có quyền <strong>Duyệt (Approve)</strong> hoặc <strong>Loại bỏ (Reject)</strong> thành viên, khóa cổng gia nhập và chốt đơn gom thanh toán 1 lần duy nhất.</p>' +
        '</div>' +
        '<button type="button" data-reg-action="open-leader-console" data-group-id="' + esc((s.selectedGroup && s.selectedGroup.id) || (s.groups[0] && s.groups[0].id) || '') + '" class="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold uppercase text-xs rounded transition-all cursor-pointer shrink-0 flex items-center justify-center gap-2 shadow-sm">' +
          icon('sliders', 'w-4 h-4') + '<span>Truy cập Leader Console →</span>' +
        '</button>' +
      '</div>';

    var bodyHtml = '';
    if (s.selectedGroup) {
      var g = s.selectedGroup;
      var pct = Math.min(100, Math.round(((g.approvedCount || g.memberCount) / Math.max(1, g.targetCount)) * 100));
      bodyHtml =
        '<div class="bg-white border-2 border-zinc-900 rounded-lg p-4 shadow-sm space-y-3 font-mono">' +
          '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-200 pb-3">' +
            '<div>' +
              '<div class="flex flex-wrap items-center gap-2">' +
                '<span class="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block animate-pulse"></span>' +
                '<span class="text-[10px] font-bold text-emerald-700 uppercase tracking-widest">✓ ĐÃ GỬI YÊU CẦU GIA NHẬP NHÓM</span>' +
                '<span class="text-[10px] bg-zinc-900 text-white px-2 py-0.5 rounded font-bold">ƯU ĐÃI NHÓM: -' + esc(g.discountPercent) + '%</span>' +
                (g.isLocked ? '<span class="text-[10px] bg-red-100 text-red-800 border border-red-300 px-1.5 py-0.5 rounded font-bold">🔒 ĐÃ KHÓA SỔ</span>' : '') +
              '</div>' +
              '<h5 class="text-base font-black uppercase text-zinc-950 mt-1">' + esc(g.name) + '</h5>' +
              '<div class="text-xs text-zinc-500 flex flex-wrap items-center gap-x-3 gap-y-1 mt-0.5">' +
                '<span>Mã nhóm: <strong>#' + esc(g.code) + '</strong></span><span>•</span>' +
                '<span>Đội trưởng: <strong>' + esc(g.leaderName) + '</strong></span>' +
                (g.leaderPhone ? '<span>•</span><span>Liên hệ: ' + esc(g.leaderPhone) + '</span>' : '') +
              '</div>' +
            '</div>' +
            '<div class="flex items-center gap-2">' +
              '<button type="button" data-reg-action="open-leader-console" data-group-id="' + esc(g.id) + '" class="px-3 py-1.5 bg-zinc-900 text-white hover:bg-black rounded text-xs font-bold uppercase transition-colors cursor-pointer flex items-center gap-1 shrink-0">' +
                icon('sliders', 'w-3.5 h-3.5') + '<span>Bảng Đội trưởng</span>' +
              '</button>' +
              '<button type="button" data-reg-action="clear-selected-group" class="px-3 py-1.5 border border-zinc-300 hover:border-zinc-800 bg-zinc-50 hover:bg-zinc-100 text-zinc-800 rounded text-xs font-bold uppercase transition-colors cursor-pointer shrink-0">Đổi nhóm khác</button>' +
            '</div>' +
          '</div>' +
          '<div class="p-3 bg-amber-50 border border-amber-300 rounded text-xs space-y-1">' +
            '<div class="flex items-center gap-2 text-amber-900 font-bold">' + icon('clock', 'w-4 h-4 text-amber-700') + '<span>TRẠNG THÁI THÀNH VIÊN: CHỜ ĐỘI TRƯỞNG DUYỆT (PENDING)</span></div>' +
            '<p class="text-[11px] text-zinc-700 font-sans leading-relaxed">Đội trưởng <strong>' + esc(g.leaderName) + '</strong> sẽ duyệt bạn vào danh sách chính thức và thanh toán tổng cho cả đoàn.</p>' +
          '</div>' +
          '<div class="space-y-1 text-xs">' +
            '<div class="flex items-center justify-between text-[11px] text-zinc-600">' +
              '<span>Quy mô hiện tại:</span>' +
              '<span class="font-bold text-zinc-900">' + esc(g.approvedCount || g.memberCount) + ' VĐV đã duyệt / Mục tiêu ' + esc(g.targetCount) + ' VĐV</span>' +
            '</div>' +
            '<div class="w-full bg-zinc-200 h-2.5 rounded-full overflow-hidden"><div class="bg-zinc-900 h-full rounded-full" style="width:' + pct + '%"></div></div>' +
          '</div>' +
        '</div>';
    } else {
      var tabs =
        '<div class="flex items-center border-b border-zinc-300 font-mono text-xs overflow-x-auto">' +
          '<button type="button" data-reg-action="group-tab" data-tab="search" class="pb-2.5 px-3 sm:px-4 font-bold border-b-2 transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ' +
            (s.groupActiveTab === 'search' ? 'border-zinc-900 text-zinc-900' : 'border-transparent text-zinc-500 hover:text-zinc-800') + '">' +
            icon('search', 'w-3.5 h-3.5') + '<span>1. TÌM &amp; GIA NHẬP NHÓM CÓ SẴN (' + s.groups.length + ')</span>' +
          '</button>' +
          '<button type="button" data-reg-action="group-tab" data-tab="create" class="pb-2.5 px-3 sm:px-4 font-bold border-b-2 transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ' +
            (s.groupActiveTab === 'create' ? 'border-zinc-900 text-zinc-900' : 'border-transparent text-zinc-500 hover:text-zinc-800') + '">' +
            icon('plus-circle', 'w-3.5 h-3.5') + '<span>2. ĐĂNG KÝ MỞ NHÓM MỚI (DÀNH CHO ĐỘI TRƯỞNG)</span>' +
          '</button>' +
        '</div>';

      if (s.groupActiveTab === 'search') {
        var listHtml = filteredGroups.length
          ? filteredGroups
              .map(function (grp) {
                return (
                  '<div class="p-3 bg-white border border-zinc-300 hover:border-zinc-800 rounded transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">' +
                    '<div class="space-y-1">' +
                      '<div class="flex flex-wrap items-center gap-2">' +
                        '<span class="font-bold text-zinc-950 uppercase text-xs">' + esc(grp.name) + '</span>' +
                        '<span class="text-[10px] bg-zinc-100 border border-zinc-300 px-1.5 py-0.5 rounded font-bold text-zinc-700">#' + esc(grp.code) + '</span>' +
                        (grp.isLocked
                          ? '<span class="text-[9px] bg-red-100 text-red-800 border border-red-300 px-1.5 py-0.5 rounded flex items-center gap-0.5 font-bold">' + icon('lock', 'w-2.5 h-2.5') + '<span>Đã khóa sổ</span></span>'
                          : '<span class="text-[9px] bg-amber-100 text-amber-900 border border-amber-300 px-1.5 py-0.5 rounded flex items-center gap-0.5">' + icon('lock', 'w-2.5 h-2.5') + '<span>Bảo vệ bằng PIN</span></span>') +
                      '</div>' +
                      '<div class="text-[11px] text-zinc-500 flex flex-wrap items-center gap-x-3">' +
                        '<span>Đội trưởng: <strong>' + esc(grp.leaderName) + '</strong></span><span>•</span>' +
                        '<span>Quy mô: <strong>' + esc(grp.approvedCount || grp.memberCount) + ' / ' + esc(grp.targetCount) + ' VĐV</strong></span><span>•</span>' +
                        '<span class="text-zinc-900 font-bold">Ưu đãi: -' + esc(grp.discountPercent) + '%</span>' +
                      '</div>' +
                      '<div class="text-[10px] text-zinc-500 flex items-center gap-1">' + icon('key', 'w-2.5 h-2.5 text-zinc-400') + '<span>Mã PIN nhóm mẫu: Liên hệ Đội trưởng <strong>' + esc(grp.leaderPhone || 'Hotline BTC') + '</strong></span></div>' +
                      (grp.description ? '<p class="text-[10px] text-zinc-400 font-sans">' + esc(grp.description) + '</p>' : '') +
                    '</div>' +
                    '<div class="flex items-center gap-2 shrink-0">' +
                      '<button type="button" data-reg-action="open-leader-console" data-group-id="' + esc(grp.id) + '" class="px-2.5 py-2 bg-zinc-100 hover:bg-zinc-200 border border-zinc-300 text-zinc-800 font-mono text-[11px] font-bold uppercase rounded transition-colors cursor-pointer flex items-center gap-1">' +
                        icon('sliders', 'w-3 h-3 text-zinc-600') + '<span>Bảng Đội trưởng</span>' +
                      '</button>' +
                      '<button type="button" ' + (grp.isLocked ? 'disabled ' : '') + 'data-reg-action="open-group-pin" data-group-id="' + esc(grp.id) + '" class="px-3.5 py-2 bg-zinc-900 hover:bg-black text-white font-mono text-[11px] font-bold uppercase rounded transition-colors cursor-pointer shrink-0 flex items-center justify-center gap-1.5 disabled:opacity-50">' +
                        icon('lock', 'w-3.5 h-3.5') + '<span>' + (grp.isLocked ? 'Đã khóa sổ' : 'Gia nhập (Nhập PIN)') + '</span>' +
                      '</button>' +
                    '</div>' +
                  '</div>'
                );
              })
              .join('')
          : '<div class="p-6 bg-white border border-dashed border-zinc-300 rounded text-center space-y-2">' +
              icon('users', 'w-8 h-8 text-zinc-400 mx-auto') +
              '<div class="text-xs font-bold text-zinc-700">Không tìm thấy nhóm phù hợp với từ khóa "' + esc(s.groupSearchQuery) + '"</div>' +
              '<div class="pt-2 flex items-center justify-center gap-2">' +
                '<button type="button" data-reg-action="clear-group-search" class="px-3 py-1.5 bg-zinc-100 hover:bg-zinc-200 border border-zinc-300 rounded text-xs cursor-pointer">Xem tất cả nhóm</button>' +
                '<button type="button" data-reg-action="group-tab" data-tab="create" class="px-3 py-1.5 bg-zinc-900 text-white rounded text-xs font-bold cursor-pointer">+ Mở nhóm mới</button>' +
              '</div>' +
            '</div>';

        bodyHtml =
          '<div class="space-y-4">' +
            tabs +
            '<div class="space-y-3 font-mono">' +
              '<div class="relative">' +
                '<span class="absolute left-3 top-3 text-zinc-400">' + icon('search', 'w-4 h-4') + '</span>' +
                '<input type="text" data-reg-field="groupSearchQuery" value="' + esc(s.groupSearchQuery) + '" placeholder="Nhập tên CLB (vd: VnExpress, Nha Trang, HRC), tên Đội trưởng, hoặc Mã nhóm..." class="w-full pl-9 pr-24 py-2.5 bg-white border border-zinc-300 rounded text-xs focus:border-zinc-900 outline-none" />' +
                (s.groupSearchQuery ? '<button type="button" data-reg-action="clear-group-search" class="absolute right-3 top-2 text-[10px] text-zinc-400 hover:text-zinc-800 px-1.5 py-1 cursor-pointer">Xóa tìm</button>' : '') +
              '</div>' +
              '<div class="space-y-2 max-h-72 overflow-y-auto pr-1">' + listHtml + '</div>' +
              (s.validationErrors.groupClubName ? '<span class="text-[11px] font-mono text-red-600 block">' + esc(s.validationErrors.groupClubName) + '</span>' : '') +
            '</div>' +
          '</div>';
      } else {
        var canCreate = s.newGroupName.trim() && s.newGroupLeader.trim() && s.newGroupPasscode.length >= 4 && !s.isCreatingGroup;
        bodyHtml =
          '<div class="space-y-4">' +
            tabs +
            '<div class="bg-white p-4 border border-zinc-300 rounded space-y-3 font-mono text-xs">' +
              '<div class="p-3 bg-zinc-100 border border-zinc-200 rounded text-[11px] text-zinc-700 leading-relaxed">' +
                '💡 <strong>Chính sách nhóm chạy chính thức:</strong> Đội nhóm từ 20 thành viên trở lên được cấp Mã nhóm riêng biệt và tự động áp dụng bậc chiết khấu (-5% đến -25%).' +
              '</div>' +
              '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
                '<div><label class="block text-[11px] font-bold text-zinc-800 uppercase mb-1">Tên Câu Lạc Bộ / Đội Nhóm *</label>' +
                  '<input type="text" data-reg-field="newGroupName" value="' + esc(s.newGroupName) + '" placeholder="VÍ DỤ: CLB CHẠY BỘ ĐỒNG HƯƠNG NHA TRANG" class="w-full p-2 bg-zinc-50 border border-zinc-300 rounded text-xs uppercase focus:bg-white focus:border-zinc-900 outline-none" /></div>' +
                '<div><label class="block text-[11px] font-bold text-zinc-800 uppercase mb-1">Họ tên Đội trưởng / Người đại diện *</label>' +
                  '<input type="text" data-reg-field="newGroupLeader" value="' + esc(s.newGroupLeader) + '" placeholder="NGUYỄN VĂN A" class="w-full p-2 bg-zinc-50 border border-zinc-300 rounded text-xs uppercase focus:bg-white focus:border-zinc-900 outline-none" /></div>' +
                '<div><label class="block text-[11px] font-bold text-zinc-800 uppercase mb-1">Số điện thoại Đội trưởng *</label>' +
                  '<input type="tel" data-reg-field="newGroupPhone" value="' + esc(s.newGroupPhone) + '" placeholder="0912 345 678" class="w-full p-2 bg-zinc-50 border border-zinc-300 rounded text-xs focus:bg-white focus:border-zinc-900 outline-none" /></div>' +
                '<div><label class="block text-[11px] font-bold text-zinc-800 uppercase mb-1">Quy mô dự kiến (Bậc chiết khấu)</label>' +
                  '<select data-reg-field="newGroupTarget" class="w-full p-2 bg-zinc-50 border border-zinc-300 rounded text-xs focus:bg-white focus:border-zinc-900 outline-none cursor-pointer">' +
                    [
                      [50, 'Từ 20 - 50 VĐV (Chiết khấu -5%)'],
                      [100, 'Từ 51 - 100 VĐV (Chiết khấu -10%)'],
                      [500, 'Từ 101 - 500 VĐV (Chiết khấu -15%)'],
                      [1000, 'Từ 501 - 1000 VĐV (Chiết khấu -20%)'],
                      [2000, 'Từ 1001 VĐV trở lên (Chiết khấu -25% Tối đa)'],
                    ]
                      .map(function (o) {
                        return '<option value="' + o[0] + '"' + (Number(s.newGroupTarget) === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
                      })
                      .join('') +
                  '</select></div>' +
              '</div>' +
              '<div class="pt-2 border-t border-zinc-200">' +
                '<label class="block text-zinc-900 font-bold text-[11px] uppercase mb-1">Mã PIN bảo mật nhóm (Bắt buộc 4 - 6 số) *</label>' +
                '<div class="max-w-xs">' +
                  '<input type="text" maxlength="6" data-reg-field="newGroupPasscode" value="' + esc(s.newGroupPasscode) + '" placeholder="Ví dụ: 1234 hoặc 8888" class="w-full p-2 bg-white border border-zinc-400 rounded text-xs font-mono font-bold tracking-widest focus:border-zinc-900 outline-none" />' +
                  '<p class="text-[10px] text-zinc-500 mt-1">* Đội trưởng dùng mã PIN này để đăng nhập Leader Console.</p>' +
                '</div>' +
              '</div>' +
              '<div class="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">' +
                '<span class="text-[10px] text-zinc-500">* Doanh nghiệp cần xuất hóa đơn VAT toàn đoàn, liên hệ Hotline BTC: 0966.559.155.</span>' +
                '<button type="button" data-reg-action="create-group" ' + (canCreate ? '' : 'disabled ') + 'class="px-5 py-2.5 bg-zinc-900 hover:bg-black text-white font-mono font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-50 shrink-0">' +
                  (s.isCreatingGroup ? icon('loader-2', 'w-3.5 h-3.5 animate-spin') + '<span>Đang tạo nhóm...</span>' : icon('check', 'w-3.5 h-3.5') + '<span>Tạo &amp; Gia nhập nhóm ngay</span>') +
                '</button>' +
              '</div>' +
            '</div>' +
          '</div>';
      }
    }

    return (
      '<div class="mt-5 p-4 sm:p-5 bg-zinc-50 border-2 border-zinc-800 rounded-lg space-y-4">' +
        '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-200 pb-3">' +
          '<div class="flex items-center gap-2">' + icon('users', 'w-4 h-4 text-zinc-900') + '<h4 class="font-mono font-bold text-xs uppercase tracking-wider text-zinc-900">HỆ THỐNG ĐĂNG KÝ THEO NHÓM &amp; CÂU LẠC BỘ (RUNNING CLUBS)</h4></div>' +
          '<span class="text-[10px] font-mono text-zinc-600 bg-white border border-zinc-300 px-2 py-0.5 rounded font-bold">ƯU ĐÃI TỪ -5% ĐẾN -25%</span>' +
        '</div>' +
        policyTable +
        leaderBanner +
        bodyHtml +
      '</div>'
    );
  }

  function renderFptPanel() {
    var s = R.state;
    var units = VM.data.REG_FPT_UNITS || [];
    var content = '';

    if (s.fptVerifiedData && s.fptVerifiedData.isVerified) {
      var v = s.fptVerifiedData;
      content =
        '<div class="p-4 bg-emerald-50 border-2 border-emerald-600 rounded-lg space-y-3">' +
          '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">' +
            '<div class="flex items-center gap-2">' +
              icon('check-circle', 'w-5 h-5 text-emerald-600 shrink-0') +
              '<div><span class="font-bold text-emerald-900 text-sm block">XÁC THỰC NHÂN VIÊN FPT THÀNH CÔNG</span>' +
              '<span class="text-[11px] text-emerald-700">Mã kích hoạt ưu đãi: <strong>' + esc(v.verificationCode) + '</strong></span></div>' +
            '</div>' +
            '<button type="button" data-reg-action="fpt-reset" class="px-3 py-1 bg-white border border-emerald-300 hover:border-emerald-600 text-emerald-800 rounded text-xs cursor-pointer">Đổi tài khoản khác</button>' +
          '</div>' +
          '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-emerald-200 text-[11px]">' +
            '<div><span class="text-zinc-500 block">Họ và tên:</span><strong class="text-zinc-900">' + esc(v.fullName) + '</strong></div>' +
            '<div><span class="text-zinc-500 block">Đơn vị công tác:</span><strong class="text-zinc-900">' + esc(v.unit) + '</strong></div>' +
            '<div><span class="text-zinc-500 block">Mã nhân viên:</span><strong class="text-zinc-900">' + esc(v.staffCode) + '</strong></div>' +
            '<div><span class="text-zinc-500 block">Email công vụ:</span><strong class="text-zinc-900 truncate block">' + esc(v.email) + '</strong></div>' +
          '</div>' +
          '<div class="p-2.5 bg-white border border-emerald-200 rounded text-[10px] text-emerald-800">🔒 <strong>Chính sách chống gian lận:</strong> Thông tin Họ tên, SĐT và Email của VĐV ở Bước 2 đã được khóa theo hồ sơ nhân sự của bạn.</div>' +
        '</div>';
    } else {
      var sendDisabled = s.fptIsSubmitting || s.fptOtpCountdown > 0 || !s.fptEmail || !s.fptFullName || !s.fptStaffCode;
      content =
        '<div class="space-y-3">' +
          '<div class="p-3 bg-zinc-100 border border-zinc-200 rounded text-[11px] text-zinc-700 leading-relaxed">🛡️ <strong>Quy trình xác thực chống gian lận:</strong> Ưu đãi 20% chỉ áp dụng cho CBNV Tập đoàn FPT. Vui lòng nhập thông tin và xác thực mã OTP gửi về Email công vụ.</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">' +
            '<div><label class="block text-[11px] font-bold text-zinc-800 uppercase mb-1">Họ và tên nhân viên *</label>' +
              '<input type="text" data-reg-field="fptFullName" value="' + esc(s.fptFullName) + '" placeholder="VÍ DỤ: LÊ QUỐC TUẤN" class="w-full p-2 bg-white border border-zinc-300 rounded text-xs focus:border-zinc-900 outline-none" /></div>' +
            '<div><label class="block text-[11px] font-bold text-zinc-800 uppercase mb-1">Số điện thoại cá nhân *</label>' +
              '<input type="tel" data-reg-field="fptPhone" value="' + esc(s.fptPhone) + '" placeholder="0903 889 911" class="w-full p-2 bg-white border border-zinc-300 rounded text-xs focus:border-zinc-900 outline-none" /></div>' +
            '<div><label class="block text-[11px] font-bold text-zinc-800 uppercase mb-1">Đơn vị công tác (CTTV) *</label>' +
              '<select data-reg-field="fptUnit" class="w-full p-2 bg-white border border-zinc-300 rounded text-xs focus:border-zinc-900 outline-none cursor-pointer">' +
                units.map(function (u) { return '<option value="' + esc(u.value) + '"' + (s.fptUnit === u.value ? ' selected' : '') + '>' + esc(u.label) + '</option>'; }).join('') +
              '</select></div>' +
            '<div><label class="block text-[11px] font-bold text-zinc-800 uppercase mb-1">Mã nhân viên (Staff ID) *</label>' +
              '<input type="text" data-reg-field="fptStaffCode" value="' + esc(s.fptStaffCode) + '" placeholder="Ví dụ: TUANLQ2" class="w-full p-2 bg-white border border-zinc-300 rounded text-xs focus:border-zinc-900 outline-none" /></div>' +
            '<div class="sm:col-span-2"><label class="block text-[11px] font-bold text-zinc-800 uppercase mb-1">Email công vụ FPT (@fpt.com, @fsoft, @vnexpress, @ftel...) *</label>' +
              '<div class="flex gap-2">' +
                '<input type="email" data-reg-field="fptEmail" value="' + esc(s.fptEmail) + '" placeholder="tuan.le@fpt.com" class="flex-1 p-2 bg-white border border-zinc-300 rounded text-xs focus:border-zinc-900 outline-none" />' +
                '<button type="button" data-reg-action="fpt-send-otp" ' + (sendDisabled ? 'disabled ' : '') + 'class="px-4 py-2 bg-zinc-900 hover:bg-black text-white rounded font-bold uppercase text-[11px] tracking-wider transition-colors cursor-pointer shrink-0 disabled:opacity-50 flex items-center gap-1.5">' +
                  (s.fptIsSubmitting
                    ? icon('loader-2', 'w-3.5 h-3.5 animate-spin') + '<span>Đang gửi...</span>'
                    : s.fptOtpCountdown > 0
                    ? '<span id="vm-fpt-countdown">Gửi lại (' + s.fptOtpCountdown + 's)</span>'
                    : icon('send', 'w-3.5 h-3.5') + '<span>' + (s.fptIsOtpSent ? 'Gửi lại OTP' : 'Gửi mã OTP') + '</span>') +
                '</button>' +
              '</div></div>' +
          '</div>' +
          (s.fptOtpError ? '<div class="p-2.5 bg-red-50 border border-red-300 text-red-700 rounded text-[11px] font-bold">⚠ ' + esc(s.fptOtpError) + '</div>' : '') +
          (s.fptIsOtpSent
            ? '<div class="p-4 bg-zinc-100 border-2 border-dashed border-zinc-400 rounded-lg space-y-3">' +
                '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">' +
                  '<div><span class="font-bold text-zinc-900 text-xs block">NHẬP MÃ XÁC THỰC OTP 6 CHỮ SỐ</span>' +
                  '<span class="text-[11px] text-zinc-500">Mã đã được gửi tới <strong>' + esc(s.fptEmail) + '</strong>.</span></div>' +
                  '<button type="button" data-reg-action="fpt-open-inbox" class="text-xs text-zinc-800 underline hover:text-black flex items-center gap-1 cursor-pointer">' + icon('inbox', 'w-3.5 h-3.5') + '<span>Mở xem hộp thư mẫu</span></button>' +
                '</div>' +
                '<div class="flex flex-wrap items-center gap-2 max-w-md">' +
                  '<input type="text" maxlength="6" data-reg-field="fptInputOtp" value="' + esc(s.fptInputOtp) + '" placeholder="Nhập 6 số OTP..." class="flex-1 min-w-[140px] p-2.5 bg-white border-2 border-zinc-300 rounded font-mono text-center text-sm font-bold tracking-widest focus:border-zinc-900 outline-none" />' +
                  '<button type="button" data-reg-action="fpt-verify-otp" ' + (s.fptIsSubmitting || s.fptInputOtp.length !== 6 ? 'disabled ' : '') + 'class="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-bold uppercase text-xs tracking-wider cursor-pointer disabled:opacity-50 flex items-center gap-1.5">' +
                    icon('check', 'w-3.5 h-3.5') + '<span>Xác nhận &amp; Giảm 20%</span>' +
                  '</button>' +
                '</div>' +
              '</div>'
            : '') +
          (s.validationErrors.fpt ? '<span class="text-[11px] font-mono text-red-600 block">⚠ ' + esc(s.validationErrors.fpt) + '</span>' : '') +
        '</div>';
    }

    return (
      '<div class="mt-5 p-4 sm:p-5 bg-zinc-50 border-2 border-zinc-900 rounded-lg space-y-4 font-mono text-xs">' +
        '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-200 pb-3">' +
          '<div class="flex items-center gap-2">' + icon('building', 'w-4 h-4 text-zinc-900') + '<h4 class="font-bold text-xs uppercase tracking-wider text-zinc-950">XÁC THỰC CÁN BỘ NHÂN VIÊN FPT (ANTI-CHEAT SYSTEM)</h4></div>' +
          '<span class="text-[10px] bg-zinc-900 text-white px-2 py-0.5 rounded font-bold">ƯU ĐÃI ĐẶC QUYỀN -20%</span>' +
        '</div>' +
        content +
      '</div>'
    );
  }

  function renderB2bPanel() {
    var s = R.state;
    var badges = VM.data.REG_B2B_SAMPLE_BADGES || [];
    var content = '';

    if (s.corporateVerifiedData) {
      var c = s.corporateVerifiedData;
      content =
        '<div class="p-4 bg-emerald-50 border-2 border-emerald-600 rounded-lg space-y-3">' +
          '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">' +
            '<div class="flex items-center gap-2">' +
              icon('check-circle', 'w-5 h-5 text-emerald-600 shrink-0') +
              '<div><span class="font-bold text-emerald-900 text-sm block">✓ XÁC THỰC NHÂN VIÊN DOANH NGHIỆP THÀNH CÔNG: ' + esc(c.staffCode || c.code) + '</span>' +
              '<span class="text-[11px] text-emerald-700">Hợp đồng: <strong>#' + esc(c.contractCode) + '</strong> • Quyền lợi: <strong>' + (c.discountPercent === 100 ? 'MIỄN PHÍ 100% (TÀI TRỢ TRỌN GÓI)' : 'Giảm -' + esc(c.discountPercent) + '%') + '</strong></span></div>' +
            '</div>' +
            '<button type="button" data-reg-action="b2b-reset" class="px-3 py-1 bg-white border border-emerald-300 hover:border-emerald-600 text-emerald-800 rounded text-xs cursor-pointer font-bold">Đổi mã nhân viên khác</button>' +
          '</div>' +
          '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 border-t border-emerald-200 text-[11px]">' +
            '<div><span class="text-zinc-500 block">Họ và tên nhân sự:</span><strong class="text-zinc-950 text-xs">' + esc(c.employeeName) + '</strong></div>' +
            '<div><span class="text-zinc-500 block">Mã nhân viên:</span><strong class="text-zinc-900">' + esc(c.staffCode || c.code) + '</strong></div>' +
            '<div><span class="text-zinc-500 block">Phòng ban / Đơn vị:</span><strong class="text-zinc-900">' + esc(c.department) + '</strong></div>' +
            '<div><span class="text-zinc-500 block">Email công vụ:</span><strong class="text-zinc-900 truncate block">' + esc(c.workEmail) + '</strong></div>' +
            '<div><span class="text-zinc-500 block">Doanh nghiệp bảo trợ:</span><strong class="text-zinc-900">' + esc(c.companyName) + '</strong></div>' +
            '<div><span class="text-zinc-500 block">Hạn mức hợp đồng:</span><strong class="text-zinc-900">' + esc(c.usedSlots) + ' / ' + esc(c.totalSlots) + ' VĐV</strong></div>' +
            '<div><span class="text-zinc-500 block">Chính sách thanh toán:</span><strong class="text-zinc-900">' + esc(c.sponsorNote) + '</strong></div>' +
            '<div><span class="text-zinc-500 block">Hiệu lực hợp đồng:</span><strong class="text-zinc-900">' + esc(c.expiryDate) + '</strong></div>' +
          '</div>' +
          '<div class="p-3 bg-white border border-emerald-200 rounded text-[11px] text-emerald-900 space-y-1 font-sans">' +
            '<div class="font-bold flex items-center gap-1.5 font-mono">' + icon('shield-alert', 'w-3.5 h-3.5 text-emerald-700') + '<span>QUY CHẾ BẢO HỘ QUYỀN LỢI NHÂN SỰ &amp; CHỐNG GIAN LẬN:</span></div>' +
            '<p>Thông tin Họ tên, SĐT, Email và CCCD ở Bước 2 đã được khóa cố định theo hồ sơ nhân sự của <strong>' + esc(c.employeeName) + '</strong>.</p>' +
          '</div>' +
        '</div>';
    } else {
      content =
        '<div class="space-y-3">' +
          '<div class="p-3.5 bg-zinc-100 border border-zinc-200 rounded text-[11px] text-zinc-700 leading-relaxed font-sans">🛡️ <strong>Quy trình chống gian lận suất chạy Doanh nghiệp:</strong> Vui lòng nhập <strong>Mã nhân viên (Staff ID)</strong> hoặc <strong>Mã Gift Code cá nhân</strong> do Doanh nghiệp cấp.</div>' +
          '<div><label class="block text-[11px] font-bold text-zinc-800 uppercase mb-1">Nhập Mã Nhân Viên (Staff ID) hoặc Mã Gift Code Cá Nhân *</label>' +
            '<div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 max-w-xl">' +
              '<input type="text" data-reg-field="corporateGiftCodeInput" value="' + esc(s.corporateGiftCodeInput) + '" placeholder="Ví dụ: VCB-10829 hoặc GIFT-VCB-8819A..." class="flex-1 p-2.5 bg-white border-2 border-zinc-300 rounded font-mono uppercase text-xs font-bold tracking-wider focus:border-zinc-900 outline-none" />' +
              '<button type="button" data-reg-action="b2b-verify" ' + (s.corporateIsChecking || !s.corporateGiftCodeInput.trim() ? 'disabled ' : '') + 'class="px-5 py-2.5 bg-zinc-900 hover:bg-black text-white rounded font-bold uppercase text-xs tracking-wider cursor-pointer disabled:opacity-50 flex items-center justify-center gap-1.5 shrink-0">' +
                (s.corporateIsChecking ? icon('loader-2', 'w-3.5 h-3.5 animate-spin') + '<span>Đang xác thực...</span>' : icon('check', 'w-3.5 h-3.5') + '<span>Xác thực nhân sự</span>') +
              '</button>' +
            '</div>' +
          '</div>' +
          (s.corporateError ? '<div class="p-3 bg-red-50 border border-red-300 text-red-700 rounded text-[11px] font-bold flex items-start gap-1.5">' + icon('alert-triangle', 'w-4 h-4 text-red-600 shrink-0 mt-0.5') + '<span>' + esc(s.corporateError) + '</span></div>' : '') +
          '<div class="pt-2 border-t border-zinc-200">' +
            '<span class="text-[10px] text-zinc-500 uppercase font-bold block mb-1.5">Dữ liệu mẫu kiểm thử (Anti-Cheat):</span>' +
            '<div class="flex flex-wrap gap-1.5">' +
              badges
                .map(function (b) {
                  var isUsed = b.code === 'VCB-ALREADY-USED';
                  return '<button type="button" data-reg-action="b2b-quick" data-code="' + esc(b.code) + '" class="px-2 py-1 border rounded text-[10px] font-mono cursor-pointer transition-colors ' +
                    (isUsed ? 'bg-red-50 hover:bg-red-100 text-red-800 border-red-300 font-bold' : 'bg-white hover:bg-zinc-100 border-zinc-300 text-zinc-800') + '">' + esc(b.label) + '</button>';
                })
                .join('') +
            '</div>' +
          '</div>' +
          (s.validationErrors.b2b ? '<span class="text-[11px] font-mono text-red-600 block">⚠ ' + esc(s.validationErrors.b2b) + '</span>' : '') +
        '</div>';
    }

    return (
      '<div class="mt-5 p-4 sm:p-5 bg-zinc-50 border-2 border-zinc-900 rounded-lg space-y-4 font-mono text-xs">' +
        '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-200 pb-3">' +
          '<div class="flex items-center gap-2">' + icon('building', 'w-4 h-4 text-zinc-900') + '<h4 class="font-bold text-xs uppercase tracking-wider text-zinc-950">CỔNG ĐĂNG KÝ DOANH NGHIỆP / ĐỐI TÁC B2B</h4></div>' +
          '<span class="text-[10px] bg-zinc-900 text-white px-2 py-0.5 rounded font-bold">ƯU ĐÃI TỪ -20% ĐẾN 100%</span>' +
        '</div>' +
        content +
      '</div>'
    );
  }

  function renderDistanceSection(pricing) {
    var s = R.state;
    if (pricing.isKun) {
      var city = R.getCurrentCity();
      var kunDateText = 'Trước ngày race 1 ngày';
      var dm = String(city.date || '').match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
      if (dm) {
        var raceDt = new Date(Number(dm[3]), Number(dm[2]) - 1, Number(dm[1]));
        raceDt.setDate(raceDt.getDate() - 1);
        var dayNames = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
        kunDateText =
          dayNames[raceDt.getDay()] +
          ' ' +
          String(raceDt.getDate()).padStart(2, '0') +
          '/' +
          String(raceDt.getMonth() + 1).padStart(2, '0');
      }
      return (
        '<div class="p-5 bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-400 rounded-lg space-y-4 font-mono">' +
          '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-200 pb-3">' +
            '<div class="flex items-center gap-2">' + icon('baby', 'w-5 h-5 text-amber-700') + '<span class="font-bold text-amber-950 uppercase text-xs tracking-wider">ĐƯỜNG CHẠY NHÍ KUN MARATHON (DUY NHẤT 1KM)</span></div>' +
            '<span class="text-xs bg-amber-500 text-white font-black px-3 py-1 rounded shadow-xs">GIÁ VÉ: 0 VNĐ (MIỄN PHÍ 100%)</span>' +
          '</div>' +
          '<div class="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-lg border border-amber-300 shadow-xs">' +
            '<div>' +
              '<div class="text-2xl sm:text-3xl font-black text-zinc-950 font-mono flex flex-wrap items-center gap-2"><span>1KM - KUN MARATHON KIDS 2026</span><span class="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded border border-emerald-300">MIỄN PHÍ</span></div>' +
              '<p class="text-xs text-zinc-600 mt-1 font-sans">Cung đường chạy phao hơi và chướng ngại vật mềm an toàn dành riêng cho các bé 6-10 tuổi (Sinh năm 2016 - 2020).</p>' +
              '<div class="flex flex-wrap items-center gap-3 mt-3 text-[11px] text-zinc-700"><span>Giờ xuất phát: <strong>07:00 Sáng (' + esc(kunDateText) + ')</strong></span><span>•</span><span>Độ tuổi: <strong>6 - 10 tuổi</strong></span><span>•</span><span>Tài trợ: <strong>Thương hiệu Lof Kun</strong></span></div>' +
            '</div>' +
            '<div class="shrink-0"><div class="px-3.5 py-2 bg-emerald-600 text-white rounded text-center font-bold text-xs">✓ Suất chạy 0 VNĐ đã sẵn sàng</div></div>' +
          '</div>' +
          '<p class="text-[11px] text-amber-900 leading-relaxed">💡 <strong>Lưu ý:</strong> Toàn bộ chi phí vé và gói Racekit VĐV nhí được tài trợ 100%. Phụ huynh sẽ nhập thông tin cho bé ở <strong>Bước 2</strong>.</p>' +
        '</div>'
      );
    }

    var cards = (VM.data.REG_DISTANCE_CARDS || [])
      .map(function (item) {
        var isSelected = s.selectedDistance === item.distance;
        var itemDiscounted = Math.round(item.priceNum * (1 - pricing.discountRate));
        return (
          '<div data-reg-action="select-distance" data-distance="' + esc(item.distance) + '" class="border rounded-lg p-4 flex flex-col justify-between transition-all cursor-pointer relative ' +
            (isSelected ? 'border-2 border-zinc-900 bg-white shadow-lg ring-2 ring-zinc-900/20' : 'border-zinc-300 bg-zinc-50/50 hover:bg-white hover:border-zinc-500') + '">' +
            (item.badge ? '<div class="absolute -top-2.5 right-3 bg-zinc-900 text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded uppercase">' + esc(item.badge) + '</div>' : '') +
            '<div>' +
              '<div class="flex items-center justify-between pb-2 border-b border-zinc-200">' +
                '<div><span class="font-mono text-2xl font-black text-zinc-950 block">' + esc(item.distance) + '</span><span class="text-[10px] font-mono text-zinc-500 uppercase">' + esc(item.name) + '</span></div>' +
                '<div class="w-5 h-5 rounded-full border flex items-center justify-center font-bold text-xs ' + (isSelected ? 'bg-zinc-900 border-zinc-900 text-white' : 'border-zinc-400 bg-white text-transparent') + '">✓</div>' +
              '</div>' +
              '<div class="py-3">' +
                '<div class="flex items-baseline gap-1.5"><span class="font-mono text-xl font-black text-zinc-950">' + R.formatVnd(itemDiscounted) + '</span><span class="text-[10px] font-mono text-zinc-500 uppercase">vnđ</span></div>' +
                (pricing.discountRate > 0
                  ? '<div class="flex items-center gap-2 mt-0.5 text-[10px] font-mono"><span class="line-through text-zinc-400">' + esc(item.priceOriginal) + ' đ</span><span class="bg-emerald-100 text-emerald-800 font-bold px-1 rounded">Tiết kiệm ' + Math.round(pricing.discountRate * 100) + '%</span></div>'
                  : '') +
              '</div>' +
              '<div class="space-y-1.5 text-[11px] font-mono text-zinc-600 bg-zinc-100/70 p-2 rounded mb-3">' +
                '<div class="flex justify-between"><span class="text-zinc-500">Xuất phát:</span><span class="font-bold text-zinc-900">' + esc(item.start) + '</span></div>' +
                '<div class="flex justify-between"><span class="text-zinc-500">Giới hạn COT:</span><span class="font-bold text-zinc-900">' + esc(item.cot) + '</span></div>' +
                '<div class="flex justify-between"><span class="text-zinc-500">Độ tuổi tối thiểu:</span><span class="font-bold text-zinc-900">' + esc(item.age) + '</span></div>' +
              '</div>' +
              '<div class="space-y-1 text-[11px] text-zinc-600">' +
                item.benefits.map(function (b) { return '<div class="flex items-start gap-1.5">' + icon('check', 'w-3.5 h-3.5 text-zinc-800 shrink-0 mt-0.5') + '<span class="leading-tight">' + esc(b) + '</span></div>'; }).join('') +
              '</div>' +
            '</div>' +
            '<div class="mt-4 pt-3 border-t border-zinc-200">' +
              '<button type="button" class="w-full py-2 rounded text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer ' + (isSelected ? 'bg-zinc-900 text-white' : 'bg-white border border-zinc-300 text-zinc-800 hover:bg-zinc-100') + '">' +
                (isSelected ? '✓ Đang chọn cự ly này' : 'Chọn cự ly này') +
              '</button>' +
            '</div>' +
          '</div>'
        );
      })
      .join('');

    return '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">' + cards + '</div>';
  }

  R.step1 = {
    render: function () {
      var s = R.state;
      var city = R.getCurrentCity();
      var pricing = R.getPricing();
      var conditionalPanel = '';
      if (s.selectedCategory === 'group') conditionalPanel = renderGroupPanel();
      else if (s.selectedCategory === 'fpt') conditionalPanel = renderFptPanel();
      else if (s.selectedCategory === 'b2b') conditionalPanel = renderB2bPanel();

      return (
        '<div class="space-y-6">' +
          '<div class="bg-white border border-zinc-300 rounded-lg p-5">' +
            '<div class="flex items-center justify-between border-b border-zinc-200 pb-2 mb-4">' +
              '<div><h3 class="font-mono font-bold text-sm uppercase tracking-wider text-zinc-900">A. HÌNH THỨC THAM GIA &amp; CHÍNH SÁCH ƯU ĐÃI</h3><p class="text-xs text-zinc-500">Chọn nhóm đối tượng để áp dụng mức chiết khấu giá vé phù hợp</p></div>' +
              '<span class="text-[10px] font-mono text-zinc-400 uppercase hidden sm:inline">MÃ VÉ // DISCOUNTS</span>' +
            '</div>' +
            '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">' + renderCategoryCards() + '</div>' +
            conditionalPanel +
          '</div>' +
          '<div class="bg-white border border-zinc-300 rounded-lg p-5">' +
            '<div class="flex items-center justify-between border-b border-zinc-200 pb-2 mb-4">' +
              '<div><h3 class="font-mono font-bold text-sm uppercase tracking-wider text-zinc-900">B. CHỌN CỰ LY THI ĐẤU</h3><p class="text-xs text-zinc-500">' + (pricing.isKun ? 'Cự ly đặc quyền dành riêng cho giải thiếu nhi Kun Marathon' : 'Mỗi cự ly có yêu cầu độ tuổi tối thiểu và thời gian cut-off (COT) nghiêm ngặt') + '</p></div>' +
              '<span class="text-[10px] font-mono text-zinc-400 uppercase hidden sm:inline">' + (pricing.isKun ? '1 CỰ LY DUY NHẤT' : '4 CỰ LY CHUẨN QUỐC TẾ') + '</span>' +
            '</div>' +
            renderDistanceSection(pricing) +
          '</div>' +
          '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-white border border-zinc-300 rounded-lg">' +
            '<a href="' + esc(VM.utils.url(city.id)) + '" class="px-4 py-2.5 border border-zinc-300 hover:border-zinc-700 rounded font-mono text-xs uppercase text-zinc-700 text-center">← Quay lại trang giải</a>' +
            '<div class="flex flex-wrap items-center justify-end gap-3">' +
              '<div class="text-right font-mono"><span class="text-[10px] text-zinc-500 uppercase block">Tạm tính bước 1:</span><span class="text-base font-bold text-zinc-950">' + R.formatVnd(pricing.discountedTicketPrice) + ' VNĐ</span></div>' +
              '<button type="button" data-reg-action="autofill" class="px-2.5 py-2 border border-zinc-300 hover:border-zinc-500 bg-white text-zinc-500 hover:text-black font-mono text-xs rounded transition-colors cursor-pointer flex items-center gap-1">' + icon('zap', 'w-3 h-3') + '<span>Test fill</span></button>' +
              '<button type="button" data-reg-action="next-step" class="px-6 py-2.5 bg-zinc-900 hover:bg-black text-white font-mono font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"><span>Tiếp tục: Nhập thông tin VĐV</span>' + icon('chevron-right', 'w-4 h-4') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    },
  };
})(window);
