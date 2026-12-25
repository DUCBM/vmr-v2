(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var toastTimer = null;

  VM.components.toast = {
    show: function (message, duration) {
      var $el = $('#vm-toast');
      if (!$el.length) {
        $el = $('<div id="vm-toast" class="fixed top-5 right-5 z-50 hidden"></div>').appendTo('body');
      }
      $el
        .html(
          '<div class="bg-zinc-950 text-white border-2 border-zinc-700 rounded px-4 py-2.5 shadow-2xl flex items-center gap-2.5 font-mono text-xs vm-fade-in">' +
            '<div class="w-5 h-5 rounded-full bg-emerald-500 text-black flex items-center justify-center font-bold">✓</div>' +
            '<span class="font-bold">' +
            esc(message) +
            '</span>' +
            '</div>'
        )
        .removeClass('hidden');

      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        $el.addClass('hidden');
      }, duration || 2500);
    },
  };
})(window, jQuery);
