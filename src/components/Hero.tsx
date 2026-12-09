import Image from "next/image";
import { ArrowRight, Clock, Compass, Sparkles, Ticket } from "lucide-react";
import {
  HERO_MEDIA,
  HERO_METRICS,
  OFFICIAL_CHANNELS,
  SITE_BRAND,
} from "@/data/trainData";

const METRIC_ICONS = [Clock, Compass, Ticket] as const;

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-brass/30 bg-ivory py-12 sm:py-16 lg:py-20"
    >
      {/* Subtle Indochine decorative frame backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass/60 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-brass/45 bg-sand px-3.5 py-1.5 text-xs font-semibold tracking-[0.14em] text-lacquer uppercase">
              <Sparkles className="size-3.5 shrink-0 text-brass" aria-hidden="true" />
              <span>{SITE_BRAND.eyebrow}</span>
            </div>

            <h1
              id="hero-heading"
              className="mt-5 font-serif text-4xl leading-[1.14] font-bold tracking-tight text-balance text-ink sm:text-5xl lg:text-[3.35rem]"
            >
              {SITE_BRAND.vietnameseName}
            </h1>

            <p className="mt-2 font-serif text-lg font-medium text-lacquer sm:text-xl">
              {SITE_BRAND.englishName} · Bảo tàng ký ức di động giữa lòng Hà Nội
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-earth sm:text-lg">
              {SITE_BRAND.heroDescription}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#booking"
                className="motion-press inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-lacquer px-6 py-3 text-sm font-semibold text-ivory shadow-sm hover:bg-lacquer-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lacquer sm:text-base"
              >
                <Ticket className="size-4 shrink-0 text-brass" aria-hidden="true" />
                <span>Đặt vé ngay</span>
              </a>

              <a
                href="#carriages"
                className="motion-press inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-brass/50 bg-sand/70 px-6 py-3 text-sm font-semibold text-ink hover:border-lacquer/40 hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lacquer sm:text-base"
              >
                <span>Khám phá 5 toa tàu</span>
                <ArrowRight className="size-4 shrink-0 text-lacquer" aria-hidden="true" />
              </a>
            </div>

            {/* Official Operator & Launch Footnote */}
            <p className="mt-6 border-l-2 border-brass/70 pl-3.5 text-xs leading-relaxed text-earth sm:text-sm">
              Vận hành bởi{" "}
              <strong className="font-semibold text-ink">
                {OFFICIAL_CHANNELS.operators}
              </strong>
              . Khai trương chính thức từ{" "}
              <span className="font-medium tabular-nums text-ink">
                {OFFICIAL_CHANNELS.launchDate}
              </span>
              .
            </p>
          </div>

          {/* Hero Visual Frame (16:9 LCP Priority Image) */}
          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-xl border border-brass/40 bg-sand p-2 shadow-sm">
              <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-brass/25 bg-ivory">
                <Image
                  src={HERO_MEDIA.src}
                  alt={HERO_MEDIA.alt}
                  width={1280}
                  height={720}
                  priority
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-2 pt-2.5 pb-1 text-xs leading-relaxed text-earth">
                {HERO_MEDIA.caption}
              </figcaption>
            </figure>
          </div>
        </div>

        {/* 3 Highlight Badges */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3 lg:mt-14">
          {HERO_METRICS.map((metric, idx) => {
            const Icon = METRIC_ICONS[idx] ?? Clock;
            return (
              <div
                key={metric.value}
                className="motion-card rounded-xl border border-brass/30 bg-sand/70 px-5 py-4"
              >
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-jade uppercase">
                  <Icon className="size-4 shrink-0 text-brass" aria-hidden="true" />
                  <span>{metric.label}</span>
                </div>
                <p className="mt-2 font-serif text-xl font-bold tabular-nums text-ink sm:text-2xl">
                  {metric.value}
                </p>
                <p className="mt-1 text-sm text-earth">{metric.detail}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
