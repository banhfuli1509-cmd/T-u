"use client";

import { useState } from "react";
import {
  ChevronRight,
  ChevronsUpDown,
  ExternalLink,
  FileText,
  Info,
  ShieldCheck,
} from "lucide-react";
import {
  POLICY_ACCORDION_ITEMS,
  REFUND_RULES,
  VERIFIED_OFFICIAL_REFERENCES,
} from "@/data/trainData";

function buildInitialOpenState(): Record<string, boolean> {
  const initial: Record<string, boolean> = {};
  POLICY_ACCORDION_ITEMS.forEach((item, index) => {
    initial[item.id] = index === 0;
  });
  return initial;
}

export function PolicyFaq() {
  const [openMap, setOpenMap] = useState<Record<string, boolean>>(
    buildInitialOpenState,
  );

  const allExpanded = POLICY_ACCORDION_ITEMS.every((item) =>
    Boolean(openMap[item.id]),
  );

  const handleToggleAll = () => {
    const nextOpen = !allExpanded;
    const nextMap: Record<string, boolean> = {};
    for (const item of POLICY_ACCORDION_ITEMS) {
      nextMap[item.id] = nextOpen;
    }
    setOpenMap(nextMap);
  };

  return (
    <section
      id="policy"
      aria-labelledby="policy-heading"
      className="policy-accordion border-b border-brass/30 bg-ivory py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Column: Header + Quick Refund Summary Table */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.16em] text-lacquer uppercase">
              Chính sách &amp; Lưu ý đi tàu
            </p>
            <h2
              id="policy-heading"
              className="mt-2 font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              Quy định hoàn hủy, ưu đãi &amp; thủ tục check-in
            </h2>
            <p className="mt-3 text-base leading-relaxed text-earth">
              Vui lòng xem kỹ các quy định về thời điểm có mặt tại Ga Hà Nội,
              giấy tờ tùy thân bản gốc và mức phí hoàn/đổi tên tham khảo trước
              khi khởi hành.
            </p>

            {/* Quick Refund Reference Card */}
            <div className="mt-6 rounded-xl border border-brass/35 bg-sand/70 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-lacquer uppercase">
                <FileText className="size-4 text-brass" aria-hidden="true" />
                <span>Tóm tắt phí hoàn/hủy &amp; đổi tên</span>
              </div>

              <dl className="mt-4 divide-y divide-brass/25 text-sm">
                {REFUND_RULES.map((rule) => (
                  <div
                    key={rule.windowLabel}
                    className="flex items-baseline justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                  >
                    <dt className="text-earth">
                      <span>{rule.windowLabel}</span>
                      {rule.note && (
                        <span className="block text-xs text-earth">
                          {rule.note}
                        </span>
                      )}
                    </dt>
                    <dd className="shrink-0 font-semibold tabular-nums text-ink">
                      {rule.feeLabel}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right Column: Native Non-Exclusive <details> Accordion + Expand/Collapse All */}
          <div className="lg:col-span-7">
            <div className="mb-3 flex justify-end">
              <button
                type="button"
                aria-expanded={allExpanded}
                onClick={handleToggleAll}
                className="motion-press inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-lg border border-brass/40 bg-sand/70 px-3.5 py-2 text-xs font-semibold text-ink hover:border-lacquer/50 hover:bg-sand focus-visible:outline-2 focus-visible:outline-lacquer"
              >
                <ChevronsUpDown
                  className="size-3.5 text-lacquer"
                  aria-hidden="true"
                />
                <span>
                  {allExpanded ? "Thu gọn tất cả" : "Mở rộng tất cả"}
                </span>
              </button>
            </div>

            <div className="space-y-4">
              {POLICY_ACCORDION_ITEMS.map((item) => (
                <details
                  key={item.id}
                  open={Boolean(openMap[item.id])}
                  onToggle={(event) => {
                    const isOpen = event.currentTarget.open;
                    setOpenMap((prev) =>
                      prev[item.id] === isOpen
                        ? prev
                        : { ...prev, [item.id]: isOpen },
                    );
                  }}
                  className="overflow-hidden rounded-xl border border-brass/35 bg-sand/55"
                >
                  <summary className="flex min-h-14 items-center gap-3 px-5 py-4 text-left text-base font-semibold text-ink transition-colors hover:bg-sand/90 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-lacquer sm:px-6">
                    <ChevronRight
                      className="policy-chevron size-5 shrink-0 text-lacquer"
                      aria-hidden="true"
                    />
                    <span className="font-serif text-lg font-bold text-ink sm:text-xl">
                      {item.title}
                    </span>
                  </summary>

                  <div className="border-t border-brass/25 bg-ivory px-5 py-5 sm:px-6">
                    <p className="text-sm text-earth">{item.summary}</p>
                    <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-ink">
                      {item.items.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-lacquer"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {item.highlightNote && (
                      <p className="mt-4 flex items-start gap-2 rounded-lg border border-brass/35 bg-sand/65 p-3.5 text-xs leading-relaxed text-earth">
                        <Info
                          className="mt-0.5 size-4 shrink-0 text-brass"
                          aria-hidden="true"
                        />
                        <span>{item.highlightNote}</span>
                      </p>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>

        {/* Verified Official References & Live URLs */}
        <div className="mt-14 border-t border-brass/30 pt-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-jade uppercase">
              <ShieldCheck className="size-4 text-brass" aria-hidden="true" />
              <span>Cơ sở đối chiếu &amp; URL chính thức đã xác thực</span>
            </div>
            <h3 className="mt-2 font-serif text-2xl font-bold text-ink">
              Tra cứu trực tiếp từ hệ thống The Hanoi Train &amp; Đường sắt Việt Nam
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-earth">
              Toàn bộ đường dẫn dưới đây dẫn trực tiếp tới cổng thông tin, cổng
              đặt vé và cảnh báo an toàn chính thức của đơn vị vận hành (DSVN &amp;
              BHL) để bạn đối chiếu lịch chạy mới nhất và tránh kênh giả mạo.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VERIFIED_OFFICIAL_REFERENCES.map((ref) => (
              <a
                key={ref.id}
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="motion-card group flex flex-col justify-between rounded-xl border border-brass/35 bg-sand/60 p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lacquer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={
                        ref.category === "An toàn"
                          ? "rounded-full bg-lacquer/12 px-2.5 py-0.5 text-xs font-semibold text-lacquer"
                          : "rounded-full bg-jade/12 px-2.5 py-0.5 text-xs font-semibold text-jade"
                      }
                    >
                      {ref.category}
                    </span>
                    <ExternalLink
                      className="size-4 shrink-0 text-earth transition-colors group-hover:text-lacquer"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-2.5 font-serif text-base font-bold text-ink group-hover:text-lacquer">
                    {ref.title}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-earth">
                    {ref.description}
                  </p>
                </div>

                <p className="mt-3 truncate border-t border-brass/25 pt-2.5 text-xs font-semibold text-lacquer">
                  {ref.domain}
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
