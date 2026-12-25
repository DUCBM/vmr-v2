(function (window) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;
  var R = VM.register;

  function renderErr(msg) {
    return msg ? '<span class="text-[11px] font-mono text-red-600 block mt-1">' + esc(msg) + '</span>' : '';
  }

  function renderBibPreview() {
    var s = R.state;
    var city = R.getCurrentCity();
    var isKun = s.selectedCategory === 'kun';
    var prefix = R.getBibPrefix(s.selectedDistance);
    var bibNumberHtml = isKun
      ? 'KUN-<span>KIDS</span>'
      : s.selectedVipBib && s.bibSelectionMode === 'vip'
      ? esc(s.selectedVipBib)
      : s.favoriteBibInput && s.bibSelectionMode === 'favorite'
      ? esc(prefix + s.favoriteBibInput)
      : esc(prefix) + '<span class="text-zinc-300">8888</span>';

    var bibName = isKun
      ? s.kunKidBibName.trim() ? s.kunKidBibName.toUpperCase() : 'TÊN BÉ IN TRÊN BIB'
      : s.bibCustomName.trim() ? s.bibCustomName.toUpperCase() : 'TÊN TRÊN BIB';

    var distLabel = isKun ? '1KM KUN' : s.selectedDistance;
    var genderLabel = isKun
      ? s.kunKidGender === 'M' ? 'NAM' : s.kunKidGender === 'F' ? 'NỮ' : '--'
      : s.gender === 'M' ? 'NAM' : s.gender === 'F' ? 'NỮ' : '--';
    var shirtLabel = isKun
      ? s.kunKidShirtSize || '--'
      : s.shirtSize ? (s.shirtType === 'singlet' ? 'Singlet ' : 'T-Shirt ') + s.shirtSize : '--';

    return (
      '<div class="bg-white border-2 border-zinc-800 rounded-lg p-5">' +
        '<div class="flex items-center justify-between border-b border-zinc-200 pb-2 mb-4">' +
          '<div><h3 class="font-mono font-bold text-sm uppercase tracking-wider text-zinc-900">A. MÔ HÌNH SỐ ĐEO BIB THI ĐẤU (PREVIEW THỜI GIAN THỰC)</h3>' +
          '<p class="text-xs text-zinc-500">BIB sẽ được in tên tùy chọn (BIB Name) và hiển thị cự ly, giới tính, size áo thi đấu</p></div>' +
          '<span class="text-[10px] font-mono bg-zinc-100 border border-zinc-300 px-2 py-0.5 rounded font-bold text-zinc-700 hidden sm:inline">CHÍP TIMING AIMS</span>' +
        '</div>' +
        '<div class="max-w-md mx-auto bg-zinc-50 border-2 border-zinc-900 rounded-lg p-4 shadow-md font-mono relative overflow-hidden">' +
          '<div class="flex items-center justify-between border-b border-zinc-300 pb-2 mb-2">' +
            '<div class="flex items-center gap-2">' +
              '<span class="w-5 h-5 bg-zinc-900 text-white text-[10px] font-black flex items-center justify-center">' + (isKun ? 'K' : 'VM') + '</span>' +
              '<span class="text-[11px] font-black tracking-tight uppercase">' + (isKun ? 'KUN MARATHON ' : 'VNEXPRESS MARATHON ') + esc(city.name) + ' 2026</span>' +
            '</div>' +
            '<span class="text-[10px] font-bold text-zinc-500">' + esc(city.date) + '</span>' +
          '</div>' +
          '<div class="py-2 text-center relative">' +
            '<div id="vm-bib-preview-number" class="text-4xl sm:text-5xl font-black tracking-widest text-zinc-950 font-mono">' + bibNumberHtml + '</div>' +
            '<div id="vm-bib-preview-name" class="text-sm sm:text-base font-black uppercase text-zinc-900 mt-1 tracking-wider">' + esc(bibName) + '</div>' +
            '<div class="mt-2 flex flex-wrap items-center justify-center gap-1.5 text-[10px]">' +
              '<span class="bg-zinc-900 text-white px-2 py-0.5 rounded font-bold">' + esc(distLabel) + '</span>' +
              '<span class="bg-zinc-200 text-zinc-800 px-2 py-0.5 rounded font-bold">GT: ' + esc(genderLabel) + '</span>' +
              '<span class="bg-zinc-800 text-white px-2 py-0.5 rounded font-bold">ÁO: ' + esc(shirtLabel) + '</span>' +
              (!isKun && (s.selectedDistance === '21KM' || s.selectedDistance === '42KM') && s.finisherShirtSize
                ? '<span class="bg-zinc-100 border border-zinc-400 text-zinc-900 px-2 py-0.5 rounded font-bold">FINISHER: ' + esc(s.finisherShirtSize) + '</span>'
                : '') +
            '</div>' +
          '</div>' +
          '<div class="mt-2 pt-2 border-t border-dashed border-zinc-300 flex items-center justify-between text-[9px] text-zinc-500">' +
            '<span>CORRAL: <strong id="vm-bib-preview-corral" class="text-zinc-900">' + esc(R.getCorral()) + '</strong></span>' +
            '<span>|||||||||| ||||| ||||</span>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderKunForm() {
    var s = R.state;
    var errs = s.validationErrors;
    var kidSizes = VM.data.REG_KUN_SHIRT_SIZES || [];

    return (
      '<div class="space-y-6">' +
        '<div class="bg-white border border-zinc-300 rounded-lg p-5 space-y-4">' +
          '<div class="flex items-center justify-between border-b border-zinc-200 pb-2">' +
            '<div><h3 class="font-mono font-bold text-sm uppercase tracking-wider text-zinc-900">B. THÔNG TIN PHỤ HUYNH / NGƯỜI GIÁM HỘ ĐẠI DIỆN</h3>' +
            '<p class="text-xs text-zinc-500">BTC sẽ gửi mã QR nhận Racekit của bé qua Email và SĐT phụ huynh</p></div>' +
            '<span class="text-[10px] font-mono bg-amber-100 text-amber-900 border border-amber-300 px-2 py-0.5 rounded font-bold">GIÁM HỘ</span>' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 font-mono text-xs">' +
            '<div><label class="block font-bold text-zinc-800 uppercase mb-1">Họ tên Phụ huynh / Giám hộ *</label>' +
              '<input type="text" data-reg-field="kunParentName" value="' + esc(s.kunParentName) + '" placeholder="TRẦN THU HÀ" class="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded uppercase focus:bg-white focus:border-zinc-900 outline-none" />' + renderErr(errs.kunParentName) + '</div>' +
            '<div><label class="block font-bold text-zinc-800 uppercase mb-1">Quan hệ với bé</label>' +
              '<select data-reg-field="kunParentRelationship" class="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded focus:bg-white focus:border-zinc-900 outline-none cursor-pointer">' +
                ['Mẹ', 'Bố', 'Ông / Bà', 'Người giám hộ hợp pháp'].map(function (r) { return '<option value="' + esc(r) + '"' + (s.kunParentRelationship === r ? ' selected' : '') + '>' + esc(r) + '</option>'; }).join('') +
              '</select></div>' +
            '<div><label class="block font-bold text-zinc-800 uppercase mb-1">CCCD / Hộ chiếu Phụ huynh *</label>' +
              '<input type="text" data-reg-field="kunParentIdCard" value="' + esc(s.kunParentIdCard) + '" placeholder="079091008899" class="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded focus:bg-white focus:border-zinc-900 outline-none" />' + renderErr(errs.kunParentIdCard) + '</div>' +
            '<div><label class="block font-bold text-zinc-800 uppercase mb-1">Số điện thoại Phụ huynh *</label>' +
              '<input type="tel" data-reg-field="kunParentPhone" value="' + esc(s.kunParentPhone) + '" placeholder="0903 889 911" class="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded focus:bg-white focus:border-zinc-900 outline-none" />' + renderErr(errs.kunParentPhone) + '</div>' +
            '<div class="sm:col-span-2"><label class="block font-bold text-zinc-800 uppercase mb-1">Email nhận mã QR &amp; Thông báo *</label>' +
              '<input type="email" data-reg-field="kunParentEmail" value="' + esc(s.kunParentEmail) + '" placeholder="phuhuynh@email.com" class="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded focus:bg-white focus:border-zinc-900 outline-none" />' + renderErr(errs.kunParentEmail) + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="bg-white border-2 border-amber-400 rounded-lg p-5 space-y-4">' +
          '<div class="flex items-center justify-between border-b border-amber-200 pb-2">' +
            '<h3 class="font-mono font-bold text-sm uppercase tracking-wider text-zinc-950 flex items-center gap-1.5">' + icon('baby', 'w-4 h-4 text-amber-600') + '<span>C. THÔNG TIN VẬN ĐỘNG VIÊN NHÍ (6 - 10 TUỔI)</span></h3>' +
            '<span class="text-[10px] font-mono bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">MIỄN PHÍ 100%</span>' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">' +
            '<div><label class="block font-bold text-zinc-800 uppercase mb-1">Họ và tên VĐV Nhí *</label>' +
              '<input type="text" data-reg-field="kunKidName" value="' + esc(s.kunKidName) + '" placeholder="NGUYỄN GIA BẢO" class="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded uppercase focus:bg-white focus:border-zinc-900 outline-none" />' + renderErr(errs.kunKidName) + '</div>' +
            '<div><label class="block font-bold text-zinc-800 uppercase mb-1">Giới tính của bé *</label>' +
              '<div class="grid grid-cols-2 gap-2">' +
                '<button type="button" data-reg-action="set-kun-gender" data-gender="M" class="py-2.5 border rounded font-bold cursor-pointer ' + (s.kunKidGender === 'M' ? 'bg-amber-500 text-white border-amber-600' : 'bg-zinc-50 border-zinc-300 text-zinc-700 hover:bg-zinc-100') + '">Bé Trai (Nam)</button>' +
                '<button type="button" data-reg-action="set-kun-gender" data-gender="F" class="py-2.5 border rounded font-bold cursor-pointer ' + (s.kunKidGender === 'F' ? 'bg-amber-500 text-white border-amber-600' : 'bg-zinc-50 border-zinc-300 text-zinc-700 hover:bg-zinc-100') + '">Bé Gái (Nữ)</button>' +
              '</div></div>' +
            '<div><label class="block font-bold text-zinc-800 uppercase mb-1">Ngày sinh của bé *</label>' +
              '<input type="date" data-reg-field="kunKidDob" value="' + esc(s.kunKidDob) + '" min="2016-01-01" max="2020-12-31" class="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded focus:bg-white focus:border-zinc-900 outline-none" />' + renderErr(errs.kunKidDob) + '</div>' +
            '<div><label class="block font-bold text-zinc-800 uppercase mb-1">Tên in trên BIB của bé (Tối đa 10 ký tự)</label>' +
              '<input type="text" maxlength="10" data-reg-field="kunKidBibName" value="' + esc(s.kunKidBibName) + '" placeholder="VD: GIA BAO" class="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded uppercase focus:bg-white focus:border-zinc-900 outline-none" />' +
              '<span class="text-[10px] text-zinc-500 mt-1 block">In nổi bật trên số BIB kỷ niệm của bé</span></div>' +
            '<div class="sm:col-span-2"><label class="block font-bold text-zinc-800 uppercase mb-1.5">Kích cỡ áo chạy bộ Lof Kun Kids tài trợ *</label>' +
              '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2">' +
                kidSizes
                  .map(function (sz) {
                    var active = s.kunKidShirtSize === sz.size;
                    return '<button type="button" data-reg-action="set-kun-shirt" data-size="' + esc(sz.size) + '" class="p-3 border rounded text-left transition-all cursor-pointer ' + (active ? 'bg-amber-500 text-white border-amber-600 font-bold shadow-xs' : 'bg-zinc-50 border-zinc-300 text-zinc-800 hover:bg-zinc-100') + '"><div class="font-bold text-sm">' + esc(sz.size) + '</div><div class="text-[10px] ' + (active ? 'text-amber-100' : 'text-zinc-500') + '">' + esc(sz.desc) + '</div></button>';
                  })
                  .join('') +
              '</div></div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderSizeChart() {
    if (!R.state.showSizeChart) return '';
    var c = VM.data.REG_SHIRT_SIZE_CHART;
    return (
      '<div class="p-3 mb-3 bg-zinc-50 border border-zinc-300 rounded text-xs space-y-2">' +
        '<div class="font-bold uppercase text-zinc-900 flex items-center justify-between"><span>BẢNG KÍCH THƯỚC ÁO THI ĐẤU (NAM &amp; NỮ)</span><span class="text-[10px] text-zinc-500">Đơn vị: CM</span></div>' +
        '<div class="overflow-x-auto"><table class="w-full text-center border-collapse border border-zinc-300 text-[11px]">' +
          '<thead><tr class="bg-zinc-200 text-zinc-900"><th class="p-1.5 border border-zinc-300 text-left" colspan="2">Phân loại</th>' +
            c.sizes.map(function (sz) { return '<th class="p-1.5 border border-zinc-300">' + sz + '</th>'; }).join('') +
          '</tr></thead>' +
          '<tbody>' +
            '<tr><td class="p-1.5 border border-zinc-300 font-bold text-left bg-zinc-100" rowspan="2">Nam</td><td class="p-1.5 border border-zinc-300 text-left">Chiều rộng (cm)</td>' + c.men.width.map(function (v) { return '<td class="p-1.5 border border-zinc-300">' + v + '</td>'; }).join('') + '</tr>' +
            '<tr><td class="p-1.5 border border-zinc-300 text-left">Chiều dài (cm)</td>' + c.men.length.map(function (v) { return '<td class="p-1.5 border border-zinc-300">' + v + '</td>'; }).join('') + '</tr>' +
            '<tr class="bg-zinc-50/70"><td class="p-1.5 border border-zinc-300 font-bold text-left bg-zinc-100" rowspan="2">Nữ</td><td class="p-1.5 border border-zinc-300 text-left">Chiều rộng (cm)</td>' + c.women.width.map(function (v) { return '<td class="p-1.5 border border-zinc-300">' + v + '</td>'; }).join('') + '</tr>' +
            '<tr class="bg-zinc-50/70"><td class="p-1.5 border border-zinc-300 text-left">Chiều dài (cm)</td>' + c.women.length.map(function (v) { return '<td class="p-1.5 border border-zinc-300">' + v + '</td>'; }).join('') + '</tr>' +
          '</tbody>' +
        '</table></div>' +
      '</div>'
    );
  }

  function renderFinisherSizeChart() {
    if (!R.state.showFinisherSizeChart) return '';
    var c = VM.data.REG_FINISHER_SIZE_CHART;
    return (
      '<div class="p-3 mb-2 bg-zinc-50 border border-zinc-300 rounded text-xs space-y-2">' +
        '<div class="font-bold uppercase text-zinc-900 flex items-center justify-between"><span>BẢNG KÍCH THƯỚC ÁO FINISHER (SIZE UNISEX)</span><span class="text-[10px] text-zinc-500">Đơn vị: CM</span></div>' +
        '<div class="overflow-x-auto"><table class="w-full text-center border-collapse border border-zinc-300 text-[11px]">' +
          '<thead><tr class="bg-zinc-200 text-zinc-900"><th class="p-1.5 border border-zinc-300 text-left">Thông số</th>' +
            c.sizes.map(function (sz) { return '<th class="p-1.5 border border-zinc-300">' + sz + '</th>'; }).join('') +
          '</tr></thead>' +
          '<tbody>' +
            '<tr><td class="p-1.5 border border-zinc-300 font-bold text-left">Dài áo (cm)</td>' + c.length.map(function (v) { return '<td class="p-1.5 border border-zinc-300">' + v + '</td>'; }).join('') + '</tr>' +
            '<tr><td class="p-1.5 border border-zinc-300 font-bold text-left">Vòng ngực (cm)</td>' + c.chest.map(function (v) { return '<td class="p-1.5 border border-zinc-300">' + v + '</td>'; }).join('') + '</tr>' +
            '<tr><td class="p-1.5 border border-zinc-300 font-bold text-left">Dài tay (cm)</td>' + c.sleeve.map(function (v) { return '<td class="p-1.5 border border-zinc-300">' + v + '</td>'; }).join('') + '</tr>' +
          '</tbody>' +
        '</table></div>' +
      '</div>'
    );
  }

  function renderAdultForm() {
    var s = R.state;
    var errs = s.validationErrors;
    var isLongDist = s.selectedDistance === '21KM' || s.selectedDistance === '42KM';
    var lockedByAuth = !!(s.fptVerifiedData && s.selectedCategory === 'fpt') || !!(s.corporateVerifiedData && s.selectedCategory === 'b2b');
    var sizes = ['2XS', 'XS', 'S', 'M', 'L', 'XL', '2XL'];
    var ageGroup = R.getAgeGroup();

    var dayOpts = '<option value="0">Ngày</option>';
    for (var d = 1; d <= 31; d++) dayOpts += '<option value="' + d + '"' + (Number(s.dobDay) === d ? ' selected' : '') + '>' + String(d).padStart(2, '0') + '</option>';
    var monthOpts = '<option value="0">Tháng</option>';
    for (var m = 1; m <= 12; m++) monthOpts += '<option value="' + m + '"' + (Number(s.dobMonth) === m ? ' selected' : '') + '>Tháng ' + m + '</option>';
    var yearOpts = '<option value="0">Năm</option>';
    for (var y = 2020; y >= 1935; y--) yearOpts += '<option value="' + y + '"' + (Number(s.dobYear) === y ? ' selected' : '') + '>' + y + '</option>';

    var quickPaces = s.selectedDistance === '42KM'
      ? [['03:15', 'Sub 3:15'], ['03:45', 'Sub 3:45'], ['04:00', 'Sub 4:00'], ['04:30', 'Sub 4:30'], ['05:00', 'Sub 5:00']]
      : [['01:45', 'Sub 1:45'], ['02:00', 'Sub 2:00'], ['02:15', 'Sub 2:15'], ['02:30', 'Sub 2:30'], ['03:00', 'Sub 3:00']];

    return (
      '<div class="space-y-6">' +
        '<div class="bg-white border border-zinc-300 rounded-lg p-5 space-y-5 font-mono text-xs">' +
          '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-200 pb-3">' +
            '<div><h3 class="font-bold text-sm uppercase tracking-wider text-zinc-900">B. HỒ SƠ VẬN ĐỘNG VIÊN &amp; KÍCH CỠ TRANG PHỤC</h3>' +
            '<p class="text-xs text-zinc-500 font-sans">Thông tin in trên BIB, chứng nhận AIMS và hồ sơ bảo hiểm tai nạn thể thao</p></div>' +
            (lockedByAuth ? '<span class="text-[10px] bg-emerald-100 text-emerald-800 border border-emerald-300 px-2 py-0.5 rounded font-bold">🔒 ĐÃ KHÓA THEO XÁC THỰC</span>' : '') +
          '</div>' +

          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">' +
            '<div><label class="block font-bold text-zinc-800 uppercase mb-1">Họ và tên vận động viên *</label>' +
              '<input type="text" data-reg-field="runnerName" ' + (lockedByAuth ? 'readonly ' : '') + 'value="' + esc(s.runnerName) + '" placeholder="NGUYỄN HOÀNG LONG" class="w-full p-2.5 border border-zinc-300 rounded uppercase outline-none ' + (lockedByAuth ? 'bg-zinc-100 text-zinc-600' : 'bg-zinc-50 focus:bg-white focus:border-zinc-900') + '" />' + renderErr(errs.runnerName) + '</div>' +
            '<div><label class="block font-bold text-zinc-800 uppercase mb-1">Tên in trên BIB (Tối đa 16 ký tự)</label>' +
              '<input type="text" maxlength="16" data-reg-field="bibCustomName" value="' + esc(s.bibCustomName) + '" placeholder="VD: HOANG LONG" class="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded uppercase focus:bg-white focus:border-zinc-900 outline-none" /></div>' +
            '<div><label class="block font-bold text-zinc-800 uppercase mb-1">Email nhận vé &amp; QR Check-in *</label>' +
              '<input type="email" data-reg-field="email" ' + (lockedByAuth ? 'readonly ' : '') + 'value="' + esc(s.email) + '" placeholder="runner@vnexpress.net" class="w-full p-2.5 border border-zinc-300 rounded outline-none ' + (lockedByAuth ? 'bg-zinc-100 text-zinc-600' : 'bg-zinc-50 focus:bg-white focus:border-zinc-900') + '" />' + renderErr(errs.email) + '</div>' +
            '<div><label class="block font-bold text-zinc-800 uppercase mb-1">Số CCCD / Hộ chiếu *</label>' +
              '<input type="text" data-reg-field="idCardNumber" ' + (lockedByAuth && s.corporateVerifiedData ? 'readonly ' : '') + 'value="' + esc(s.idCardNumber) + '" placeholder="079092008899" class="w-full p-2.5 border border-zinc-300 rounded outline-none ' + (lockedByAuth && s.corporateVerifiedData ? 'bg-zinc-100 text-zinc-600' : 'bg-zinc-50 focus:bg-white focus:border-zinc-900') + '" />' + renderErr(errs.idCardNumber) + '</div>' +
            '<div><label class="block font-bold text-zinc-800 uppercase mb-1">Số điện thoại liên hệ *</label>' +
              '<input type="tel" data-reg-field="phone" ' + (lockedByAuth ? 'readonly ' : '') + 'value="' + esc(s.phone) + '" placeholder="0912 345 678" class="w-full p-2.5 border border-zinc-300 rounded outline-none ' + (lockedByAuth ? 'bg-zinc-100 text-zinc-600' : 'bg-zinc-50 focus:bg-white focus:border-zinc-900') + '" />' + renderErr(errs.phone) + '</div>' +
            '<div><label class="block font-bold text-zinc-800 uppercase mb-1">Giới tính *</label>' +
              '<div class="grid grid-cols-2 gap-2">' +
                '<button type="button" data-reg-action="set-gender" data-gender="M" class="py-2.5 border rounded font-bold cursor-pointer ' + (s.gender === 'M' ? 'bg-zinc-950 text-white border-zinc-950' : 'bg-white border-zinc-300 text-zinc-700 hover:bg-zinc-100') + '">Nam (Male)</button>' +
                '<button type="button" data-reg-action="set-gender" data-gender="F" class="py-2.5 border rounded font-bold cursor-pointer ' + (s.gender === 'F' ? 'bg-zinc-950 text-white border-zinc-950' : 'bg-white border-zinc-300 text-zinc-700 hover:bg-zinc-100') + '">Nữ (Female)</button>' +
              '</div>' + renderErr(errs.gender) + '</div>' +
          '</div>' +

          '<div class="pt-3 border-t border-zinc-200 space-y-4">' +
            (isLongDist
              ? '<div><label class="block font-bold text-zinc-800 uppercase mb-1.5">Kiểu dáng áo thi đấu (Race Shirt) *</label>' +
                  '<div class="grid grid-cols-2 gap-3">' +
                    '<button type="button" data-reg-action="set-shirt-type" data-type="singlet" class="p-3 border rounded text-left cursor-pointer ' + (s.shirtType === 'singlet' ? 'bg-zinc-950 text-white border-zinc-950' : 'bg-zinc-50 border-zinc-300 text-zinc-800 hover:bg-zinc-100') + '"><div class="font-bold">Áo Singlet (Ba lỗ thi đấu)</div><div class="text-[10px] ' + (s.shirtType === 'singlet' ? 'text-zinc-300' : 'text-zinc-500') + '">Chuyên dụng cự ly 21KM &amp; 42KM</div></button>' +
                    '<button type="button" data-reg-action="set-shirt-type" data-type="tshirt" class="p-3 border rounded text-left cursor-pointer ' + (s.shirtType === 'tshirt' ? 'bg-zinc-950 text-white border-zinc-950' : 'bg-zinc-50 border-zinc-300 text-zinc-800 hover:bg-zinc-100') + '"><div class="font-bold">Áo T-Shirt (Có tay)</div><div class="text-[10px] ' + (s.shirtType === 'tshirt' ? 'text-zinc-300' : 'text-zinc-500') + '">Thoải mái, che nắng vai</div></button>' +
                  '</div>' + renderErr(errs.shirtType) + '</div>'
              : '<div class="p-2.5 bg-zinc-50 border border-zinc-200 rounded text-[11px] text-zinc-600">👕 Cự ly <strong>' + esc(s.selectedDistance) + '</strong> sử dụng mẫu áo thi đấu tiêu chuẩn <strong>T-Shirt có tay</strong>.</div>') +

            '<div>' +
              '<div class="flex items-center justify-between mb-1.5">' +
                '<label class="font-bold text-zinc-800 uppercase">Size áo thi đấu *</label>' +
                '<button type="button" data-reg-action="toggle-size-chart" class="text-xs underline hover:text-black text-zinc-700 cursor-pointer flex items-center gap-1">' + icon('shirt', 'w-3.5 h-3.5') + '<span>' + (s.showSizeChart ? 'Đóng bảng size áo' : 'Bảng kích thước áo thi đấu') + '</span></button>' +
              '</div>' +
              renderSizeChart() +
              '<div class="grid grid-cols-7 gap-1.5 sm:gap-2">' +
                sizes.map(function (sz) {
                  return '<button type="button" data-reg-action="set-shirt-size" data-size="' + sz + '" class="py-2.5 sm:py-3 border rounded font-bold transition-all cursor-pointer text-center ' + (s.shirtSize === sz ? 'bg-zinc-950 text-white border-zinc-950 shadow-sm' : 'bg-white border-zinc-300 text-zinc-700 hover:bg-zinc-100') + '">' + sz + '</button>';
                }).join('') +
              '</div>' + renderErr(errs.shirtSize) +
            '</div>' +

            (isLongDist
              ? '<div class="pt-3 border-t border-zinc-200 space-y-2">' +
                  '<div class="flex items-center justify-between">' +
                    '<div><label class="font-bold text-zinc-800 uppercase">Size áo Finisher VĐV mong muốn *</label><span class="text-[11px] text-zinc-500 block">Áo Finisher sản xuất theo size Unisex</span></div>' +
                    '<button type="button" data-reg-action="toggle-finisher-chart" class="text-xs underline hover:text-black text-zinc-700 cursor-pointer flex items-center gap-1">' + icon('shirt', 'w-3.5 h-3.5') + '<span>' + (s.showFinisherSizeChart ? 'Đóng bảng size' : 'Bảng kích thước') + '</span></button>' +
                  '</div>' +
                  renderFinisherSizeChart() +
                  '<div class="grid grid-cols-7 gap-1.5 sm:gap-2">' +
                    sizes.map(function (sz) {
                      return '<button type="button" data-reg-action="set-finisher-size" data-size="' + sz + '" class="py-2.5 sm:py-3 border rounded font-bold transition-all cursor-pointer text-center ' + (s.finisherShirtSize === sz ? 'bg-zinc-950 text-white border-zinc-950 shadow-sm' : 'bg-white border-zinc-300 text-zinc-700 hover:bg-zinc-100') + '">' + sz + '</button>';
                    }).join('') +
                  '</div>' + renderErr(errs.finisherShirtSize) +
                '</div>'
              : '') +
          '</div>' +

          '<div class="pt-3 border-t border-zinc-200">' +
            '<label class="block font-bold text-zinc-800 uppercase mb-1.5">Ngày tháng năm sinh *</label>' +
            '<div class="grid grid-cols-3 gap-2">' +
              '<select data-reg-field="dobDay" class="p-2.5 bg-zinc-50 border border-zinc-300 rounded outline-none cursor-pointer">' + dayOpts + '</select>' +
              '<select data-reg-field="dobMonth" class="p-2.5 bg-zinc-50 border border-zinc-300 rounded outline-none cursor-pointer">' + monthOpts + '</select>' +
              '<select data-reg-field="dobYear" class="p-2.5 bg-zinc-50 border border-zinc-300 rounded outline-none cursor-pointer">' + yearOpts + '</select>' +
            '</div>' +
            (ageGroup ? '<div class="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 bg-zinc-100 border border-zinc-300 rounded text-[11px] font-bold text-zinc-800">Nhóm tuổi xét giải 2026: ' + esc(ageGroup) + '</div>' : '') +
            renderErr(errs.dob) +
          '</div>' +

          '<div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-zinc-200">' +
            '<div><label class="block font-bold text-zinc-800 uppercase mb-1">Quốc tịch</label>' +
              '<select data-reg-field="nationality" class="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded outline-none cursor-pointer">' +
                (VM.data.REG_NATIONALITIES || []).map(function (n) { return '<option value="' + esc(n.value) + '"' + (s.nationality === n.value ? ' selected' : '') + '>' + esc(n.label) + '</option>'; }).join('') +
              '</select></div>' +
            '<div><label class="block font-bold text-zinc-800 uppercase mb-1">Tỉnh thành *</label>' +
              '<select data-reg-field="province" class="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded outline-none cursor-pointer"><option value="">-- Chọn Tỉnh / Thành phố --</option>' +
                (VM.data.REG_PROVINCES || []).map(function (p) { return '<option value="' + esc(p) + '"' + (s.province === p ? ' selected' : '') + '>' + esc(p) + '</option>'; }).join('') +
              '</select>' + renderErr(errs.province) + '</div>' +
            '<div><label class="block font-bold text-zinc-800 uppercase mb-1">Nghề nghiệp</label>' +
              '<select data-reg-field="occupation" class="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded outline-none cursor-pointer"><option value="">-- Chọn Nghề nghiệp --</option>' +
                (VM.data.REG_OCCUPATIONS || []).map(function (o) { return '<option value="' + esc(o) + '"' + (s.occupation === o ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') +
              '</select></div>' +
          '</div>' +

          '<div class="pt-3 border-t border-zinc-200">' +
            '<label class="block font-bold text-zinc-800 uppercase mb-1.5">Nhóm máu</label>' +
            '<div class="flex flex-wrap gap-2">' +
              [['UNKNOWN', 'Không rõ'], ['O', 'O'], ['A', 'A'], ['B', 'B'], ['AB', 'AB']]
                .map(function (bt) {
                  return '<button type="button" data-reg-action="set-blood" data-blood="' + bt[0] + '" class="px-4 py-2 border rounded font-bold cursor-pointer ' + (s.bloodType === bt[0] ? 'bg-zinc-950 text-white border-zinc-950' : 'bg-white border-zinc-300 text-zinc-700 hover:bg-zinc-100') + '">' + bt[1] + '</button>';
                })
                .join('') +
            '</div>' +
          '</div>' +

          '<div class="p-3.5 bg-zinc-50 border border-zinc-200 rounded space-y-2">' +
            '<div class="font-bold text-zinc-800">Bạn có mắc các bệnh lý mãn tính về (Tim mạch, Huyết áp, Hô hấp) không?</div>' +
            '<div class="flex flex-wrap gap-4">' +
              '<label class="flex items-center gap-2 cursor-pointer"><input type="radio" name="reg_chronic" data-reg-action="set-chronic" value="no"' + (s.hasChronicCondition === 'no' ? ' checked' : '') + ' class="accent-zinc-900" /><span>Không</span></label>' +
              '<label class="flex items-center gap-2 cursor-pointer"><input type="radio" name="reg_chronic" data-reg-action="set-chronic" value="yes"' + (s.hasChronicCondition === 'yes' ? ' checked' : '') + ' class="accent-zinc-900" /><span>Có (Ghi chú thêm bên dưới)</span></label>' +
            '</div>' +
            (s.hasChronicCondition === 'yes' ? '<input type="text" data-reg-field="medicalNotes" value="' + esc(s.medicalNotes) + '" placeholder="Mô tả ngắn gọn tiền sử dị ứng / bệnh lý..." class="w-full p-2 bg-white border border-zinc-300 rounded outline-none" />' : '') +
          '</div>' +

          '<div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-zinc-200">' +
            '<div class="space-y-2">' +
              '<label class="block font-bold text-zinc-800 uppercase">Thành tích dự kiến (HH:MM)</label>' +
              '<div class="flex items-center gap-2">' +
                '<input type="text" maxlength="2" data-reg-field="targetHours" value="' + esc(s.targetHours) + '" placeholder="HH" class="w-16 p-2 bg-zinc-50 border border-zinc-300 rounded text-center font-bold outline-none" />' +
                '<span class="font-bold">:</span>' +
                '<input type="text" maxlength="2" data-reg-field="targetMinutes" value="' + esc(s.targetMinutes) + '" placeholder="MM" class="w-16 p-2 bg-zinc-50 border border-zinc-300 rounded text-center font-bold outline-none" />' +
                '<span id="vm-corral-label" class="text-[10px] text-zinc-500">→ ' + esc(R.getCorral()) + '</span>' +
              '</div>' +
              '<div class="flex flex-wrap gap-1.5">' +
                quickPaces.map(function (qp) {
                  return '<button type="button" data-reg-action="set-pace" data-pace="' + qp[0] + '" class="px-2 py-1 border rounded text-[10px] cursor-pointer ' + (s.targetPace === qp[0] ? 'bg-zinc-900 text-white border-zinc-900' : 'bg-white border-zinc-300 hover:bg-zinc-100') + '">' + qp[1] + '</button>';
                }).join('') +
              '</div>' +
            '</div>' +
            '<div class="space-y-2">' +
              '<label class="block font-bold text-zinc-800 uppercase">Khảo sát vận hành BTC</label>' +
              '<div class="flex flex-wrap items-center gap-3 text-[11px]">' +
                '<span class="text-zinc-600">Gửi đồ Race day:</span>' +
                '<label class="flex items-center gap-1 cursor-pointer"><input type="radio" name="reg_luggage" data-reg-action="set-luggage" value="no"' + (s.luggageDrop === 'no' ? ' checked' : '') + ' class="accent-zinc-900" /><span>Không</span></label>' +
                '<label class="flex items-center gap-1 cursor-pointer"><input type="radio" name="reg_luggage" data-reg-action="set-luggage" value="yes"' + (s.luggageDrop === 'yes' ? ' checked' : '') + ' class="accent-zinc-900" /><span>Có</span></label>' +
              '</div>' +
              '<div class="flex flex-wrap gap-1.5">' +
                [['fri_pm', 'Chiều T6'], ['sat_am', 'Sáng T7'], ['sat_pm', 'Chiều T7']].map(function (rk) {
                  return '<button type="button" data-reg-action="set-pickup" data-pickup="' + rk[0] + '" class="px-2.5 py-1 border rounded text-[10px] cursor-pointer ' + (s.racekitPickupTime === rk[0] ? 'bg-zinc-900 text-white border-zinc-900 font-bold' : 'bg-white border-zinc-300 hover:bg-zinc-100') + '">Nhận kit: ' + rk[1] + '</button>';
                }).join('') +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="bg-white border-2 border-zinc-900 rounded-lg p-5 space-y-3 font-mono text-xs">' +
          '<div class="flex items-center justify-between border-b border-zinc-200 pb-2">' +
            '<h4 class="font-bold text-zinc-950 text-sm uppercase">C. THÔNG TIN LIÊN HỆ KHẨN CẤP *</h4>' +
            '<span class="text-[10px] text-zinc-500 uppercase">BẮT BUỘC</span>' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">' +
            '<div><label class="block font-bold text-zinc-800 uppercase mb-1">Họ tên người thân liên hệ khẩn cấp *</label>' +
              '<input type="text" data-reg-field="emergencyName" value="' + esc(s.emergencyName) + '" placeholder="Trần Thu Hà (Vợ)" class="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded outline-none focus:bg-white focus:border-zinc-900" />' + renderErr(errs.emergencyName) + '</div>' +
            '<div><label class="block font-bold text-zinc-800 uppercase mb-1">SĐT người liên hệ khẩn cấp *</label>' +
              '<input type="tel" data-reg-field="emergencyPhone" value="' + esc(s.emergencyPhone) + '" placeholder="0903 889 911" class="w-full p-2.5 bg-zinc-50 border border-zinc-300 rounded outline-none focus:bg-white focus:border-zinc-900" />' + renderErr(errs.emergencyPhone) + '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  R.step2 = {
    render: function () {
      var isKun = R.state.selectedCategory === 'kun';
      return (
        '<div class="space-y-6">' +
          renderBibPreview() +
          (isKun ? renderKunForm() : renderAdultForm()) +
          '<div class="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 bg-white border border-zinc-300 rounded-lg">' +
            '<button type="button" data-reg-action="prev-step" class="w-full sm:w-auto px-4 py-2.5 border border-zinc-300 hover:border-zinc-700 rounded font-mono text-xs uppercase text-zinc-700 cursor-pointer">← Quay lại bước 1</button>' +
            '<div class="flex flex-wrap items-center justify-end gap-3 w-full sm:w-auto">' +
              '<button type="button" data-reg-action="autofill" class="px-2.5 py-2 border border-zinc-300 hover:border-zinc-500 bg-white text-zinc-500 hover:text-black font-mono text-xs rounded transition-colors cursor-pointer flex items-center gap-1">' + icon('zap', 'w-3 h-3') + '<span>Test fill</span></button>' +
              '<button type="button" data-reg-action="next-step" class="px-6 py-2.5 bg-zinc-900 hover:bg-black text-white font-mono font-bold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"><span>Tiếp tục: Chọn tiện ích &amp; phụ kiện</span>' + icon('chevron-right', 'w-4 h-4') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    },
  };
})(window);
