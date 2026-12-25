(function (window) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;

  var SIZE_CLASSES = {
    xs: 'h-6 px-2 text-[9px]',
    sm: 'h-8 px-2.5 text-[10px]',
    md: 'h-10 sm:h-11 px-3 text-[11px]',
    lg: 'h-14 sm:h-16 px-4 text-xs',
  };

  function getGraphic(normId, name, rawId) {
    switch (normId) {
      case 'vnexpress':
        return (
          '<div class="flex items-center gap-1.5 select-none">' +
          '<div class="w-5 h-5 bg-zinc-900 rounded-sm flex items-center justify-center text-white font-serif font-black text-xs leading-none">V</div>' +
          '<div class="flex flex-col text-left">' +
          '<span class="font-serif font-extrabold tracking-tight text-zinc-900 leading-tight text-[11px] sm:text-xs">VnExpress</span>' +
          '<span class="text-[7px] font-mono uppercase tracking-widest text-zinc-500 leading-none">Báo Tiếng Việt</span>' +
          '</div></div>'
        );
      case 'fpt':
      case 'fpt-online':
        return (
          '<div class="flex items-center gap-1.5 select-none">' +
          '<div class="flex items-center -space-x-1">' +
          '<span class="w-2.5 h-3.5 bg-zinc-900 skew-x-[-15deg] rounded-2xs inline-block"></span>' +
          '<span class="w-2.5 h-3.5 bg-zinc-600 skew-x-[-15deg] rounded-2xs inline-block"></span>' +
          '<span class="w-2.5 h-3.5 bg-zinc-400 skew-x-[-15deg] rounded-2xs inline-block"></span>' +
          '</div>' +
          '<div class="flex flex-col text-left">' +
          '<span class="font-mono font-black text-zinc-900 text-[11px] sm:text-xs tracking-wider">FPT</span>' +
          '<span class="text-[7px] font-mono uppercase tracking-widest text-zinc-500 leading-none">Online</span>' +
          '</div></div>'
        );
      case 'vietnam-airlines':
        return (
          '<div class="flex items-center gap-1.5 select-none">' +
          '<svg class="w-5 h-5 text-zinc-900 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C11.5 5.5 8 9 4 10C7 12 11 11 12 14C13 11 17 12 20 10C16 9 12.5 5.5 12 2ZM12 15C10.5 18 7 19.5 4 20C7.5 21 11 19.5 12 22C13 19.5 16.5 21 20 20C17 19.5 13.5 18 12 15Z"/></svg>' +
          '<div class="flex flex-col text-left">' +
          '<span class="font-serif font-black tracking-tight text-zinc-900 text-[10px] sm:text-[11px] uppercase">Vietnam Airlines</span>' +
          '<span class="text-[7px] font-mono tracking-widest text-zinc-500 uppercase leading-none">National Flag Carrier</span>' +
          '</div></div>'
        );
      case 'lazada':
        return (
          '<div class="flex items-center gap-1.5 select-none">' +
          '<div class="w-5 h-5 border border-zinc-900 rounded-sm flex items-center justify-center bg-zinc-900 text-white font-bold text-[10px]">L</div>' +
          '<div class="flex flex-col text-left">' +
          '<span class="font-sans font-black tracking-tight text-zinc-900 text-[11px] sm:text-xs">Lazada</span>' +
          '<span class="text-[7px] font-mono tracking-wider text-zinc-500 uppercase leading-none">E-Commerce</span>' +
          '</div></div>'
        );
      case 'vinh-hao':
        return (
          '<div class="flex items-center gap-1.5 select-none">' +
          '<div class="w-4 h-4 rounded-full border-2 border-zinc-900 flex items-center justify-center font-bold text-[8px] text-zinc-900">VH</div>' +
          '<span class="font-sans font-black text-zinc-900 text-[11px] sm:text-xs tracking-wider">VĨNH HẢO</span>' +
          '</div>'
        );
      case 'garmin':
        return (
          '<div class="flex items-center gap-1 select-none">' +
          '<svg class="w-3.5 h-3.5 text-zinc-900" viewBox="0 0 24 24" fill="currentColor"><polygon points="12,2 22,22 12,17 2,22"/></svg>' +
          '<span class="font-mono font-black text-zinc-900 text-[11px] sm:text-xs tracking-widest">GARMIN</span>' +
          '</div>'
        );
      case 'revive':
        return (
          '<div class="flex items-center gap-1 select-none">' +
          '<div class="w-3 h-3 rotate-45 bg-zinc-900"></div>' +
          '<span class="font-sans font-black italic text-zinc-900 text-[11px] sm:text-xs tracking-wide">REVIVE</span>' +
          '</div>'
        );
      case 'irace':
      case 'iracevn':
        return (
          '<div class="flex items-center gap-1 select-none">' +
          '<span class="font-mono font-bold text-zinc-500 text-[10px]">i</span>' +
          '<span class="font-mono font-black text-zinc-900 text-[11px] tracking-tight">RACE.vn</span>' +
          '</div>'
        );
      case '2balm':
        return (
          '<div class="flex items-center gap-1 select-none">' +
          '<span class="px-1 py-0.5 bg-zinc-900 text-white rounded-2xs font-mono font-bold text-[9px]">2</span>' +
          '<span class="font-mono font-black text-zinc-900 text-[11px]">BALM</span>' +
          '</div>'
        );
      case 'sendo':
      case 'sendovn':
        return (
          '<div class="flex items-center gap-1 select-none">' +
          '<span class="w-3 h-3 rounded-full bg-zinc-900 inline-block"></span>' +
          '<span class="font-sans font-bold text-zinc-900 text-[11px]">sendo.vn</span>' +
          '</div>'
        );
      case 'bac-a-bank':
        return (
          '<div class="flex items-center gap-1.5 select-none">' +
          '<div class="text-[10px] font-serif font-black text-zinc-900 border border-zinc-800 px-1 rounded-2xs">BAC A</div>' +
          '<span class="font-sans font-extrabold text-zinc-900 text-[10px] tracking-wider">BANK</span>' +
          '</div>'
        );
      case 'unicity':
        return '<span class="font-serif font-black text-zinc-900 text-[11px] tracking-wider select-none">UNICITY</span>';
      case 'traveloka':
        return (
          '<div class="flex items-center gap-1 select-none">' +
          '<div class="w-3.5 h-3.5 rounded-full border border-zinc-900 flex items-center justify-center text-[7px] font-bold">✈</div>' +
          '<span class="font-sans font-bold text-zinc-900 text-[10px]">traveloka</span>' +
          '</div>'
        );
      case 'tiki':
        return '<span class="font-mono font-black text-zinc-900 text-[11px] tracking-tight select-none">tiki</span>';
      case 'pacific-airlines':
        return '<span class="font-serif font-bold text-zinc-900 text-[10px] uppercase select-none">Pacific Airlines</span>';
      case 'habeco':
        return '<span class="font-mono font-black text-zinc-900 text-[11px] tracking-wider select-none">HABECO</span>';
      case 'salomon':
        return '<span class="font-sans font-black tracking-widest text-zinc-900 text-[10px] uppercase select-none">SALOMON</span>';
      case 'khanh-hoa-tourism':
        return (
          '<div class="flex flex-col text-left select-none leading-none">' +
          '<span class="font-serif font-bold text-zinc-900 text-[9px]">SỞ DU LỊCH</span>' +
          '<span class="font-mono font-bold text-zinc-600 text-[8px]">KHÁNH HÒA</span>' +
          '</div>'
        );
      default:
        return (
          '<div class="flex items-center gap-1.5 select-none">' +
          '<div class="w-3.5 h-3.5 border border-zinc-700 bg-zinc-100 rounded-2xs flex items-center justify-center text-[8px] font-mono font-bold text-zinc-600">⬡</div>' +
          '<span class="font-mono font-bold text-zinc-900 text-[11px] truncate max-w-[110px]">' +
          esc(name || rawId) +
          '</span></div>'
        );
    }
  }

  VM.components.sponsorLogo = function (id, name, size, className) {
    var normId = String(id || '').toLowerCase().replace(/\s+/g, '-').replace(/\./g, '');
    var sizeCls = SIZE_CLASSES[size || 'md'] || SIZE_CLASSES.md;
    return (
      '<div title="' +
      esc(name || id) +
      '" class="group relative border border-zinc-300 bg-white hover:border-zinc-900 hover:shadow-xs rounded transition-all flex items-center justify-center cursor-default ' +
      sizeCls +
      ' ' +
      (className || '') +
      '">' +
      '<span class="absolute -top-1.5 -right-1 text-[7px] font-mono text-zinc-400 bg-white px-0.5 border border-zinc-200 rounded-2xs opacity-0 group-hover:opacity-100 transition-opacity">LOGO</span>' +
      '<div class="flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity">' +
      getGraphic(normId, name, id) +
      '</div></div>'
    );
  };
})(window);
