(function (window) {
  'use strict';

  var VM = window.VM;

  VM.data.EVENT_CITIES = [
    { id: 'hcm', name: 'HỒ CHÍ MINH', date: '01/03/2026', isCompleted: true, status: 'completed' },
    { id: 'hue', name: 'HUẾ', date: '05/04/2026', isCompleted: true, status: 'completed' },
    { id: 'quynhon', name: 'QUY NHƠN', date: '07/06/2026', isCompleted: true, status: 'completed' },
    { id: 'danang', name: 'ĐÀ NẴNG', date: '19/07/2026', isCompleted: false, status: 'registering' },
    { id: 'nhatrang', name: 'NHA TRANG', date: '23/08/2026', active: true, isCompleted: false, status: 'registering' },
    { id: 'cantho', name: 'CẦN THƠ', date: '27/09/2026', isCompleted: false, status: 'registering' },
    { id: 'hanoi', name: 'HÀ NỘI', date: '25/10/2026', isCompleted: false, status: 'upcoming' },
    { id: 'haiphong', name: 'HẢI PHÒNG', date: '22/11/2026', isCompleted: false, status: 'upcoming' },
    { id: 'nghean', name: 'NGHỆ AN', date: '13/12/2026', isCompleted: false, status: 'upcoming' },
    { id: 'allstar', name: 'ALLSTAR', date: '20/12/2026', isCompleted: false, status: 'upcoming' },
  ];

  // The base list defines each city's primary season. Preview seasons are not indexed.
  VM.data.EDITIONS = VM.data.EVENT_CITIES.map(function (city) {
    return Object.assign({}, city, { year: Number(city.date.split('/')[2]), primary: true });
  });
  function addPreview(year, dates, completed) {
    Object.keys(dates).forEach(function (id) {
      var city = VM.data.EVENT_CITIES.find(function (item) { return item.id === id; });
      VM.data.EDITIONS.push({
        id: id, name: city.name, year: year, date: dates[id] + '/' + year,
        isCompleted: completed, status: completed ? 'completed' : 'selling', primary: false,
      });
    });
  }
  addPreview(2027, { hcm: '07/03', hue: '04/04', danang: '18/07' }, false);
  addPreview(2025, {
    hcm: '02/03', hue: '06/04', quynhon: '08/06', danang: '20/07',
    nhatrang: '24/08', cantho: '28/09', haiphong: '23/11',
  }, true);
  addPreview(2024, {
    hcm: '03/03', hue: '21/04', quynhon: '09/06', danang: '14/07', nhatrang: '11/08', haiphong: '24/11',
  }, true);

  VM.data.TIMELINE_EVENTS = [
    {
      id: 't-1',
      time: '9:00, 10/1/2026 - 17:00, 11/1/2026',
      title: 'THỜI GIAN PHÁT RACEKIT',
      location: 'TP. Nha Trang - Khánh Hòa',
      description: 'Vui lòng mang theo QR Code và CMND/CCCD để nhận BIB.',
      badgeType: 'racekit',
    },
    {
      id: 't-2',
      time: '17:00, 11/1/2026',
      title: 'THỜI GIAN XUẤT PHÁT 42KM',
      location: 'Quảng trường 2/4, TP. Nha Trang',
      description: 'Tập trung trước 15 phút, Gửi xe, Gửi đồ, khởi động cùng chuyên gia...',
      badgeType: 'start',
    },
    {
      id: 't-3',
      time: '17:00, 11/1/2026',
      title: 'THỜI GIAN XUẤT PHÁT 21KM',
      location: 'Quảng trường 2/4, TP. Nha Trang',
      description: 'Tập trung trước 15 phút, Gửi xe, Gửi đồ, xếp hàng theo cự ly...',
      badgeType: 'start',
    },
    {
      id: 't-4',
      time: '17:00, 11/1/2026',
      title: 'THỜI GIAN XUẤT PHÁT 10KM',
      location: 'Quảng trường 2/4, TP. Nha Trang',
      description: 'Tập trung trước 15 phút, Gửi xe, Gửi đồ...',
      badgeType: 'start',
    },
    {
      id: 't-5',
      time: '17:00, 11/1/2026',
      title: 'THỜI GIAN XUẤT PHÁT 5KM',
      location: 'Quảng trường 2/4, TP. Nha Trang',
      description: 'Tập trung trước 15 phút, Gửi xe, Gửi đồ...',
      badgeType: 'start',
    },
    {
      id: 't-6',
      time: '17:00, 11/1/2026',
      title: 'ĐÓNG ĐƯỜNG CHẠY',
      location: 'Toàn tuyến đường đua Nha Trang',
      description: 'Tập trung trước 15 phút, Gửi xe, Gửi đồ, hoàn tất thời gian cut-off...',
      badgeType: 'close',
    },
    {
      id: 't-7',
      time: '17:00, 11/1/2026',
      title: 'TRAO GIẢI, BẾ MẠC',
      location: 'Sân khấu chính - Quảng trường 2/4',
      description: 'Vinh danh những vận động viên xuất sắc nhất và bốc thăm trúng thưởng.',
      badgeType: 'ceremony',
    },
  ];

  VM.data.EXPO_RACEKIT_CONFIG = {
    startDate: '2026-08-22T08:30:00',
    endDate: '2026-08-23T18:00:00',
    datesLabel: '22 - 23/08/2026',
    timeDay1: '08:30 - 18:30 (Thứ Sáu 22/08)',
    timeDay2: '08:30 - 18:00 (Thứ Bảy 23/08)',
    location: 'Quảng trường 2/4, Đường Trần Phú, TP. Nha Trang',
  };
})(window);
