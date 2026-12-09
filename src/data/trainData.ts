import type {
  Carriage,
  DiscountPolicy,
  HeroMetric,
  ItineraryStep,
  NavItem,
  OfficialChannels,
  OfficialSocialLink,
  PolicyAccordionItem,
  RefundRule,
  ScheduleSlot,
  SeatRecommendation,
  TicketTier,
  VerifiedReferenceLink,
  WeeklyScheduleItem,
} from "@/types";

/**
 * Single Source of Truth — Chuẩn hóa 100% từ tài liệu nguồn:
 * tau_di_san_ha_noi_5_cua_o.txt
 */

export const SITE_BRAND = {
  englishName: "The Hanoi Train",
  vietnameseName: "Tàu Di Sản Hà Nội 5 Cửa Ô",
  shortTitle: "Hà Nội 5 Cửa Ô",
  eyebrow: "HÀNH TRÌNH THĂNG LONG – KINH BẮC",
  tagline:
    "Đoàn tàu du lịch văn hóa 2 tầng kết nối hành trình Thăng Long – Kinh Bắc giữa Hà Nội và Bắc Ninh — bảo tàng ký ức di động tái hiện lịch sử và nhịp sống Hà Nội xưa.",
  heroDescription:
    "Đoàn tàu du lịch văn hóa 2 tầng đầu tiên tái hiện ký ức Hà Nội xưa — kết nối Ga Hà Nội, Cầu Long Biên và miền Quan họ Bắc Ninh.",
  trainScaleSummary:
    "5 toa ghế ngồi (~55m²/toa, cấu trúc 2 tầng chính & 1 tầng xép) và 01 Toa Check-in ở cuối đoàn tàu.",
  totalSeats: 287,
  durationLabel: "3,5 tiếng",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "5 Toa Cửa Ô", href: "#carriages" },
  { label: "Hành trình", href: "#itinerary" },
  { label: "Bảng giá", href: "#pricing" },
  { label: "Chính sách", href: "#policy" },
];

export const HERO_METRICS: HeroMetric[] = [
  {
    label: "Thời lượng khứ hồi",
    value: "3,5 giờ khứ hồi",
    detail: "Ga Hà Nội ↔ Ga Từ Sơn (Bắc Ninh)",
  },
  {
    label: "Tần suất vận hành",
    value: "2 chuyến/ngày",
    detail: "Sáng 08:00 – 11:30 | Chiều 13:30 – 17:00",
  },
  {
    label: "Giá vé trọn gói",
    value: "Từ 550.000đ/vé",
    detail: "Gồm vé khứ hồi, đồ ăn nhẹ & tham quan Đền Đô",
  },
];

export const ASSET_BASE_PATH =
  process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/+$/, "") || "";

export const HERO_MEDIA = {
  src: `${ASSET_BASE_PATH}/images/hero-hanoi-train.svg`,
  alt: "Minh họa đoàn tàu di sản hai tầng Hà Nội 5 Cửa Ô (The Hanoi Train) băng qua Cầu Long Biên trên hành trình Thăng Long – Kinh Bắc",
  caption:
    "Hành trình di sản Thăng Long – Kinh Bắc · Vận hành bởi Tổng công ty Đường sắt Việt Nam (DSVN) & Công ty Cổ phần BHL",
} as const;

export const CARRIAGES: Carriage[] = [
  {
    id: "o-cau-den",
    order: 1,
    name: "Toa Ô Cầu Dền",
    shortName: "Ô Cầu Dền",
    tier: "standard",
    style: "Hà Nội thời bao cấp",
    summary:
      "Tái hiện ký ức Hà Nội thời bao cấp với hai không gian chủ đề gắn liền nhịp sống ngõ phố và gió Hồ Tây.",
    totalSeats: 64,
    areaSqm: 55,
    decks: [
      {
        level: "Tầng 1",
        theme: "Ngõ nhỏ, phố nhỏ",
        seats: 24,
        priceVnd: 550_000,
      },
      {
        level: "Tầng xép",
        theme: "Hồ Tây lộng gió",
        seats: 6,
        priceVnd: 650_000,
      },
      {
        level: "Tầng 2",
        theme: "Hồ Tây lộng gió",
        seats: 34,
        priceVnd: 650_000,
      },
    ],
    imageSrc: `${ASSET_BASE_PATH}/images/carriage-o-cau-den.svg`,
    imageAlt:
      "Minh họa nội thất Toa Ô Cầu Dền phong cách Hà Nội thời bao cấp với chủ đề Ngõ nhỏ phố nhỏ và Hồ Tây lộng gió",
    imageCaption: "Toa Ô Cầu Dền · 64 ghế · Phong cách Hà Nội thời bao cấp",
  },
  {
    id: "o-quan-chuong",
    order: 2,
    name: "Toa Ô Quan Chưởng",
    shortName: "Ô Quan Chưởng",
    tier: "standard",
    style: "Kiến trúc Đông Dương kết hợp văn hóa bản địa và ẩm thực",
    summary:
      "Không gian giao hòa giữa kiến trúc Đông Dương tinh tế và những biểu tượng ẩm thực đặc trưng của đất Hà thành.",
    totalSeats: 65,
    areaSqm: 55,
    decks: [
      {
        level: "Tầng 1",
        theme: "Bia kèm lạc",
        seats: 25,
        priceVnd: 550_000,
      },
      {
        level: "Tầng xép",
        theme: "Phở Hà Nội",
        seats: 10,
        priceVnd: 650_000,
      },
      {
        level: "Tầng 2",
        theme: "Phở Hà Nội",
        seats: 30,
        priceVnd: 650_000,
      },
    ],
    imageSrc: `${ASSET_BASE_PATH}/images/carriage-o-quan-chuong.svg`,
    imageAlt:
      "Minh họa nội thất Toa Ô Quan Chưởng phong cách kiến trúc Đông Dương và ẩm thực Hà Nội với chủ đề Bia kèm lạc và Phở Hà Nội",
    imageCaption:
      "Toa Ô Quan Chưởng · 65 ghế · Kiến trúc Đông Dương & ẩm thực bản địa",
  },
  {
    id: "o-cau-giay",
    order: 3,
    name: "Toa Ô Cầu Giấy",
    shortName: "Ô Cầu Giấy",
    tier: "standard",
    style: "Những mảnh ghép ký ức Hà Nội qua nhiều thời kỳ",
    summary:
      "Gom góp những lát cắt ký ức Hà Nội qua nhiều thời kỳ, chậm rãi lắng đọng cùng hương cốm làng Vòng.",
    totalSeats: 58,
    areaSqm: 55,
    decks: [
      {
        level: "Tầng 1",
        theme: "Hà Nội không vội",
        seats: 24,
        priceVnd: 550_000,
      },
      {
        level: "Tầng xép",
        theme: "Cốm làng Vòng",
        seats: 10,
        priceVnd: 650_000,
      },
      {
        level: "Tầng 2",
        theme: "Cốm làng Vòng",
        seats: 24,
        priceVnd: 650_000,
      },
    ],
    imageSrc: `${ASSET_BASE_PATH}/images/carriage-o-cau-giay.svg`,
    imageAlt:
      "Minh họa nội thất Toa Ô Cầu Giấy tái hiện những mảnh ghép ký ức Hà Nội qua chủ đề Hà Nội không vội và Cốm làng Vòng",
    imageCaption: "Toa Ô Cầu Giấy · 58 ghế · Mảnh ghép ký ức Hà Nội nhiều thời kỳ",
  },
  {
    id: "o-cho-dua",
    order: 4,
    name: "Toa Ô Chợ Dừa",
    shortName: "Ô Chợ Dừa (VIP)",
    tier: "vip",
    tierBadge: "Toa VIP duy nhất",
    style: "Tân cổ điển, tái hiện sự sang trọng và phồn hoa Hà Nội xưa",
    summary:
      "Toa VIP duy nhất và rộng rãi nhất đoàn tàu (44 ghế), xuyên suốt chủ đề Hà Nội mùa thu đồng hạng mọi vị trí.",
    totalSeats: 44,
    areaSqm: 55,
    sharedTheme: "Hà Nội mùa thu",
    decks: [
      {
        level: "Tầng 1",
        theme: "Hà Nội mùa thu",
        seats: 18,
        priceVnd: 750_000,
      },
      {
        level: "Tầng xép",
        theme: "Hà Nội mùa thu",
        seats: 10,
        priceVnd: 750_000,
      },
      {
        level: "Tầng 2",
        theme: "Hà Nội mùa thu",
        seats: 16,
        priceVnd: 750_000,
      },
    ],
    imageSrc: `${ASSET_BASE_PATH}/images/carriage-o-cho-dua.svg`,
    imageAlt:
      "Minh họa nội thất Toa VIP Ô Chợ Dừa phong cách Tân cổ điển sang trọng xuyên suốt chủ đề Hà Nội mùa thu với 44 ghế rộng rãi",
    imageCaption:
      "Toa VIP Ô Chợ Dừa · 44 ghế rộng rãi nhất · Tân cổ điển & Hà Nội mùa thu",
  },
  {
    id: "o-dong-mac",
    order: 5,
    name: "Toa Ô Đống Mác",
    shortName: "Ô Đống Mác",
    tier: "standard",
    style: "Khu tập thể cũ và nghệ thuật dân gian, sinh hoạt bình dị",
    summary:
      "Gợi nhớ nếp sinh hoạt bình dị của khu tập thể Hà Nội cũ hòa quyện nét mộc mạc từ nghệ thuật dân gian.",
    totalSeats: 56,
    areaSqm: 55,
    decks: [
      {
        level: "Tầng 1",
        seats: 20,
        priceVnd: 550_000,
      },
      {
        level: "Tầng xép",
        seats: 12,
        priceVnd: 650_000,
      },
      {
        level: "Tầng 2",
        seats: 24,
        priceVnd: 650_000,
      },
    ],
    imageSrc: `${ASSET_BASE_PATH}/images/carriage-o-dong-mac.svg`,
    imageAlt:
      "Minh họa nội thất Toa Ô Đống Mác mang cảm hứng khu tập thể cũ, sinh hoạt bình dị và nghệ thuật dân gian Hà Nội",
    imageCaption:
      "Toa Ô Đống Mác · 56 ghế · Khu tập thể cũ & nghệ thuật dân gian",
  },
];

export const CHECKIN_CARRIAGE_NOTE = {
  title: "01 Toa Check-in ở cuối đoàn tàu",
  description:
    "Bên cạnh 5 toa ghế ngồi (~55m²/toa), đoàn tàu bố trí riêng 01 Toa Check-in ở cuối tàu dành cho du khách tự do ngắm cảnh dọc tuyến và chụp ảnh lưu niệm.",
} as const;

export const SEAT_RECOMMENDATIONS: SeatRecommendation[] = [
  {
    id: "budget",
    audience: "Tiết kiệm nhất",
    recommendation: "Tầng 1 các toa thường",
    priceLabel: "550.000 VNĐ",
    note: "Phù hợp du khách muốn trải nghiệm trọn gói với mức chi phí tối ưu.",
  },
  {
    id: "scenic",
    audience: "Ngắm cảnh đẹp, góc chụp thoáng",
    recommendation: "Tầng 2 các toa thường",
    priceLabel: "650.000 VNĐ",
    note: "Tầm nhìn trên cao thoáng rộng khi tàu băng qua phố cổ và Cầu Long Biên.",
  },
  {
    id: "private",
    audience: "Nhóm bạn nhỏ cần sự riêng tư",
    recommendation: "Tầng xép (6 – 12 ghế/toa)",
    priceLabel: "650.000 VNĐ",
    note: "Không gian tách biệt ấm cúng, giới hạn chỉ từ 6 đến 12 chỗ mỗi toa.",
  },
  {
    id: "vip",
    audience: "Không gian rộng rãi, ít người, sang trọng",
    recommendation: "Toa VIP Ô Chợ Dừa (44 ghế)",
    priceLabel: "750.000 VNĐ",
    note: "Rộng rãi nhất đoàn tàu, phong cách Tân cổ điển, đồng hạng mọi vị trí.",
  },
];

export const ROUTE_STATIONS: string[] = [
  "Ga Hà Nội (120 Lê Duẩn)",
  "Ga Long Biên",
  "Ga Gia Lâm",
  "Ga Yên Viên",
  "Ga Từ Sơn (Bắc Ninh)",
  "Quay về Ga Hà Nội",
];

export const SCHEDULE_SLOTS: ScheduleSlot[] = [
  {
    id: "morning",
    name: "Chuyến sáng",
    runTime: "08:00 – 11:30",
    boardingTime: "Đón khách từ 07:30",
  },
  {
    id: "afternoon",
    name: "Chuyến chiều",
    runTime: "13:30 – 17:00",
    boardingTime: "Đón khách từ 13:00",
  },
];

export const WEEKLY_SCHEDULE: WeeklyScheduleItem[] = [
  {
    days: "Thứ Bảy & Chủ Nhật",
    status: "fixed",
    description: "Chạy cố định hàng tuần (2 chuyến sáng & chiều).",
  },
  {
    days: "Thứ Hai",
    status: "off",
    description: "Nghỉ chạy cố định.",
  },
  {
    days: "Thứ Ba đến Thứ Sáu",
    status: "flexible",
    description: "Lịch chạy linh hoạt, cập nhật theo từng đợt/tháng.",
  },
];

export const ITINERARY_STEPS: ItineraryStep[] = [
  {
    stepNumber: 1,
    title: "Ga Hà Nội — Đón khách & Lên tàu",
    location: "Cửa 1C, sảnh Bắc · 120 Lê Duẩn, Hà Nội",
    badge: "Đón khách 07:30 / 13:00",
    highlights: [
      "Tập trung tại Cửa 1C, sảnh Bắc, Ga Hà Nội trước giờ khởi hành ít nhất 15 – 30 phút.",
      "Xuất trình CCCD hoặc Hộ chiếu bản gốc trùng khớp thông tin đặt vé để làm thủ tục lên tàu.",
    ],
  },
  {
    stepNumber: 2,
    title: "Ga Long Biên — Dừng tham quan & Check-in",
    location: "Ga Long Biên & Cầu Long Biên",
    badge: "Dừng khoảng 20 phút",
    highlights: [
      "Tàu dừng khoảng 20 phút tại Ga Long Biên để du khách tham quan kiến trúc nhà ga hơn 100 năm tuổi.",
      "Chụp ảnh check-in bên Cầu Long Biên lịch sử và không gian Toa Check-in cuối tàu.",
    ],
  },
  {
    stepNumber: 3,
    title: "Trải nghiệm văn hóa trên tàu (qua Gia Lâm – Yên Viên)",
    location: "Tuyến Ga Long Biên → Ga Gia Lâm → Ga Yên Viên",
    badge: "Trên đoàn tàu 2 tầng",
    highlights: [
      "Thưởng thức set đồ ăn nhẹ miễn phí mang hương vị theo mùa.",
      "Nghe thuyết minh văn hóa, lịch sử Hà Nội và giao lưu âm nhạc truyền thống ngay trên khoang tàu.",
    ],
  },
  {
    stepNumber: 4,
    title: "Ga Từ Sơn → Đền Đô (Đình Bảng, Bắc Ninh)",
    location: "Đền Đô – Đình Bảng, Từ Sơn, Bắc Ninh",
    badge: "Xe trung chuyển miễn phí 2 chiều",
    highlights: [
      "Xe trung chuyển miễn phí 2 chiều đưa đón từ Ga Từ Sơn đến Đền Đô.",
      "Tham quan, dâng hương và nghe thuyết minh tại nơi thờ 8 vị vua triều Lý.",
      "Thưởng thức dân ca Quan họ Bắc Ninh trực tiếp tại Thủy Đình.",
      "Trải nghiệm nghề thủ công truyền thống: vẽ/in tranh Đông Hồ, gói bánh Phu Thê và thưởng thức đặc sản địa phương (bánh tẻ, nem Bùi...).",
    ],
  },
  {
    stepNumber: 5,
    title: "Quay về Ga Hà Nội — Kết thúc hành trình",
    location: "Ga Từ Sơn → Ga Hà Nội (120 Lê Duẩn)",
    badge: "Tổng hành trình ~3,5 tiếng",
    highlights: [
      "Lên tàu khứ hồi trở về Ga Hà Nội lúc 11:30 (chuyến sáng) hoặc 17:00 (chuyến chiều).",
      "Khép lại hành trình di sản Thăng Long – Kinh Bắc trọn vẹn trong khoảng 3,5 tiếng.",
    ],
  },
];

export const TICKET_TIERS: TicketTier[] = [
  {
    id: "standard-floor-1",
    name: "Toa thường — Tầng 1",
    carriageScope: "Ô Cầu Dền, Ô Quan Chưởng, Ô Cầu Giấy, Ô Đống Mác",
    deckScope: "Tầng 1",
    priceVnd: 550_000,
    isVip: false,
    highlight: "Lựa chọn tiết kiệm nhất",
  },
  {
    id: "standard-upper",
    name: "Toa thường — Tầng xép & Tầng 2",
    carriageScope: "Ô Cầu Dền, Ô Quan Chưởng, Ô Cầu Giấy, Ô Đống Mác",
    deckScope: "Tầng xép & Tầng 2",
    priceVnd: 650_000,
    isVip: false,
    highlight: "Ngắm cảnh thoáng hoặc tầng xép riêng tư",
  },
  {
    id: "vip-all",
    name: "Toa VIP — Ô Chợ Dừa",
    carriageScope: "Toa VIP duy nhất (44 ghế rộng rãi)",
    deckScope: "Đồng hạng mọi vị trí (Tầng 1, Tầng xép, Tầng 2)",
    priceVnd: 750_000,
    isVip: true,
    highlight: "Phong cách Tân cổ điển · Chủ đề Hà Nội mùa thu",
  },
];

export const TICKET_INCLUSIONS: string[] = [
  "Vé tàu du lịch 2 tầng khứ hồi Ga Hà Nội ↔ Ga Từ Sơn",
  "Set đồ ăn nhẹ miễn phí theo mùa, thuyết minh & giao lưu âm nhạc trên tàu",
  "Xe trung chuyển miễn phí 2 chiều từ Ga Từ Sơn đến Đền Đô",
  "Tham quan Đền Đô, nghe Quan họ tại Thủy Đình & trải nghiệm tranh Đông Hồ, gói bánh Phu Thê",
];

export const DISCOUNT_POLICIES: DiscountPolicy[] = [
  {
    id: "infant",
    group: "Trẻ em dưới 3 tuổi",
    discountRate: 1,
    badge: "Miễn vé",
    priceRangeLabel: "0 VNĐ",
    condition:
      "Miễn vé khi ngồi chung với người lớn (tối đa 1 trẻ/người lớn; từ trẻ thứ 2 tính giá vé thông thường).",
  },
  {
    id: "child",
    group: "Trẻ em từ 3 đến dưới 8 tuổi",
    discountRate: 0.1,
    badge: "Giảm 10%",
    priceRangeLabel: "495.000đ – 675.000đ",
    condition: "Áp dụng tại kênh bán chính thức cho mọi hạng toa.",
  },
  {
    id: "senior-policy",
    group:
      "Công dân Việt Nam từ 60 tuổi, người khuyết tật, thương binh, đối tượng chính sách",
    discountRate: 0.05,
    badge: "Giảm 5%",
    priceRangeLabel: "522.500đ – 712.500đ",
    condition: "Áp dụng khi xuất trình giấy tờ hợp lệ tại kênh bán chính thức.",
  },
];

export const THIRD_PARTY_PRICE_NOTE =
  "Lưu ý: Chính sách ưu đãi trên áp dụng tại kênh bán chính thức. Khi đặt qua các nền tảng trung gian/đại lý như iVIVU, Traveloka..., giá vé và chính sách ưu đãi trẻ em có thể có sự chênh lệch nhẹ.";

export const REFUND_RULES: RefundRule[] = [
  { windowLabel: "Hoàn vé trước 15 ngày", feeLabel: "Phí 10%" },
  { windowLabel: "Hoàn vé trước 7 ngày", feeLabel: "Phí 20%" },
  { windowLabel: "Hoàn vé trước 72 giờ", feeLabel: "Phí 30%" },
  {
    windowLabel: "Trong vòng 72 giờ trước giờ tàu chạy",
    feeLabel: "Không hoàn vé",
  },
  {
    windowLabel: "Đổi tên người đi (trước 12 giờ)",
    feeLabel: "Phí 50.000 VNĐ",
    note: "Không áp dụng đổi ngày hoặc lịch trình.",
  },
];

export const POLICY_ACCORDION_ITEMS: PolicyAccordionItem[] = [
  {
    id: "refund-rename",
    title: "Chính sách hoàn/hủy vé & đổi tên người đi",
    summary:
      "Mức phí hoàn vé tham khảo tính theo thời điểm trước giờ tàu khởi hành và quy định đổi tên hành khách.",
    items: [
      "Hoàn vé trước 15 ngày: Phí 10% giá vé.",
      "Hoàn vé trước 7 ngày: Phí 20% giá vé.",
      "Hoàn vé trước 72 giờ: Phí 30% giá vé.",
      "Trong vòng 72 giờ trước giờ tàu chạy: Không hoàn vé.",
      "Đổi tên người đi (thực hiện trước 12 giờ): Phí 50.000 VNĐ (không áp dụng đổi ngày hoặc thay đổi lịch trình).",
    ],
  },
  {
    id: "discounts",
    title: "Chính sách ưu đãi trẻ em, người cao tuổi & đối tượng chính sách",
    summary:
      "Áp dụng tại kênh bán chính thức (hanoitrain.vn, Hotline 1900 2695, Quầy vé số 12 – Ga Hà Nội).",
    items: [
      "Trẻ em dưới 3 tuổi: Miễn vé khi ngồi chung với người lớn (tối đa 1 trẻ/người lớn; từ trẻ thứ 2 tính giá vé thông thường).",
      "Trẻ em từ 3 đến dưới 8 tuổi: Giảm 10% (mức giá 495.000đ – 675.000đ tùy hạng toa/tầng).",
      "Công dân Việt Nam từ 60 tuổi, người khuyết tật, thương binh, đối tượng chính sách: Giảm 5% (mức giá 522.500đ – 712.500đ) khi xuất trình giấy tờ hợp lệ.",
    ],
    highlightNote: THIRD_PARTY_PRICE_NOTE,
  },
  {
    id: "checkin-luggage",
    title: "Quy định điểm tập trung, check-in, giấy tờ & hành lý",
    summary:
      "Các lưu ý quan trọng giúp thủ tục lên tàu tại Ga Hà Nội diễn ra nhanh chóng và đúng quy định Đường sắt Việt Nam.",
    items: [
      "Điểm tập trung: Cửa 1C, sảnh Bắc, Ga Hà Nội (120 Lê Duẩn, Hà Nội). Có mặt trước giờ khởi hành ít nhất 15 – 30 phút (chuyến sáng đón từ 07:30, chuyến chiều đón từ 13:00).",
      "Giấy tờ bắt buộc: Mang theo CCCD hoặc Hộ chiếu bản gốc trùng khớp với thông tin đã đặt vé.",
      "Hành lý & vật phẩm: Mang đồ cá nhân gọn nhẹ; không mang thức ăn, đồ uống bên ngoài, thú cưng hoặc các vật phẩm cấm theo quy định của Đường sắt Việt Nam.",
    ],
  },
];

export const OFFICIAL_CHANNELS: OfficialChannels = {
  websiteLabel: "hanoitrain.vn",
  websiteUrl: "https://hanoitrain.vn/",
  bookingPortalLabel: "booking.hanoitrain.vn",
  bookingPortalUrl: "https://booking.hanoitrain.vn/",
  antiScamNoticeUrl:
    "https://hanoitrain.vn/canh-bao-cac-kenh-gia-mao-lua-dao-lien-quan-den-tau-ha-noi-5-cua-o/",
  scheduleNewsUrl: "https://hanoitrain.vn/category/loa-phuong/",
  refundPolicyUrl: "https://hanoitrain.vn/chinh-sach-hoan-ve/",
  hotlineDisplay: "1900 2695",
  hotlineHref: "tel:19002695",
  ticketCounter: "Quầy vé số 12 – Ga Hà Nội",
  stationAddress: "120 Lê Duẩn, Hà Nội",
  meetingPoint: "Cửa 1C, sảnh Bắc, Ga Hà Nội",
  operators:
    "Tổng công ty Đường sắt Việt Nam (DSVN) phối hợp cùng Công ty Cổ phần BHL",
  trialStartDate: "31/08/2025",
  launchDate: "06/09/2025",
};

/**
 * Cơ sở liên kết chuẩn đã xác thực trực tiếp HTTP 200 từ hanoitrain.vn & Đường sắt Việt Nam.
 */
export const VERIFIED_OFFICIAL_REFERENCES: VerifiedReferenceLink[] = [
  {
    id: "booking-portal",
    category: "Đặt vé",
    title: "Cổng đặt vé trực tuyến chính thức",
    domain: "booking.hanoitrain.vn",
    url: "https://booking.hanoitrain.vn/",
    description:
      "Hệ thống đặt vé và thanh toán trực tuyến chính thức của đoàn tàu Hà Nội 5 Cửa Ô.",
  },
  {
    id: "official-home",
    category: "Thông tin",
    title: "Trang chủ chính thức The Hanoi Train",
    domain: "hanoitrain.vn",
    url: "https://hanoitrain.vn/",
    description:
      "Thông tin giới thiệu chính thức hành trình Thăng Long – Kinh Bắc và các trải nghiệm văn hóa.",
  },
  {
    id: "official-itinerary",
    category: "Thông tin",
    title: "Hành trình & Trải nghiệm trên tàu",
    domain: "hanoitrain.vn/hanh-trinh",
    url: "https://hanoitrain.vn/hanh-trinh/",
    description:
      "Chi tiết tuyến Ga Hà Nội – Cầu Long Biên – Ga Từ Sơn – Đền Đô trực tiếp từ đơn vị vận hành.",
  },
  {
    id: "official-schedule-news",
    category: "Thông tin",
    title: "Loa phường — Cập nhật lịch chạy & chuyến bổ sung",
    domain: "hanoitrain.vn/category/loa-phuong",
    url: "https://hanoitrain.vn/category/loa-phuong/",
    description:
      "Tra cứu thông báo lịch chạy linh hoạt Thứ Ba – Thứ Sáu và các chuyến tăng cường theo đợt/tháng.",
  },
  {
    id: "official-refund",
    category: "Chính sách",
    title: "Chính sách hoàn vé & thanh toán chính thức",
    domain: "hanoitrain.vn/chinh-sach-hoan-ve",
    url: "https://hanoitrain.vn/chinh-sach-hoan-ve/",
    description:
      "Quy định hoàn/hủy, đổi tên và điều khoản thanh toán mới nhất do đơn vị vận hành ban hành.",
  },
  {
    id: "anti-scam",
    category: "An toàn",
    title: "Cảnh báo các kênh giả mạo, lừa đảo vé tàu",
    domain: "hanoitrain.vn",
    url: "https://hanoitrain.vn/canh-bao-cac-kenh-gia-mao-lua-dao-lien-quan-den-tau-ha-noi-5-cua-o/",
    description:
      "Danh sách khuyến cáo nhận diện kênh chính thức, tránh đặt nhầm qua fanpage hoặc website giả mạo.",
  },
  {
    id: "dsvn",
    category: "Đơn vị vận hành",
    title: "Hệ thống vé điện tử Đường sắt Việt Nam (DSVN)",
    domain: "dsvn.vn",
    url: "https://dsvn.vn/",
    description:
      "Cổng bán vé điện tử chính thức của Tổng công ty Đường sắt Việt Nam.",
  },
  {
    id: "vnr",
    category: "Đơn vị vận hành",
    title: "Tổng công ty Đường sắt Việt Nam (VNR)",
    domain: "vr.com.vn",
    url: "https://vr.com.vn/",
    description:
      "Cổng thông tin chính thức của đơn vị phối hợp vận hành đoàn tàu du lịch văn hóa Hà Nội 5 Cửa Ô.",
  },
];

export const OFFICIAL_SOCIAL_LINKS: OfficialSocialLink[] = [
  {
    label: "Facebook",
    handle: "hanoitrainofficial2025",
    url: "https://www.facebook.com/hanoitrainofficial2025",
  },
  {
    label: "Instagram",
    handle: "@hanoitrain.official",
    url: "https://www.instagram.com/hanoitrain.official/",
  },
  {
    label: "TikTok",
    handle: "@hanoitrain.official",
    url: "https://www.tiktok.com/@hanoitrain.official",
  },
  {
    label: "YouTube",
    handle: "@HanoiTrain",
    url: "https://www.youtube.com/@HanoiTrain",
  },
];

export function formatVnd(amount: number): string {
  return `${new Intl.NumberFormat("vi-VN").format(amount)} VNĐ`;
}
