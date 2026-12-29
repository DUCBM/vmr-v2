(function (window) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;

  var SIZE_CLASSES = {
    xs: 'h-9 px-2 text-[9px]',
    sm: 'h-11 px-2.5 text-[10px]',
    md: 'h-16 sm:h-[70px] px-3.5 text-[11px]',
    lg: 'h-20 sm:h-24 px-5 text-xs',
  };

  var INNER_SCALE_CLASSES = {
    xs: 'scale-[0.88]',
    sm: 'scale-[0.95]',
    md: 'scale-[1.18]',
    lg: 'scale-[1.38]',
  };

  // Official VnExpress Marathon hexagon icon SVG
  var VM_ICON_PATH =
    'M39.3024 0H13.1008L0 23L13.1008 46H39.3024L52.4017 23L39.3024 0ZM10.1942 35.7938L5.82872 28.1232L11.6418 17.917L16.0059 25.5818L10.1942 35.7938ZM13.1079 15.3468L17.4776 7.67769L26.2016 23.0058L34.9298 7.67769L39.2953 15.341L26.2016 38.341L13.1079 15.3468ZM36.3958 25.5861L40.7599 17.9213L46.573 28.1276L42.2089 35.7923L36.3958 25.5861Z';

  VM.components.brandIcon = function (opts) {
    opts = opts || {};
    var theme = opts.theme === 'light' ? 'light' : 'dark';
    var fill = opts.color || (theme === 'dark' ? '#E11D48' : '#9F1239');
    var cls = opts.className || 'h-6 w-auto shrink-0';
    return (
      '<svg viewBox="0 0 53 46" class="' + cls + '" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="VnExpress Marathon">' +
        '<path d="' + VM_ICON_PATH + '" fill="' + fill + '"/>' +
      '</svg>'
    );
  };

  // Official VnExpress Marathon full brand logo SVG (dark/light theme adaptive, no external CDN)
  VM.components.brandLogo = function (opts) {
    opts = opts || {};
    var theme = opts.theme === 'light' ? 'light' : 'dark';
    var compact = !!opts.compact;
    var cityText = opts.cityText ? String(opts.cityText) : '';
    var showSubtitle = opts.showSubtitle !== false && !compact;

    var iconFill = theme === 'dark' ? '#E11D48' : '#9F1239';
    var wordFill = theme === 'dark' ? '#FFFFFF' : '#9F1239';
    var dividerCls = theme === 'dark' ? 'bg-vm-navy-border' : 'bg-vm-line';
    var subCls = theme === 'dark' ? 'text-slate-400' : 'text-vm-ink-subtle';
    var cityCls = theme === 'dark' ? 'text-slate-200' : 'text-vm-navy';
    var svgSize = compact ? 'h-7 w-auto' : 'h-9 sm:h-10 w-auto';

    var fullSvg =
      '<svg viewBox="0 0 160 46" class="' + svgSize + ' shrink-0 block" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="VnExpress Marathon">' +
        '<path d="M54.4977 2.83089H58.0087L61.8452 15.7724L65.7762 2.83089H69.1702L63.7987 19.1078H59.7761L54.4977 2.83089Z" fill="' + wordFill + '"/>' +
        '<path d="M75.228 9.77881C73.7645 9.77881 72.9147 10.7188 72.9147 12.4579V19.1077H69.869V7.28635H72.8203L72.8432 9.21338C73.4812 7.87457 74.7316 7.07698 76.3839 7.07698C78.8616 7.07698 80.3494 8.76901 80.3494 11.3298V19.1077H77.3037V12.1046C77.3037 10.7188 76.6428 9.77881 75.228 9.77881Z" fill="' + wordFill + '"/>' +
        '<path d="M83.1441 2.83089H94.0217L93.2778 5.71644H86.2576V9.31156H92.3691L91.6492 12.1785H86.2576V16.2223H93.5567L94.3231 19.1078H83.1441V2.83089Z" fill="' + wordFill + '"/>' +
        '<path d="M94.3231 19.1078L98.3693 12.9365L94.6454 7.07698H98.0987L100.331 10.9519L102.656 7.07698H105.971L102.195 12.8887L106.201 19.1077H102.748L100.217 14.8747L97.6438 19.1077L94.3231 19.1078Z" fill="' + wordFill + '"/>' +
        '<path d="M114.297 7.07698C117.467 7.07698 119.476 9.69131 119.476 13.1076C119.476 16.5002 117.474 19.1146 114.259 19.1146C112.574 19.1146 111.246 18.289 110.505 17.0048V22.6462H107.598V7.32854H110.408L110.431 9.32438C111.173 7.97066 112.522 7.07698 114.297 7.07698ZM116.546 13.1076C116.546 11.2049 115.49 9.62182 113.511 9.62182C111.532 9.62182 110.498 11.2063 110.498 13.1076C110.498 15.0089 111.532 16.5697 113.511 16.5697C115.49 16.5697 116.546 15.0103 116.546 13.1076Z" fill="' + wordFill + '"/>' +
        '<path d="M126.67 10.2791C125.33 10.2791 124.406 11.0325 124.406 13.2458V19.1077H121.572V7.26391H124.253L124.274 9.83245C124.758 8.27849 125.658 7.07698 127.24 7.07698C127.746 7.07698 128.251 7.26534 128.559 7.61922L128.026 10.6558C127.611 10.4087 127.145 10.279 126.67 10.2791Z" fill="' + wordFill + '"/>' +
        '<path d="M136.174 19.1077C131.563 19.1077 129.258 16.5602 129.258 13.0586C129.258 9.85204 131.4 7.07698 135.196 7.07698C138.503 7.07698 140.436 9.71556 140.436 12.7856C140.442 13.2345 140.41 13.683 140.343 14.127H132.379C132.751 15.7427 134.072 16.6291 136.5 16.6291C137.805 16.6291 139.132 16.2431 139.901 15.6972V18.2668C139.069 18.8127 137.432 19.1077 136.174 19.1077ZM135.08 9.53359C133.566 9.53359 132.587 10.511 132.332 12.0798H137.501C137.315 10.5289 136.43 9.53359 135.08 9.53359Z" fill="' + wordFill + '"/>' +
        '<path d="M149.264 10.3976C148.446 9.84774 147.481 9.55483 146.494 9.55674C145.306 9.55674 144.735 9.92064 144.735 10.534C144.735 10.9889 144.94 11.2163 145.809 11.5568L147.637 12.2846C149.299 12.9449 150.218 13.7637 150.218 15.4233C150.218 17.7197 148.418 19.1077 145.626 19.1077C144.346 19.1077 142.816 18.7893 142.085 18.107V15.4687C143.112 16.2392 144.363 16.6545 145.649 16.6514C146.768 16.6514 147.34 16.2875 147.34 15.6286C147.34 15.1283 147.043 14.9394 146.174 14.6045L144.301 13.8767C142.794 13.2853 141.834 12.4445 141.834 10.6939C141.834 8.55601 143.634 7.07698 146.723 7.07698C147.911 7.07698 149.145 7.37334 149.898 7.91919L149.264 10.3976Z" fill="' + wordFill + '"/>' +
        '<path d="M159.046 10.3976C158.228 9.8475 157.263 9.55457 156.277 9.55674C155.089 9.55674 154.518 9.92064 154.518 10.534C154.518 10.9889 154.723 11.2163 155.591 11.5568L157.419 12.2846C159.081 12.9449 160 13.7637 160 15.4233C160 17.7197 158.2 19.1077 155.408 19.1077C154.129 19.1077 152.599 18.7893 151.868 18.107V15.4687C152.894 16.239 154.145 16.6543 155.431 16.6514C156.551 16.6514 157.121 16.2875 157.121 15.6286C157.121 15.1283 156.825 14.9394 155.957 14.6045L154.083 13.8767C152.585 13.2853 151.616 12.4445 151.616 10.6939C151.616 8.55601 153.416 7.07698 156.505 7.07698C157.693 7.07698 158.927 7.37334 159.68 7.91919L159.046 10.3976Z" fill="' + wordFill + '"/>' +
        '<path d="M60.0873 27.5996H64.2876L67.8344 33.4152L71.3573 27.5996H75.4585V43.1688H72.3373V30.8805L68.7438 37.4437H66.8303L63.2142 30.9491V43.1688H60.0873V27.5996Z" fill="' + wordFill + '"/>' +
        '<path d="M88.0349 43.6808H85.186L85.1617 41.6228C84.6219 43.0438 83.5877 43.8768 82.0365 43.8768C79.7104 43.8768 78.2532 42.1855 78.2532 40.2018C78.2532 36.8208 81.1206 36.3798 83.4937 36.1601L85.0449 36.0116V35.7413C85.0449 34.4926 83.8926 33.8318 82.2488 33.8318C80.9891 33.8418 79.7528 34.1879 78.6577 34.8371L79.3871 31.9461C80.538 31.3343 81.7844 31.1383 82.9353 31.1383C85.6845 31.1383 88.0349 32.4851 88.0349 35.6701V43.6808ZM83.0294 41.3778C84.1105 41.3778 85.0506 40.4468 85.0506 38.9278V38.0681L83.3826 38.2388C81.9724 38.3873 81.2901 38.8328 81.2901 39.8321C81.2901 40.6918 81.8314 41.3778 83.0294 41.3778Z" fill="' + wordFill + '"/>' +
        '<path d="M96.4364 34.3404C94.9625 34.3404 93.9458 35.0939 93.9458 37.3071V43.1691H90.8297V31.3253H93.7773L93.8022 33.8938C94.334 32.3398 95.3244 31.1383 97.0649 31.1383C97.6216 31.1383 98.1768 31.3267 98.5153 31.6806L97.9292 34.7172C97.4727 34.4698 96.9588 34.3401 96.4364 34.3404Z" fill="' + wordFill + '"/>' +
        '<path d="M108.996 43.6808H106.147L106.122 41.6231C105.583 43.0439 104.548 43.8768 102.997 43.8768C100.671 43.8768 99.2139 42.1857 99.2139 40.2022C99.2139 36.8216 102.081 36.3807 104.454 36.161L106.006 36.0125V35.7423C106.006 34.4937 104.853 33.833 103.209 33.833C101.948 33.8415 100.71 34.1871 99.6128 34.8366L100.342 31.946C101.493 31.3343 102.739 31.1383 103.89 31.1383C106.64 31.1383 108.99 32.4849 108.99 35.6695L108.996 43.6808ZM103.99 41.3781C105.071 41.3781 106.011 40.4472 106.011 38.9284V38.0688L104.342 38.2395C102.933 38.388 102.251 38.8334 102.251 39.8325C102.244 40.6922 102.785 41.3781 103.983 41.3781H103.99Z" fill="' + wordFill + '"/>' +
        '<path d="M118.686 31.6306V34.1352H115.571V39.2799C115.571 40.6014 116.185 41.1303 117.458 41.1303C117.916 41.1195 118.365 41.0047 118.777 40.7938V43.294C118.322 43.6787 117.391 43.8768 116.594 43.8768C113.957 43.8768 112.638 42.3863 112.638 39.9589V34.1352H111.092V33.4621L114.683 29.0153H115.571V31.6379L118.686 31.6306Z" fill="' + wordFill + '"/>' +
        '<path d="M121.573 26.8922H124.618V33.4876C125.279 32.2867 126.506 31.564 128.087 31.564C130.565 31.564 132.052 33.1963 132.052 35.6669V43.1692H129.005V36.413C129.005 35.0541 128.321 34.1692 126.929 34.1692C125.466 34.1692 124.616 35.076 124.616 36.7537V43.1692H121.572L121.573 26.8922Z" fill="' + wordFill + '"/>' +
        '<path d="M146.725 37.4953C146.725 41.0901 144.396 43.8768 140.436 43.8768C136.476 43.8768 134.148 41.0901 134.148 37.4953C134.148 33.925 136.478 31.1383 140.436 31.1383C144.394 31.1383 146.725 33.925 146.725 37.4953ZM137.176 37.4953C137.176 39.4724 138.294 41.2099 140.436 41.2099C142.577 41.2099 143.697 39.4781 143.697 37.4953C143.697 35.5124 142.579 33.8052 140.436 33.8052C138.293 33.8052 137.176 35.5196 137.176 37.4953Z" fill="' + wordFill + '"/>' +
        '<path d="M154.875 33.8402C153.412 33.8402 152.563 34.7802 152.563 36.5192V43.1691H149.52V31.3477H152.474L152.498 33.2747C153.135 31.9359 154.386 31.1383 156.036 31.1383C158.514 31.1383 160 32.8303 160 35.3912V43.1691H156.957V36.166C156.951 34.7802 156.291 33.8402 154.875 33.8402Z" fill="' + wordFill + '"/>' +
        '<path d="' + VM_ICON_PATH + '" fill="' + iconFill + '"/>' +
      '</svg>';

    return (
      '<div class="inline-flex items-center gap-3 select-none shrink-0">' +
        fullSvg +
        (cityText
          ? '<span class="w-px h-5 shrink-0 ' + dividerCls + '" aria-hidden="true"></span>' +
            '<span class="font-display font-bold uppercase tracking-wide text-sm whitespace-nowrap ' + cityCls + '">' + esc(cityText) + '</span>'
          : showSubtitle
          ? '<span class="hidden sm:inline-block w-px h-6 shrink-0 ' + dividerCls + '" aria-hidden="true"></span>' +
            '<span class="hidden sm:inline-block text-[10px] font-sans font-medium tracking-wide leading-tight ' + subCls + ' whitespace-nowrap">Hệ thống<br/>Giải chạy Quốc tế</span>'
          : '') +
      '</div>'
    );
  };

  function getGraphic(normId, name, rawId) {
    switch (normId) {
      case 'vnexpress':
        return (
          '<div class="flex items-center gap-2 select-none">' +
            '<div class="w-6 h-6 rounded-vm-sm flex items-center justify-center text-white font-display font-extrabold text-sm leading-none shrink-0" style="background:#9F1239;">V</div>' +
            '<div class="flex flex-col text-left leading-none">' +
              '<span class="font-sans font-extrabold tracking-tight text-[#881337] text-xs sm:text-[13px]">VnExpress</span>' +
              '<span class="text-[8px] font-medium text-vm-ink-subtle mt-0.5">Báo tiếng Việt</span>' +
            '</div>' +
          '</div>'
        );
      case 'fpt':
      case 'fpt-online':
        return (
          '<div class="flex items-center gap-2 select-none">' +
            '<div class="flex items-center -space-x-1 shrink-0">' +
              '<span class="w-2.5 h-4 skew-x-[-14deg] rounded-[2px] inline-block" style="background:#005DAA;"></span>' +
              '<span class="w-2.5 h-4 skew-x-[-14deg] rounded-[2px] inline-block" style="background:#F37021;"></span>' +
              '<span class="w-2.5 h-4 skew-x-[-14deg] rounded-[2px] inline-block" style="background:#00A651;"></span>' +
            '</div>' +
            '<div class="flex flex-col text-left leading-none">' +
              '<span class="font-display font-extrabold text-vm-navy text-sm sm:text-base tracking-wide">FPT</span>' +
              '<span class="text-[8px] font-semibold text-vm-ink-subtle">Online</span>' +
            '</div>' +
          '</div>'
        );
      case 'vietnam-airlines':
        return (
          '<div class="flex items-center gap-2 select-none">' +
            '<svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="#B48A2C" aria-hidden="true">' +
              '<path d="M12 2.5C10.5 6 7 9 3.5 10.5C7 12.2 10.8 11.4 12 14.5C13.2 11.4 17 12.2 20.5 10.5C17 9 13.5 6 12 2.5Z"/>' +
              '<path d="M12 15.2C10.5 17.5 7.5 18.8 5 19.5C8 20.6 10.8 19.8 12 21.8C13.2 19.8 16 20.6 19 19.5C16.5 18.8 13.5 17.5 12 15.2Z" opacity="0.85"/>' +
            '</svg>' +
            '<div class="flex flex-col text-left leading-none">' +
              '<span class="font-sans font-bold tracking-tight text-[#005B7F] text-[11px] sm:text-xs">Vietnam Airlines</span>' +
              '<span class="text-[8px] font-medium text-vm-ink-subtle mt-0.5">Hãng hàng không Quốc gia</span>' +
            '</div>' +
          '</div>'
        );
      case 'lazada':
        return (
          '<div class="flex items-center gap-2 select-none">' +
            '<svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
              '<path d="M12 20.5L3 14.2V7.8L12 13L21 7.8V14.2L12 20.5Z" fill="#0F146D"/>' +
              '<path d="M12 3.5L21 7.8L12 13L3 7.8L12 3.5Z" fill="#F57224"/>' +
            '</svg>' +
            '<span class="font-sans font-extrabold tracking-tight text-[#0F146D] text-xs sm:text-sm">Lazada</span>' +
          '</div>'
        );
      case 'vinh-hao':
        return (
          '<div class="flex items-center gap-1.5 select-none">' +
            '<div class="w-5 h-5 rounded-full flex items-center justify-center text-white font-display font-bold text-[10px] shrink-0" style="background:#0072BC;">VH</div>' +
            '<span class="font-sans font-extrabold text-[#0072BC] text-[11px] tracking-tight">Vĩnh Hảo</span>' +
          '</div>'
        );
      case 'garmin':
        return (
          '<div class="flex items-center gap-1.5 select-none">' +
            '<svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="#007CC3" aria-hidden="true"><polygon points="12,3 22,20 2,20"/></svg>' +
            '<span class="font-display font-extrabold text-vm-navy text-sm tracking-widest">GARMIN</span>' +
          '</div>'
        );
      case 'revive':
        return (
          '<div class="flex items-center gap-1.5 select-none">' +
            '<svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 20 20" fill="#0284C7" aria-hidden="true"><polygon points="10,1 19,10 10,19 1,10"/></svg>' +
            '<span class="font-sans font-extrabold italic text-[#0369A1] text-xs tracking-wide">REVIVE</span>' +
          '</div>'
        );
      case 'irace':
      case 'iracevn':
        return (
          '<div class="flex items-center gap-0.5 select-none">' +
            '<span class="font-sans font-extrabold text-vm-brand text-xs">i</span>' +
            '<span class="font-display font-extrabold text-vm-navy text-sm tracking-wide">RACE.vn</span>' +
          '</div>'
        );
      case '2balm':
        return (
          '<div class="flex items-center gap-1 select-none">' +
            '<span class="w-4 h-4 rounded-vm-sm text-white font-display font-extrabold text-xs flex items-center justify-center shrink-0" style="background:#0F766E;">2</span>' +
            '<span class="font-display font-extrabold text-vm-navy text-sm tracking-wide">BALM</span>' +
          '</div>'
        );
      case 'sendo':
      case 'sendovn':
        return (
          '<div class="flex items-center gap-1.5 select-none">' +
            '<span class="w-3.5 h-3.5 rounded-full inline-block shrink-0" style="background:#EE2624;"></span>' +
            '<span class="font-sans font-extrabold text-[#B91C1C] text-xs">Sendo</span>' +
          '</div>'
        );
      case 'bac-a-bank':
        return (
          '<div class="flex items-center gap-1.5 select-none">' +
            '<span class="px-1.5 py-0.5 rounded-vm-sm text-[9px] font-bold text-white shrink-0" style="background:#854D0E;">BAC A</span>' +
            '<span class="font-sans font-bold text-[#713F12] text-[10px]">BANK</span>' +
          '</div>'
        );
      case 'unicity':
        return (
          '<div class="flex items-center gap-1.5 select-none">' +
            '<span class="w-2.5 h-2.5 rounded-full border-2 border-[#0369A1] inline-block shrink-0"></span>' +
            '<span class="font-display font-bold text-[#0F172A] text-sm tracking-widest">UNICITY</span>' +
          '</div>'
        );
      case 'traveloka':
        return (
          '<div class="flex items-center gap-1.5 select-none">' +
            '<svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="#0093E9" aria-hidden="true"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>' +
            '<span class="font-sans font-bold text-[#0284C7] text-[11px]">traveloka</span>' +
          '</div>'
        );
      case 'tiki':
        return (
          '<div class="flex items-center gap-1 select-none">' +
            '<span class="px-1.5 py-0.5 rounded-vm-sm text-[10px] font-extrabold text-white shrink-0" style="background:#1A94FF;">T</span>' +
            '<span class="font-sans font-extrabold text-[#1A94FF] text-xs">tiki</span>' +
          '</div>'
        );
      case 'pacific-airlines':
        return (
          '<div class="flex items-center gap-1.5 select-none">' +
            '<span class="w-2 h-4 rounded-sm inline-block shrink-0" style="background:#F97316;"></span>' +
            '<span class="font-sans font-bold text-[#1E3A5F] text-[10px]">Pacific Airlines</span>' +
          '</div>'
        );
      case 'habeco':
        return (
          '<div class="flex items-center gap-1 select-none">' +
            '<span class="font-display font-extrabold text-[#991B1B] text-sm tracking-wider">HABECO</span>' +
          '</div>'
        );
      case 'salomon':
        return (
          '<div class="flex items-center gap-1 select-none">' +
            '<span class="w-2.5 h-2.5 rounded-sm bg-vm-navy text-white text-[7px] font-bold flex items-center justify-center shrink-0">S</span>' +
            '<span class="font-display font-extrabold text-vm-navy text-sm tracking-widest">SALOMON</span>' +
          '</div>'
        );
      case 'herbalife':
      case 'herbalife-vietnam':
      case 'herbalife-nutrition':
        return (
          '<div class="flex items-center gap-1.5 select-none">' +
            '<svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
              '<circle cx="12" cy="12" r="10.5" fill="#78BE20"/>' +
              '<path d="M12 18.2C12 14.5 12 11 12 8.2" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/>' +
              '<path d="M12 11.8C9.8 11.8 7.5 10.2 6.8 7.8C9.2 7.5 11.2 9.1 12 11.8Z" fill="#FFFFFF"/>' +
              '<path d="M12 11.8C14.2 11.8 16.5 10.2 17.2 7.8C14.8 7.5 12.8 9.1 12 11.8Z" fill="#FFFFFF"/>' +
              '<path d="M12 9.2C10.9 7.2 10.9 5.3 12 4.1C13.1 5.3 13.1 7.2 12 9.2Z" fill="#FFFFFF"/>' +
            '</svg>' +
            '<span class="font-display font-extrabold tracking-wide text-[#1A7F2E] text-sm uppercase">Herbalife</span>' +
          '</div>'
        );
      case 'khanh-hoa-tourism':
        return (
          '<div class="flex flex-col text-center leading-tight select-none">' +
            '<span class="font-sans font-bold text-[#0369A1] text-[9px]">Sở Du lịch</span>' +
            '<span class="font-sans font-extrabold text-vm-navy text-[10px]">Khánh Hòa</span>' +
          '</div>'
        );
      default:
        return (
          '<div class="flex items-center gap-1.5 select-none">' +
            '<span class="w-3.5 h-3.5 rounded-vm-sm bg-vm-muted border border-vm-line shrink-0"></span>' +
            '<span class="font-sans font-semibold text-vm-ink text-[11px] truncate max-w-[110px]">' +
              esc(name || rawId) +
            '</span>' +
          '</div>'
        );
    }
  }

  VM.components.sponsorLogo = function (id, name, size, className) {
    var normId = String(id || '').toLowerCase().replace(/\s+/g, '-').replace(/\./g, '');
    var key = SIZE_CLASSES[size || 'md'] ? (size || 'md') : 'md';
    var sizeCls = SIZE_CLASSES[key];
    var scaleCls = INNER_SCALE_CLASSES[key];
    return (
      '<div title="' + esc(name || id) + '" class="group bg-white hover:bg-vm-muted/70 rounded-vm-md transition-colors flex items-center justify-center overflow-hidden cursor-default ' +
        sizeCls + ' ' + (className || '') + '">' +
        '<div class="flex items-center justify-center origin-center ' + scaleCls + '">' +
          getGraphic(normId, name, id) +
        '</div>' +
      '</div>'
    );
  };
})(window);
