(function (window) {
  'use strict';

  var VM = window.VM;

  VM.data.PRICING_DATA = [
    { distance: '1KM', price: '0 (MIỄN PHÍ)', priceNum: 0 },
    { distance: '5KM', price: '480.000', priceNum: 480000 },
    { distance: '10KM', price: '680.000', priceNum: 680000 },
    { distance: '21KM', price: '890.000', priceNum: 890000 },
    { distance: '42KM', price: '990.000', priceNum: 990000, highlight: true },
  ];

  VM.data.INITIAL_REGISTERED_BIBS = [
    {
      id: 'reg_bib_42089',
      bibNumber: '42089',
      runnerName: 'Nguyễn Hoàng Long',
      distance: '42KM',
      raceName: 'VnExpress Marathon Nha Trang 2026',
      raceDate: '23/08/2026',
      shirtSize: 'L (Singlet)',
      registrationDate: '15/08/2026',
      qrCode: 'VMNT-2026-BIB-42089-HL',
      pricePaid: 990000,
      status: 'confirmed',
    },
  ];

  VM.data.INITIAL_UNPAID_BIBS = [
    {
      id: 'unpaid_bib_21km',
      runnerName: 'NGUYỄN HOÀNG LONG',
      distance: '21KM',
      category: 'individual',
      gender: 'M',
      shirtType: 'singlet',
      shirtSize: 'L',
      finisherShirtSize: 'L',
      bibName: 'HOANG LONG',
      price: 890000,
      totalAmount: 890000,
      merchItems: [],
      registrationTime: '23/09/2026 14:15',
      expiresAt: '28:45',
      selected: true,
    },
  ];

  VM.data.INITIAL_CART_ITEMS = [];

  VM.data.MERCHANDISE_ADDONS = [
    {
      id: 'addon_medal_engrave',
      title: 'Khắc tên & Thành tích lên Huy chương',
      description: 'Laser kim loại sắc nét tên VĐV và số giờ hoàn thành (Sub) tại khu vực đích.',
      price: 90000,
      category: 'service',
      iconName: 'award',
    },
    {
      id: 'addon_ai_photo',
      title: 'Gói trọn bộ ảnh AI 4K sắc nét nhận diện khuôn mặt',
      description: 'Tự động tổng hợp 50-100 tấm ảnh gốc 4K không watermark trên toàn đường chạy.',
      price: 150000,
      category: 'service',
      iconName: 'camera',
    },
    {
      id: 'addon_finisher_singlet',
      title: 'Áo Finisher Singlet kỷ niệm VM 2026',
      description: 'Chất vải microfiber siêu nhẹ kháng khuẩn, in chìm biểu tượng cầu Trần Phú Nha Trang.',
      price: 290000,
      category: 'merch',
      iconName: 'award',
    },
    {
      id: 'addon_running_belt',
      title: 'Đai chạy bộ đa năng chống sốc & đựng nước',
      description: 'Bản co giãn thể thao 360 độ, đựng điện thoại 6.8 inch, 4 gói gel và 2 bình nước dẻo.',
      price: 190000,
      category: 'merch',
      iconName: 'shopping-bag',
    },
    {
      id: 'addon_sports_insurance',
      title: 'Gói bảo hiểm tai nạn thể thao nâng cao (PVI)',
      description: 'Mở rộng quyền lợi y tế cứu thương và điều trị chấn thương cơ xương khớp đến 150.000.000 đ.',
      price: 120000,
      category: 'service',
      iconName: 'shield-check',
    },
    {
      id: 'addon_cap',
      title: 'Mũ lưỡi trai thể thao siêu nhẹ chống tia UV',
      description: 'Chất liệu thoáng khí UPF50+, gấp gọn bỏ túi, logo VM phản quang ban đêm.',
      price: 160000,
      category: 'merch',
      iconName: 'sparkles',
    },
  ];
})(window);
