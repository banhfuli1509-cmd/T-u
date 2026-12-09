import { Globe, MapPin, Phone, TrainFront } from "lucide-react";
import {
  NAV_ITEMS,
  OFFICIAL_CHANNELS,
  OFFICIAL_SOCIAL_LINKS,
  SITE_BRAND,
} from "@/data/trainData";

export function Footer() {
  return (
    <footer className="bg-ink text-ivory">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <div className="inline-flex items-center gap-2 text-brass">
              <TrainFront className="size-5 shrink-0" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.18em] uppercase">
                {SITE_BRAND.eyebrow}
              </span>
            </div>
            <h2 className="mt-3 font-serif text-2xl font-bold text-ivory">
              {SITE_BRAND.vietnameseName}
            </h2>
            <p className="mt-1 font-serif text-base text-brass">
              {SITE_BRAND.englishName}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ivory/75">
              {SITE_BRAND.tagline}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-ivory/65">
              Đơn vị vận hành: {OFFICIAL_CHANNELS.operators}. Chạy trải nghiệm
              từ {OFFICIAL_CHANNELS.trialStartDate} và chính thức khai trương từ{" "}
              {OFFICIAL_CHANNELS.launchDate}.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-brass uppercase">
              Điều hướng nhanh
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-ivory/85 transition-colors hover:text-brass focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#booking"
                  className="inline-flex min-h-11 items-center font-semibold text-brass transition-colors hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
                >
                  Đặt vé ngay
                </a>
              </li>
            </ul>
          </div>

          {/* Official Channels */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-brass uppercase">
              Kênh đặt vé chính thức
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-ivory/85">
              <li className="flex items-start gap-3">
                <Globe
                  className="mt-0.5 size-4 shrink-0 text-brass"
                  aria-hidden="true"
                />
                <div>
                  <span className="block text-xs text-ivory/75">
                    Cổng đặt vé &amp; Website chính thức
                  </span>
                  <a
                    href={OFFICIAL_CHANNELS.bookingPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center font-semibold text-ivory underline decoration-brass/70 underline-offset-4 hover:text-brass"
                  >
                    {OFFICIAL_CHANNELS.bookingPortalLabel}
                  </a>
                  <span className="mx-2 text-ivory/50">·</span>
                  <a
                    href={OFFICIAL_CHANNELS.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center font-semibold text-ivory underline decoration-brass/70 underline-offset-4 hover:text-brass"
                  >
                    {OFFICIAL_CHANNELS.websiteLabel}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 size-4 shrink-0 text-brass"
                  aria-hidden="true"
                />
                <div>
                  <span className="block text-xs text-ivory/60">Hotline</span>
                  <a
                    href={OFFICIAL_CHANNELS.hotlineHref}
                    className="inline-flex min-h-11 items-center font-semibold tabular-nums text-ivory underline decoration-brass/60 underline-offset-4 hover:text-brass focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
                  >
                    {OFFICIAL_CHANNELS.hotlineDisplay}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-brass"
                  aria-hidden="true"
                />
                <div>
                  <span className="block text-xs text-ivory/60">
                    Mua trực tiếp &amp; Điểm tập trung
                  </span>
                  <p className="font-semibold text-ivory">
                    {OFFICIAL_CHANNELS.ticketCounter} (
                    {OFFICIAL_CHANNELS.stationAddress})
                  </p>
                  <p className="mt-1 text-xs text-ivory/70">
                    Tập trung lên tàu: {OFFICIAL_CHANNELS.meetingPoint}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-brass/25 pt-6 text-xs text-ivory/75">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pb-4">
            <span className="font-semibold text-brass">
              Kênh mạng xã hội xác thực từ hanoitrain.vn:
            </span>
            {OFFICIAL_SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-ivory/85 underline decoration-brass/50 underline-offset-4 hover:text-brass focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
              >
                {social.label} ({social.handle})
              </a>
            ))}
          </div>
          <div className="border-t border-brass/20 pt-4 sm:flex sm:items-center sm:justify-between">
            <p>
              © {SITE_BRAND.vietnameseName} ({SITE_BRAND.englishName}).
            </p>
            <p className="mt-2 sm:mt-0">
              Hành trình di sản Thăng Long – Kinh Bắc · Ga Hà Nội ↔ Ga Từ Sơn (Bắc
              Ninh)
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
