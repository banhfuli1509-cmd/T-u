import {
  ITINERARY_STEPS,
  OFFICIAL_CHANNELS,
  POLICY_ACCORDION_ITEMS,
  SITE_BRAND,
  TICKET_TIERS,
} from "@/data/trainData";

/**
 * Hostname triển khai chỉ được kích hoạt khi chủ dự án cấu hình rõ qua NEXT_PUBLIC_SITE_URL.
 * Tuyệt đối không tự suy luận canonical / metadataBase / sitemap từ hanoitrain.vn
 * (hanoitrain.vn là kênh đặt vé chính thức trong dữ liệu nguồn, không mặc định là domain hosting của repo).
 */
function parseConfirmedSiteUrl(rawUrl: string | undefined): string | null {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
    return trimmed.replace(/\/+$/, "");
  } catch {
    return null;
  }
}

export const CONFIRMED_SITE_URL: string | null = parseConfirmedSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL,
);

export const OG_IMAGE_ABSOLUTE_URL: string | null = CONFIRMED_SITE_URL
  ? `${CONFIRMED_SITE_URL}/images/og-hanoi-train.png`
  : null;

export const SEO_COPY = {
  titleDefault: `${SITE_BRAND.vietnameseName} (${SITE_BRAND.englishName}) | ${SITE_BRAND.eyebrow}`,
  titleTemplate: `%s | ${SITE_BRAND.vietnameseName}`,
  description:
    "Khám phá Tàu di sản Hà Nội 5 Cửa Ô (The Hanoi Train) — đoàn tàu du lịch văn hóa 2 tầng hành trình 3,5 giờ từ Ga Hà Nội qua Cầu Long Biên đến Đền Đô (Bắc Ninh). Giá vé trọn gói 550.000đ – 750.000đ.",
  keywords: [
    "Tàu di sản Hà Nội 5 Cửa Ô",
    "The Hanoi Train",
    "Tàu 5 Cửa Ô",
    "Du lịch Hà Nội Bắc Ninh",
    "Toa Ô Cầu Dền",
    "Toa Ô Quan Chưởng",
    "Toa Ô Cầu Giấy",
    "Toa Ô Chợ Dừa VIP",
    "Toa Ô Đống Mác",
    "Đặt vé tàu di sản Hà Nội",
  ],
} as const;

/**
 * Dữ liệu có cấu trúc JSON-LD (Schema.org TouristTrip + FAQPage)
 * Khớp 100% dữ liệu hiển thị thật từ trainData.ts; chỉ gắn URL tự tham chiếu
 * khi CONFIRMED_SITE_URL đã được chủ dự án xác nhận qua biến môi trường.
 */
export function buildHomeJsonLd() {
  const graph: Array<Record<string, unknown>> = [];

  if (CONFIRMED_SITE_URL) {
    graph.push({
      "@type": "WebSite",
      "@id": `${CONFIRMED_SITE_URL}/#website`,
      url: `${CONFIRMED_SITE_URL}/`,
      name: `${SITE_BRAND.vietnameseName} (${SITE_BRAND.englishName})`,
      inLanguage: "vi-VN",
      description: SEO_COPY.description,
    });
  }

  graph.push(
    {
      "@type": "TouristTrip",
      ...(CONFIRMED_SITE_URL
        ? {
            "@id": `${CONFIRMED_SITE_URL}/#trip`,
            url: `${CONFIRMED_SITE_URL}/`,
            image: OG_IMAGE_ABSOLUTE_URL,
          }
        : {}),
      name: `${SITE_BRAND.vietnameseName} (${SITE_BRAND.englishName})`,
      description: SITE_BRAND.tagline,
      touristType: [
        "Du lịch văn hóa",
        "Du lịch di sản",
        "Gia đình",
        "Nhóm bạn",
      ],
      provider: {
        "@type": "Organization",
        name: OFFICIAL_CHANNELS.operators,
        url: OFFICIAL_CHANNELS.websiteUrl,
        telephone: OFFICIAL_CHANNELS.hotlineDisplay,
        sameAs: [
          OFFICIAL_CHANNELS.websiteUrl,
          OFFICIAL_CHANNELS.bookingPortalUrl,
          "https://dsvn.vn/",
          "https://vr.com.vn/",
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: "120 Lê Duẩn",
          addressLocality: "Hà Nội",
          addressCountry: "VN",
        },
      },
      itinerary: {
        "@type": "ItemList",
        numberOfItems: ITINERARY_STEPS.length,
        itemListElement: ITINERARY_STEPS.map((step) => ({
          "@type": "ListItem",
          position: step.stepNumber,
          name: step.title,
          description: step.highlights.join(" "),
        })),
      },
      offers: TICKET_TIERS.map((tier) => ({
        "@type": "Offer",
        name: tier.name,
        description: `${tier.carriageScope} — ${tier.deckScope}`,
        price: tier.priceVnd,
        priceCurrency: "VND",
        url: OFFICIAL_CHANNELS.bookingPortalUrl,
      })),
    },
    {
      "@type": "FAQPage",
      ...(CONFIRMED_SITE_URL ? { "@id": `${CONFIRMED_SITE_URL}/#faq` } : {}),
      mainEntity: POLICY_ACCORDION_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.title,
        acceptedAnswer: {
          "@type": "Answer",
          text: [item.summary, ...item.items, item.highlightNote]
            .filter(Boolean)
            .join(" "),
        },
      })),
    },
  );

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
