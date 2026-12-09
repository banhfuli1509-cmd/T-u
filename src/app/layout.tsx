import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Playfair_Display } from "next/font/google";
import { SITE_BRAND } from "@/data/trainData";
import {
  CONFIRMED_SITE_URL,
  OG_IMAGE_ABSOLUTE_URL,
  SEO_COPY,
} from "@/lib/seo";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F9F6F0",
};

export const metadata: Metadata = {
  ...(CONFIRMED_SITE_URL
    ? {
        metadataBase: new URL(CONFIRMED_SITE_URL),
        alternates: {
          canonical: `${CONFIRMED_SITE_URL}/`,
        },
      }
    : {}),
  title: {
    default: SEO_COPY.titleDefault,
    template: SEO_COPY.titleTemplate,
  },
  description: SEO_COPY.description,
  keywords: [...SEO_COPY.keywords],
  openGraph: {
    type: "website",
    locale: "vi_VN",
    ...(CONFIRMED_SITE_URL ? { url: `${CONFIRMED_SITE_URL}/` } : {}),
    siteName: `${SITE_BRAND.vietnameseName} (${SITE_BRAND.englishName})`,
    title: SEO_COPY.titleDefault,
    description: SEO_COPY.description,
    ...(OG_IMAGE_ABSOLUTE_URL
      ? {
          images: [
            {
              url: OG_IMAGE_ABSOLUTE_URL,
              width: 1200,
              height: 630,
              alt: `${SITE_BRAND.vietnameseName} — ${SITE_BRAND.eyebrow}`,
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: OG_IMAGE_ABSOLUTE_URL ? "summary_large_image" : "summary",
    title: SEO_COPY.titleDefault,
    description: SEO_COPY.description,
    ...(OG_IMAGE_ABSOLUTE_URL ? { images: [OG_IMAGE_ABSOLUTE_URL] } : {}),
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${playfairDisplay.variable} ${beVietnamPro.variable}`}
    >
      <body className="min-h-dvh bg-ivory font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
