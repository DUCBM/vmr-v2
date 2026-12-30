(function (window) {
  'use strict';

  var VM = window.VM;
  var delay = VM.utils.delay;
  var storage = VM.storage;

  // Mock API service layer (Promise + 300ms delay + localStorage)
  // Sẵn sàng thay bằng jQuery $.ajax / fetch khi kết nối backend thật
  VM.services.api = {
    events: {
      getAll: function () {
        return delay().then(function () {
          return {
            data: VM.data.EVENT_CITIES.slice(),
            success: true,
            status: 200,
          };
        });
      },
    },
    news: {
      getAll: function () {
        return delay().then(function () {
          return {
            data: VM.data.NEWS_DATA.slice(),
            success: true,
            status: 200,
          };
        });
      },
    },
    leaderboard: {
      getResults: function (params) {
        return delay().then(function () {
          var results = VM.data.MOCK_RUNNERS.slice();
          if (params && params.distance) {
            results = results.filter(function (r) {
              return r.distance === params.distance;
            });
          }
          if (params && params.gender && params.gender !== 'ALL') {
            results = results.filter(function (r) {
              return r.gender === params.gender;
            });
          }
          return { data: results, success: true, status: 200 };
        });
      },
    },
    runners: {
      search: function (query) {
        return delay().then(function () {
          var clean = String(query || '').trim().toLowerCase();
          if (!clean) {
            return { data: null, success: false, status: 400, message: 'Vui lòng nhập BIB hoặc Tên' };
          }
          var found = VM.data.MOCK_RUNNERS.find(function (r) {
            return (
              r.bib.toLowerCase() === clean ||
              r.name.toLowerCase().indexOf(clean) !== -1
            );
          });
          return {
            data: found || null,
            success: !!found,
            status: found ? 200 : 404,
          };
        });
      },
    },
    photos: {
      getAll: function () {
        return delay().then(function () {
          return {
            data: VM.data.PHOTO_GALLERY_ITEMS.slice(),
            success: true,
            status: 200,
          };
        });
      },
    },
    pricing: {
      getTiers: function () {
        return delay().then(function () {
          return {
            data: VM.data.PRICING_DATA.slice(),
            success: true,
            status: 200,
          };
        });
      },
      getAddons: function () {
        return delay().then(function () {
          return {
            data: (VM.data.MERCHANDISE_ADDONS || []).slice(),
            success: true,
            status: 200,
          };
        });
      },
    },
    timeline: {
      getSchedule: function () {
        return delay().then(function () {
          return {
            data: VM.data.TIMELINE_EVENTS.slice(),
            success: true,
            status: 200,
          };
        });
      },
    },
    expo: {
      getConfig: function () {
        return delay().then(function () {
          return {
            data: Object.assign({}, VM.data.EXPO_RACEKIT_CONFIG),
            success: true,
            status: 200,
          };
        });
      },
    },
    checkin: {
      lookup: function (query) {
        return delay().then(function () {
          var q = String(query || '').trim().toLowerCase();
          if (!q) {
            return { data: null, success: false, status: 400 };
          }
          var match = VM.data.MOCK_CHECKIN_DATA.find(function (c) {
            return (
              c.bib.toLowerCase() === q ||
              c.idCard.toLowerCase() === q ||
              c.name.toLowerCase().indexOf(q) !== -1
            );
          });
          return {
            data: match || null,
            success: !!match,
            status: match ? 200 : 404,
          };
        });
      },
    },
    auth: {
      getCurrentUser: function () {
        return delay(100).then(function () {
          var user = storage.get('vm_current_user', VM.data.MOCK_USER_PROFILES[0]);
          return { data: user, success: true, status: 200 };
        });
      },
      login: function (identifier) {
        return delay().then(function () {
          var clean = String(identifier || '').trim().toLowerCase();
          var cleanDigits = clean.replace(/\D/g, '');
          var found = VM.data.MOCK_USER_PROFILES.find(function (u) {
            return (
              u.email.toLowerCase() === clean ||
              (cleanDigits && u.phone.replace(/\D/g, '') === cleanDigits)
            );
          });
          var user =
            found ||
            Object.assign({}, VM.data.MOCK_USER_PROFILES[0], {
              email: clean.indexOf('@') !== -1 ? clean : 'runner@vnexpress.vn',
              name:
                clean.indexOf('@') !== -1
                  ? clean.split('@')[0].toUpperCase()
                  : 'VẬN ĐỘNG VIÊN',
            });
          storage.set('vm_current_user', user);
          return { data: user, success: true, status: 200 };
        });
      },
      register: function (userData) {
        return delay().then(function () {
          var newUser = {
            id: 'user_' + Date.now(),
            name: userData.name || 'Runner Mới',
            email: userData.email || 'runner@vnexpress.net',
            phone: userData.phone || '0901234567',
            avatar:
              userData.avatar ||
              'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80',
            tier: 'Standard',
            completedRaces: 0,
            club: userData.club || 'Chưa tham gia CLB',
            distance: userData.distance || '42KM',
            qrCode: 'VM-NEW-' + String(Date.now()).slice(-6),
          };
          storage.set('vm_current_user', newUser);
          return { data: newUser, success: true, status: 201 };
        });
      },
      logout: function () {
        return delay(100).then(function () {
          storage.remove('vm_current_user');
          return { data: true, success: true, status: 200 };
        });
      },
    },
    registrations: {
      createUnpaidBib: function (itemData) {
        return delay().then(function () {
          var current = storage.get('vm_unpaid_bibs', VM.data.INITIAL_UNPAID_BIBS.slice());
          var newBib = {
            id: 'unpaid_bib_' + Date.now(),
            cityId: itemData.cityId,
            editionYear: itemData.editionYear,
            runnerName: itemData.runnerName || 'Nguyễn Hoàng Long',
            bibName: itemData.bibName || '',
            distance: itemData.distance || '21KM',
            category: itemData.category || 'individual',
            gender: itemData.gender || 'M',
            shirtType: itemData.shirtType || 'tshirt',
            shirtSize: itemData.shirtSize || 'L',
            finisherShirtSize: itemData.finisherShirtSize || '',
            price: itemData.price || 890000,
            totalAmount: itemData.totalAmount || itemData.price || 890000,
            registrationTime: new Date().toLocaleString('vi-VN'),
            expiresAt: '29:59',
            selected: true,
            selectedVipBib: itemData.selectedVipBib || '',
            vipBibPrice: itemData.vipBibPrice || 0,
            selectedHotelName: itemData.selectedHotelName || '',
            hotelRoomType: itemData.hotelRoomType || '',
            hotelPrice: itemData.hotelPrice || 0,
            shuttleBusQty: itemData.shuttleBusQty || 0,
            shuttleBusPrice: itemData.shuttleBusPrice || 0,
            merchItems: Array.isArray(itemData.merchItems) ? itemData.merchItems : [],
          };
          storage.set('vm_unpaid_bibs', [newBib].concat(current));
          return { data: newBib, success: true, status: 201 };
        });
      },
      deleteUnpaidBib: function (bibId) {
        return delay(150).then(function () {
          var unpaid = storage.get('vm_unpaid_bibs', VM.data.INITIAL_UNPAID_BIBS.slice());
          storage.set('vm_unpaid_bibs', unpaid.filter(function (b) { return b.id !== bibId; }));
          return { data: true, success: true, status: 200 };
        });
      },
      payBibs: function (bibIds) {
        return delay(450).then(function () {
          var ids = Array.isArray(bibIds) ? bibIds : [];
          var unpaid = storage.get('vm_unpaid_bibs', VM.data.INITIAL_UNPAID_BIBS.slice());
          var paid = storage.get('vm_registered_bibs', VM.data.INITIAL_REGISTERED_BIBS.slice());
          var remaining = [];
          var newlyPaid = [];
          var today = new Date().toLocaleDateString('vi-VN');

          if (unpaid.some(function (b) {
            return ids.indexOf(b.id) !== -1 && (b.cityId || b.editionYear) && !VM.data.EDITIONS.some(function (ed) {
              return ed.id === b.cityId && ed.year === b.editionYear;
            });
          })) return { data: null, success: false, status: 404, message: 'Không tìm thấy mùa giải của BIB.' };

          unpaid.forEach(function (b) {
            if (ids.indexOf(b.id) !== -1) {
              var defaultPrefix =
                b.distance === '5KM'
                  ? '5'
                  : b.distance === '10KM' || b.distance === '6KM'
                  ? '6'
                  : b.distance === '21KM'
                  ? '8'
                  : '9';
              var generatedBib = defaultPrefix + String(Math.floor(1000 + Math.random() * 9000));
              // Older saved BIBs predate edition metadata and belong to the original demo.
              var edition = VM.data.EDITIONS.find(function (ed) {
                return ed.id === (b.cityId || 'nhatrang') && ed.year === (b.editionYear || 2026);
              });
              var regItem = {
                id: 'reg_' + b.id + '_' + Date.now(),
                cityId: edition.id,
                editionYear: edition.year,
                bibNumber: b.selectedVipBib || generatedBib,
                runnerName: b.runnerName || 'Vận động viên',
                distance: b.distance || '42KM',
                raceName: 'VnExpress Marathon ' + edition.name + ' ' + edition.year,
                raceDate: edition.date,
                shirtSize: (b.shirtSize || 'L') + (b.shirtType === 'singlet' ? ' (Singlet)' : ''),
                registrationDate: today,
                qrCode: 'VM-' + edition.id.toUpperCase() + '-' + edition.year + '-BIB-' + Math.floor(10000 + Math.random() * 90000),
                pricePaid: Number(b.totalAmount || b.price || 0),
                status: 'confirmed',
              };
              newlyPaid.push(regItem);
            } else {
              remaining.push(b);
            }
          });

          var nextPaid = newlyPaid.concat(paid);
          storage.set('vm_unpaid_bibs', remaining);
          storage.set('vm_registered_bibs', nextPaid);
          return { data: newlyPaid, success: true, status: 200 };
        });
      },
    },
    cart: {
      addItem: function (item) {
        return delay(150).then(function () {
          var items = storage.get('vm_cart_items', VM.data.INITIAL_CART_ITEMS.slice());
          var existing = false;
          var updated = items.map(function (i) {
            if (i.id === item.id) {
              existing = true;
              return Object.assign({}, i, { quantity: i.quantity + (item.quantity || 1) });
            }
            return i;
          });
          if (!existing) {
            updated.push(Object.assign({}, item, { quantity: item.quantity || 1 }));
          }
          storage.set('vm_cart_items', updated);
          return { data: updated, success: true, status: 200 };
        });
      },
      checkout: function (payload) {
        return delay(450).then(function () {
          storage.set('vm_cart_items', []);
          var orderId = 'VMNT-' + String(Date.now()).slice(-8);
          return {
            data: {
              orderId: orderId,
              total: (payload && payload.total) || 0,
              paymentMethod: (payload && payload.paymentMethod) || 'vietqr',
              paidAt: new Date().toISOString(),
            },
            success: true,
            status: 200,
          };
        });
      },
    },
    groups: {
      getAll: function () {
        return delay(200).then(function () {
          var list = storage.get('vm_running_groups', (VM.data.MOCK_RUNNING_GROUPS || []).slice());
          return { data: list, success: true, status: 200 };
        });
      },
      getDiscountTiers: function () {
        return delay(80).then(function () {
          return { data: (VM.data.GROUP_DISCOUNT_TIERS || []).slice(), success: true, status: 200 };
        });
      },
      create: function (data) {
        return delay(250).then(function () {
          var stored = storage.get('vm_running_groups', (VM.data.MOCK_RUNNING_GROUPS || []).slice());
          var parts = String(data.name || 'CLB').split(/\s+/);
          var prefix = parts.map(function (w) { return w.charAt(0); }).join('').toUpperCase().slice(0, 5) || 'CLB';
          var newGroup = {
            id: 'grp_' + Date.now(),
            name: data.name || 'Câu Lạc Bộ Mới',
            code: data.code || ('VM-' + prefix + '-' + Math.floor(100 + Math.random() * 900)),
            leaderName: data.leaderName || 'Trưởng nhóm',
            leaderPhone: data.leaderPhone || '',
            leaderEmail: data.leaderEmail || '',
            memberCount: 1,
            approvedCount: 1,
            pendingCount: 0,
            targetCount: Number(data.targetCount) || 50,
            discountPercent: Number(data.discountPercent) || 5,
            isPrivate: true,
            isLocked: false,
            paymentMode: 'leader_bulk',
            passcode: data.passcode || '1234',
            cityId: data.cityId || 'nhatrang',
            description: data.description || 'Nhóm thành lập tham gia giải chạy.',
          };
          var updated = [newGroup].concat(stored);
          storage.set('vm_running_groups', updated);
          return { data: newGroup, success: true, status: 201 };
        });
      },
      getMembers: function (groupId) {
        return delay(200).then(function () {
          var storedMembers = storage.get('vm_group_members', (VM.data.MOCK_GROUP_MEMBERS || []).slice());
          var members = storedMembers.filter(function (m) { return m.groupId === groupId; });
          return { data: members, success: true, status: 200 };
        });
      },
      approveMember: function (groupId, memberId) {
        return delay(180).then(function () {
          var storedMembers = storage.get('vm_group_members', (VM.data.MOCK_GROUP_MEMBERS || []).slice());
          var updated = storedMembers.map(function (m) {
            return m.id === memberId && m.groupId === groupId ? Object.assign({}, m, { status: 'approved' }) : m;
          });
          storage.set('vm_group_members', updated);
          var groupMembers = updated.filter(function (m) { return m.groupId === groupId; });
          var approvedCount = groupMembers.filter(function (m) { return m.status === 'approved'; }).length;
          var newDiscount = VM.data.calculateGroupDiscount ? VM.data.calculateGroupDiscount(approvedCount) : 5;
          var storedGroups = storage.get('vm_running_groups', (VM.data.MOCK_RUNNING_GROUPS || []).slice());
          storage.set('vm_running_groups', storedGroups.map(function (g) {
            return g.id === groupId
              ? Object.assign({}, g, {
                  memberCount: groupMembers.length,
                  approvedCount: approvedCount,
                  pendingCount: groupMembers.length - approvedCount,
                  discountPercent: newDiscount,
                })
              : g;
          }));
          return { data: groupMembers, success: true, status: 200 };
        });
      },
      rejectMember: function (groupId, memberId) {
        return delay(180).then(function () {
          var storedMembers = storage.get('vm_group_members', (VM.data.MOCK_GROUP_MEMBERS || []).slice());
          var updated = storedMembers.filter(function (m) { return !(m.id === memberId && m.groupId === groupId); });
          storage.set('vm_group_members', updated);
          var groupMembers = updated.filter(function (m) { return m.groupId === groupId; });
          var approvedCount = groupMembers.filter(function (m) { return m.status === 'approved'; }).length;
          var newDiscount = VM.data.calculateGroupDiscount ? VM.data.calculateGroupDiscount(approvedCount) : 0;
          var storedGroups = storage.get('vm_running_groups', (VM.data.MOCK_RUNNING_GROUPS || []).slice());
          storage.set('vm_running_groups', storedGroups.map(function (g) {
            return g.id === groupId
              ? Object.assign({}, g, {
                  memberCount: groupMembers.length,
                  approvedCount: approvedCount,
                  pendingCount: groupMembers.length - approvedCount,
                  discountPercent: newDiscount,
                })
              : g;
          }));
          return { data: groupMembers, success: true, status: 200 };
        });
      },
      approveAll: function (groupId) {
        return delay(200).then(function () {
          var storedMembers = storage.get('vm_group_members', (VM.data.MOCK_GROUP_MEMBERS || []).slice());
          var updated = storedMembers.map(function (m) {
            return m.groupId === groupId ? Object.assign({}, m, { status: 'approved' }) : m;
          });
          storage.set('vm_group_members', updated);
          var groupMembers = updated.filter(function (m) { return m.groupId === groupId; });
          var approvedCount = groupMembers.length;
          var newDiscount = VM.data.calculateGroupDiscount ? VM.data.calculateGroupDiscount(approvedCount) : 5;
          var storedGroups = storage.get('vm_running_groups', (VM.data.MOCK_RUNNING_GROUPS || []).slice());
          storage.set('vm_running_groups', storedGroups.map(function (g) {
            return g.id === groupId
              ? Object.assign({}, g, {
                  memberCount: approvedCount,
                  approvedCount: approvedCount,
                  pendingCount: 0,
                  discountPercent: newDiscount,
                })
              : g;
          }));
          return { data: groupMembers, success: true, status: 200 };
        });
      },
      toggleLock: function (groupId) {
        return delay(180).then(function () {
          var storedGroups = storage.get('vm_running_groups', (VM.data.MOCK_RUNNING_GROUPS || []).slice());
          var updatedGroup = null;
          var nextGroups = storedGroups.map(function (g) {
            if (g.id === groupId) {
              updatedGroup = Object.assign({}, g, { isLocked: !g.isLocked });
              return updatedGroup;
            }
            return g;
          });
          storage.set('vm_running_groups', nextGroups);
          return { data: updatedGroup, success: !!updatedGroup, status: updatedGroup ? 200 : 404 };
        });
      },
    },
    corporate: {
      validateGiftCode: function (code) {
        return delay(250).then(function () {
          var normalized = String(code || '').trim().toUpperCase();
          var list = VM.data.MOCK_CORPORATE_GIFT_CODES || [];
          var giftCode = list.find(function (c) {
            return (
              c.code.toUpperCase() === normalized ||
              (c.staffCode && c.staffCode.toUpperCase() === normalized) ||
              (c.personalGiftCode && c.personalGiftCode.toUpperCase() === normalized)
            );
          });
          if (!giftCode) {
            return {
              data: null,
              success: false,
              status: 404,
              message: 'Mã "' + normalized + '" không tồn tại trong danh sách nhân sự được cấp suất hoặc mã gift code doanh nghiệp.',
            };
          }
          if (giftCode.isUsed) {
            return {
              data: null,
              success: false,
              status: 400,
              message: 'Mã ' + (giftCode.staffCode || normalized) + ' ĐÃ ĐƯỢC SỬ DỤNG bởi VĐV ' + (giftCode.usedBy || 'nhân sự khác') + ' (' + (giftCode.usedAt || 'trước đó') + '). Mỗi nhân viên chỉ được sử dụng 1 lần duy nhất!',
            };
          }
          if (giftCode.usedSlots >= giftCode.totalSlots) {
            return {
              data: null,
              success: false,
              status: 400,
              message: 'Hạn mức tài trợ của ' + giftCode.companyName + ' đã hết.',
            };
          }
          return { data: giftCode, success: true, status: 200 };
        });
      },
    },
    fpt: {
      sendOtp: function (payload) {
        return delay(350).then(function () {
          var emailLower = String((payload && payload.email) || '').toLowerCase().trim();
          var validDomains = [
            '@fpt.com',
            '@fpt.com.vn',
            '@fsoft.com.vn',
            '@vnexpress.net',
            '@ftel.vn',
            '@fe.edu.vn',
            '@fis.com.vn',
            '@frt.vn',
          ];
          var hasValidDomain = validDomains.some(function (d) {
            return emailLower.endsWith(d);
          });
          if (!hasValidDomain) {
            return {
              data: null,
              success: false,
              status: 400,
              message: 'Email không thuộc hệ thống công vụ FPT (@fpt.com, @fsoft.com.vn, @vnexpress.net, @ftel.vn, @fe.edu.vn...)',
            };
          }
          var otp = String(Math.floor(100000 + Math.random() * 900000));
          var record = Object.assign({}, payload, {
            email: emailLower,
            otp: otp,
            expiresAt: new Date(Date.now() + 5 * 60 * 1000).toISOString(),
            isVerified: false,
          });
          storage.set('fpt_otp_' + emailLower, record);
          return { data: { otp: otp, expiresAt: record.expiresAt }, success: true, status: 200 };
        });
      },
      verifyOtp: function (email, inputOtp) {
        return delay(250).then(function () {
          var emailLower = String(email || '').toLowerCase().trim();
          var stored = storage.get('fpt_otp_' + emailLower, null);
          if (!stored) {
            return { data: null, success: false, status: 404, message: 'Không tìm thấy yêu cầu xác thực. Vui lòng bấm gửi lại OTP.' };
          }
          if (String(stored.otp) !== String(inputOtp || '').trim()) {
            return { data: null, success: false, status: 400, message: 'Mã xác thực OTP không chính xác. Vui lòng kiểm tra lại hộp thư.' };
          }
          var verified = {
            fullName: stored.fullName,
            email: stored.email,
            phone: stored.phone,
            unit: stored.unit,
            staffCode: stored.staffCode,
            isVerified: true,
            verificationCode: 'FPT-STAFF-' + stored.unit + '-' + String(stored.staffCode || '').toUpperCase(),
          };
          storage.set('fpt_verified_' + emailLower, verified);
          return { data: verified, success: true, status: 200 };
        });
      },
    },
  };
})(window);
