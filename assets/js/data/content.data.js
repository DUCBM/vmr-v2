(function (window) {
  'use strict';

  var VM = window.VM;

  VM.data.NEWS_DATA = [
    {
      id: 'news-1',
      title: 'Hiểu và duy trì động lực chạy bộ để không bỏ cuộc',
      summary: 'Chạy bộ để bắt đầu nhưng khó duy trì, khi nhiều người bỏ cuộc sớm không phải vì thể lực mà do thiếu động lực và cách tiếp cận đúng.',
      date: '20/09/2026',
      readTime: '3 phút đọc',
    },
    {
      id: 'news-2',
      title: 'Huy chương Giải chạy đêm TP HCM 2026 mang hình tem thư',
      summary: 'Chạy bộ để bắt đầu nhưng khó duy trì, khi nhiều người bỏ cuộc sớm không phải vì thể lực mà do thiếu động lực và cách tiếp cận đúng.',
      date: '18/09/2026',
      readTime: '4 phút đọc',
    },
    {
      id: 'news-3',
      title: '6 lợi ích của bia khi dùng đúng cách với runner',
      summary: 'Uống bia sau khi chạy bộ thường bị xem là thói quen xấu, nhưng nếu dùng đúng mức và đúng thời điểm, đồ uống này có thể mang lại một số lợi ích cho runner.',
      date: '15/09/2026',
      readTime: '5 phút đọc',
    },
  ];

  VM.data.HERO_SLIDES = [
    {
      id: 1,
      tabLabel: '01 // Xuất phát đêm',
      tag: 'START LINE // 03:00 AM',
      location: 'Quảng trường 2/4 • Đường Trần Phú',
      timeMoment: '03:00:00 SÁNG',
      title: 'BỪNG SÁNG VẠCH XUẤT PHÁT VEN BIỂN NHA TRANG',
      description: 'Hàng ngàn chân chạy đồng loạt bứt phá trong ánh đèn rực rỡ và tiếng reo hò cuồng nhiệt bên bờ vịnh biển.',
      category: 'Vạch xuất phát',
      statsBadge: 'CỰ LY 42K & 21K',
      subtitle: 'Khởi đầu hành trình bứt phá giới hạn',
    },
    {
      id: 2,
      tabLabel: '02 // Bình minh đèo biển',
      tag: 'SCENIC ROUTE // BÌNH MINH',
      location: 'Cung đường biển • Đèo Lương Sơn',
      timeMoment: '05:15:00 SÁNG',
      title: 'CHINH PHỤC ĐÈO LƯƠNG SƠN ĐÓN BÌNH MINH',
      description: 'Cung đường ven biển độc đáo ngắm trọn vẹn khoảnh khắc mặt trời nhô lên từ đại dương bao la.',
      category: 'Cung đường biển',
      statsBadge: 'ĐỘ CAO +128M',
      subtitle: 'Đường chạy ven biển đẹp bậc nhất Việt Nam',
    },
    {
      id: 3,
      tabLabel: '03 // Về đích Finisher',
      tag: 'FINISH LINE // VINH QUANG',
      location: 'Thảm đỏ về đích • Quảng trường 2/4',
      timeMoment: '06:30 - 09:30',
      title: 'KHOẢNH KHẮC VỠ ÒA VỀ ĐÍCH & HUY CHƯƠNG',
      description: 'Những giọt mồ hôi tự hào, nụ cười hạnh phúc và tấm huy chương đúc nguyên khối trao tận tay mỗi chân chạy.',
      category: 'Về đích & Trao giải',
      statsBadge: 'FINISHER MEDAL',
      subtitle: 'Biểu tượng vinh danh lòng kiên trì bền bỉ',
    },
    {
      id: 4,
      tabLabel: '04 // Ngày hội Expo',
      tag: 'COMMUNITY // EXPO FESTIVAL',
      location: 'Khu sự kiện Expo • Nha Trang',
      timeMoment: 'EXPO WEEKEND',
      title: 'NGÀY HỘI HỘI TỤ 10.000+ RUNNER TOÀN QUỐC',
      description: 'Không khí giao lưu náo nhiệt, nhận Racekit, trải nghiệm gian hàng công nghệ và kết nối cộng đồng chạy bộ.',
      category: 'Expo & Cộng đồng',
      statsBadge: '10.000+ RUNNERS',
      subtitle: 'Bùng nổ đam mê cùng các câu lạc bộ chạy bộ',
    },
  ];

  VM.data.ROUTE_DETAILS = {
    '42KM': {
      label: '42.195 KM // FULL MARATHON',
      startTime: '02:30 AM',
      cutoffTime: '09:00 AM (6h30)',
      waterStations: '18 Trạm tiếp nước',
      medicalPoints: '12 Trạm y tế',
      elevationGain: '+85m',
      description: 'Chạy dọc toàn bộ tuyến đường ven biển Trần Phú - Phạm Văn Đồng, qua cầu Trần Phú và đèo Lương Sơn đón bình minh tuyệt đẹp.',
      mapImage: VM.utils.url('assets/aistudio/973105889_1164651233158954_5677227174580089880_n_ad0b1ee7.jpg'),
      mapAlt: 'Bản đồ đường chạy 42KM VnExpress Marathon Hải Phòng 2026',
      mapFileName: 'ban-do-42km.jpg',
    },
    '21KM': {
      label: '21.097 KM // HALF MARATHON',
      startTime: '03:45 AM',
      cutoffTime: '07:15 AM (3h30)',
      waterStations: '9 Trạm tiếp nước',
      medicalPoints: '6 Trạm y tế',
      elevationGain: '+35m',
      description: 'Cung đường ven biển ngắm trọn vẹn vịnh Nha Trang với mặt đường nhựa phẳng phiu, gió biển mát lành.',
      mapImage: VM.utils.url('assets/aistudio/972153938_1164651239825620_4025645120242582797_n_1e851001.jpg'),
      mapAlt: 'Bản đồ đường chạy 21KM VnExpress Marathon Hải Phòng 2026',
      mapFileName: 'ban-do-21km.jpg',
    },
    '10KM': {
      label: '10.000 KM // 10K RACE',
      startTime: '05:00 AM',
      cutoffTime: '07:00 AM (2h00)',
      waterStations: '4 Trạm tiếp nước',
      medicalPoints: '3 Trạm y tế',
      elevationGain: '+15m',
      description: 'Cung đường tốc độ lý tưởng cho runner bứt phá kỷ lục cá nhân (PB) ven vịnh biển Nha Trang.',
      mapImage: '',
      mapAlt: '',
      mapFileName: 'ban-do-10km.jpg',
    },
    '5KM': {
      label: '5.000 KM // 5K FUN RUN',
      startTime: '05:30 AM',
      cutoffTime: '07:00 AM (1h30)',
      waterStations: '2 Trạm tiếp nước',
      medicalPoints: '2 Trạm y tế',
      elevationGain: '+5m',
      description: 'Đường chạy lễ hội dành cho mọi lứa tuổi và gia đình, trải nghiệm không khí náo nhiệt buổi sớm.',
      mapImage: '',
      mapAlt: '',
      mapFileName: 'ban-do-5km.jpg',
    },
  };

  VM.data.PHOTO_GALLERY_ITEMS = [
    { id: 'p-1', title: 'Khoảnh khắc về đích cự ly 42KM', category: 'Đích đến', tag: 'FINISH LINE', photoCount: 2840, distance: '42KM', location: 'Đích đến (Quảng trường 2/4)', folderCode: 'ALB-FINISH-42K' },
    { id: 'p-2', title: 'Chinh phục Đèo Lương Sơn bình minh', category: 'Đường đua', tag: 'LUONG SON PASS', photoCount: 4210, distance: '42KM', location: 'Đèo Lương Sơn', folderCode: 'ALB-LUONG-SON' },
    { id: 'p-3', title: 'Sải bước qua Cầu Trần Phú lộng gió', category: 'Đường đua', tag: 'TRAN PHU BRIDGE', photoCount: 3120, distance: '21KM', location: 'Cầu Trần Phú', folderCode: 'ALB-TRAN-PHU' },
    { id: 'p-4', title: 'Không khí bùng nổ vạch xuất phát', category: 'Xuất phát', tag: 'START LINE', photoCount: 1650, distance: '42KM', location: 'Vạch xuất phát', folderCode: 'ALB-START-NIGHT' },
    { id: 'p-5', title: 'Bứt phá 10KM ven biển Trần Phú', category: 'Đường đua', tag: 'COASTAL ROAD', photoCount: 1890, distance: '10KM', location: 'Đường Trần Phú', folderCode: 'ALB-10K-COAST' },
    { id: 'p-6', title: 'Cười rạng rỡ nhận Racekit Expo', category: 'Racekit', tag: 'RACEKIT EXPO', photoCount: 920, distance: '21KM', location: 'Gian hàng Expo', folderCode: 'ALB-EXPO-KIT' },
    { id: 'p-7', title: 'Bài tập khởi động tập thể cùng Pacer', category: 'Khởi động', tag: 'WARM UP', photoCount: 780, distance: '42KM', location: 'Quảng trường 2/4', folderCode: 'ALB-WARMUP' },
    { id: 'p-8', title: 'Về đích cự ly 21KM đầy cảm xúc', category: 'Đích đến', tag: 'FINISH LINE', photoCount: 3450, distance: '21KM', location: 'Đích đến (Quảng trường 2/4)', folderCode: 'ALB-FINISH-21K' },
    { id: 'p-9', title: 'Khoảnh khắc gia đình cự ly 5KM', category: 'Đường đua', tag: 'FAMILY 5K', photoCount: 1240, distance: '5KM', location: 'Đường Trần Phú', folderCode: 'ALB-5K-FAMILY' },
    { id: 'p-10', title: 'Bóng dáng runner đổ đèo Lương Sơn', category: 'Đường đua', tag: 'LUONG SON PASS', photoCount: 2680, distance: '42KM', location: 'Đèo Lương Sơn', folderCode: 'ALB-DOWNHILL' },
    { id: 'p-11', title: 'Tiếp nước và cổ vũ nồng nhiệt tại trạm KM15', category: 'Tiếp nước', tag: 'WATER STATION', photoCount: 890, distance: '21KM', location: 'Cầu Trần Phú', folderCode: 'ALB-WATER-KM15' },
    { id: 'p-12', title: 'Cán đích 42KM giương cao cờ Việt Nam', category: 'Đích đến', tag: 'FINISH LINE', photoCount: 1530, distance: '42KM', location: 'Đích đến (Quảng trường 2/4)', folderCode: 'ALB-FLAG-FINISH' },
    { id: 'p-13', title: 'Các bé hào hứng nhận Bib Kun Marathon', category: 'Racekit', tag: 'KUN MARATHON', photoCount: 650, distance: '5KM', location: 'Gian hàng Expo', folderCode: 'ALB-KUN-KIDS' },
    { id: 'p-14', title: 'Pacer 3:30 dẫn dắt đoàn VĐV marathon', category: 'Đường đua', tag: 'PACER 3:30', photoCount: 1120, distance: '42KM', location: 'Cầu Trần Phú', folderCode: 'ALB-PACER-TEAM' },
    { id: 'p-15', title: 'Nụ cười sau khi vượt qua thử thách 21KM', category: 'Đích đến', tag: 'FINISH MEDAL', photoCount: 2190, distance: '21KM', location: 'Đích đến (Quảng trường 2/4)', folderCode: 'ALB-MEDAL-21K' },
    { id: 'p-16', title: 'Xuất phát rực sáng trong đêm cự ly 42KM', category: 'Xuất phát', tag: 'MIDNIGHT START', photoCount: 1470, distance: '42KM', location: 'Vạch xuất phát', folderCode: 'ALB-MIDNIGHT' },
  ];

  VM.data.SAMPLE_MALE_PHOTOS = [
    { id: 'ph-m-1', time: '03:00:15', checkpoint: 'Vạch xuất phát • Quảng trường 2/4', tag: 'START LINE', fileSize: '5.2 MB', matchScore: 99, exifInfo: '70mm • f/2.8 • 1/2000s • ISO 400' },
    { id: 'ph-m-2', time: '04:12:40', checkpoint: 'Chân đèo Lương Sơn • Đón bình minh', tag: 'LUONG SON PASS', fileSize: '6.1 MB', matchScore: 98, exifInfo: '135mm • f/2.8 • 1/1600s • ISO 200' },
    { id: 'ph-m-3', time: '05:15:22', checkpoint: 'Đỉnh đèo Lương Sơn • Nhìn ra vịnh', tag: 'SUMMIT VIEW', fileSize: '4.8 MB', matchScore: 97, exifInfo: '200mm • f/3.2 • 1/2000s • ISO 160' },
    { id: 'ph-m-4', time: '05:48:10', checkpoint: 'Đường ven biển Phạm Văn Đồng', tag: 'COASTAL ROAD', fileSize: '5.5 MB', matchScore: 99, exifInfo: '85mm • f/2.0 • 1/2500s • ISO 100' },
    { id: 'ph-m-5', time: '06:12:35', checkpoint: 'Cầu Trần Phú lộng gió', tag: 'TRAN PHU BRIDGE', fileSize: '4.9 MB', matchScore: 96, exifInfo: '70mm • f/2.8 • 1/2000s • ISO 100' },
    { id: 'ph-m-6', time: '06:28:50', checkpoint: 'Thảm đỏ cán đích Finisher', tag: 'FINISH LINE', fileSize: '7.3 MB', matchScore: 99, exifInfo: '50mm • f/1.8 • 1/3200s • ISO 100' },
    { id: 'ph-m-7', time: '06:35:10', checkpoint: 'Khu vực trao kỷ niệm chương & Khắc tên', tag: 'MEDAL CEREMONY', fileSize: '5.7 MB', matchScore: 98, exifInfo: '35mm • f/2.2 • 1/1000s • ISO 200' },
    { id: 'ph-m-8', time: '06:45:00', checkpoint: 'Chụp lưu niệm cùng đồng đội CLB', tag: 'CLUB TEAM', fileSize: '6.4 MB', matchScore: 95, exifInfo: '24mm • f/4.0 • 1/800s • ISO 200' },
  ];

  VM.data.SAMPLE_FEMALE_PHOTOS = [
    { id: 'ph-f-1', time: '04:00:10', checkpoint: 'Vạch xuất phát 21KM • Trần Phú', tag: 'START LINE', fileSize: '5.1 MB', matchScore: 99, exifInfo: '70mm • f/2.8 • 1/2000s • ISO 400' },
    { id: 'ph-f-2', time: '04:45:20', checkpoint: 'Cầu Trần Phú bình minh', tag: 'TRAN PHU BRIDGE', fileSize: '4.7 MB', matchScore: 98, exifInfo: '135mm • f/2.8 • 1/1600s • ISO 200' },
    { id: 'ph-f-3', time: '05:30:15', checkpoint: 'Khúc cua biển Vịnh Nha Trang', tag: 'BAY COAST', fileSize: '5.8 MB', matchScore: 97, exifInfo: '85mm • f/2.2 • 1/2000s • ISO 100' },
    { id: 'ph-f-4', time: '06:10:05', checkpoint: 'Cán đích rạng rỡ cự ly 21KM', tag: 'FINISH LINE', fileSize: '6.9 MB', matchScore: 99, exifInfo: '50mm • f/1.8 • 1/3200s • ISO 100' },
    { id: 'ph-f-5', time: '06:18:40', checkpoint: 'Nụ cười rạng rỡ cùng huy chương', tag: 'FINISHER MEDAL', fileSize: '5.3 MB', matchScore: 98, exifInfo: '35mm • f/2.0 • 1/1200s • ISO 160' },
    { id: 'ph-f-6', time: '06:30:00', checkpoint: 'Check-in tại photobooth giải chạy', tag: 'PHOTOBOOTH', fileSize: '5.9 MB', matchScore: 96, exifInfo: '28mm • f/3.5 • 1/1000s • ISO 200' },
  ];
})(window);
