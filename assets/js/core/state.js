(function (window, $) {
  'use strict';

  var VM = window.VM;

  var listeners = [];

  VM.state = {
    activeCity: 'nhatrang',
    editionYear: null,
    wireframeGrid: false,
    eventPhase: 'prep-race', // 'pre-race' | 'prep-race' | 'post-race'
    racekitStatus: 'upcoming', // 'upcoming' | 'distributing' | 'closed'
    hideCompletedRaces: true,
    lang: 'VN',
    currentUser: null,
    registeredBibs: VM.storage.get('vm_registered_bibs', VM.data.INITIAL_REGISTERED_BIBS.slice()),
    unpaidBibs: VM.storage.get('vm_unpaid_bibs', VM.data.INITIAL_UNPAID_BIBS.slice()),
    cartItems: VM.storage.get('vm_cart_items', VM.data.INITIAL_CART_ITEMS.slice()),
  };

  VM.store = {
    subscribe: function (fn) {
      listeners.push(fn);
    },
    emit: function (topic) {
      for (var i = 0; i < listeners.length; i++) {
        listeners[i](topic, VM.state);
      }
    },
    getCartCount: function () {
      var cartQty = 0;
      for (var i = 0; i < VM.state.cartItems.length; i++) {
        cartQty += Number(VM.state.cartItems[i].quantity || 0);
      }
      return VM.state.unpaidBibs.length + cartQty;
    },
    setUser: function (user) {
      VM.state.currentUser = user;
      if (user) {
        VM.storage.set('vm_current_user', user);
      } else {
        VM.storage.remove('vm_current_user');
      }
      VM.store.emit('auth');
    },
    addToCart: function (item) {
      if (item.type === 'ticket') {
        var newBib = {
          id: item.id || 'unpaid_bib_' + Date.now(),
          cityId: VM.state.activeCity,
          editionYear: VM.state.editionYear,
          runnerName:
            item.runnerName ||
            (VM.state.currentUser ? VM.state.currentUser.name : 'Nguyễn Hoàng Long'),
          bibName: item.bibName || '',
          distance: item.distance || '42KM',
          category: item.category || 'individual',
          shirtSize: item.shirtSize || 'L',
          price: item.price,
          totalAmount: item.price,
          registrationTime: new Date().toLocaleTimeString('vi-VN', {
            hour: '2-digit',
            minute: '2-digit',
          }),
          expiresAt: '29:59',
          selected: true,
        };
        VM.state.unpaidBibs = [newBib].concat(
          VM.state.unpaidBibs.filter(function (b) {
            return b.id !== newBib.id;
          })
        );
        VM.storage.set('vm_unpaid_bibs', VM.state.unpaidBibs);
        if (VM.components.toast) {
          VM.components.toast.show(
            'Đã thêm BIB ' + newBib.distance + ' vào danh sách chưa thanh toán!'
          );
        }
      } else {
        var found = false;
        VM.state.cartItems = VM.state.cartItems.map(function (existing) {
          if (existing.id === item.id) {
            found = true;
            return Object.assign({}, existing, { quantity: existing.quantity + 1 });
          }
          return existing;
        });
        if (!found) {
          VM.state.cartItems.push(item);
        }
        VM.storage.set('vm_cart_items', VM.state.cartItems);
        if (VM.components.toast) {
          VM.components.toast.show('Đã thêm "' + item.title + '" vào giỏ phụ kiện!');
        }
      }
      VM.store.emit('cart');
    },
    removeUnpaidBib: function (id) {
      VM.state.unpaidBibs = VM.state.unpaidBibs.filter(function (b) {
        return b.id !== id;
      });
      VM.storage.set('vm_unpaid_bibs', VM.state.unpaidBibs);
      if (VM.components.toast) {
        VM.components.toast.show('Đã hủy giữ chỗ BIB.');
      }
      VM.store.emit('cart');
    },
    removeCartItem: function (id) {
      VM.state.cartItems = VM.state.cartItems.filter(function (item) {
        return item.id !== id;
      });
      VM.storage.set('vm_cart_items', VM.state.cartItems);
      if (VM.components.toast) {
        VM.components.toast.show('Đã xóa mặt hàng khỏi giỏ.');
      }
      VM.store.emit('cart');
    },
    updateCartQuantity: function (id, delta) {
      var next = [];
      for (var i = 0; i < VM.state.cartItems.length; i++) {
        var item = VM.state.cartItems[i];
        if (item.id === id) {
          var newQty = Number(item.quantity || 1) + Number(delta || 0);
          if (newQty > 0) {
            next.push(Object.assign({}, item, { quantity: newQty }));
          }
        } else {
          next.push(item);
        }
      }
      VM.state.cartItems = next;
      VM.storage.set('vm_cart_items', VM.state.cartItems);
      VM.store.emit('cart');
    },
    syncCartFromStorage: function () {
      VM.state.registeredBibs = VM.storage.get('vm_registered_bibs', VM.data.INITIAL_REGISTERED_BIBS.slice());
      VM.state.unpaidBibs = VM.storage.get('vm_unpaid_bibs', VM.data.INITIAL_UNPAID_BIBS.slice());
      VM.state.cartItems = VM.storage.get('vm_cart_items', VM.data.INITIAL_CART_ITEMS.slice());
      VM.store.emit('cart');
    },
    setActiveCity: function (cityId) {
      var edition = VM.data.EDITIONS.find(function (ed) { return ed.id === cityId && ed.primary; });
      if (edition) VM.store.setActiveEdition(edition.id, edition.year);
    },
    setActiveEdition: function (cityId, year, register) {
      if (!VM.data.EDITIONS.some(function (ed) { return ed.id === cityId && ed.year === Number(year); })) return;
      var url = VM.utils.editionUrl(cityId, year, register);
      if (window.location.pathname !== url) {
        window.history.pushState({}, '', url);
      }
      VM.state.activeCity = cityId;
      VM.state.editionYear = Number(year);
      VM.store.emit('city');
    },
    setEventPhase: function (phase) {
      VM.state.eventPhase = phase;
      VM.store.emit('phase');
    },
    setRacekitStatus: function (status) {
      VM.state.racekitStatus = status;
      VM.store.emit('phase');
    },
    setWireframeGrid: function (enabled) {
      VM.state.wireframeGrid = !!enabled;
      VM.store.emit('grid');
    },
    navigateSection: function (sectionId) {
      var $el = $('#' + sectionId);
      if ($el.length) {
        var headerOffset = 92;
        var elementPosition = $el[0].getBoundingClientRect().top;
        var offsetPosition = elementPosition + $(window).scrollTop() - headerOffset;
        window.scrollTo({
          top: Math.max(0, offsetPosition),
          behavior: 'smooth',
        });
      }
    },
  };
})(window, jQuery);
