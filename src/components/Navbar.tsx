import { Phone, Ticket } from "lucide-react";
import { NAV_ITEMS, OFFICIAL_CHANNELS, SITE_BRAND } from "@/data/trainData";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-brass/30 bg-ivory/95 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2 lg:flex-nowrap lg:gap-y-2 lg:py-4">
          {/* Brand Logo */}
          <a
            href="#top"
            className="group inline-flex min-h-11 shrink-0 flex-col justify-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lacquer"
          >
            <span className="font-serif text-base font-bold tracking-tight text-lacquer sm:text-xl">
              {SITE_BRAND.englishName}
            </span>
            <span className="text-[10px] font-medium tracking-[0.14em] text-earth uppercase sm:text-[11px] sm:tracking-[0.16em]">
              {SITE_BRAND.shortTitle}
            </span>
          </a>

          {/* Actions (Right on desktop, top-right on mobile) */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3 lg:order-3">
            <a
              href={OFFICIAL_CHANNELS.hotlineHref}
              className="motion-press inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-brass/40 bg-sand/70 px-2.5 py-2 text-xs font-semibold text-ink hover:border-brass hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lacquer sm:px-3.5 sm:text-sm"
              aria-label={`Gọi hotline đặt vé ${OFFICIAL_CHANNELS.hotlineDisplay}`}
            >
              <Phone className="size-4 shrink-0 text-lacquer" aria-hidden="true" />
              <span className="tabular-nums">{OFFICIAL_CHANNELS.hotlineDisplay}</span>
            </a>

            <a
              href="#booking"
              className="motion-press inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-lacquer px-3 py-2 text-xs font-semibold text-ivory shadow-xs hover:bg-lacquer-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lacquer sm:px-4 sm:text-sm"
            >
              <Ticket className="size-4 shrink-0 text-brass" aria-hidden="true" />
              <span>Đặt vé</span>
              <span className="hidden sm:inline">ngay</span>
            </a>
          </div>

          {/* Single semantic navigation landmark across mobile & desktop */}
          <nav
            aria-label="Điều hướng chính"
            className="order-3 w-full border-t border-brass/25 pt-1 lg:order-2 lg:w-auto lg:border-t-0 lg:pt-0"
          >
            <ul className="flex flex-wrap items-center justify-between gap-x-1 gap-y-1 sm:justify-center sm:gap-x-2 lg:gap-x-6">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-11 items-center rounded-md px-1.5 py-1.5 text-xs font-medium text-ink transition-colors hover:text-lacquer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lacquer sm:px-2.5 sm:text-sm"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Native CSS Scroll-Driven Reading Progress Rail */}
      <div
        aria-hidden="true"
        className="scroll-progress-rail pointer-events-none h-0.5 w-full bg-gradient-to-r from-brass via-lacquer to-jade"
      />
    </header>
  );
}
