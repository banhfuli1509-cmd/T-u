import Image from "next/image";
import { Camera, Crown, Layers, Sparkles, Users } from "lucide-react";
import {
  CARRIAGES,
  CHECKIN_CARRIAGE_NOTE,
  SEAT_RECOMMENDATIONS,
  SITE_BRAND,
  formatVnd,
} from "@/data/trainData";

export function CarriagesSection() {
  return (
    <section
      id="carriages"
      aria-labelledby="carriages-heading"
      className="border-b border-brass/30 bg-ivory py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-lacquer uppercase">
            Kiến trúc 5 Toa Cửa Ô &amp; Toa Check-in
          </p>
          <h2
            id="carriages-heading"
            className="mt-2 font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl"
          >
            Khám phá 5 toa tàu mang tên 5 cửa ô kinh thành Thăng Long
          </h2>
          <p className="mt-3 text-base leading-relaxed text-earth">
            Quy mô gồm {SITE_BRAND.trainScaleSummary} Tổng sức chứa{" "}
            <strong className="font-semibold tabular-nums text-ink">
              {SITE_BRAND.totalSeats} ghế ngồi
            </strong>{" "}
            với phong cách thiết kế và phân bổ chủ đề riêng biệt cho từng toa.
          </p>
        </div>

        {/* 5-Carriage Tab Strip (Anchor navigation in Phase 1; interactive tabs in Phase 2) */}
        <div className="mt-8 flex flex-wrap items-center gap-2.5 border-y border-brass/30 py-4">
          {CARRIAGES.map((carriage) => {
            const isVip = carriage.tier === "vip";
            return (
              <a
                key={carriage.id}
                href={`#toa-${carriage.id}`}
                className={
                  isVip
                    ? "motion-press inline-flex min-h-11 items-center gap-2 rounded-lg border border-brass bg-lacquer px-4 py-2 text-sm font-semibold text-ivory hover:bg-lacquer-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lacquer"
                    : "motion-press inline-flex min-h-11 items-center gap-2 rounded-lg border border-brass/40 bg-sand/75 px-4 py-2 text-sm font-semibold text-ink hover:border-lacquer/40 hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lacquer"
                }
              >
                {isVip && (
                  <Crown
                    className="size-4 shrink-0 text-brass"
                    aria-hidden="true"
                  />
                )}
                <span>{carriage.shortName}</span>
                <span
                  className={
                    isVip
                      ? "rounded-full bg-ivory/15 px-2 py-0.5 text-xs tabular-nums text-ivory"
                      : "rounded-full bg-ivory px-2 py-0.5 text-xs tabular-nums text-earth"
                  }
                >
                  {carriage.totalSeats} ghế
                </span>
              </a>
            );
          })}
        </div>

        {/* 5 Carriage Editorial Cards */}
        <div className="mt-10 space-y-8">
          {CARRIAGES.map((carriage) => {
            const isVip = carriage.tier === "vip";
            return (
              <article
                key={carriage.id}
                id={`toa-${carriage.id}`}
                className={
                  isVip
                    ? "motion-card scroll-mt-28 overflow-hidden rounded-xl border-2 border-brass bg-sand/85 shadow-sm"
                    : "motion-card scroll-mt-28 overflow-hidden rounded-xl border border-brass/35 bg-sand/55 shadow-xs"
                }
              >
                <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-12 lg:items-center lg:gap-8">
                  {/* Visual Frame (4:3 ratio) */}
                  <div className="lg:col-span-5">
                    <figure className="overflow-hidden rounded-lg border border-brass/35 bg-ivory p-1.5">
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-md bg-sand">
                        <Image
                          src={carriage.imageSrc}
                          alt={carriage.imageAlt}
                          width={960}
                          height={720}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <figcaption className="px-1.5 pt-2 pb-0.5 text-xs text-earth">
                        {carriage.imageCaption}
                      </figcaption>
                    </figure>
                  </div>

                  {/* Carriage Details & 3-Deck Breakdown */}
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center rounded-full border border-brass/40 bg-ivory px-3 py-1 text-xs font-semibold tabular-nums text-lacquer">
                        Toa 0{carriage.order}
                      </span>

                      {isVip ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-lacquer px-3 py-1 text-xs font-semibold text-ivory">
                          <Crown
                            className="size-3.5 text-brass"
                            aria-hidden="true"
                          />
                          <span>{carriage.tierBadge}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center rounded-full bg-jade/12 px-3 py-1 text-xs font-semibold text-jade">
                          Toa thường · 2 mức giá theo tầng
                        </span>
                      )}

                      <span className="inline-flex items-center gap-1 text-xs font-medium tabular-nums text-earth">
                        <Users
                          className="size-3.5 text-brass"
                          aria-hidden="true"
                        />
                        {carriage.totalSeats} ghế · ~{carriage.areaSqm}m²
                      </span>
                    </div>

                    <h3 className="mt-3 font-serif text-2xl font-bold text-ink sm:text-3xl">
                      {carriage.name}
                    </h3>

                    <p className="mt-1.5 text-sm font-semibold text-lacquer">
                      Phong cách: {carriage.style}
                    </p>

                    <p className="mt-2.5 text-sm leading-relaxed text-earth sm:text-base">
                      {carriage.summary}
                    </p>

                    {/* 3 Decks Distribution */}
                    <div className="mt-5">
                      <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold tracking-wider text-earth uppercase">
                        <Layers
                          className="size-3.5 text-brass"
                          aria-hidden="true"
                        />
                        <span>Phân bổ sức chứa &amp; mức giá theo tầng</span>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-3">
                        {carriage.decks.map((deck) => (
                          <div
                            key={`${carriage.id}-${deck.level}`}
                            className="flex flex-col justify-between rounded-lg border border-brass/30 bg-ivory px-3.5 py-3"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-semibold text-ink">
                                  {deck.level}
                                </span>
                                <span className="rounded-full bg-sand px-2 py-0.5 text-xs font-semibold tabular-nums text-earth">
                                  {deck.seats} ghế
                                </span>
                              </div>
                              {deck.theme ? (
                                <p className="mt-1.5 font-serif text-sm font-semibold text-lacquer">
                                  “{deck.theme}”
                                </p>
                              ) : (
                                <p className="mt-1.5 text-xs text-earth">
                                  Không gian tập thể cũ &amp; dân gian
                                </p>
                              )}
                            </div>

                            <p className="mt-3 border-t border-brass/20 pt-2 text-sm font-bold tabular-nums text-ink">
                              {formatVnd(deck.priceVnd)}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Check-in Carriage Highlight Note */}
        <div className="mt-8 rounded-xl border border-jade/30 bg-jade/8 p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-jade text-ivory">
              <Camera className="size-5 text-brass" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-ink">
                {CHECKIN_CARRIAGE_NOTE.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-earth sm:text-base">
                {CHECKIN_CARRIAGE_NOTE.description}
              </p>
            </div>
          </div>
        </div>

        {/* Seat Selection Recommendations */}
        <div className="mt-12">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-lacquer uppercase">
            <Sparkles className="size-4 text-brass" aria-hidden="true" />
            <span>Gợi ý chọn toa &amp; vị trí ngồi</span>
          </div>
          <h3 className="mt-2 font-serif text-2xl font-bold text-ink">
            Chọn vị trí phù hợp với trải nghiệm của bạn
          </h3>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SEAT_RECOMMENDATIONS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-brass/30 bg-sand/70 p-5"
              >
                <div>
                  <p className="text-xs font-semibold tracking-wide text-jade uppercase">
                    {item.audience}
                  </p>
                  <p className="mt-2 font-serif text-lg font-bold text-ink">
                    {item.recommendation}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-earth">
                    {item.note}
                  </p>
                </div>

                <p className="mt-4 border-t border-brass/25 pt-3 text-sm font-bold tabular-nums text-lacquer">
                  {item.priceLabel} / vé
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
