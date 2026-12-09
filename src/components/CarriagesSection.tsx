"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import Image from "next/image";
import {
  ArrowDownRight,
  Camera,
  Crown,
  Layers,
  Sparkles,
  Users,
} from "lucide-react";
import {
  CARRIAGES,
  CHECKIN_CARRIAGE_NOTE,
  SEAT_RECOMMENDATIONS,
  SITE_BRAND,
  formatVnd,
} from "@/data/trainData";
import type { CarriageId, CarriageQuickSelectPayload } from "@/types";

interface CarriagesSectionProps {
  onQuickSelect?: (payload: CarriageQuickSelectPayload) => void;
}

export function CarriagesSection({ onQuickSelect }: CarriagesSectionProps) {
  const [activeId, setActiveId] = useState<CarriageId>("o-cau-den");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const tablistRef = useRef<HTMLDivElement>(null);

  // Keep the selected tab inside the single-row scrollable tab strip (scrolls only the strip, never the page)
  useEffect(() => {
    const list = tablistRef.current;
    const index = CARRIAGES.findIndex((item) => item.id === activeId);
    const tab = tabRefs.current[index];
    if (!list || !tab) return;

    const listRect = list.getBoundingClientRect();
    const tabRect = tab.getBoundingClientRect();
    const edge = 16; // keep a small gutter so the selected tab is never flush against the strip edge
    let delta = 0;
    if (tabRect.left < listRect.left + edge) {
      delta = tabRect.left - listRect.left - edge;
    } else if (tabRect.right > listRect.right - edge) {
      delta = tabRect.right - listRect.right + edge;
    }
    if (delta !== 0) {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      list.scrollBy({ left: delta, behavior: reduceMotion ? "auto" : "smooth" });
    }
  }, [activeId]);

  const activeIndex = Math.max(
    0,
    CARRIAGES.findIndex((item) => item.id === activeId),
  );
  const activeCarriage = CARRIAGES[activeIndex] ?? CARRIAGES[0];
  if (!activeCarriage) return null;
  const isVip = activeCarriage.tier === "vip";

  const focusTabByIndex = (nextIndex: number) => {
    const normalized = (nextIndex + CARRIAGES.length) % CARRIAGES.length;
    const nextCarriage = CARRIAGES[normalized];
    if (!nextCarriage) return;
    setActiveId(nextCarriage.id);
    tabRefs.current[normalized]?.focus();
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        focusTabByIndex(index + 1);
        break;
      case "ArrowLeft":
        event.preventDefault();
        focusTabByIndex(index - 1);
        break;
      case "Home":
        event.preventDefault();
        focusTabByIndex(0);
        break;
      case "End":
        event.preventDefault();
        focusTabByIndex(CARRIAGES.length - 1);
        break;
      default:
        break;
    }
  };

  const handleQuickAction = (target: "pricing" | "booking") => {
    const tierId = activeCarriage.tier === "vip" ? "vip-all" : "standard-floor-1";
    onQuickSelect?.({
      carriageId: activeCarriage.id,
      tierId,
      target,
      selectedAt: Date.now(),
    });
    const el = document.getElementById(target);
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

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

        {/* Accessible Interactive Tabs (WAI-ARIA APG) — one scrollable row, never wrapped */}
        <div
          ref={tablistRef}
          role="tablist"
          aria-label="Danh sách 5 toa tàu Cửa Ô"
          className="tab-scroller mt-8 flex flex-nowrap snap-x snap-proximity scroll-px-4 items-center gap-2.5 overflow-x-auto overscroll-x-contain border-y border-brass/30 px-1.5 py-4"
        >
          {CARRIAGES.map((carriage, index) => {
            const isSelected = carriage.id === activeCarriage.id;
            const isCarriageVip = carriage.tier === "vip";

            return (
              <button
                key={carriage.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`tab-${carriage.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${carriage.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveId(carriage.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={
                  isSelected
                    ? "motion-press relative inline-flex min-h-11 flex-none cursor-pointer snap-start items-center gap-2 rounded-lg border border-lacquer bg-lacquer px-4 py-2 text-sm font-semibold whitespace-nowrap text-ivory shadow-xs after:pointer-events-none after:absolute after:inset-x-3 after:bottom-1 after:border-b-[3px] after:border-brass focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lacquer"
                    : "motion-press relative inline-flex min-h-11 flex-none cursor-pointer snap-start items-center gap-2 rounded-lg border border-brass/40 bg-sand/75 px-4 py-2 text-sm font-semibold whitespace-nowrap text-ink hover:border-lacquer/50 hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lacquer"
                }
              >
                {isCarriageVip && (
                  <Crown
                    className={
                      isSelected
                        ? "size-4 shrink-0 text-brass"
                        : "size-4 shrink-0 text-lacquer"
                    }
                    aria-hidden="true"
                  />
                )}
                <span>{carriage.shortName}</span>
                <span
                  className={
                    isSelected
                      ? "rounded-full bg-ivory/15 px-2 py-0.5 text-xs tabular-nums text-ivory"
                      : "rounded-full bg-ivory px-2 py-0.5 text-xs tabular-nums text-earth"
                  }
                >
                  {carriage.totalSeats} ghế
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Carriage Tab Panel (Framer-style smooth panel-enter transition) */}
        <div
          key={activeCarriage.id}
          id={`panel-${activeCarriage.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeCarriage.id}`}
          className={
            isVip
              ? "panel-enter mt-8 overflow-hidden rounded-xl border-2 border-brass bg-sand/85 shadow-sm"
              : "panel-enter mt-8 overflow-hidden rounded-xl border border-brass/35 bg-sand/55 shadow-xs"
          }
        >
          <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-12 lg:items-center lg:gap-8">
            {/* Visual Frame (4:3 ratio) */}
            <div className="lg:col-span-5">
              <figure className="overflow-hidden rounded-lg border border-brass/35 bg-ivory p-1.5">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-md bg-sand">
                  <Image
                    key={activeCarriage.id}
                    src={activeCarriage.imageSrc}
                    alt={activeCarriage.imageAlt}
                    width={960}
                    height={720}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="px-1.5 pt-2 pb-0.5 text-xs text-earth">
                  {activeCarriage.imageCaption}
                </figcaption>
              </figure>
            </div>

            {/* Carriage Details & 3-Deck Breakdown */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center rounded-full border border-brass/40 bg-ivory px-3 py-1 text-xs font-semibold tabular-nums text-lacquer">
                  Toa 0{activeCarriage.order} / 05
                </span>

                {isVip ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-lacquer px-3 py-1 text-xs font-semibold text-ivory">
                    <Crown
                      className="size-3.5 text-brass"
                      aria-hidden="true"
                    />
                    <span>{activeCarriage.tierBadge}</span>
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
                  {activeCarriage.totalSeats} ghế · ~{activeCarriage.areaSqm}m²
                </span>
              </div>

              <h3 className="mt-3 font-serif text-2xl font-bold text-ink sm:text-3xl">
                {activeCarriage.name}
              </h3>

              <p className="mt-1.5 text-sm font-semibold text-lacquer">
                Phong cách: {activeCarriage.style}
              </p>

              <p className="mt-2.5 text-sm leading-relaxed text-earth sm:text-base">
                {activeCarriage.summary}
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
                  {activeCarriage.decks.map((deck) => (
                    <div
                      key={`${activeCarriage.id}-${deck.level}`}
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

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleQuickAction("pricing")}
                  className="motion-press inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg bg-lacquer px-4 py-2.5 text-sm font-semibold text-ivory shadow-xs hover:bg-lacquer-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lacquer"
                >
                  <span>Ước tính giá vé toa này</span>
                  <ArrowDownRight
                    className="size-4 text-brass"
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickAction("booking")}
                  className="motion-press inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-brass/45 bg-ivory px-4 py-2.5 text-sm font-semibold text-ink hover:border-lacquer/50 hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lacquer"
                >
                  <span>Đặt giữ chỗ ngay</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick 5-Carriage Overview Strip */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {CARRIAGES.map((carriage) => {
            const isSelected = carriage.id === activeCarriage.id;
            return (
              <button
                key={`overview-${carriage.id}`}
                type="button"
                onClick={() => setActiveId(carriage.id)}
                className={
                  isSelected
                    ? "cursor-pointer rounded-xl border-2 border-lacquer bg-sand p-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lacquer"
                    : "motion-card cursor-pointer rounded-xl border border-brass/30 bg-ivory p-3.5 text-left hover:border-brass focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lacquer"
                }
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif text-base font-bold text-ink">
                    {carriage.shortName}
                  </span>
                  <span className="text-xs font-semibold tabular-nums text-lacquer">
                    {carriage.totalSeats} ghế
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-earth">
                  {carriage.style}
                </p>
              </button>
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
                className="scroll-reveal motion-card flex flex-col justify-between rounded-xl border border-brass/30 bg-sand/70 p-5"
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
