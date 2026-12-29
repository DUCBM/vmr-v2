(function (window, $) {
  'use strict';

  var VM = window.VM;
  var esc = VM.utils.escapeHtml;
  var toastTimer = null;

  VM.components.toast = {
    show: function (message, duration) {
      var $el = $('#vm-toast');
      if (!$el.length) {
        $el = $('<div id="vm-toast" class="fixed top-5 right-5 z-[90] hidden"></div>').appendTo('body');
      }
      var checkIcon =
        typeof VM.icons === 'function'
          ? VM.icons('check-circle', 'w-4 h-4 shrink-0 text-vm-success')
          : '<span class="text-vm-success font-bold">✓</span>';

      $el
        .html(
          '<div class="bg-vm-surface text-vm-ink border border-vm-line-subtle border-t-2 border-t-vm-success rounded-vm-md px-4 py-3 shadow-vm-raised flex items-center gap-2.5 font-sans text-xs sm:text-sm max-w-sm vm-fade-in" role="status" aria-live="polite">' +
            '<span class="w-6 h-6 rounded-full bg-vm-success-bg flex items-center justify-center shrink-0">' +
              checkIcon +
            '</span>' +
            '<span class="font-medium leading-snug">' + esc(message) + '</span>' +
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
