"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowDownRight,
  BadgePercent,
  Calculator,
  Check,
  Crown,
  Info,
  Minus,
  Plus,
} from "lucide-react";
import {
  DISCOUNT_POLICIES,
  THIRD_PARTY_PRICE_NOTE,
  TICKET_INCLUSIONS,
  TICKET_TIERS,
  formatVnd,
} from "@/data/trainData";
import {
  MAX_PASSENGERS_PER_GROUP,
  calculateTicketEstimate,
  clampPassengerCount,
} from "@/lib/pricing";
import type {
  CalculatorTransferPayload,
  CarriageId,
  CarriageQuickSelectPayload,
  PassengerCounts,
  TicketTierId,
} from "@/types";

interface PricingCalculatorProps {
  quickSelection?: CarriageQuickSelectPayload | null;
  onTransferToBooking?: (payload: CalculatorTransferPayload) => void;
}

interface PassengerRowConfig {
  key: keyof PassengerCounts;
  inputId: string;
  label: string;
  hint: string;
  max: number;
}

const PASSENGER_ROWS: PassengerRowConfig[] = [
  {
    key: "adults",
    inputId: "calc-adults",
    label: "Người lớn (100% giá vé)",
    hint: "Hành khách tiêu chuẩn từ 8 tuổi trở lên",
    max: MAX_PASSENGERS_PER_GROUP,
  },
  {
    key: "children",
    inputId: "calc-children",
    label: "Trẻ em từ 3 đến dưới 8 tuổi (Giảm 10%)",
    hint: "495.000đ – 675.000đ tùy hạng toa/tầng",
    max: MAX_PASSENGERS_PER_GROUP,
  },
  {
    key: "seniors",
    inputId: "calc-seniors",
    label: "Người cao tuổi ≥60 / Đối tượng chính sách (Giảm 5%)",
    hint: "522.500đ – 712.500đ khi xuất trình giấy tờ hợp lệ",
    max: MAX_PASSENGERS_PER_GROUP,
  },
  {
    key: "infants",
    inputId: "calc-infants",
    label: "Trẻ em dưới 3 tuổi (Miễn vé ngồi chung)",
    hint: "Tối đa 1 trẻ/người lớn; từ trẻ thứ 2 tính giá vé thông thường",
    max: 20,
  },
];

export function PricingCalculator({
  quickSelection,
  onTransferToBooking,
}: PricingCalculatorProps) {
  const [tierId, setTierId] = useState<TicketTierId>("standard-floor-1");
  const [preferredCarriageId, setPreferredCarriageId] = useState<
    CarriageId | undefined
  >(undefined);
  const [passengers, setPassengers] = useState<PassengerCounts>({
    adults: 2,
    children: 0,
    seniors: 0,
    infants: 0,
  });

  useEffect(() => {
    if (!quickSelection) return;
    setTierId(quickSelection.tierId);
    setPreferredCarriageId(quickSelection.carriageId);
  }, [quickSelection]);

  const breakdown = useMemo(
    () => calculateTicketEstimate(tierId, passengers),
    [tierId, passengers],
  );

  const updateCount = (key: keyof PassengerCounts, nextValue: number, max: number) => {
    setPassengers((prev) => ({
      ...prev,
      [key]: clampPassengerCount(nextValue, max),
    }));
  };

  const handleTransferClick = () => {
    onTransferToBooking?.({
      tierId,
      carriageId: tierId === "vip-all" ? "o-cho-dua" : preferredCarriageId,
      passengers: { ...passengers },
      syncedAt: Date.now(),
    });
    const bookingEl = document.getElementById("booking");
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    bookingEl?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="border-b border-brass/30 bg-ivory py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-lacquer uppercase">
            Bảng giá niêm yết &amp; Công cụ ước tính vé
          </p>
          <h2
            id="pricing-heading"
            className="mt-2 font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl"
          >
            Giá vé trọn gói minh bạch cho từng hạng toa
          </h2>
          <p className="mt-3 text-base leading-relaxed text-earth">
            Mức giá dưới đây áp dụng trọn gói tại kênh bán chính thức — đã bao
            gồm vé tàu khứ hồi, đồ ăn nhẹ theo mùa trên tàu, xe trung chuyển 2
            chiều và toàn bộ hoạt động tham quan, trải nghiệm tại Đền Đô.
          </p>
        </div>

        {/* 3 Official Ticket Tier Cards */}
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {TICKET_TIERS.map((tier) => (
            <article
              key={tier.id}
              className={
                tier.isVip
                  ? "scroll-reveal motion-card flex flex-col justify-between rounded-xl border-2 border-brass bg-lacquer p-6 text-ivory shadow-sm"
                  : "scroll-reveal motion-card flex flex-col justify-between rounded-xl border border-brass/35 bg-sand/65 p-6 text-ink"
              }
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={
                      tier.isVip
                        ? "inline-flex items-center gap-1.5 rounded-full border border-brass/60 bg-ivory/12 px-3 py-1 text-xs font-semibold text-ivory"
                        : "inline-flex items-center rounded-full bg-ivory px-3 py-1 text-xs font-semibold text-jade"
                    }
                  >
                    {tier.isVip && (
                      <Crown
                        className="size-3.5 shrink-0 text-brass"
                        aria-hidden="true"
                      />
                    )}
                    <span>{tier.deckScope}</span>
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-2xl font-bold">
                  {tier.name}
                </h3>
                <p
                  className={
                    tier.isVip
                      ? "mt-1.5 text-sm text-ivory/85"
                      : "mt-1.5 text-sm text-earth"
                  }
                >
                  {tier.carriageScope}
                </p>

                <p className="mt-5 font-serif text-3xl font-bold tabular-nums">
                  {formatVnd(tier.priceVnd)}
                  <span
                    className={
                      tier.isVip
                        ? "ml-1.5 font-sans text-sm font-normal text-ivory/80"
                        : "ml-1.5 font-sans text-sm font-normal text-earth"
                    }
                  >
                    / vé
                  </span>
                </p>
              </div>

              <div
                className={
                  tier.isVip
                    ? "mt-6 border-t border-brass/35 pt-4 text-sm text-ivory/90"
                    : "mt-6 border-t border-brass/30 pt-4 text-sm text-earth"
                }
              >
                {tier.highlight}
              </div>
            </article>
          ))}
        </div>

        {/* All-inclusive checklist */}
        <div className="mt-6 rounded-xl border border-jade/30 bg-jade/8 p-5 sm:p-6">
          <h3 className="font-serif text-lg font-bold text-ink">
            Giá vé trọn gói đã bao gồm:
          </h3>
          <ul className="mt-3 grid gap-2.5 text-sm text-ink sm:grid-cols-2">
            {TICKET_INCLUSIONS.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check
                  className="mt-0.5 size-4 shrink-0 text-jade"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Interactive Real-time Calculator */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left: Controls */}
          <div className="rounded-xl border border-brass/35 bg-sand/60 p-6 sm:p-7 lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-lacquer uppercase">
              <Calculator className="size-4 text-brass" aria-hidden="true" />
              <span>Công cụ ước tính chi phí vé</span>
            </div>
            <h3 className="mt-2 font-serif text-2xl font-bold text-ink">
              Chọn hạng vé &amp; cơ cấu hành khách
            </h3>

            {/* Ticket Tier Selector */}
            <fieldset className="mt-6">
              <legend className="text-sm font-semibold text-ink">
                1. Chọn hạng vé mong muốn
              </legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {TICKET_TIERS.map((tier) => {
                  const checked = tierId === tier.id;
                  return (
                    <label
                      key={tier.id}
                      className={
                        checked
                          ? "flex cursor-pointer flex-col justify-between rounded-lg border-2 border-lacquer bg-lacquer/6 p-3.5 transition-colors"
                          : "flex cursor-pointer flex-col justify-between rounded-lg border border-brass/40 bg-ivory p-3.5 transition-colors hover:border-lacquer/60"
                      }
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-semibold text-ink">
                          {tier.name}
                        </span>
                        <input
                          type="radio"
                          name="calc-ticket-tier"
                          value={tier.id}
                          checked={checked}
                          onChange={() => setTierId(tier.id)}
                          className="mt-0.5 size-4 accent-lacquer"
                        />
                      </div>
                      <span className="mt-2 font-serif text-base font-bold tabular-nums text-lacquer">
                        {formatVnd(tier.priceVnd)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Passenger Quantity Steppers */}
            <div className="mt-6">
              <p className="text-sm font-semibold text-ink">
                2. Số lượng hành khách theo nhóm ưu đãi
              </p>

              <div className="mt-3 space-y-3">
                {PASSENGER_ROWS.map((row) => {
                  const currentValue = passengers[row.key];
                  return (
                    <div
                      key={row.key}
                      className="flex flex-col justify-between gap-3 rounded-lg border border-brass/30 bg-ivory px-4 py-3 sm:flex-row sm:items-center"
                    >
                      <div>
                        <label
                          htmlFor={row.inputId}
                          className="text-sm font-semibold text-ink"
                        >
                          {row.label}
                        </label>
                        <p className="text-xs text-earth">{row.hint}</p>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center">
                        <button
                          type="button"
                          onClick={() =>
                            updateCount(row.key, currentValue - 1, row.max)
                          }
                          disabled={currentValue <= 0}
                          aria-label={`Giảm số lượng ${row.label}`}
                          className="motion-press inline-flex size-11 cursor-pointer items-center justify-center rounded-lg border border-brass/45 bg-sand/60 text-ink hover:border-lacquer/60 hover:bg-sand disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-lacquer"
                        >
                          <Minus className="size-4" aria-hidden="true" />
                        </button>

                        <input
                          id={row.inputId}
                          type="number"
                          inputMode="numeric"
                          min={0}
                          max={row.max}
                          value={currentValue}
                          onChange={(event) =>
                            updateCount(
                              row.key,
                              Number.parseInt(event.target.value || "0", 10),
                              row.max,
                            )
                          }
                          className="min-h-11 w-16 rounded-lg border border-brass/45 bg-ivory px-2 text-center text-sm font-semibold tabular-nums text-ink focus-visible:outline-2 focus-visible:outline-lacquer"
                        />

                        <button
                          type="button"
                          onClick={() =>
                            updateCount(row.key, currentValue + 1, row.max)
                          }
                          disabled={currentValue >= row.max}
                          aria-label={`Tăng số lượng ${row.label}`}
                          className="motion-press inline-flex size-11 cursor-pointer items-center justify-center rounded-lg border border-brass/45 bg-sand/60 text-ink hover:border-lacquer/60 hover:bg-sand disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-lacquer"
                        >
                          <Plus className="size-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Infant Limit Warning */}
              {breakdown.hasInfantWarning && (
                <div
                  role="status"
                  className="mt-4 flex items-start gap-2.5 rounded-lg border border-lacquer/40 bg-lacquer/8 p-4 text-sm text-ink"
                >
                  <AlertTriangle
                    className="mt-0.5 size-4 shrink-0 text-lacquer"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-lacquer">
                      {breakdown.adultsCount + breakdown.seniorsCount === 0
                        ? "Trẻ em dưới 3 tuổi cần có người lớn đi kèm"
                        : "Lưu ý quy định trẻ em dưới 3 tuổi vượt quá số người lớn đi kèm"}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-earth">
                      Chính sách miễn vé áp dụng tối đa{" "}
                      <strong className="font-semibold text-ink">
                        1 trẻ dưới 3 tuổi / 1 người lớn đi kèm
                      </strong>{" "}
                      ngồi chung. Hiện có{" "}
                      <strong className="font-semibold tabular-nums text-ink">
                        {breakdown.freeInfantsCount} trẻ miễn vé
                      </strong>{" "}
                      và{" "}
                      <strong className="font-semibold tabular-nums text-lacquer">
                        {breakdown.paidInfantsCount} trẻ tính giá vé thông thường
                      </strong>{" "}
                      ({formatVnd(breakdown.unitPriceVnd)}/vé).
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Live Estimate Summary & Discount Table */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-xl border border-brass/40 bg-ivory p-6 shadow-xs">
              <p className="text-xs font-semibold tracking-wider text-jade uppercase">
                Tạm tính thời gian thực (Kênh chính thức)
              </p>
              <h3 className="mt-1.5 font-serif text-2xl font-bold text-ink">
                Chi tiết ước tính
              </h3>

              <dl className="mt-5 space-y-3 border-y border-brass/25 py-4 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-earth">Hạng vé đã chọn</dt>
                  <dd className="text-right font-semibold text-ink">
                    {breakdown.tierName}
                  </dd>
                </div>

                {breakdown.adultsCount > 0 && (
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-earth">
                      Người lớn ({breakdown.adultsCount} ×{" "}
                      {formatVnd(breakdown.unitPriceVnd)})
                    </dt>
                    <dd className="font-semibold tabular-nums text-ink">
                      {formatVnd(breakdown.adultsTotalVnd)}
                    </dd>
                  </div>
                )}

                {breakdown.childrenCount > 0 && (
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-earth">
                      Trẻ 3 – &lt;8 tuổi ({breakdown.childrenCount} ×{" "}
                      {formatVnd(breakdown.childUnitPriceVnd)}, -10%)
                    </dt>
                    <dd className="font-semibold tabular-nums text-ink">
                      {formatVnd(breakdown.childrenTotalVnd)}
                    </dd>
                  </div>
                )}

                {breakdown.seniorsCount > 0 && (
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-earth">
                      ≥60 tuổi / Chính sách ({breakdown.seniorsCount} ×{" "}
                      {formatVnd(breakdown.seniorUnitPriceVnd)}, -5%)
                    </dt>
                    <dd className="font-semibold tabular-nums text-ink">
                      {formatVnd(breakdown.seniorsTotalVnd)}
                    </dd>
                  </div>
                )}

                {breakdown.freeInfantsCount > 0 && (
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-earth">
                      Trẻ &lt;3 tuổi miễn vé ({breakdown.freeInfantsCount} trẻ)
                    </dt>
                    <dd className="font-semibold tabular-nums text-jade">
                      0 VNĐ
                    </dd>
                  </div>
                )}

                {breakdown.paidInfantsCount > 0 && (
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-lacquer">
                      Trẻ &lt;3 tuổi từ trẻ thứ 2 ({breakdown.paidInfantsCount} ×{" "}
                      {formatVnd(breakdown.unitPriceVnd)})
                    </dt>
                    <dd className="font-semibold tabular-nums text-lacquer">
                      {formatVnd(breakdown.paidInfantsTotalVnd)}
                    </dd>
                  </div>
                )}

                {breakdown.totalPassengers === 0 && (
                  <div className="text-xs text-earth">
                    Vui lòng chọn ít nhất 1 hành khách để xem chi tiết tạm tính.
                  </div>
                )}
              </dl>

              <div className="mt-4 flex items-baseline justify-between gap-3">
                <div>
                  <span className="block text-sm font-semibold text-ink">
                    Tổng tạm tính
                  </span>
                  <span className="text-xs tabular-nums text-earth">
                    {breakdown.totalPassengers} hành khách (
                    {breakdown.totalSeatedPassengers} ghế có vé)
                  </span>
                </div>
                <span
                  aria-live="polite"
                  className="shrink-0 font-serif text-2xl font-bold tabular-nums text-lacquer sm:text-3xl"
                >
                  {formatVnd(breakdown.totalVnd)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleTransferClick}
                disabled={
                  breakdown.totalSeatedPassengers === 0 ||
                  (breakdown.infantsCount > 0 &&
                    breakdown.adultsCount + breakdown.seniorsCount === 0)
                }
                className="motion-press mt-6 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-lacquer px-5 py-3 text-sm font-semibold text-ivory shadow-xs hover:bg-lacquer-dark disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lacquer"
              >
                <span>Chuyển sang đặt vé</span>
                <ArrowDownRight
                  className="size-4 shrink-0 text-brass"
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Official Discount Policy Summary */}
            <div className="rounded-xl border border-brass/35 bg-sand/65 p-6">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-lacquer uppercase">
                <BadgePercent
                  className="size-4 text-brass"
                  aria-hidden="true"
                />
                <span>Chính sách ưu đãi áp dụng</span>
              </div>

              <ul className="mt-4 space-y-3 text-sm">
                {DISCOUNT_POLICIES.map((policy) => (
                  <li
                    key={policy.id}
                    className="rounded-lg border border-brass/25 bg-ivory p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-ink">
                        {policy.group}
                      </span>
                      <span className="rounded-full bg-jade/12 px-2.5 py-0.5 text-xs font-semibold text-jade">
                        {policy.badge}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-earth">
                      {policy.condition} ({policy.priceRangeLabel})
                    </p>
                  </li>
                ))}
              </ul>

              <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-earth">
                <Info
                  className="mt-0.5 size-4 shrink-0 text-brass"
                  aria-hidden="true"
                />
                <span>{THIRD_PARTY_PRICE_NOTE}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
