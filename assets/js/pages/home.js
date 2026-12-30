(function (window, $) {
  'use strict';

  var VM = window.VM;

  function updateCanonical() {
    var path = VM.utils.appPath() === '/index.html' ? VM.utils.url('') : window.location.pathname;
    $('link[rel="canonical"]').attr('href', window.location.origin + path);
    var primary = VM.data.EDITIONS.some(function (ed) {
      return ed.id === VM.state.activeCity && ed.year === VM.state.editionYear && ed.primary;
    });
    $('meta[name="robots"]').attr('content', primary ? 'index,follow' : 'noindex');
  }

  function renderMainSections() {
    var $main = $('#vm-main-sections');
    if (!$main.length) return;

    // Destroy previous timers cleanly
    if (VM.components.hero && VM.components.hero.destroy) VM.components.hero.destroy();
    if (VM.components.prepCheckin && VM.components.prepCheckin.destroy) VM.components.prepCheckin.destroy();
    if (VM.components.ticketPricing && VM.components.ticketPricing.destroy) VM.components.ticketPricing.destroy();

    var phase = VM.state.eventPhase;
    var slots = [];

    if (phase === 'pre-race') {
      slots = [
        { id: 'vm-slot-hero', fn: function (sel) { VM.components.hero.render(sel); } },
        { id: 'vm-slot-pricing', fn: function (sel) { VM.components.ticketPricing.render(sel); } },
        { id: 'vm-slot-route', fn: function (sel) { VM.components.routeMap.render(sel); } },
        { id: 'vm-slot-info', fn: function (sel) { VM.components.raceInfo.render(sel); } },
        { id: 'vm-slot-news', fn: function (sel) { VM.components.newsSection.render(sel); } },
        { id: 'vm-slot-results', fn: function (sel) { VM.components.resultSearch.render(sel, { isArchiveMode: true }); } },
        { id: 'vm-slot-leaderboard', fn: function (sel) { VM.components.leaderboard.render(sel, { isArchiveMode: true }); } },
      ];
    } else if (phase === 'prep-race') {
      slots = [
        { id: 'vm-slot-hero', fn: function (sel) { VM.components.hero.render(sel); } },
        { id: 'vm-slot-prep', fn: function (sel) { VM.components.prepCheckin.render(sel); } },
        { id: 'vm-slot-route', fn: function (sel) { VM.components.routeMap.render(sel); } },
        { id: 'vm-slot-info', fn: function (sel) { VM.components.raceInfo.render(sel); } },
        { id: 'vm-slot-news', fn: function (sel) { VM.components.newsSection.render(sel); } },
        { id: 'vm-slot-results', fn: function (sel) { VM.components.resultSearch.render(sel, { isArchiveMode: true }); } },
        { id: 'vm-slot-leaderboard', fn: function (sel) { VM.components.leaderboard.render(sel, { isArchiveMode: true }); } },
      ];
    } else {
      slots = [
        { id: 'vm-slot-hero', fn: function (sel) { VM.components.hero.render(sel); } },
        { id: 'vm-slot-results', fn: function (sel) { VM.components.resultSearch.render(sel, { isArchiveMode: false }); } },
        { id: 'vm-slot-leaderboard', fn: function (sel) { VM.components.leaderboard.render(sel, { isArchiveMode: false }); } },
        { id: 'vm-slot-photos', fn: function (sel) { VM.components.photoGallery.render(sel); } },
        { id: 'vm-slot-news', fn: function (sel) { VM.components.newsSection.render(sel); } },
        { id: 'vm-slot-route', fn: function (sel) { VM.components.routeMap.render(sel); } },
        { id: 'vm-slot-info', fn: function (sel) { VM.components.raceInfo.render(sel); } },
      ];
    }

    $main.html(
      slots
        .map(function (sl) {
          return '<div id="' + sl.id + '"></div>';
        })
        .join('')
    );

    for (var i = 0; i < slots.length; i++) {
      slots[i].fn('#' + slots[i].id);
    }
  }

  function applyWireframeGrid() {
    if (VM.state.wireframeGrid) {
      $('#vm-app-shell').addClass('wireframe-grid-overlay');
    } else {
      $('#vm-app-shell').removeClass('wireframe-grid-overlay');
    }
  }

  VM.pages.home = {
    init: function () {
      VM.utils.readEdition();
      $('<link rel="canonical">').appendTo('head');
      $('<meta name="robots">').appendTo('head');
      updateCanonical();

      // Mount chrome
      VM.components.header.render('#vm-header-root', { isPageMode: false });
      VM.components.stickyNav.render('#vm-sticky-nav-root');
      VM.components.sponsorSidebar.mount('#vm-sponsor-sidebar-root');
      VM.components.sponsorsSection.mount('#vm-sponsors-root');
      VM.components.footer.mount('#vm-footer-root');

      // Initial main sections render
      renderMainSections();
      applyWireframeGrid();

      // Load current user from API service
      VM.services.api.auth.getCurrentUser().then(function (res) {
        if (res.success && res.data) {
          VM.store.setUser(res.data);
        }
      });

      // Listen to global store changes
      VM.store.subscribe(function (topic) {
        if (topic === 'auth' || topic === 'cart') {
          VM.components.header.render('#vm-header-root', { isPageMode: false });
          VM.components.stickyNav.render('#vm-sticky-nav-root');
        } else if (topic === 'city') {
          updateCanonical();
          VM.components.header.render('#vm-header-root', { isPageMode: false });
          VM.components.stickyNav.render('#vm-sticky-nav-root');
          VM.components.sponsorsSection.mount('#vm-sponsors-root');
          VM.components.footer.mount('#vm-footer-root');
          renderMainSections();
        } else if (topic === 'phase') {
          VM.components.header.render('#vm-header-root', { isPageMode: false });
          VM.components.stickyNav.render('#vm-sticky-nav-root');
          renderMainSections();
        } else if (topic === 'grid') {
          applyWireframeGrid();
        }
      });

      $(window).off('popstate.vmHome').on('popstate.vmHome', function () {
        VM.utils.readEdition();
        VM.store.emit('city');
      });
    },
  };

  $(function () {
    VM.pages.home.init();
  });
})(window, jQuery);
