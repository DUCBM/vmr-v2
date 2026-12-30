(function (window) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var icon = VM.icons;
  var R = VM.register;

  var DIST_COLORS = {
    '42KM': '#9F1239',
    '21KM': '#0B192C',
    '10KM': '#0F766E',
    '5KM': '#334155',
    '1KM': '#B45309',
  };

  function renderErr(msg) {
    return msg
      ? '<span class="text-xs font-sans font-medium text-vm-danger-text block mt-1.5">' + esc(msg) + '</span>'
      : '';
  }

  function renderBrandMark(isKun) {
    if (isKun) {
      return '<span class="w-6 h-6 bg-vm-warning text-white font-display font-extrabold text-sm flex items-center justify-center rounded-vm-sm shrink-0">K</span>';
    }
    if (VM.components && typeof VM.components.brandIcon === 'function') {
      return VM.components.brandIcon({ theme: 'light', className: 'h-5 w-auto shrink-0' });
    }
    return '<span class="w-6 h-6 bg-vm-brand text-white font-display font-extrabold text-xs flex items-center justify-center rounded-vm-sm shrink-0">VM</span>';
  }

  function renderBibPreview() {
    var s = R.state;
    var city = R.getCurrentCity();
    var isKun = s.selectedCategory === 'kun';
    var prefix = R.getBibPrefix(s.selectedDistance);
    var distKey = isKun ? '1KM' : s.selectedDistance;
    var accentColor = DIST_COLORS[distKey] || '#0B192C';

    var bibNumberHtml = isKun
      ? 'KUN-889'
      : s.selectedVipBib && s.bibSelectionMode === 'vip'
      ? esc(s.selectedVipBib)
      : s.favoriteBibInput && s.bibSelectionMode === 'favorite'
      ? esc(prefix + s.favoriteBibInput)
      : esc(prefix) + '<span class="text-slate-300">8888</span>';

    var bibName = isKun
      ? s.kunKidBibName.trim() ? s.kunKidBibName.toUpperCase() : 'TÊN BÉ IN TRÊN BIB'
      : s.bibCustomName.trim() ? s.bibCustomName.toUpperCase() : 'TÊN TRÊN BIB';

    var distLabel = isKun ? '1KM KUN' : s.selectedDistance;
    var genderLabel = isKun
      ? s.kunKidGender === 'M' ? 'Nam' : s.kunKidGender === 'F' ? 'Nữ' : '--'
      : s.gender === 'M' ? 'Nam' : s.gender === 'F' ? 'Nữ' : '--';
    var shirtLabel = isKun
      ? s.kunKidShirtSize || '--'
      : s.shirtSize ? (s.shirtType === 'singlet' ? 'Singlet ' : 'T-Shirt ') + s.shirtSize : '--';

    var barcodeSvg =
      '<svg viewBox="0 0 92 18" class="h-4 w-auto text-vm-navy/70" fill="currentColor" aria-hidden="true">' +
        '<rect x="0" y="0" width="3" height="18"/><rect x="5" y="0" width="1.5" height="18"/>' +
        '<rect x="9" y="0" width="4" height="18"/><rect x="16" y="0" width="2" height="18"/>' +
        '<rect x="21" y="0" width="1.5" height="18"/><rect x="25" y="0" width="3.5" height="18"/>' +
        '<rect x="32" y="0" width="2" height="18"/><rect x="37" y="0" width="4" height="18"/>' +
        '<rect x="44" y="0" width="1.5" height="18"/><rect x="48" y="0" width="3" height="18"/>' +
        '<rect x="54" y="0" width="2" height="18"/><rect x="59" y="0" width="1.5" height="18"/>' +
        '<rect x="63" y="0" width="4" height="18"/><rect x="70" y="0" width="2" height="18"/>' +
        '<rect x="75" y="0" width="3.5" height="18"/><rect x="81" y="0" width="1.5" height="18"/>' +
        '<rect x="85" y="0" width="3" height="18"/><rect x="90" y="0" width="2" height="18"/>' +
      '</svg>';

    return (
      '<section class="bg-vm-surface rounded-vm-lg p-6 sm:p-8 space-y-6">' +
        '<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">' +
          '<div>' +
            '<h2 class="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight text-vm-navy">Xem trước số đeo BIB</h2>' +
            '<p class="text-xs sm:text-sm font-sans text-vm-ink-muted mt-1">BIB cập nhật trực tiếp theo tên in, cự ly, giới tính và kích cỡ áo bạn chọn</p>' +
          '</div>' +
          '<span class="text-xs font-sans text-vm-ink-subtle">Chip timing chuẩn AIMS</span>' +
        '</div>' +
        '<div class="max-w-lg mx-auto rounded-vm-lg overflow-hidden bg-vm-surface border border-vm-line-subtle border-t-[3px]" style="border-top-color:' + accentColor + ';">' +
          '<div class="bg-vm-subtle border-b border-vm-line-subtle px-5 py-3 flex items-center justify-between gap-3">' +
            '<div class="flex items-center gap-2.5 min-w-0">' +
              renderBrandMark(isKun) +
              '<span class="font-sans font-bold text-xs sm:text-sm tracking-wide uppercase text-vm-ink truncate">' + (isKun ? 'Kun Marathon ' : 'VnExpress Marathon ') + esc(city.name) + ' ' + city.year + '</span>' +
            '</div>' +
            '<span class="text-xs font-mono vm-tabular text-vm-ink-muted shrink-0">' + esc(city.date) + '</span>' +
          '</div>' +
          '<div class="bg-vm-surface px-6 py-7 text-center space-y-2">' +
            '<div id="vm-bib-preview-number" class="text-5xl sm:text-6xl font-mono vm-tabular font-bold tracking-wider leading-none" style="color:' + accentColor + ';">' + bibNumberHtml + '</div>' +
            '<div id="vm-bib-preview-name" class="font-display font-extrabold text-xl sm:text-2xl uppercase tracking-wide text-vm-navy pt-1">' + esc(bibName) + '</div>' +
            '<div class="pt-2 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs font-sans text-vm-ink-muted">' +
              '<span class="font-semibold text-vm-navy">' + esc(distLabel) + '</span>' +
              '<span aria-hidden="true">·</span>' +
              '<span>Giới tính: <strong class="text-vm-ink font-semibold">' + esc(genderLabel) + '</strong></span>' +
              '<span aria-hidden="true">·</span>' +
              '<span>Áo: <strong class="text-vm-ink font-semibold">' + esc(shirtLabel) + '</strong></span>' +
              (!isKun && (s.selectedDistance === '21KM' || s.selectedDistance === '42KM') && s.finisherShirtSize
                ? '<span aria-hidden="true">·</span><span>Finisher: <strong class="text-vm-brand font-semibold">' + esc(s.finisherShirtSize) + '</strong></span>'
                : '') +
            '</div>' +
          '</div>' +
          '<div class="bg-vm-subtle border-t border-dashed border-vm-line px-5 py-3 flex items-center justify-between gap-3 text-xs font-sans text-vm-ink-muted">' +
            '<span>Khu xuất phát: <strong id="vm-bib-preview-corral" class="text-vm-navy font-semibold">' + esc(R.getCorral()) + '</strong></span>' +
            barcodeSvg +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderKunForm() {
    var s = R.state;
    var errs = s.validationErrors;
    var kidSizes = VM.data.REG_KUN_SHIRT_SIZES || [];
    var inputCls = 'w-full px-3.5 py-2.5 bg-vm-surface border border-vm-line rounded-vm-md text-sm text-vm-ink placeholder:text-vm-ink-subtle focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 outline-none transition-colors';

    return (
      '<div class="space-y-6">' +
        '<section class="bg-vm-surface rounded-vm-lg p-6 sm:p-8 space-y-5">' +
          '<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">' +
            '<div>' +
              '<h3 class="font-display font-extrabold text-2xl uppercase tracking-tight text-vm-navy">Thông tin phụ huynh / người giám hộ</h3>' +
              '<p class="text-xs sm:text-sm font-sans text-vm-ink-muted mt-1">BTC gửi mã QR nhận Racekit của bé qua Email và SĐT phụ huynh</p>' +
            '</div>' +
            '<span class="text-xs font-sans font-semibold text-vm-warning-text">Người giám hộ</span>' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 font-sans">' +
            '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">Họ tên Phụ huynh / Giám hộ *</label>' +
              '<input type="text" data-reg-field="kunParentName" value="' + esc(s.kunParentName) + '" placeholder="TRẦN THU HÀ" class="' + inputCls + ' uppercase" />' + renderErr(errs.kunParentName) + '</div>' +
            '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">Quan hệ với bé</label>' +
              '<select data-reg-field="kunParentRelationship" class="' + inputCls + ' cursor-pointer">' +
                ['Mẹ', 'Bố', 'Ông / Bà', 'Người giám hộ hợp pháp'].map(function (r) { return '<option value="' + esc(r) + '"' + (s.kunParentRelationship === r ? ' selected' : '') + '>' + esc(r) + '</option>'; }).join('') +
              '</select></div>' +
            '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">CCCD / Hộ chiếu Phụ huynh *</label>' +
              '<input type="text" data-reg-field="kunParentIdCard" value="' + esc(s.kunParentIdCard) + '" placeholder="079091008899" class="' + inputCls + ' font-mono vm-tabular" />' + renderErr(errs.kunParentIdCard) + '</div>' +
            '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">Số điện thoại Phụ huynh *</label>' +
              '<input type="tel" data-reg-field="kunParentPhone" value="' + esc(s.kunParentPhone) + '" placeholder="0903 889 911" class="' + inputCls + ' font-mono vm-tabular" />' + renderErr(errs.kunParentPhone) + '</div>' +
            '<div class="sm:col-span-2"><label class="block text-xs font-semibold text-vm-ink mb-1.5">Email nhận mã QR &amp; thông báo *</label>' +
              '<input type="email" data-reg-field="kunParentEmail" value="' + esc(s.kunParentEmail) + '" placeholder="phuhuynh@email.com" class="' + inputCls + '" />' + renderErr(errs.kunParentEmail) + '</div>' +
          '</div>' +
        '</section>' +
        '<section class="bg-vm-surface rounded-vm-lg p-6 sm:p-8 space-y-5 border-t-[3px]" style="border-top-color:#B45309;">' +
          '<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">' +
            '<h3 class="font-display font-extrabold text-2xl uppercase tracking-tight text-vm-navy flex items-center gap-2">' + icon('baby', 'w-5 h-5 text-vm-warning') + '<span>Thông tin vận động viên nhí (6 - 10 tuổi)</span></h3>' +
            '<span class="text-xs font-sans font-semibold text-vm-success-text">Miễn phí 100%</span>' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans">' +
            '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">Họ và tên VĐV Nhí *</label>' +
              '<input type="text" data-reg-field="kunKidName" value="' + esc(s.kunKidName) + '" placeholder="NGUYỄN GIA BẢO" class="' + inputCls + ' uppercase" />' + renderErr(errs.kunKidName) + '</div>' +
            '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">Giới tính của bé *</label>' +
              '<div class="grid grid-cols-2 gap-2.5">' +
                '<button type="button" data-reg-action="set-kun-gender" data-gender="M" class="py-2.5 rounded-vm-md text-sm font-semibold cursor-pointer transition-colors vm-focus ' + (s.kunKidGender === 'M' ? 'bg-vm-warning text-white' : 'bg-vm-subtle text-vm-navy hover:bg-vm-muted') + '">Bé trai (Nam)</button>' +
                '<button type="button" data-reg-action="set-kun-gender" data-gender="F" class="py-2.5 rounded-vm-md text-sm font-semibold cursor-pointer transition-colors vm-focus ' + (s.kunKidGender === 'F' ? 'bg-vm-warning text-white' : 'bg-vm-subtle text-vm-navy hover:bg-vm-muted') + '">Bé gái (Nữ)</button>' +
              '</div></div>' +
            '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">Ngày sinh của bé *</label>' +
              '<input type="date" data-reg-field="kunKidDob" value="' + esc(s.kunKidDob) + '" min="2016-01-01" max="2020-12-31" class="' + inputCls + ' font-mono vm-tabular" />' + renderErr(errs.kunKidDob) + '</div>' +
            '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">Tên in trên BIB của bé (tối đa 10 ký tự)</label>' +
              '<input type="text" maxlength="10" data-reg-field="kunKidBibName" value="' + esc(s.kunKidBibName) + '" placeholder="VD: GIA BAO" class="' + inputCls + ' uppercase" />' +
              '<span class="text-[11px] text-vm-ink-subtle mt-1 block">In nổi bật trên số BIB kỷ niệm của bé</span></div>' +
            '<div class="sm:col-span-2"><label class="block text-xs font-semibold text-vm-ink mb-2">Kích cỡ áo chạy bộ Lof Kun Kids *</label>' +
              '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">' +
                kidSizes
                  .map(function (sz) {
                    var active = s.kunKidShirtSize === sz.size;
                    return '<button type="button" data-reg-action="set-kun-shirt" data-size="' + esc(sz.size) + '" class="p-3.5 rounded-vm-md text-left transition-colors cursor-pointer vm-focus ' + (active ? 'bg-vm-warning text-white' : 'bg-vm-subtle text-vm-ink hover:bg-vm-muted') + '"><div class="font-display font-bold text-lg leading-tight">' + esc(sz.size) + '</div><div class="text-xs mt-0.5 ' + (active ? 'text-amber-100' : 'text-vm-ink-muted') + '">' + esc(sz.desc) + '</div></button>';
                  })
                  .join('') +
              '</div></div>' +
          '</div>' +
        '</section>' +
      '</div>'
    );
  }

  function renderSizeChart() {
    if (!R.state.showSizeChart) return '';
    var c = VM.data.REG_SHIRT_SIZE_CHART;
    return (
      '<div class="p-4 mb-3 bg-vm-subtle rounded-vm-md text-xs font-sans space-y-2.5">' +
        '<div class="font-semibold text-vm-navy flex items-center justify-between"><span>Bảng kích thước áo thi đấu (Nam &amp; Nữ)</span><span class="text-vm-ink-subtle font-normal">Đơn vị: cm</span></div>' +
        '<div class="overflow-x-auto rounded-vm-sm"><table class="w-full text-center border-collapse text-xs font-mono vm-tabular">' +
          '<thead><tr class="bg-vm-muted/70 text-vm-ink border-b border-vm-line-subtle font-sans"><th class="p-2 text-left font-semibold" colspan="2">Phân loại</th>' +
            c.sizes.map(function (sz) { return '<th class="p-2 font-semibold">' + sz + '</th>'; }).join('') +
          '</tr></thead>' +
          '<tbody class="text-vm-ink-secondary">' +
            '<tr class="bg-vm-surface"><td class="p-2 font-sans font-semibold text-vm-navy text-left" rowspan="2">Nam</td><td class="p-2 font-sans text-left text-vm-ink-muted">Rộng ngực</td>' + c.men.width.map(function (v) { return '<td class="p-2">' + v + '</td>'; }).join('') + '</tr>' +
            '<tr class="bg-vm-surface"><td class="p-2 font-sans text-left text-vm-ink-muted">Dài áo</td>' + c.men.length.map(function (v) { return '<td class="p-2">' + v + '</td>'; }).join('') + '</tr>' +
            '<tr class="bg-vm-muted/60"><td class="p-2 font-sans font-semibold text-vm-navy text-left" rowspan="2">Nữ</td><td class="p-2 font-sans text-left text-vm-ink-muted">Rộng ngực</td>' + c.women.width.map(function (v) { return '<td class="p-2">' + v + '</td>'; }).join('') + '</tr>' +
            '<tr class="bg-vm-muted/60"><td class="p-2 font-sans text-left text-vm-ink-muted">Dài áo</td>' + c.women.length.map(function (v) { return '<td class="p-2">' + v + '</td>'; }).join('') + '</tr>' +
          '</tbody>' +
        '</table></div>' +
      '</div>'
    );
  }

  function renderFinisherSizeChart() {
    if (!R.state.showFinisherSizeChart) return '';
    var c = VM.data.REG_FINISHER_SIZE_CHART;
    return (
      '<div class="p-4 mb-3 bg-vm-subtle rounded-vm-md text-xs font-sans space-y-2.5">' +
        '<div class="font-semibold text-vm-navy flex items-center justify-between"><span>Bảng kích thước áo Finisher (Unisex)</span><span class="text-vm-ink-subtle font-normal">Đơn vị: cm</span></div>' +
        '<div class="overflow-x-auto rounded-vm-sm"><table class="w-full text-center border-collapse text-xs font-mono vm-tabular">' +
          '<thead><tr class="bg-vm-muted/70 text-vm-ink border-b border-vm-line-subtle font-sans"><th class="p-2 text-left font-semibold">Thông số</th>' +
            c.sizes.map(function (sz) { return '<th class="p-2 font-semibold">' + sz + '</th>'; }).join('') +
          '</tr></thead>' +
          '<tbody class="text-vm-ink-secondary">' +
            '<tr class="bg-vm-surface"><td class="p-2 font-sans font-semibold text-vm-navy text-left">Dài áo</td>' + c.length.map(function (v) { return '<td class="p-2">' + v + '</td>'; }).join('') + '</tr>' +
            '<tr class="bg-vm-muted/60"><td class="p-2 font-sans font-semibold text-vm-navy text-left">Vòng ngực</td>' + c.chest.map(function (v) { return '<td class="p-2">' + v + '</td>'; }).join('') + '</tr>' +
            '<tr class="bg-vm-surface"><td class="p-2 font-sans font-semibold text-vm-navy text-left">Dài tay</td>' + c.sleeve.map(function (v) { return '<td class="p-2">' + v + '</td>'; }).join('') + '</tr>' +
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
    var baseInput = 'w-full px-3.5 py-2.5 border border-vm-line rounded-vm-md text-sm text-vm-ink placeholder:text-vm-ink-subtle outline-none transition-colors';
    var editableInput = baseInput + ' bg-vm-surface focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20';
    var lockedInput = baseInput + ' bg-vm-subtle text-vm-ink-muted cursor-not-allowed';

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
        '<section class="bg-vm-surface rounded-vm-lg p-6 sm:p-8 space-y-8 font-sans">' +
          '<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">' +
            '<div>' +
              '<h3 class="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight text-vm-navy">Hồ sơ vận động viên &amp; trang phục</h3>' +
              '<p class="text-xs sm:text-sm text-vm-ink-muted mt-1">Thông tin in trên BIB, chứng nhận AIMS và hồ sơ bảo hiểm tai nạn thể thao</p>' +
            '</div>' +
            (lockedByAuth
              ? '<span class="inline-flex items-center gap-1.5 text-xs font-semibold bg-vm-success-bg text-vm-success-text px-2.5 py-1 rounded-vm-sm">' + icon('lock', 'w-3.5 h-3.5') + '<span>Đã khóa theo xác thực</span></span>'
              : '') +
          '</div>' +

          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-5">' +
            '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">Họ và tên vận động viên *</label>' +
              '<input type="text" data-reg-field="runnerName" ' + (lockedByAuth ? 'readonly ' : '') + 'value="' + esc(s.runnerName) + '" placeholder="NGUYỄN HOÀNG LONG" class="' + (lockedByAuth ? lockedInput : editableInput) + ' uppercase" />' + renderErr(errs.runnerName) + '</div>' +
            '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">Tên in trên BIB (tối đa 16 ký tự)</label>' +
              '<input type="text" maxlength="16" data-reg-field="bibCustomName" value="' + esc(s.bibCustomName) + '" placeholder="VD: HOANG LONG" class="' + editableInput + ' uppercase" /></div>' +
            '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">Email nhận vé &amp; QR check-in *</label>' +
              '<input type="email" data-reg-field="email" ' + (lockedByAuth ? 'readonly ' : '') + 'value="' + esc(s.email) + '" placeholder="runner@vnexpress.net" class="' + (lockedByAuth ? lockedInput : editableInput) + '" />' + renderErr(errs.email) + '</div>' +
            '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">Số CCCD / Hộ chiếu *</label>' +
              '<input type="text" data-reg-field="idCardNumber" ' + (lockedByAuth && s.corporateVerifiedData ? 'readonly ' : '') + 'value="' + esc(s.idCardNumber) + '" placeholder="079092008899" class="' + (lockedByAuth && s.corporateVerifiedData ? lockedInput : editableInput) + ' font-mono vm-tabular" />' + renderErr(errs.idCardNumber) + '</div>' +
            '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">Số điện thoại liên hệ *</label>' +
              '<input type="tel" data-reg-field="phone" ' + (lockedByAuth ? 'readonly ' : '') + 'value="' + esc(s.phone) + '" placeholder="0912 345 678" class="' + (lockedByAuth ? lockedInput : editableInput) + ' font-mono vm-tabular" />' + renderErr(errs.phone) + '</div>' +
            '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">Giới tính *</label>' +
              '<div class="grid grid-cols-2 gap-2.5">' +
                '<button type="button" data-reg-action="set-gender" data-gender="M" class="py-2.5 rounded-vm-md text-sm font-semibold cursor-pointer transition-colors vm-focus border ' + (s.gender === 'M' ? 'bg-vm-brand-soft/50 border-vm-brand-border text-vm-brand' : 'bg-vm-surface border-vm-line-subtle text-vm-ink-secondary hover:bg-vm-subtle') + '">Nam</button>' +
                '<button type="button" data-reg-action="set-gender" data-gender="F" class="py-2.5 rounded-vm-md text-sm font-semibold cursor-pointer transition-colors vm-focus border ' + (s.gender === 'F' ? 'bg-vm-brand-soft/50 border-vm-brand-border text-vm-brand' : 'bg-vm-surface border-vm-line-subtle text-vm-ink-secondary hover:bg-vm-subtle') + '">Nữ</button>' +
              '</div>' + renderErr(errs.gender) + '</div>' +
          '</div>' +

          '<div class="space-y-6">' +
            (isLongDist
              ? '<div><label class="block text-xs font-semibold text-vm-ink mb-2">Kiểu dáng áo thi đấu (Race Shirt) *</label>' +
                  '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
                    '<button type="button" data-reg-action="set-shirt-type" data-type="singlet" class="p-4 rounded-vm-md text-left cursor-pointer transition-colors vm-focus border ' + (s.shirtType === 'singlet' ? 'bg-vm-brand-soft/45 border-vm-brand-border text-vm-ink' : 'bg-vm-surface border-vm-line-subtle text-vm-ink hover:bg-vm-subtle') + '"><div class="font-semibold text-sm ' + (s.shirtType === 'singlet' ? 'text-vm-brand' : '') + '">Áo Singlet (ba lỗ thi đấu)</div><div class="text-xs mt-0.5 text-vm-ink-muted">Chuyên dụng cự ly 21KM &amp; 42KM</div></button>' +
                    '<button type="button" data-reg-action="set-shirt-type" data-type="tshirt" class="p-4 rounded-vm-md text-left cursor-pointer transition-colors vm-focus border ' + (s.shirtType === 'tshirt' ? 'bg-vm-brand-soft/45 border-vm-brand-border text-vm-ink' : 'bg-vm-surface border-vm-line-subtle text-vm-ink hover:bg-vm-subtle') + '"><div class="font-semibold text-sm ' + (s.shirtType === 'tshirt' ? 'text-vm-brand' : '') + '">Áo T-Shirt (có tay)</div><div class="text-xs mt-0.5 text-vm-ink-muted">Thoải mái, che nắng vai</div></button>' +
                  '</div>' + renderErr(errs.shirtType) + '</div>'
              : '<div class="p-3.5 bg-vm-subtle rounded-vm-md text-xs text-vm-ink-secondary flex items-center gap-2">' + icon('shirt', 'w-4 h-4 text-vm-navy shrink-0') + '<span>Cự ly <strong class="text-vm-navy">' + esc(s.selectedDistance) + '</strong> sử dụng mẫu áo thi đấu tiêu chuẩn <strong class="text-vm-navy">T-Shirt có tay</strong>.</span></div>') +

            '<div>' +
              '<div class="flex flex-wrap items-center justify-between gap-2 mb-2">' +
                '<label class="text-xs font-semibold text-vm-ink">Size áo thi đấu *</label>' +
                '<button type="button" data-reg-action="toggle-size-chart" class="text-xs font-semibold text-vm-brand hover:underline cursor-pointer inline-flex items-center gap-1.5">' + icon('shirt', 'w-3.5 h-3.5') + '<span>' + (s.showSizeChart ? 'Đóng bảng kích thước' : 'Xem bảng kích thước') + '</span></button>' +
              '</div>' +
              renderSizeChart() +
              '<div class="grid grid-cols-4 sm:grid-cols-7 gap-2">' +
                sizes.map(function (sz) {
                  return '<button type="button" data-reg-action="set-shirt-size" data-size="' + sz + '" class="py-3 rounded-vm-md text-sm font-mono font-bold transition-colors cursor-pointer text-center vm-focus ' + (s.shirtSize === sz ? 'bg-vm-brand text-white' : 'bg-vm-subtle text-vm-navy hover:bg-vm-muted') + '">' + sz + '</button>';
                }).join('') +
              '</div>' + renderErr(errs.shirtSize) +
            '</div>' +

            (isLongDist
              ? '<div class="space-y-2">' +
                  '<div class="flex flex-wrap items-center justify-between gap-2">' +
                    '<div><label class="text-xs font-semibold text-vm-ink">Size áo Finisher mong muốn *</label><span class="text-xs text-vm-ink-subtle block mt-0.5">Áo Finisher sản xuất theo phom Unisex</span></div>' +
                    '<button type="button" data-reg-action="toggle-finisher-chart" class="text-xs font-semibold text-vm-brand hover:underline cursor-pointer inline-flex items-center gap-1.5">' + icon('shirt', 'w-3.5 h-3.5') + '<span>' + (s.showFinisherSizeChart ? 'Đóng bảng kích thước' : 'Xem bảng kích thước') + '</span></button>' +
                  '</div>' +
                  renderFinisherSizeChart() +
                  '<div class="grid grid-cols-4 sm:grid-cols-7 gap-2">' +
                    sizes.map(function (sz) {
                      return '<button type="button" data-reg-action="set-finisher-size" data-size="' + sz + '" class="py-3 rounded-vm-md text-sm font-mono font-bold transition-colors cursor-pointer text-center vm-focus ' + (s.finisherShirtSize === sz ? 'bg-vm-brand text-white' : 'bg-vm-subtle text-vm-navy hover:bg-vm-muted') + '">' + sz + '</button>';
                    }).join('') +
                  '</div>' + renderErr(errs.finisherShirtSize) +
                '</div>'
              : '') +
          '</div>' +

          '<div class="space-y-5">' +
            '<div>' +
              '<label class="block text-xs font-semibold text-vm-ink mb-1.5">Ngày tháng năm sinh *</label>' +
              '<div class="grid grid-cols-3 gap-3">' +
                '<select data-reg-field="dobDay" class="' + editableInput + ' cursor-pointer">' + dayOpts + '</select>' +
                '<select data-reg-field="dobMonth" class="' + editableInput + ' cursor-pointer">' + monthOpts + '</select>' +
                '<select data-reg-field="dobYear" class="' + editableInput + ' cursor-pointer">' + yearOpts + '</select>' +
              '</div>' +
              (ageGroup ? '<div class="mt-2.5 text-xs font-medium text-vm-navy">Nhóm tuổi xét giải ' + R.state.editionYear + ': <strong class="font-semibold text-vm-brand">' + esc(ageGroup) + '</strong></div>' : '') +
              renderErr(errs.dob) +
            '</div>' +

            '<div class="grid grid-cols-1 sm:grid-cols-3 gap-4">' +
              '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">Quốc tịch</label>' +
                '<select data-reg-field="nationality" class="' + editableInput + ' cursor-pointer">' +
                  (VM.data.REG_NATIONALITIES || []).map(function (n) { return '<option value="' + esc(n.value) + '"' + (s.nationality === n.value ? ' selected' : '') + '>' + esc(n.label) + '</option>'; }).join('') +
                '</select></div>' +
              '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">Tỉnh / Thành phố *</label>' +
                '<select data-reg-field="province" class="' + editableInput + ' cursor-pointer"><option value="">-- Chọn Tỉnh / Thành phố --</option>' +
                  (VM.data.REG_PROVINCES || []).map(function (p) { return '<option value="' + esc(p) + '"' + (s.province === p ? ' selected' : '') + '>' + esc(p) + '</option>'; }).join('') +
                '</select>' + renderErr(errs.province) + '</div>' +
              '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">Nghề nghiệp</label>' +
                '<select data-reg-field="occupation" class="' + editableInput + ' cursor-pointer"><option value="">-- Chọn nghề nghiệp --</option>' +
                  (VM.data.REG_OCCUPATIONS || []).map(function (o) { return '<option value="' + esc(o) + '"' + (s.occupation === o ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') +
                '</select></div>' +
            '</div>' +
          '</div>' +

          '<div class="space-y-4">' +
            '<div>' +
              '<label class="block text-xs font-semibold text-vm-ink mb-2">Nhóm máu</label>' +
              '<div class="flex flex-wrap gap-2">' +
                [['UNKNOWN', 'Không rõ'], ['O', 'O'], ['A', 'A'], ['B', 'B'], ['AB', 'AB']]
                  .map(function (bt) {
                    return '<button type="button" data-reg-action="set-blood" data-blood="' + bt[0] + '" class="px-5 py-2 rounded-vm-md text-xs sm:text-sm font-semibold cursor-pointer transition-colors vm-focus border ' + (s.bloodType === bt[0] ? 'bg-vm-brand-soft/50 border-vm-brand-border text-vm-brand' : 'bg-vm-surface border-vm-line-subtle text-vm-ink-secondary hover:bg-vm-subtle') + '">' + bt[1] + '</button>';
                  })
                  .join('') +
              '</div>' +
            '</div>' +

            '<div class="p-5 bg-vm-subtle rounded-vm-md space-y-3">' +
              '<div class="text-xs sm:text-sm font-semibold text-vm-navy">Bạn có mắc các bệnh lý mãn tính (Tim mạch, Huyết áp, Hô hấp) không?</div>' +
              '<div class="flex flex-wrap gap-6 text-xs sm:text-sm">' +
                '<label class="flex items-center gap-2 cursor-pointer text-vm-ink-secondary"><input type="radio" name="reg_chronic" data-reg-action="set-chronic" value="no"' + (s.hasChronicCondition === 'no' ? ' checked' : '') + ' class="w-4 h-4 accent-vm-brand cursor-pointer" /><span>Không</span></label>' +
                '<label class="flex items-center gap-2 cursor-pointer text-vm-ink-secondary"><input type="radio" name="reg_chronic" data-reg-action="set-chronic" value="yes"' + (s.hasChronicCondition === 'yes' ? ' checked' : '') + ' class="w-4 h-4 accent-vm-brand cursor-pointer" /><span>Có (ghi chú thêm bên dưới)</span></label>' +
              '</div>' +
              (s.hasChronicCondition === 'yes'
                ? '<input type="text" data-reg-field="medicalNotes" value="' + esc(s.medicalNotes) + '" placeholder="Mô tả ngắn gọn tiền sử dị ứng hoặc bệnh lý..." class="' + editableInput + '" />'
                : '') +
            '</div>' +
          '</div>' +

          '<div class="grid grid-cols-1 md:grid-cols-2 gap-6 bg-vm-subtle p-5 sm:p-6 rounded-vm-md">' +
            '<div class="space-y-3">' +
              '<label class="block text-xs font-semibold text-vm-navy">Thành tích dự kiến (HH:MM)</label>' +
              '<div class="flex flex-wrap items-center gap-2.5">' +
                '<input type="text" maxlength="2" data-reg-field="targetHours" value="' + esc(s.targetHours) + '" placeholder="HH" class="w-16 px-2 py-2.5 bg-vm-surface border border-vm-line rounded-vm-md text-center font-mono vm-tabular text-sm font-bold focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 outline-none" />' +
                '<span class="font-bold text-vm-ink-subtle">:</span>' +
                '<input type="text" maxlength="2" data-reg-field="targetMinutes" value="' + esc(s.targetMinutes) + '" placeholder="MM" class="w-16 px-2 py-2.5 bg-vm-surface border border-vm-line rounded-vm-md text-center font-mono vm-tabular text-sm font-bold focus:border-vm-brand focus:ring-2 focus:ring-rose-500/20 outline-none" />' +
                '<span id="vm-corral-label" class="text-xs font-medium text-vm-brand">→ ' + esc(R.getCorral()) + '</span>' +
              '</div>' +
              '<div class="flex flex-wrap gap-1.5">' +
                quickPaces.map(function (qp) {
                  return '<button type="button" data-reg-action="set-pace" data-pace="' + qp[0] + '" class="px-3 py-1.5 rounded-vm-md text-xs font-medium cursor-pointer transition-colors vm-focus border ' + (s.targetPace === qp[0] ? 'bg-vm-brand-soft/50 border-vm-brand-border text-vm-brand font-semibold' : 'bg-vm-surface border-vm-line-subtle text-vm-ink-secondary hover:bg-vm-muted/60') + '">' + qp[1] + '</button>';
                }).join('') +
              '</div>' +
            '</div>' +
            '<div class="space-y-3">' +
              '<label class="block text-xs font-semibold text-vm-navy">Khảo sát vận hành BTC</label>' +
              '<div class="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-vm-ink-secondary">' +
                '<span>Gửi đồ ngày thi đấu:</span>' +
                '<label class="flex items-center gap-1.5 cursor-pointer"><input type="radio" name="reg_luggage" data-reg-action="set-luggage" value="no"' + (s.luggageDrop === 'no' ? ' checked' : '') + ' class="w-4 h-4 accent-vm-brand cursor-pointer" /><span>Không</span></label>' +
                '<label class="flex items-center gap-1.5 cursor-pointer"><input type="radio" name="reg_luggage" data-reg-action="set-luggage" value="yes"' + (s.luggageDrop === 'yes' ? ' checked' : '') + ' class="w-4 h-4 accent-vm-brand cursor-pointer" /><span>Có</span></label>' +
              '</div>' +
              '<div class="flex flex-wrap gap-2">' +
                [['fri_pm', 'Chiều T6'], ['sat_am', 'Sáng T7'], ['sat_pm', 'Chiều T7']].map(function (rk) {
                  return '<button type="button" data-reg-action="set-pickup" data-pickup="' + rk[0] + '" class="px-3 py-1.5 rounded-vm-md text-xs font-medium cursor-pointer transition-colors vm-focus border ' + (s.racekitPickupTime === rk[0] ? 'bg-vm-brand-soft/50 border-vm-brand-border text-vm-brand font-semibold' : 'bg-vm-surface border-vm-line-subtle text-vm-ink-secondary hover:bg-vm-muted/60') + '">Nhận kit: ' + rk[1] + '</button>';
                }).join('') +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section class="bg-vm-surface rounded-vm-lg p-6 sm:p-8 space-y-5 border-t-[3px] font-sans" style="border-top-color:#9F1239;">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<h4 class="font-display font-extrabold text-2xl uppercase tracking-tight text-vm-navy">Thông tin liên hệ khẩn cấp</h4>' +
            '<span class="text-xs font-semibold text-vm-brand">Bắt buộc</span>' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-5">' +
            '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">Họ tên người thân liên hệ khẩn cấp *</label>' +
              '<input type="text" data-reg-field="emergencyName" value="' + esc(s.emergencyName) + '" placeholder="Trần Thu Hà (Vợ)" class="' + editableInput + '" />' + renderErr(errs.emergencyName) + '</div>' +
            '<div><label class="block text-xs font-semibold text-vm-ink mb-1.5">SĐT người liên hệ khẩn cấp *</label>' +
              '<input type="tel" data-reg-field="emergencyPhone" value="' + esc(s.emergencyPhone) + '" placeholder="0903 889 911" class="' + editableInput + ' font-mono vm-tabular" />' + renderErr(errs.emergencyPhone) + '</div>' +
          '</div>' +
        '</section>' +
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
          '<div class="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 sm:p-6 bg-vm-surface rounded-vm-lg">' +
            '<button type="button" data-reg-action="prev-step" class="w-full sm:w-auto px-5 py-2.5 bg-vm-muted hover:bg-vm-navy hover:text-white text-vm-navy rounded-vm-md font-sans font-semibold text-xs sm:text-sm cursor-pointer transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap vm-focus">' +
              icon('arrow-left', 'w-4 h-4') + '<span>Quay lại bước 1</span>' +
            '</button>' +
            '<div class="flex flex-wrap items-center justify-end gap-3 w-full sm:w-auto">' +
              '<button type="button" data-reg-action="autofill" class="px-3.5 py-2.5 bg-vm-subtle hover:bg-vm-muted text-vm-ink-secondary font-sans font-medium text-xs rounded-vm-md transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap vm-focus">' +
                icon('zap', 'w-3.5 h-3.5 text-vm-warning') + '<span>Điền mẫu</span>' +
              '</button>' +
              '<button type="button" data-reg-action="next-step" class="px-6 py-2.5 bg-vm-brand hover:bg-vm-brand-hover active:bg-vm-brand-active text-white font-sans font-semibold text-sm rounded-vm-md transition-colors cursor-pointer inline-flex items-center gap-2 whitespace-nowrap vm-focus">' +
                '<span>Tiếp tục: Tiện ích &amp; phụ kiện</span>' + icon('chevron-right', 'w-4 h-4') +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    },
  };
})(window);
