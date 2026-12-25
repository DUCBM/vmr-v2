(function (window) {
  'use strict';

  var VM = window.VM;
  VM.register = VM.register || {};

  function createInitialState(raceSlug) {
    return {
      raceSlug: raceSlug || 'nhatrang',
      currentStep: 1,
      showWireframeAnnotations: true,
      showSizeChart: false,
      showFinisherSizeChart: false,
      savedToCartToast: '',

      cities: (VM.data.EVENT_CITIES || []).slice(),
      pricingTiers: (VM.data.PRICING_DATA || []).slice(),
      groups: [],

      // Step 1
      selectedDistance: '42KM',
      selectedCategory: 'individual', // individual | group | fpt | b2b | kun
      groupClubName: '',

      // Group management
      selectedGroup: null,
      groupSearchQuery: '',
      groupActiveTab: 'search',
      privateGroupModal: null,
      groupPasscodeInput: '',
      groupPasscodeError: '',
      newGroupName: '',
      newGroupLeader: '',
      newGroupPhone: '',
      newGroupTarget: 50,
      newGroupPasscode: '',
      isCreatingGroup: false,

      // Leader console
      leaderConsoleGroup: null,
      leaderConsolePasscode: '',
      leaderConsoleError: '',
      leaderConsoleAuthenticated: false,
      leaderGroupMembers: [],
      isLoadingMembers: false,
      leaderMemberSearch: '',
      leaderBulkCheckoutSuccess: false,

      // Corporate B2B
      corporateGiftCodeInput: 'VCB-10829',
      corporateVerifiedData: null,
      corporateError: '',
      corporateIsChecking: false,

      // FPT verification
      fptFullName: 'LÊ QUỐC TUẤN',
      fptPhone: '0903.889.911',
      fptEmail: 'tuan.le@fpt.com',
      fptUnit: 'FSOFT',
      fptStaffCode: 'TUANLQ2',
      fptIsOtpSent: false,
      fptOtpCountdown: 0,
      fptInputOtp: '',
      fptVerifiedData: null,
      fptIsSubmitting: false,
      fptOtpError: '',
      fptSimulatedEmailModal: null,

      // Kun Kids
      kunParentName: '',
      kunParentPhone: '',
      kunParentEmail: '',
      kunParentIdCard: '',
      kunParentRelationship: 'Mẹ',
      kunKidName: '',
      kunKidDob: '2018-06-01',
      kunKidGender: '',
      kunKidShirtSize: '',
      kunKidBibName: '',

      // Step 2
      runnerName: '',
      gender: '',
      dateOfBirth: '',
      dobDay: 0,
      dobMonth: 0,
      dobYear: 0,
      idCardNumber: '',
      nationality: 'Việt Nam',
      phone: '',
      email: '',
      province: '',
      occupation: '',
      bibCustomName: '',
      targetPace: '',
      targetHours: '',
      targetMinutes: '',
      runningClub: '',
      shirtType: '',
      shirtSize: '',
      finisherShirtSize: '',
      emergencyName: '',
      emergencyPhone: '',
      bloodType: '',
      hasChronicCondition: '',
      medicalNotes: '',
      luggageDrop: '',
      racekitPickupTime: '',

      // Step 3
      bibSelectionMode: 'random', // random | favorite | vip
      favoriteBibInput: '',
      selectedVipBib: '',
      vipBibPrice: 0,
      selectedHotel: 'none',
      hotelRoomType: 'deluxe_double',
      hotelPrice: 0,
      shuttleBusQty: 0,
      merchQuantities: {
        merch_cap: 0,
        merch_mug: 0,
        merch_jacket: 0,
        merch_belt: 0,
        merch_photo_ai: 0,
        merch_medal_engrave: 0,
      },

      // Step 4
      waiverHealthAgreed: false,
      waiverTermsAgreed: true,
      waiverAccurateAgreed: false,
      isVatInvoice: false,
      vatTaxCode: '',
      vatCompanyName: '',
      vatAddress: '',
      couponCodeInput: '',
      appliedCoupon: null,
      couponMsg: null,

      // Submission & Step 5
      validationErrors: {},
      isSubmitting: false,
      createdHoldBib: null,
      copiedCode: false,
      holdTimer: 1799,
    };
  }

  var state = createInitialState('nhatrang');

  function getCurrentCity() {
    return (
      state.cities.find(function (c) {
        return c.id === state.raceSlug;
      }) || {
        id: state.raceSlug || 'nhatrang',
        name: 'NHA TRANG',
        date: '23/08/2026',
        active: true,
        status: 'registering',
      }
    );
  }

  function getBibPrefix(dist) {
    if (dist === '5KM') return '5';
    if (dist === '10KM' || dist === '6KM') return '6';
    if (dist === '21KM') return '8';
    if (dist === '42KM') return '9';
    return '8';
  }

  function getPricing() {
    var isKun = state.selectedCategory === 'kun';
    var effectiveDistance = isKun ? '1KM' : state.selectedDistance;
    var tier =
      state.pricingTiers.find(function (p) {
        return p.distance === effectiveDistance;
      }) || {
        distance: effectiveDistance,
        price: isKun ? '0 (MIỄN PHÍ)' : '990.000',
        priceNum: isKun ? 0 : 990000,
      };
    var basePrice = isKun ? 0 : tier.priceNum || 990000;
    var discountRate = 0;
    if (state.selectedCategory === 'group') {
      discountRate = state.selectedGroup ? (state.selectedGroup.discountPercent || 0) / 100 : 0.1;
    } else if (state.selectedCategory === 'fpt') {
      discountRate = 0.2;
    } else if (state.selectedCategory === 'b2b') {
      discountRate = state.corporateVerifiedData ? state.corporateVerifiedData.discountPercent / 100 : 0.15;
    } else if (isKun) {
      discountRate = 1.0;
    }
    var discountedTicketPrice = isKun ? 0 : Math.round(basePrice * (1 - discountRate));
    var discountAmount = isKun ? 0 : basePrice - discountedTicketPrice;

    var merchItems = VM.data.REG_MERCHANDISE_ITEMS || [];
    var merchTotal = 0;
    if (!isKun) {
      Object.keys(state.merchQuantities).forEach(function (id) {
        var qty = state.merchQuantities[id] || 0;
        if (qty > 0) {
          var found = merchItems.find(function (m) {
            return m.id === id;
          });
          if (found) merchTotal += found.price * qty;
        }
      });
    }

    var hotelTotal = isKun ? 0 : Number(state.hotelPrice || 0);
    var shuttleTotal = isKun ? 0 : Number(state.shuttleBusQty || 0) * 250000;
    var bibExtraTotal = isKun
      ? 0
      : state.bibSelectionMode === 'vip'
      ? Number(state.vipBibPrice || 0)
      : state.bibSelectionMode === 'favorite'
      ? 150000
      : 0;
    var couponDiscountAmount = 0;
    if (!isKun && state.appliedCoupon) {
      if (state.appliedCoupon.percent) {
        couponDiscountAmount = Math.round(basePrice * (state.appliedCoupon.percent / 100));
      } else {
        couponDiscountAmount = Number(state.appliedCoupon.discount || 0);
      }
      couponDiscountAmount = Math.min(couponDiscountAmount, Math.max(0, discountedTicketPrice + totalOptionalServicesPreview()));
    }
    function totalOptionalServicesPreview() {
      return merchTotal + hotelTotal + shuttleTotal + bibExtraTotal;
    }
    var totalOptionalServices = merchTotal + hotelTotal + shuttleTotal + bibExtraTotal;
    var finalTotalAmount = Math.max(0, discountedTicketPrice + totalOptionalServices - couponDiscountAmount);
    var usdAmount = (finalTotalAmount / 25000).toFixed(2);

    return {
      isKun: isKun,
      effectiveDistance: effectiveDistance,
      basePrice: basePrice,
      discountRate: discountRate,
      discountedTicketPrice: discountedTicketPrice,
      discountAmount: discountAmount,
      merchTotal: merchTotal,
      hotelTotal: hotelTotal,
      shuttleTotal: shuttleTotal,
      bibExtraTotal: bibExtraTotal,
      couponDiscountAmount: couponDiscountAmount,
      totalOptionalServices: totalOptionalServices,
      finalTotalAmount: finalTotalAmount,
      usdAmount: usdAmount,
    };
  }

  function getAgeGroup() {
    if (!state.dobYear || Number(state.dobYear) === 0) return '';
    var age = 2026 - Number(state.dobYear);
    if (age < 30) return 'Dưới 30 tuổi';
    if (age <= 39) return '31 - 39';
    if (age <= 49) return '40 - 49';
    if (age <= 59) return '50 - 59';
    return 'Từ 60 tuổi trở lên';
  }

  function getCorral() {
    if (state.selectedCategory === 'kun') return 'Corral Kun Kids (Xuất phát an toàn)';
    var pace = state.targetPace || (state.targetHours ? state.targetHours + ':' + (state.targetMinutes || '00') : '');
    if (state.selectedDistance === '42KM') {
      if (pace.indexOf('3:00') !== -1 || pace.indexOf('3:15') !== -1 || pace.indexOf('3:30') !== -1) return 'Corral A (Sub 3:30)';
      if (pace.indexOf('3:45') !== -1 || pace.indexOf('4:00') !== -1) return 'Corral B (Sub 4:00)';
      return 'Corral C (General)';
    }
    if (state.selectedDistance === '21KM') {
      if (pace.indexOf('1:45') !== -1 || pace.indexOf('1:50') !== -1) return 'Corral A (Sub 1:50)';
      if (pace.indexOf('2:00') !== -1) return 'Corral B (Sub 2:00)';
      return 'Corral C (General)';
    }
    return 'Corral Chung';
  }

  function getVipBibsByPrice() {
    var prefix = getBibPrefix(state.selectedDistance);
    var templates = VM.data.REG_VIP_BIB_TEMPLATES || {};
    var res = {};
    Object.keys(templates).forEach(function (priceStr) {
      res[priceStr] = templates[priceStr].map(function (b) {
        return prefix + b;
      });
    });
    return res;
  }

  function getFilteredGroups() {
    var q = (state.groupSearchQuery || '').toLowerCase().trim();
    if (!q) return state.groups;
    return state.groups.filter(function (g) {
      return (
        g.name.toLowerCase().indexOf(q) !== -1 ||
        g.code.toLowerCase().indexOf(q) !== -1 ||
        g.leaderName.toLowerCase().indexOf(q) !== -1
      );
    });
  }

  function formatTimer(sec) {
    var sTotal = Math.max(0, Number(sec) || 0);
    var m = Math.floor(sTotal / 60);
    var s = sTotal % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function formatVnd(n) {
    return Number(n || 0).toLocaleString('vi-VN');
  }

  function buildBibPackage() {
    var p = getPricing();
    var merchCatalog = VM.data.REG_MERCHANDISE_ITEMS || [];
    var attachedMerch = [];
    Object.keys(state.merchQuantities).forEach(function (id) {
      var qty = state.merchQuantities[id] || 0;
      if (qty > 0) {
        var item = merchCatalog.find(function (m) {
          return m.id === id;
        });
        var uPrice = item ? item.price : 0;
        attachedMerch.push({
          id: id,
          name: item ? item.name : id,
          qty: qty,
          unitPrice: uPrice,
          totalPrice: uPrice * qty,
        });
      }
    });

    var hotels = VM.data.REG_OFFICIAL_HOTELS || [];
    var chosenHotel = hotels.find(function (h) {
      return h.id === state.selectedHotel;
    });
    var chosenRoom = chosenHotel
      ? chosenHotel.rooms.find(function (r) {
          return r.type === state.hotelRoomType;
        })
      : null;
    var hotelName = chosenHotel
      ? chosenHotel.name + ' (' + (chosenRoom ? chosenRoom.label : '') + ')'
      : '';

    var prefix = getBibPrefix(state.selectedDistance);
    var selectedVip = '';
    if (state.bibSelectionMode === 'vip' && state.selectedVipBib) {
      selectedVip = state.selectedVipBib;
    } else if (state.bibSelectionMode === 'favorite' && state.favoriteBibInput) {
      selectedVip = prefix + state.favoriteBibInput;
    }

    return {
      runnerName: (p.isKun ? state.kunKidName : state.runnerName).trim().toUpperCase() || 'VẬN ĐỘNG VIÊN',
      bibName: (p.isKun ? state.kunKidBibName : state.bibCustomName).trim().toUpperCase(),
      distance: p.isKun ? '1KM' : state.selectedDistance,
      category: state.selectedCategory,
      gender: (p.isKun ? state.kunKidGender : state.gender) || 'M',
      shirtType: p.isKun ? 'tshirt' : state.shirtType || 'tshirt',
      shirtSize: p.isKun ? state.kunKidShirtSize || 'SIZE 8' : state.shirtSize || 'L',
      finisherShirtSize:
        state.selectedDistance === '21KM' || state.selectedDistance === '42KM'
          ? state.finisherShirtSize
          : '',
      price: p.discountedTicketPrice,
      totalAmount: p.finalTotalAmount,
      selectedVipBib: selectedVip,
      vipBibPrice: p.bibExtraTotal,
      selectedHotelName: hotelName,
      hotelRoomType: state.hotelRoomType,
      hotelPrice: p.hotelTotal,
      shuttleBusQty: p.isKun ? 0 : state.shuttleBusQty,
      shuttleBusPrice: p.shuttleTotal,
      merchItems: attachedMerch,
    };
  }

  function validateStep(step) {
    var errs = {};
    if (step === 1) {
      if (state.selectedCategory === 'group' && !state.selectedGroup && !state.groupClubName.trim()) {
        errs.groupClubName = 'Vui lòng tìm và nhập mã PIN để gia nhập nhóm CLB, hoặc đăng ký mở nhóm mới';
      }
      if (state.selectedCategory === 'fpt') {
        if (!state.fptVerifiedData || !state.fptVerifiedData.isVerified) {
          errs.fpt = 'Vui lòng hoàn tất khai báo và xác thực OTP qua Email công vụ FPT trước khi tiếp tục!';
        }
      }
      if (state.selectedCategory === 'b2b') {
        if (!state.corporateVerifiedData) {
          errs.b2b = 'Vui lòng nhập và xác thực Mã Gift Code tài trợ của Doanh nghiệp trước khi tiếp tục!';
        }
      }
    }

    if (step === 2) {
      if (state.selectedCategory === 'kun') {
        if (!state.kunParentName.trim()) errs.kunParentName = 'Vui lòng nhập họ tên Phụ huynh / Người giám hộ';
        if (!state.kunParentPhone.trim() || state.kunParentPhone.replace(/\D/g, '').length < 9) {
          errs.kunParentPhone = 'Vui lòng nhập số điện thoại Phụ huynh chính xác';
        }
        if (!state.kunParentIdCard.trim() || state.kunParentIdCard.length < 9) {
          errs.kunParentIdCard = 'Vui lòng nhập CCCD Phụ huynh (9 - 12 số)';
        }
        if (!state.kunParentEmail.trim() || state.kunParentEmail.indexOf('@') === -1) {
          errs.kunParentEmail = 'Vui lòng nhập Email phụ huynh để nhận mã vé QR';
        }
        if (!state.kunKidName.trim()) errs.kunKidName = 'Vui lòng nhập họ và tên VĐV Nhí';
        if (!state.kunKidDob.trim()) errs.kunKidDob = 'Vui lòng chọn ngày sinh của bé (từ 6 - 10 tuổi)';
      } else {
        if (!state.runnerName.trim()) errs.runnerName = 'Vui lòng nhập họ và tên vận động viên';
        if (!state.idCardNumber.trim() || state.idCardNumber.length < 9) {
          errs.idCardNumber = 'Vui lòng nhập CCCD / Hộ chiếu hợp lệ (9 - 12 ký tự)';
        }
        if (!state.phone.trim() || state.phone.replace(/\D/g, '').length < 9) {
          errs.phone = 'Vui lòng nhập số điện thoại liên hệ chính xác';
        }
        if (!state.email.trim() || state.email.indexOf('@') === -1) {
          errs.email = 'Vui lòng nhập địa chỉ email nhận vé và QR Check-in';
        }
        if (!state.gender) errs.gender = 'Vui lòng chọn giới tính (Nam hoặc Nữ)';
        if ((state.selectedDistance === '21KM' || state.selectedDistance === '42KM') && !state.shirtType) {
          errs.shirtType = 'Vui lòng chọn kiểu dáng áo thi đấu (Áo Singlet hoặc Áo T-Shirt)';
        }
        if (!state.shirtSize) errs.shirtSize = 'Vui lòng chọn kích cỡ áo thi đấu';
        if ((state.selectedDistance === '21KM' || state.selectedDistance === '42KM') && !state.finisherShirtSize) {
          errs.finisherShirtSize = 'Vui lòng chọn kích cỡ áo Finisher hoàn thành';
        }
        if (!state.dobDay || !state.dobMonth || !state.dobYear || Number(state.dobYear) === 0) {
          errs.dob = 'Vui lòng chọn đầy đủ ngày, tháng, năm sinh';
        }
        if (!state.province) errs.province = 'Vui lòng chọn tỉnh / thành phố';
        if (!state.emergencyName.trim()) errs.emergencyName = 'Vui lòng nhập tên người thân liên hệ khẩn cấp';
        if (!state.emergencyPhone.trim()) {
          errs.emergencyPhone = 'Vui lòng nhập SĐT người liên hệ khẩn cấp';
        } else if (state.phone.trim() && state.emergencyPhone.replace(/\D/g, '') === state.phone.replace(/\D/g, '')) {
          errs.emergencyPhone = 'Số điện thoại khẩn cấp không được trùng với số điện thoại đăng ký';
        }
      }
    }

    if (step === 4) {
      if (!state.waiverHealthAgreed) {
        errs.waiverHealth =
          state.selectedCategory === 'kun'
            ? 'Phụ huynh cần cam kết bé đủ sức khỏe tham gia chạy cự ly 1KM'
            : 'Bạn cần cam kết đủ sức khỏe tham gia cự ly đã chọn';
      }
      if (!state.waiverTermsAgreed && state.selectedCategory !== 'kun') {
        errs.waiverTerms = 'Bạn cần đồng ý với Điều lệ thi đấu giải chạy';
      }
      if (!state.waiverAccurateAgreed) {
        errs.waiverAccurate = 'Bạn cần xác nhận thông tin đã cung cấp là chính xác';
      }
      if (state.isVatInvoice && state.selectedCategory !== 'kun') {
        if (!state.vatTaxCode.trim()) errs.vatTaxCode = 'Vui lòng nhập mã số thuế';
        if (!state.vatCompanyName.trim()) errs.vatCompanyName = 'Vui lòng nhập tên công ty';
        if (!state.vatAddress.trim()) errs.vatAddress = 'Vui lòng nhập địa chỉ xuất hóa đơn';
      }
    }

    state.validationErrors = errs;
    return Object.keys(errs).length === 0;
  }

  function quickAutofill() {
    if (state.selectedCategory === 'kun') {
      state.kunParentName = 'TRẦN THU HÀ';
      state.kunParentPhone = '0903.889.911';
      state.kunParentEmail = 'ha.tran@runner.vn';
      state.kunParentIdCard = '079091008899';
      state.kunParentRelationship = 'Mẹ';
      state.kunKidName = 'NGUYỄN GIA BẢO';
      state.kunKidDob = '2018-05-12';
      state.kunKidGender = 'M';
      state.kunKidShirtSize = 'SIZE 8';
      state.kunKidBibName = 'GIA BAO';
      state.runnerName = 'NGUYỄN GIA BẢO';
      state.phone = '0903.889.911';
      state.email = 'ha.tran@runner.vn';
      state.waiverHealthAgreed = true;
      state.waiverTermsAgreed = true;
      state.waiverAccurateAgreed = true;
      state.validationErrors = {};
      return;
    }

    if (state.selectedCategory === 'fpt') {
      var demoFpt = {
        fullName: 'LÊ QUỐC TUẤN',
        phone: '0903.889.911',
        email: 'tuan.le@fpt.com',
        unit: 'FSOFT',
        staffCode: 'TUANLQ2',
        isVerified: true,
        verificationCode: 'FPT-STAFF-FSOFT-TUANLQ2',
      };
      state.fptFullName = demoFpt.fullName;
      state.fptPhone = demoFpt.phone;
      state.fptEmail = demoFpt.email;
      state.fptUnit = demoFpt.unit;
      state.fptStaffCode = demoFpt.staffCode;
      state.fptVerifiedData = demoFpt;
      state.runnerName = demoFpt.fullName;
      state.email = demoFpt.email;
      state.phone = demoFpt.phone;
    } else if (state.selectedCategory === 'b2b') {
      var demoB2b = VM.data.MOCK_CORPORATE_GIFT_CODES[0];
      state.corporateGiftCodeInput = demoB2b.code;
      state.corporateVerifiedData = demoB2b;
      state.runnerName = demoB2b.employeeName;
      state.email = demoB2b.workEmail;
      state.phone = demoB2b.phone;
      state.idCardNumber = demoB2b.idCard;
      state.runningClub = demoB2b.companyName;
    } else {
      state.runnerName = 'NGUYỄN HOÀNG LONG';
      state.email = 'hoanglong.runner@vnexpress.net';
      state.phone = '0912.345.678';
    }

    state.gender = 'M';
    state.dateOfBirth = '1992-10-15';
    state.dobDay = 15;
    state.dobMonth = 10;
    state.dobYear = 1992;
    state.occupation = 'Công nghệ thông tin / Phần mềm';
    state.hasChronicCondition = 'no';
    state.targetHours = '03';
    state.targetMinutes = '45';
    state.targetPace = '03:45';
    state.luggageDrop = 'yes';
    state.racekitPickupTime = 'sat_pm';
    if (!state.idCardNumber) state.idCardNumber = '079092008899';
    state.province = 'Hà Nội';
    state.bibCustomName = 'HOANG LONG';
    if (state.groups.length > 0 && state.selectedCategory === 'group') {
      state.selectedGroup = state.groups[0];
      state.groupClubName = state.groups[0].name;
      state.runningClub = state.groups[0].name;
    }
    state.shirtType = state.selectedDistance === '21KM' || state.selectedDistance === '42KM' ? 'singlet' : 'tshirt';
    state.shirtSize = 'L';
    state.finisherShirtSize = 'L';
    state.emergencyName = 'Trần Thu Hà (Vợ)';
    state.emergencyPhone = '0903.889.911';
    state.bloodType = 'O';
    state.medicalNotes = 'Không có tiền sử dị ứng, thể lực sẵn sàng.';
    state.waiverHealthAgreed = true;
    state.waiverTermsAgreed = true;
    state.waiverAccurateAgreed = true;
    state.validationErrors = {};
    state.bibSelectionMode = 'random';
    state.selectedVipBib = '';
    state.vipBibPrice = 0;
    state.favoriteBibInput = '';
    state.selectedHotel = 'none';
    state.hotelRoomType = 'deluxe_double';
    state.hotelPrice = 0;
    state.shuttleBusQty = 0;
    state.merchQuantities = {};
  }

  function resetForm() {
    state.runnerName = '';
    state.idCardNumber = '';
    state.phone = '';
    state.email = '';
    state.bibCustomName = '';
    state.emergencyName = '';
    state.emergencyPhone = '';
    state.selectedGroup = null;
    state.groupClubName = '';
    state.runningClub = '';
    state.corporateVerifiedData = null;
    state.corporateError = '';
    state.corporateGiftCodeInput = '';
    state.fptVerifiedData = null;
    state.fptIsOtpSent = false;
    state.fptInputOtp = '';
    state.fptOtpError = '';
    state.kunParentName = '';
    state.kunParentPhone = '';
    state.kunParentEmail = '';
    state.kunParentIdCard = '';
    state.kunKidName = '';
    state.kunKidBibName = '';
    state.kunKidGender = '';
    state.kunKidShirtSize = '';
    state.gender = '';
    state.shirtType = '';
    state.shirtSize = '';
    state.finisherShirtSize = '';
    state.dateOfBirth = '';
    state.dobDay = 0;
    state.dobMonth = 0;
    state.dobYear = 0;
    state.province = '';
    state.occupation = '';
    state.bloodType = '';
    state.hasChronicCondition = '';
    state.targetHours = '';
    state.targetMinutes = '';
    state.targetPace = '';
    state.luggageDrop = '';
    state.racekitPickupTime = '';
    state.bibSelectionMode = 'random';
    state.selectedVipBib = '';
    state.vipBibPrice = 0;
    state.favoriteBibInput = '';
    state.selectedHotel = 'none';
    state.hotelRoomType = 'deluxe_double';
    state.hotelPrice = 0;
    state.shuttleBusQty = 0;
    state.merchQuantities = {};
    state.waiverHealthAgreed = false;
    state.waiverTermsAgreed = false;
    state.waiverAccurateAgreed = false;
    state.appliedCoupon = null;
    state.couponMsg = null;
    state.couponCodeInput = '';
    state.validationErrors = {};
    state.holdTimer = 1799;
  }

  VM.register.state = state;
  VM.register.createInitialState = createInitialState;
  VM.register.getCurrentCity = getCurrentCity;
  VM.register.getBibPrefix = getBibPrefix;
  VM.register.getPricing = getPricing;
  VM.register.getAgeGroup = getAgeGroup;
  VM.register.getCorral = getCorral;
  VM.register.getVipBibsByPrice = getVipBibsByPrice;
  VM.register.getFilteredGroups = getFilteredGroups;
  VM.register.formatTimer = formatTimer;
  VM.register.formatVnd = formatVnd;
  VM.register.buildBibPackage = buildBibPackage;
  VM.register.validateStep = validateStep;
  VM.register.quickAutofill = quickAutofill;
  VM.register.resetForm = resetForm;
})(window);
