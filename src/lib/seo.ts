import {
  ASSET_BASE_PATH,
  ITINERARY_STEPS,
  OFFICIAL_CHANNELS,
  POLICY_ACCORDION_ITEMS,
  ROUTE_STATIONS,
  SITE_BRAND,
  TICKET_TIERS,
} from "@/data/trainData";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  OFFICIAL_CHANNELS.websiteUrl;

export const OG_IMAGE_PATH = `${ASSET_BASE_PATH}/images/og-hanoi-train.png`;
export const OG_IMAGE_ABSOLUTE_URL = `${SITE_URL}/images/og-hanoi-train.png`;

export const SEO_COPY = {
  titleDefault: `${SITE_BRAND.vietnameseName} (${SITE_BRAND.englishName}) | ${SITE_BRAND.eyebrow}`,
  titleTemplate: `%s | ${SITE_BRAND.vietnameseName}`,
  description:
    "Đặt vé & khám phá Tàu di sản Hà Nội 5 Cửa Ô (The Hanoi Train) — đoàn tàu du lịch văn hóa 2 tầng hành trình 3,5 giờ từ Ga Hà Nội qua Cầu Long Biên đến Đền Đô (Bắc Ninh). Giá vé trọn gói 550.000đ – 750.000đ.",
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
 * Tạo dữ liệu có cấu trúc JSON-LD (Schema.org TouristTrip + FAQPage)
 * Khớp 100% với nội dung hiển thị thật từ trainData.ts (không thêm giá/lịch giả).
 */
export function buildHomeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${SITE_BRAND.vietnameseName} (${SITE_BRAND.englishName})`,
        inLanguage: "vi-VN",
        description: SEO_COPY.description,
      },
      {
        "@type": "TouristTrip",
        "@id": `${SITE_URL}/#trip`,
        name: `${SITE_BRAND.vietnameseName} (${SITE_BRAND.englishName})`,
        description: SITE_BRAND.tagline,
        url: SITE_URL,
        image: OG_IMAGE_ABSOLUTE_URL,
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
          address: {
            "@type": "PostalAddress",
            streetAddress: "120 Lê Duẩn",
            addressLocality: "Hà Nội",
            addressCountry: "VN",
          },
        },
        itinerary: {
          "@type": "ItemList",
          numberOfItems: ROUTE_STATIONS.length,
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
          url: OFFICIAL_CHANNELS.websiteUrl,
          availability: "https://schema.org/InStock",
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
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
    ],
  };
}
