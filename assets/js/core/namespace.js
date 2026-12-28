(function (window) {
  'use strict';

  var VM = (window.VM = window.VM || {});
  VM.data = VM.data || {};
  VM.services = VM.services || {};
  VM.components = VM.components || {};
  VM.modals = VM.modals || {};
  VM.pages = VM.pages || {};
  VM.utils = VM.utils || {};

  VM.utils.escapeHtml = function (value) {
    if (value === null || value === undefined) return '';
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  VM.utils.formatVnd = function (amount) {
    var num = Number(amount) || 0;
    return num.toLocaleString('vi-VN');
  };

  VM.utils.pad2 = function (value) {
    return String(value).padStart(2, '0');
  };

  VM.utils.delay = function (ms) {
    return new Promise(function (resolve) {
      setTimeout(resolve, ms === undefined ? 300 : ms);
    });
  };

  VM.utils.basePath = window.VM_BASE_PATH || '/';

  VM.utils.url = function (path) {
    var base = window.VM_BASE_PATH || '/';
    var clean = String(path || '').replace(/^\/+/, '');
    return base + clean;
  };

  VM.utils.appPath = function () {
    var base = window.VM_BASE_PATH || '/';
    var p = window.location.pathname || '/';
    if (base !== '/' && p.indexOf(base) === 0) {
      return '/' + p.slice(base.length);
    }
    return p;
  };
})(window);
