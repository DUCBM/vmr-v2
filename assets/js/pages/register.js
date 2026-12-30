(function (window, $) {
  'use strict';

  var VM = window.VM;
  var R = VM.register;
  var api = VM.services.api;

  var holdInterval = null;
  var fptInterval = null;

  function showToast(msg) {
    if (VM.components.toast && typeof VM.components.toast.show === 'function') {
      VM.components.toast.show(msg);
    }
  }

  function readRegistrationRoute() {
    VM.utils.readEdition();
    R.state.raceSlug = VM.state.activeCity;
    R.state.editionYear = VM.state.editionYear;
  }

  function applyWireframeGrid() {
    if (VM.state.wireframeGrid) {
      $('#vm-app-shell').addClass('wireframe-grid-overlay');
    } else {
      $('#vm-app-shell').removeClass('wireframe-grid-overlay');
    }
  }

  function scrollTopSmooth() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function syncHoldTimer() {
    if (R.state.currentStep === 5 && R.getPricing().effectiveDistance !== '1KM') {
      if (!holdInterval) {
        holdInterval = window.setInterval(function () {
          if (R.state.currentStep !== 5) {
            window.clearInterval(holdInterval);
            holdInterval = null;
            return;
          }
          if (R.state.holdTimer > 0) {
            R.state.holdTimer -= 1;
            $('#vm-hold-timer').text(R.formatTimer(R.state.holdTimer));
          } else {
            window.clearInterval(holdInterval);
            holdInterval = null;
          }
        }, 1000);
      }
    } else if (holdInterval) {
      window.clearInterval(holdInterval);
      holdInterval = null;
    }
  }

  function startFptCountdown(seconds) {
    R.state.fptOtpCountdown = seconds;
    if (fptInterval) {
      window.clearInterval(fptInterval);
      fptInterval = null;
    }
    fptInterval = window.setInterval(function () {
      if (R.state.fptOtpCountdown > 1) {
        R.state.fptOtpCountdown -= 1;
        var $el = $('#vm-fpt-countdown');
        if ($el.length) {
          $el.text('Gửi lại (' + R.state.fptOtpCountdown + 's)');
        }
      } else {
        R.state.fptOtpCountdown = 0;
        window.clearInterval(fptInterval);
        fptInterval = null;
        renderPage();
      }
    }, 1000);
  }

  function renderModals() {
    var $modals = $('#vm-reg-modals-root');
    if (!$modals.length || !R.modals) return;
    $modals.html(R.modals.renderAll());
  }

  function renderPage() {
    var $root = $('#vm-reg-root');
    if (!$root.length) return;

    var s = R.state;
    var stepHtml = '';
    if (s.currentStep === 1) stepHtml = R.step1.render();
    else if (s.currentStep === 2) stepHtml = R.step2.render();
    else if (s.currentStep === 3) stepHtml = R.step3.render();
    else if (s.currentStep === 4) stepHtml = R.step4.render();
    else if (s.currentStep === 5) stepHtml = R.step5.render();

    $root.html(
      R.headerView.renderTopBar() +
        '<div class="bg-vm-canvas pb-16 min-h-[70vh]">' +
        '<div class="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">' +
        R.headerView.renderSavedToast() +
        R.headerView.renderRaceCard() +
        R.headerView.renderAnnotations() +
        stepHtml +
        '</div>' +
        '</div>'
    );

    renderModals();
    syncHoldTimer();
  }

  function refreshFieldDependentButtons() {
    var s = R.state;
    var canCreateGroup = !!(
      s.newGroupName.trim() &&
      s.newGroupLeader.trim() &&
      s.newGroupPasscode.length >= 4 &&
      !s.isCreatingGroup
    );
    $('[data-reg-action="create-group"]').prop('disabled', !canCreateGroup);

    var sendDisabled = !!(
      s.fptIsSubmitting ||
      s.fptOtpCountdown > 0 ||
      !s.fptEmail ||
      !s.fptFullName ||
      !s.fptStaffCode
    );
    $('[data-reg-action="fpt-send-otp"]').prop('disabled', sendDisabled);

    var verifyDisabled = !!(s.fptIsSubmitting || s.fptInputOtp.length !== 6);
    $('[data-reg-action="fpt-verify-otp"]').prop('disabled', verifyDisabled);

    var b2bDisabled = !!(s.corporateIsChecking || !s.corporateGiftCodeInput.trim());
    $('[data-reg-action="b2b-verify"]').prop('disabled', b2bDisabled);
  }

  function updateBibPreviewLive() {
    var s = R.state;
    var isKun = s.selectedCategory === 'kun';
    var $name = $('#vm-bib-preview-name');
    if ($name.length) {
      var nameText = isKun
        ? s.kunKidBibName.trim()
          ? s.kunKidBibName.toUpperCase()
          : 'TÊN BÉ IN TRÊN BIB'
        : s.bibCustomName.trim()
        ? s.bibCustomName.toUpperCase()
        : 'TÊN TRÊN BIB';
      $name.text(nameText);
    }
    var $num = $('#vm-bib-preview-number');
    if ($num.length && !isKun && s.bibSelectionMode === 'favorite') {
      var prefix = R.getBibPrefix(s.selectedDistance);
      if (s.favoriteBibInput) {
        $num.text(prefix + s.favoriteBibInput);
      } else {
        $num.html(VM.utils.escapeHtml(prefix) + '<span class="text-slate-300">8888</span>');
      }
    }
    var corralText = R.getCorral();
    var $previewCorral = $('#vm-bib-preview-corral');
    if ($previewCorral.length) {
      $previewCorral.text(corralText);
    }
    var $corralLabel = $('#vm-corral-label');
    if ($corralLabel.length) {
      $corralLabel.text('→ ' + corralText);
    }
  }

  function syncDobString() {
    var s = R.state;
    if (s.dobDay && s.dobMonth && s.dobYear) {
      s.dateOfBirth =
        s.dobYear +
        '-' +
        String(s.dobMonth).padStart(2, '0') +
        '-' +
        String(s.dobDay).padStart(2, '0');
    }
  }

  function refreshGroupsFromApi() {
    return api.groups.getAll().then(function (res) {
      if (res && res.success) {
        R.state.groups = res.data || [];
        if (R.state.selectedGroup) {
          var updatedSel = R.state.groups.find(function (g) {
            return g.id === R.state.selectedGroup.id;
          });
          if (updatedSel) R.state.selectedGroup = updatedSel;
        }
        if (R.state.leaderConsoleGroup) {
          var updatedLeader = R.state.groups.find(function (g) {
            return g.id === R.state.leaderConsoleGroup.id;
          });
          if (updatedLeader) R.state.leaderConsoleGroup = updatedLeader;
        }
      }
    });
  }

  function handleOpenLeaderConsole(groupId) {
    var grp =
      R.state.groups.find(function (g) {
        return g.id === groupId;
      }) ||
      R.state.selectedGroup ||
      R.state.groups[0];
    if (!grp) {
      showToast('Chưa có nhóm CLB nào để mở bảng quản trị.');
      return;
    }
    R.state.leaderConsoleGroup = grp;
    R.state.leaderConsolePasscode = '';
    R.state.leaderConsoleError = '';
    R.state.leaderConsoleAuthenticated = false;
    R.state.leaderBulkCheckoutSuccess = false;
    R.state.leaderMemberSearch = '';
    R.state.isLoadingMembers = true;
    renderModals();
  }

  function loadLeaderMembers(groupId) {
    R.state.isLoadingMembers = true;
    api.groups.getMembers(groupId).then(function (res) {
      R.state.isLoadingMembers = false;
      if (res && res.success) {
        R.state.leaderGroupMembers = res.data || [];
      }
      renderModals();
    });
  }

  function handleLeaderLogin(pinValue) {
    var g = R.state.leaderConsoleGroup;
    if (!g) return;
    var expected = g.passcode || '2026';
    if (String(pinValue || '').trim() === expected) {
      R.state.leaderConsoleAuthenticated = true;
      R.state.leaderConsoleError = '';
      loadLeaderMembers(g.id);
      renderModals();
    } else {
      R.state.leaderConsoleError =
        'Mã PIN quản trị chưa đúng. Gợi ý PIN mẫu của nhóm này là: ' + expected;
      renderModals();
    }
  }

  function handleExportCsv() {
    var g = R.state.leaderConsoleGroup;
    if (!g) return;
    var approved = R.state.leaderGroupMembers.filter(function (m) {
      return m.status === 'approved';
    });
    var lines = ['STT,Ho va ten,So dien thoai,Email,Cu ly,Size ao,Ten BIB,Trang thai'];
    approved.forEach(function (m, idx) {
      var cols = [
        idx + 1,
        '"' + String(m.runnerName || '').replace(/"/g, '""') + '"',
        '"' + String(m.phone || '').replace(/"/g, '""') + '"',
        '"' + String(m.email || '').replace(/"/g, '""') + '"',
        m.distance || '',
        m.shirtSize || '',
        '"' + String(m.bibName || '').replace(/"/g, '""') + '"',
        m.status || '',
      ];
      lines.push(cols.join(','));
    });

    try {
      var blob = new Blob(['\uFEFF' + lines.join('\n')], {
        type: 'text/csv;charset=utf-8;',
      });
      var url = URL.createObjectURL(blob);
      var $a = $('<a>', {
        href: url,
        download: 'danh-sach-' + (g.code || 'nhom') + '.csv',
      }).appendTo('body');
      $a[0].click();
      $a.remove();
      URL.revokeObjectURL(url);
      showToast('Đã xuất danh sách ' + approved.length + ' VĐV ra tệp CSV!');
    } catch (_err) {
      showToast('Đã chuẩn bị danh sách ' + approved.length + ' VĐV (CSV).');
    }
  }

  function handleVerifyB2b(codeOverride) {
    var code =
      typeof codeOverride === 'string'
        ? codeOverride
        : R.state.corporateGiftCodeInput;
    code = String(code || '').trim().toUpperCase();
    R.state.corporateGiftCodeInput = code;
    if (!code) return;

    R.state.corporateIsChecking = true;
    R.state.corporateError = '';
    R.state.validationErrors = Object.assign({}, R.state.validationErrors, { b2b: '' });
    renderPage();

    api.corporate.validateGiftCode(code).then(function (res) {
      R.state.corporateIsChecking = false;
      if (res && res.success && res.data) {
        var c = res.data;
        R.state.corporateVerifiedData = c;
        R.state.runnerName = c.employeeName || '';
        R.state.email = c.workEmail || '';
        R.state.phone = c.phone || '';
        R.state.idCardNumber = c.idCard || '';
        R.state.runningClub = c.companyName || '';
        showToast('Đã xác thực nhân sự doanh nghiệp ' + (c.staffCode || c.code) + '!');
      } else {
        R.state.corporateVerifiedData = null;
        R.state.corporateError = (res && res.message) || 'Mã không hợp lệ.';
      }
      renderPage();
    });
  }

  function handleApplyCoupon() {
    var s = R.state;
    var p = R.getPricing();
    var code = String(s.couponCodeInput || '').trim().toUpperCase();
    s.couponCodeInput = code;
    if (!code) return;

    if (code === 'VMVIP2026' || code === 'RUNNER2026') {
      s.appliedCoupon = { code: code, discount: 100000 };
      s.couponMsg = {
        type: 'success',
        text: 'Áp dụng thành công! Giảm 100.000 VNĐ.',
      };
    } else if (code === 'EARLY10') {
      var off = Math.round(p.basePrice * 0.1);
      s.appliedCoupon = { code: code, percent: 10, discount: off };
      s.couponMsg = {
        type: 'success',
        text: 'Áp dụng thành công! Giảm 10% giá vé (-' + R.formatVnd(off) + ' đ).',
      };
    } else {
      s.appliedCoupon = null;
      s.couponMsg = {
        type: 'error',
        text: 'Mã không hợp lệ. Hãy thử: VMVIP2026 hoặc EARLY10.',
      };
    }
    renderPage();
  }

  function handleSaveRegistration(mode) {
    // mode: 'add-another' | 'confirm'
    var s = R.state;
    if (!R.validateStep(4)) {
      renderPage();
      showToast('Vui lòng kiểm tra và hoàn tất các mục cam kết bắt buộc.');
      return;
    }

    var p = R.getPricing();
    s.isSubmitting = true;
    s.validationErrors = Object.assign({}, s.validationErrors, { submit: '' });
    renderPage();

    var pkg = R.buildBibPackage();
    api.registrations
      .createUnpaidBib(pkg)
      .then(function (res) {
        s.isSubmitting = false;
        if (!res || !res.success) {
          s.validationErrors.submit = 'Không thể lưu phiếu đăng ký. Vui lòng thử lại.';
          renderPage();
          return;
        }
        VM.store.syncCartFromStorage();
        s.createdHoldBib = res.data;

        if (mode === 'add-another') {
          s.savedToCartToast =
            'Đã lưu BIB ' +
            pkg.distance +
            ' của VĐV ' +
            pkg.runnerName +
            ' (' +
            R.formatVnd(pkg.totalAmount) +
            ' đ) vào Giỏ hàng. Mời bạn nhập VĐV tiếp theo!';
          R.resetForm();
          s.currentStep = 2;
          renderPage();
          scrollTopSmooth();
          showToast('Đã lưu BIB vào Giỏ hàng! Sẵn sàng đăng ký VĐV tiếp theo.');
        } else if (p.isKun) {
          s.currentStep = 5;
          s.holdTimer = 1799;
          renderPage();
          scrollTopSmooth();
          showToast('Đăng ký vé Kun Marathon 1KM miễn phí thành công!');
        } else {
          showToast('Đã lưu phiếu giữ chỗ BIB! Đang chuyển tới Giỏ hàng...');
          window.location.href = VM.utils.url('cart');
        }
      })
      .catch(function () {
        s.isSubmitting = false;
        s.validationErrors.submit = 'Đã xảy ra sự cố kết nối khi lưu đơn đăng ký.';
        renderPage();
      });
  }

  function bindFieldEvents() {
    var $scope = $('#vm-reg-root, #vm-reg-modals-root');
    $scope.off('.vmRegField');

    var upperFields = {
      newGroupName: true,
      newGroupLeader: true,
      fptFullName: true,
      fptStaffCode: true,
      corporateGiftCodeInput: true,
      couponCodeInput: true,
      vatCompanyName: true,
      runnerName: true,
      bibCustomName: true,
      kunParentName: true,
      kunKidName: true,
      kunKidBibName: true,
    };

    var digitFields = {
      newGroupPasscode: true,
      fptInputOtp: true,
      favoriteBibInput: true,
      targetHours: true,
      targetMinutes: true,
    };

    $scope.on('input.vmRegField', '[data-reg-field]', function () {
      var $el = $(this);
      var field = String($el.data('reg-field'));
      if (!field) return;

      var val = String($el.val() || '');
      if (digitFields[field]) {
        val = val.replace(/\D/g, '');
        if ($el.val() !== val) $el.val(val);
      } else if (field === 'fptEmail') {
        val = val.toLowerCase().trim();
      } else if (upperFields[field]) {
        val = val.toUpperCase();
      }

      R.state[field] = val;

      if (field === 'targetHours' || field === 'targetMinutes') {
        R.state.targetPace = '';
      }

      if (field === 'leaderMemberSearch') {
        var cursorPos = this.selectionStart;
        renderModals();
        var $next = $('#vm-reg-modals-root [data-reg-field="leaderMemberSearch"]');
        if ($next.length) {
          $next.focus();
          if (typeof cursorPos === 'number') {
            $next[0].setSelectionRange(cursorPos, cursorPos);
          }
        }
        return;
      }

      if (field === 'groupSearchQuery') {
        var gPos = this.selectionStart;
        renderPage();
        var $gNext = $('#vm-reg-root [data-reg-field="groupSearchQuery"]');
        if ($gNext.length) {
          $gNext.focus();
          if (typeof gPos === 'number') {
            $gNext[0].setSelectionRange(gPos, gPos);
          }
        }
        return;
      }

      refreshFieldDependentButtons();
      updateBibPreviewLive();
    });

    $scope.on('change.vmRegField', 'select[data-reg-field]', function () {
      var field = String($(this).data('reg-field'));
      var val = $(this).val();
      if (field === 'dobDay' || field === 'dobMonth' || field === 'dobYear' || field === 'newGroupTarget') {
        R.state[field] = Number(val) || 0;
        if (field === 'dobDay' || field === 'dobMonth' || field === 'dobYear') {
          syncDobString();
          renderPage();
        }
      } else {
        R.state[field] = String(val || '');
      }
    });

    $scope.on('change.vmRegField', '[data-reg-check]', function () {
      var field = String($(this).data('reg-check'));
      R.state[field] = !!$(this).prop('checked');
      if (field === 'isVatInvoice') {
        renderPage();
      }
    });

    // Enter key support inside PIN modals
    $('#vm-reg-modals-root').on('keydown.vmRegField', '[data-reg-field="groupPasscodeInput"]', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        $('[data-reg-action="submit-group-pin"]').trigger('click');
      }
    });
    $('#vm-reg-modals-root').on('keydown.vmRegField', '[data-reg-field="leaderConsolePasscode"]', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleLeaderLogin(R.state.leaderConsolePasscode);
      }
    });
  }

  function bindActionEvents() {
    var $scope = $('#vm-reg-root, #vm-reg-modals-root');
    $scope.off('.vmRegAction');

    $scope.on('change.vmRegAction', 'select[data-reg-action="switch-race"]', function () {
      var newSlug = String($(this).val() || 'nhatrang');
      R.state.raceSlug = newSlug;
      VM.store.setActiveEdition(newSlug, R.state.editionYear, true);
      renderPage();
      showToast('Đã chuyển sang giải đấu /' + newSlug + '/' + R.state.editionYear + '/register/');
    });

    $scope.on('change.vmRegAction', 'input[type="radio"][data-reg-action="set-chronic"]', function () {
      R.state.hasChronicCondition = String($(this).val() || '');
      renderPage();
    });

    $scope.on('change.vmRegAction', 'input[type="radio"][data-reg-action="set-luggage"]', function () {
      R.state.luggageDrop = String($(this).val() || '');
      renderPage();
    });

    $scope.on('click.vmRegAction', '[data-reg-action]', function (e) {
      var $btn = $(this);
      var action = String($btn.data('reg-action'));
      var s = R.state;

      if (action === 'switch-race' || action === 'set-chronic' || action === 'set-luggage') {
        return;
      }

      if (action === 'bib-mode') {
        if ($(e.target).is('input[type="text"], button')) return;
        s.bibSelectionMode = String($btn.data('mode') || 'random');
        if (s.bibSelectionMode !== 'vip') {
          s.selectedVipBib = '';
          s.vipBibPrice = 0;
        }
        renderPage();
        return;
      }

      if (action === 'select-vip-bib') {
        e.stopPropagation();
        var bNum = String($btn.data('bib') || '');
        var bPrice = Number($btn.data('price') || 0);
        s.bibSelectionMode = 'vip';
        if (s.selectedVipBib === bNum) {
          s.selectedVipBib = '';
          s.vipBibPrice = 0;
        } else {
          s.selectedVipBib = bNum;
          s.vipBibPrice = bPrice;
        }
        renderPage();
        return;
      }

      if (action === 'check-fav-bib') {
        e.stopPropagation();
        var digits = String(s.favoriteBibInput || '').replace(/\D/g, '');
        if (digits.length < 2) {
          showToast('Vui lòng nhập ít nhất 2 chữ số yêu thích (tối đa 4 số).');
          return;
        }
        var favCode = R.getBibPrefix(s.selectedDistance) + digits;
        showToast('Số BIB yêu thích #' + favCode + ' hiện đang còn trống và đã được giữ tạm (+150.000 đ).');
        renderPage();
        return;
      }

      switch (action) {
        case 'autofill':
          R.quickAutofill();
          renderPage();
          showToast('Đã điền nhanh dữ liệu mẫu cho biểu mẫu đăng ký.');
          break;

        case 'toggle-spec':
          s.showWireframeAnnotations = !s.showWireframeAnnotations;
          renderPage();
          break;

        case 'dismiss-saved-toast':
          s.savedToCartToast = '';
          renderPage();
          break;

        case 'jump-step': {
          var targetStep = Number($btn.data('step') || 1);
          if (targetStep >= 1 && targetStep < s.currentStep) {
            s.currentStep = targetStep;
            renderPage();
            scrollTopSmooth();
          }
          break;
        }

        case 'prev-step':
          if (s.currentStep > 1) {
            s.currentStep -= 1;
            renderPage();
            scrollTopSmooth();
          }
          break;

        case 'next-step':
          if (R.validateStep(s.currentStep)) {
            if (s.currentStep < 4) {
              s.currentStep += 1;
              renderPage();
              scrollTopSmooth();
            }
          } else {
            renderPage();
            showToast('Vui lòng kiểm tra lại các trường thông tin bắt buộc.');
          }
          break;

        case 'select-category': {
          var cat = String($btn.data('category') || 'individual');
          s.selectedCategory = cat;
          s.validationErrors = {};
          if (cat === 'kun') {
            s.selectedDistance = '1KM';
          } else if (s.selectedDistance === '1KM') {
            s.selectedDistance = '42KM';
          }
          renderPage();
          break;
        }

        case 'select-distance': {
          var dist = String($btn.data('distance') || '42KM');
          s.selectedDistance = dist;
          if (dist !== '21KM' && dist !== '42KM') {
            s.shirtType = 'tshirt';
            s.finisherShirtSize = '';
          }
          s.selectedVipBib = '';
          s.vipBibPrice = 0;
          if (s.appliedCoupon && s.appliedCoupon.percent) {
            var nextP = R.getPricing();
            s.appliedCoupon.discount = nextP.couponDiscountAmount;
            s.couponMsg = {
              type: 'success',
              text: 'Áp dụng thành công! Giảm ' + s.appliedCoupon.percent + '% giá vé (-' + R.formatVnd(nextP.couponDiscountAmount) + ' đ).',
            };
          }
          renderPage();
          break;
        }

        case 'group-tab':
          s.groupActiveTab = String($btn.data('tab') || 'search');
          renderPage();
          break;

        case 'clear-group-search':
          s.groupSearchQuery = '';
          renderPage();
          break;

        case 'clear-selected-group':
          s.selectedGroup = null;
          s.groupClubName = '';
          renderPage();
          break;

        case 'open-group-pin': {
          var grpId = String($btn.data('group-id') || '');
          var grp = s.groups.find(function (g) {
            return g.id === grpId;
          });
          if (grp) {
            s.privateGroupModal = grp;
            s.groupPasscodeInput = '';
            s.groupPasscodeError = '';
            renderModals();
          }
          break;
        }

        case 'close-group-pin':
          s.privateGroupModal = null;
          s.groupPasscodeInput = '';
          s.groupPasscodeError = '';
          renderModals();
          break;

        case 'submit-group-pin': {
          var modalGrp = s.privateGroupModal;
          if (!modalGrp) break;
          var expectedPin = modalGrp.passcode || '1234';
          if (String(s.groupPasscodeInput || '').trim() === expectedPin) {
            s.selectedGroup = modalGrp;
            s.groupClubName = modalGrp.name;
            s.runningClub = modalGrp.name;
            s.privateGroupModal = null;
            s.groupPasscodeInput = '';
            s.groupPasscodeError = '';
            s.validationErrors = Object.assign({}, s.validationErrors, { groupClubName: '' });
            renderPage();
            showToast('Đã gửi yêu cầu gia nhập nhóm ' + modalGrp.name + '!');
          } else {
            s.groupPasscodeError = 'Mã PIN không chính xác. Gợi ý mẫu: ' + expectedPin;
            renderModals();
          }
          break;
        }

        case 'create-group': {
          if (!s.newGroupName.trim() || !s.newGroupLeader.trim() || s.newGroupPasscode.length < 4) {
            showToast('Vui lòng nhập đầy đủ Tên CLB, Đội trưởng và Mã PIN (4-6 số).');
            break;
          }
          s.isCreatingGroup = true;
          renderPage();
          var targetNum = Number(s.newGroupTarget) || 50;
          var discountPct = VM.data.calculateGroupDiscount
            ? VM.data.calculateGroupDiscount(targetNum)
            : 5;
          api.groups
            .create({
              name: s.newGroupName.trim().toUpperCase(),
              leaderName: s.newGroupLeader.trim().toUpperCase(),
              leaderPhone: s.newGroupPhone.trim(),
              targetCount: targetNum,
              discountPercent: discountPct,
              passcode: s.newGroupPasscode.trim(),
              cityId: s.raceSlug,
            })
            .then(function (res) {
              s.isCreatingGroup = false;
              if (res && res.success && res.data) {
                s.groups = [res.data].concat(s.groups);
                s.selectedGroup = res.data;
                s.groupClubName = res.data.name;
                s.runningClub = res.data.name;
                s.newGroupName = '';
                s.newGroupLeader = '';
                s.newGroupPhone = '';
                s.newGroupPasscode = '';
                showToast('Đã tạo & gia nhập nhóm ' + res.data.name + ' (#' + res.data.code + ')!');
              }
              renderPage();
            });
          break;
        }

        case 'open-leader-console':
          handleOpenLeaderConsole(String($btn.data('group-id') || ''));
          break;

        case 'close-leader-console':
          s.leaderConsoleGroup = null;
          s.leaderConsoleAuthenticated = false;
          s.leaderBulkCheckoutSuccess = false;
          renderModals();
          break;

        case 'leader-login':
          handleLeaderLogin(s.leaderConsolePasscode);
          break;

        case 'leader-quick-login':
          if (s.leaderConsoleGroup) {
            var qPin = s.leaderConsoleGroup.passcode || '2026';
            s.leaderConsolePasscode = qPin;
            handleLeaderLogin(qPin);
          }
          break;

        case 'leader-toggle-lock':
          if (!s.leaderConsoleGroup) break;
          api.groups.toggleLock(s.leaderConsoleGroup.id).then(function (res) {
            if (res && res.success && res.data) {
              s.leaderConsoleGroup = res.data;
              refreshGroupsFromApi().then(renderPage);
              showToast(res.data.isLocked ? 'Đã khóa cổng gia nhập nhóm.' : 'Đã mở lại cổng gia nhập nhóm.');
            }
          });
          break;

        case 'leader-approve': {
          if (!s.leaderConsoleGroup) break;
          var aId = String($btn.data('member-id') || '');
          api.groups.approveMember(s.leaderConsoleGroup.id, aId).then(function (res) {
            if (res && res.success) {
              s.leaderGroupMembers = res.data || [];
              refreshGroupsFromApi().then(renderPage);
              showToast('Đã duyệt thành viên vào danh sách chính thức.');
            }
          });
          break;
        }

        case 'leader-reject': {
          if (!s.leaderConsoleGroup) break;
          var rId = String($btn.data('member-id') || '');
          api.groups.rejectMember(s.leaderConsoleGroup.id, rId).then(function (res) {
            if (res && res.success) {
              s.leaderGroupMembers = res.data || [];
              refreshGroupsFromApi().then(renderPage);
              showToast('Đã loại thành viên khỏi nhóm.');
            }
          });
          break;
        }

        case 'leader-approve-all':
          if (!s.leaderConsoleGroup) break;
          api.groups.approveAll(s.leaderConsoleGroup.id).then(function (res) {
            if (res && res.success) {
              s.leaderGroupMembers = res.data || [];
              refreshGroupsFromApi().then(renderPage);
              showToast('Đã duyệt toàn bộ thành viên chờ duyệt!');
            }
          });
          break;

        case 'leader-bulk-checkout':
          s.leaderBulkCheckoutSuccess = true;
          renderModals();
          showToast('Đã chốt danh sách và tạo giao dịch Bulk Checkout thành công!');
          break;

        case 'leader-export-csv':
          handleExportCsv();
          break;

        case 'leader-back-console':
          s.leaderBulkCheckoutSuccess = false;
          renderModals();
          break;

        case 'fpt-send-otp':
          if (!s.fptEmail || !s.fptFullName || !s.fptStaffCode) {
            s.fptOtpError = 'Vui lòng nhập đầy đủ Họ tên, Mã nhân viên và Email công vụ FPT.';
            renderPage();
            break;
          }
          s.fptIsSubmitting = true;
          s.fptOtpError = '';
          renderPage();
          api.fpt
            .sendOtp({
              fullName: s.fptFullName,
              phone: s.fptPhone,
              email: s.fptEmail,
              unit: s.fptUnit,
              staffCode: s.fptStaffCode,
            })
            .then(function (res) {
              s.fptIsSubmitting = false;
              if (res && res.success && res.data) {
                s.fptIsOtpSent = true;
                s.fptInputOtp = '';
                s.fptSimulatedEmailModal = {
                  show: true,
                  email: s.fptEmail,
                  fullName: s.fptFullName,
                  unit: s.fptUnit,
                  staffCode: s.fptStaffCode,
                  otp: res.data.otp,
                };
                startFptCountdown(60);
                renderPage();
                showToast('Đã gửi mã OTP tới hộp thư công vụ FPT!');
              } else {
                s.fptOtpError = (res && res.message) || 'Không thể gửi OTP.';
                renderPage();
              }
            });
          break;

        case 'fpt-open-inbox':
          if (s.fptSimulatedEmailModal) {
            s.fptSimulatedEmailModal.show = true;
            renderModals();
          }
          break;

        case 'close-fpt-inbox':
          if (s.fptSimulatedEmailModal) {
            s.fptSimulatedEmailModal.show = false;
            renderModals();
          }
          break;

        case 'autofill-fpt-otp':
          if (s.fptSimulatedEmailModal && s.fptSimulatedEmailModal.otp) {
            s.fptInputOtp = s.fptSimulatedEmailModal.otp;
            s.fptSimulatedEmailModal.show = false;
            renderPage();
            showToast('Đã tự động điền mã OTP FPT.');
          }
          break;

        case 'fpt-verify-otp':
          s.fptIsSubmitting = true;
          s.fptOtpError = '';
          renderPage();
          api.fpt.verifyOtp(s.fptEmail, s.fptInputOtp).then(function (res) {
            s.fptIsSubmitting = false;
            if (res && res.success && res.data) {
              s.fptVerifiedData = res.data;
              s.runnerName = res.data.fullName || '';
              s.email = res.data.email || '';
              s.phone = res.data.phone || '';
              s.runningClub = 'FPT - ' + (res.data.unit || 'FPT');
              s.validationErrors = Object.assign({}, s.validationErrors, { fpt: '' });
              if (fptInterval) {
                window.clearInterval(fptInterval);
                fptInterval = null;
              }
              s.fptOtpCountdown = 0;
              showToast('Xác thực nhân viên FPT thành công! Đã áp dụng ưu đãi -20%.');
            } else {
              s.fptOtpError = (res && res.message) || 'Mã OTP không chính xác.';
            }
            renderPage();
          });
          break;

        case 'fpt-reset':
          s.fptVerifiedData = null;
          s.fptIsOtpSent = false;
          s.fptInputOtp = '';
          s.fptOtpError = '';
          s.fptSimulatedEmailModal = null;
          if (fptInterval) {
            window.clearInterval(fptInterval);
            fptInterval = null;
          }
          s.fptOtpCountdown = 0;
          renderPage();
          break;

        case 'b2b-verify':
          handleVerifyB2b();
          break;

        case 'b2b-quick':
          handleVerifyB2b(String($btn.data('code') || ''));
          break;

        case 'b2b-reset':
          s.corporateVerifiedData = null;
          s.corporateError = '';
          s.runnerName = '';
          s.email = '';
          s.phone = '';
          s.idCardNumber = '';
          renderPage();
          break;

        case 'set-kun-gender':
          s.kunKidGender = String($btn.data('gender') || 'M');
          renderPage();
          break;

        case 'set-kun-shirt':
          s.kunKidShirtSize = String($btn.data('size') || 'SIZE 8');
          renderPage();
          break;

        case 'set-gender':
          s.gender = String($btn.data('gender') || 'M');
          renderPage();
          break;

        case 'set-shirt-type':
          s.shirtType = String($btn.data('type') || 'tshirt');
          renderPage();
          break;

        case 'toggle-size-chart':
          s.showSizeChart = !s.showSizeChart;
          renderPage();
          break;

        case 'set-shirt-size':
          s.shirtSize = String($btn.data('size') || 'L');
          renderPage();
          break;

        case 'toggle-finisher-chart':
          s.showFinisherSizeChart = !s.showFinisherSizeChart;
          renderPage();
          break;

        case 'set-finisher-size':
          s.finisherShirtSize = String($btn.data('size') || 'L');
          renderPage();
          break;

        case 'set-blood':
          s.bloodType = String($btn.data('blood') || '');
          renderPage();
          break;

        case 'set-pace': {
          var pace = String($btn.data('pace') || '');
          s.targetPace = pace;
          var parts = pace.split(':');
          s.targetHours = parts[0] || '';
          s.targetMinutes = parts[1] || '';
          renderPage();
          break;
        }

        case 'set-pickup':
          s.racekitPickupTime = String($btn.data('pickup') || '');
          renderPage();
          break;

        case 'toggle-hotel-room': {
          var hId = String($btn.data('hotel-id') || 'none');
          var rType = String($btn.data('room-type') || 'deluxe_double');
          var hPrice = Number($btn.data('price') || 0);
          if (s.selectedHotel === hId && s.hotelRoomType === rType) {
            s.selectedHotel = 'none';
            s.hotelPrice = 0;
          } else {
            s.selectedHotel = hId;
            s.hotelRoomType = rType;
            s.hotelPrice = hPrice;
          }
          renderPage();
          break;
        }

        case 'shuttle-qty': {
          var sDelta = Number($btn.data('delta') || 0);
          s.shuttleBusQty = Math.max(0, Math.min(10, Number(s.shuttleBusQty || 0) + sDelta));
          renderPage();
          break;
        }

        case 'merch-qty': {
          var mId = String($btn.data('id') || '');
          var mDelta = Number($btn.data('delta') || 0);
          if (!mId) break;
          var curQty = Number(s.merchQuantities[mId] || 0);
          s.merchQuantities[mId] = Math.max(0, Math.min(20, curQty + mDelta));
          renderPage();
          break;
        }

        case 'apply-coupon':
          handleApplyCoupon();
          break;

        case 'add-another':
          handleSaveRegistration('add-another');
          break;

        case 'confirm-reservation':
          handleSaveRegistration('confirm');
          break;

        case 'copy-code': {
          var codeText = String($btn.data('code') || '');
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(codeText).catch(function () {});
          }
          s.copiedCode = true;
          renderPage();
          showToast('Đã sao chép mã: ' + codeText);
          window.setTimeout(function () {
            s.copiedCode = false;
            if (s.currentStep === 5) renderPage();
          }, 2000);
          break;
        }

        case 'register-another':
          R.resetForm();
          s.currentStep = 1;
          renderPage();
          scrollTopSmooth();
          break;

        default:
          break;
      }
    });
  }

  VM.pages.register = {
    init: function () {
      readRegistrationRoute();
      $(window).off('popstate.vmRegister').on('popstate.vmRegister', function () {
        readRegistrationRoute();
        VM.store.emit('city');
        renderPage();
      });

      VM.components.header.render('#vm-header-root', { isPageMode: true });
      VM.components.footer.mount('#vm-footer-root');
      applyWireframeGrid();

      renderPage();
      bindFieldEvents();
      bindActionEvents();

      Promise.all([
        api.events.getAll(),
        api.pricing.getTiers(),
        api.groups.getAll(),
        api.auth.getCurrentUser(),
      ]).then(function (results) {
        var evRes = results[0];
        var prRes = results[1];
        var grpRes = results[2];
        var authRes = results[3];

        if (evRes && evRes.success && Array.isArray(evRes.data) && evRes.data.length) {
          R.state.cities = evRes.data;
        }
        if (prRes && prRes.success && Array.isArray(prRes.data) && prRes.data.length) {
          R.state.pricingTiers = prRes.data;
        }
        if (grpRes && grpRes.success && Array.isArray(grpRes.data)) {
          R.state.groups = grpRes.data;
        }
        if (authRes && authRes.success && authRes.data) {
          VM.store.setUser(authRes.data);
        }
        renderPage();
      });

      VM.store.subscribe(function (topic) {
        if (topic === 'auth' || topic === 'cart' || topic === 'city') {
          VM.components.header.render('#vm-header-root', { isPageMode: true });
          if (topic === 'city') VM.components.footer.mount('#vm-footer-root');
        } else if (topic === 'phase') {
          VM.components.header.render('#vm-header-root', { isPageMode: true });
          renderPage();
        } else if (topic === 'grid') {
          applyWireframeGrid();
        }
      });
    },
  };

  $(function () {
    VM.pages.register.init();
  });
})(window, jQuery);
