(function (window) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;

  VM.components.wireframePlaceholder = function (opts) {
    opts = opts || {};
    var cls = opts.className || '';
    var showDiagonal = opts.showDiagonal !== false;
    var diagonal = showDiagonal
      ? '<svg class="absolute inset-0 w-full h-full pointer-events-none text-zinc-300" xmlns="http://www.w3.org/2000/svg">' +
        '<line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" stroke-width="0.75" stroke-dasharray="4 4"></line>' +
        '<line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" stroke-width="0.75" stroke-dasharray="4 4"></line>' +
        '</svg>'
      : '';

    return (
      '<div class="relative overflow-hidden bg-zinc-100 border border-zinc-300 flex flex-col items-center justify-center select-none ' +
      cls +
      '">' +
      diagonal +
      '<div class="relative z-10 flex flex-col items-center justify-center px-3 py-2 text-center text-zinc-700">' +
      (opts.iconHtml ? '<div class="mb-1 text-zinc-600">' + opts.iconHtml + '</div>' : '') +
      (opts.label
        ? '<span class="text-xs font-semibold tracking-wide uppercase">' + esc(opts.label) + '</span>'
        : '') +
      (opts.sublabel
        ? '<span class="text-[10px] text-zinc-500 mt-0.5">' + esc(opts.sublabel) + '</span>'
        : '') +
      '</div></div>'
    );
  };
})(window);
