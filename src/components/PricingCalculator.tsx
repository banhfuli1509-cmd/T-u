import {
  ArrowDownRight,
  BadgePercent,
  Calculator,
  Check,
  Crown,
  Info,
} from "lucide-react";
import {
  DISCOUNT_POLICIES,
  THIRD_PARTY_PRICE_NOTE,
  TICKET_INCLUSIONS,
  TICKET_TIERS,
  formatVnd,
} from "@/data/trainData";

export function PricingCalculator() {
  const defaultUnitPrice = TICKET_TIERS[0]?.priceVnd ?? 550_000;
  const sampleAdultCount = 2;
  const sampleSubtotal = defaultUnitPrice * sampleAdultCount;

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
                  ? "motion-card flex flex-col justify-between rounded-xl border-2 border-brass bg-lacquer p-6 text-ivory shadow-sm"
                  : "motion-card flex flex-col justify-between rounded-xl border border-brass/35 bg-sand/65 p-6 text-ink"
              }
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={
                      tier.isVip
                        ? "inline-flex items-center gap-1.5 rounded-full bg-ivory/15 px-3 py-1 text-xs font-semibold text-brass"
                        : "inline-flex items-center rounded-full bg-ivory px-3 py-1 text-xs font-semibold text-jade"
                    }
                  >
                    {tier.isVip && (
                      <Crown className="size-3.5 shrink-0" aria-hidden="true" />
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

        {/* Interactive Calculator Layout (Phase 1 Foundation UI; Realtime Logic wired in Phase 2) */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left: Controls Layout */}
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
                {TICKET_TIERS.map((tier, index) => (
                  <label
                    key={tier.id}
                    className="flex cursor-pointer flex-col justify-between rounded-lg border border-brass/40 bg-ivory p-3.5 transition-colors hover:border-lacquer/60 has-[:checked]:border-lacquer has-[:checked]:bg-lacquer/5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-semibold text-ink">
                        {tier.name}
                      </span>
                      <input
                        type="radio"
                        name="calc-ticket-tier"
                        value={tier.id}
                        defaultChecked={index === 0}
                        className="mt-0.5 size-4 accent-lacquer"
                      />
                    </div>
                    <span className="mt-2 font-serif text-base font-bold tabular-nums text-lacquer">
                      {formatVnd(tier.priceVnd)}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Passenger Quantity Inputs */}
            <div className="mt-6">
              <p className="text-sm font-semibold text-ink">
                2. Số lượng hành khách theo nhóm ưu đãi
              </p>

              <div className="mt-3 space-y-3">
                <div className="flex flex-col justify-between gap-3 rounded-lg border border-brass/30 bg-ivory px-4 py-3 sm:flex-row sm:items-center">
                  <div>
                    <label
                      htmlFor="calc-adults"
                      className="text-sm font-semibold text-ink"
                    >
                      Người lớn (100% giá vé)
                    </label>
                    <p className="text-xs text-earth">
                      Hành khách tiêu chuẩn từ 8 tuổi trở lên
                    </p>
                  </div>
                  <input
                    id="calc-adults"
                    type="number"
                    min={0}
                    max={44}
                    defaultValue={sampleAdultCount}
                    className="min-h-11 w-full rounded-lg border border-brass/45 bg-ivory px-3 text-center text-sm font-semibold tabular-nums text-ink focus-visible:outline-2 focus-visible:outline-lacquer sm:w-24"
                  />
                </div>

                <div className="flex flex-col justify-between gap-3 rounded-lg border border-brass/30 bg-ivory px-4 py-3 sm:flex-row sm:items-center">
                  <div>
                    <label
                      htmlFor="calc-children"
                      className="text-sm font-semibold text-ink"
                    >
                      Trẻ em từ 3 đến dưới 8 tuổi (Giảm 10%)
                    </label>
                    <p className="text-xs text-earth">
                      495.000đ – 675.000đ tùy hạng toa/tầng
                    </p>
                  </div>
                  <input
                    id="calc-children"
                    type="number"
                    min={0}
                    max={44}
                    defaultValue={0}
                    className="min-h-11 w-full rounded-lg border border-brass/45 bg-ivory px-3 text-center text-sm font-semibold tabular-nums text-ink focus-visible:outline-2 focus-visible:outline-lacquer sm:w-24"
                  />
                </div>

                <div className="flex flex-col justify-between gap-3 rounded-lg border border-brass/30 bg-ivory px-4 py-3 sm:flex-row sm:items-center">
                  <div>
                    <label
                      htmlFor="calc-seniors"
                      className="text-sm font-semibold text-ink"
                    >
                      Người cao tuổi ≥60 / Đối tượng chính sách (Giảm 5%)
                    </label>
                    <p className="text-xs text-earth">
                      522.500đ – 712.500đ khi xuất trình giấy tờ hợp lệ
                    </p>
                  </div>
                  <input
                    id="calc-seniors"
                    type="number"
                    min={0}
                    max={44}
                    defaultValue={0}
                    className="min-h-11 w-full rounded-lg border border-brass/45 bg-ivory px-3 text-center text-sm font-semibold tabular-nums text-ink focus-visible:outline-2 focus-visible:outline-lacquer sm:w-24"
                  />
                </div>

                <div className="flex flex-col justify-between gap-3 rounded-lg border border-brass/30 bg-ivory px-4 py-3 sm:flex-row sm:items-center">
                  <div>
                    <label
                      htmlFor="calc-infants"
                      className="text-sm font-semibold text-ink"
                    >
                      Trẻ em dưới 3 tuổi (Miễn vé ngồi chung)
                    </label>
                    <p className="text-xs text-earth">
                      Tối đa 1 trẻ/người lớn; từ trẻ thứ 2 tính giá vé thông
                      thường
                    </p>
                  </div>
                  <input
                    id="calc-infants"
                    type="number"
                    min={0}
                    max={20}
                    defaultValue={0}
                    className="min-h-11 w-full rounded-lg border border-brass/45 bg-ivory px-3 text-center text-sm font-semibold tabular-nums text-ink focus-visible:outline-2 focus-visible:outline-lacquer sm:w-24"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Transparent Estimate Summary & Discount Table */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-xl border border-brass/40 bg-ivory p-6 shadow-xs">
              <p className="text-xs font-semibold tracking-wider text-jade uppercase">
                Tạm tính minh bạch (Kênh chính thức)
              </p>
              <h3 className="mt-1.5 font-serif text-2xl font-bold text-ink">
                Chi tiết ước tính
              </h3>

              <dl className="mt-5 space-y-3 border-y border-brass/25 py-4 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-earth">Hạng vé đã chọn</dt>
                  <dd className="font-semibold text-ink">
                    Toa thường — Tầng 1
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-earth">
                    Người lớn ({sampleAdultCount} × {formatVnd(defaultUnitPrice)}
                    )
                  </dt>
                  <dd className="font-semibold tabular-nums text-ink">
                    {formatVnd(sampleSubtotal)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-earth">Ưu đãi trẻ em / chính sách</dt>
                  <dd className="tabular-nums text-earth">0 VNĐ</dd>
                </div>
              </dl>

              <div className="mt-4 flex items-baseline justify-between gap-3">
                <span className="text-sm font-semibold text-ink">
                  Tổng tạm tính
                </span>
                <span className="font-serif text-3xl font-bold tabular-nums text-lacquer">
                  {formatVnd(sampleSubtotal)}
                </span>
              </div>

              <a
                href="#booking"
                className="motion-press mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-lacquer px-5 py-3 text-sm font-semibold text-ivory shadow-xs hover:bg-lacquer-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lacquer"
              >
                <span>Chuyển sang đặt vé</span>
                <ArrowDownRight
                  className="size-4 shrink-0 text-brass"
                  aria-hidden="true"
                />
              </a>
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
