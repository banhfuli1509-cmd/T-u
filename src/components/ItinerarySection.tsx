import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  TrainFront,
} from "lucide-react";
import {
  ITINERARY_STEPS,
  ROUTE_STATIONS,
  SCHEDULE_SLOTS,
  SITE_BRAND,
  WEEKLY_SCHEDULE,
} from "@/data/trainData";

export function ItinerarySection() {
  return (
    <section
      id="itinerary"
      aria-labelledby="itinerary-heading"
      className="border-b border-brass/30 bg-sand/65 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-lacquer uppercase">
            Lộ trình &amp; Lịch trình vận hành
          </p>
          <h2
            id="itinerary-heading"
            className="mt-2 font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl"
          >
            Hành trình {SITE_BRAND.durationLabel} kết nối Thăng Long – Kinh Bắc
          </h2>
          <p className="mt-3 text-base leading-relaxed text-earth">
            Tuyến đường sắt khứ hồi từ Ga Hà Nội qua Cầu Long Biên đến Ga Từ Sơn
            (Bắc Ninh), kết hợp xe trung chuyển miễn phí 2 chiều và chuỗi trải
            nghiệm văn hóa di sản tại Đền Đô – Đình Bảng.
          </p>
        </div>

        {/* Route Ribbon */}
        <div className="mt-8 rounded-xl border border-brass/35 bg-ivory p-5">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-jade uppercase">
            <TrainFront className="size-4 text-brass" aria-hidden="true" />
            <span>Tuyến đường khứ hồi</span>
          </div>
          <ol className="mt-3 flex flex-wrap items-center gap-2 text-sm font-medium text-ink">
            {ROUTE_STATIONS.map((station, index) => (
              <li key={station} className="inline-flex items-center gap-2">
                <span className="rounded-lg border border-brass/30 bg-sand/70 px-3 py-1.5 text-xs font-semibold sm:text-sm">
                  {station}
                </span>
                {index < ROUTE_STATIONS.length - 1 && (
                  <span aria-hidden="true" className="font-bold text-lacquer">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>

        {/* Schedule Grid (2 Trips/Day + Weekly Operating Calendar) */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* 2 Daily Trips */}
          <div className="rounded-xl border border-brass/35 bg-ivory p-6 lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-lacquer uppercase">
              <Clock className="size-4 text-brass" aria-hidden="true" />
              <span>Khung giờ chạy (2 chuyến/ngày)</span>
            </div>

            <div className="mt-4 space-y-3.5">
              {SCHEDULE_SLOTS.map((slot) => (
                <div
                  key={slot.id}
                  className="rounded-lg border border-brass/30 bg-sand/60 p-4"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-lg font-bold text-ink">
                      {slot.name}
                    </h3>
                    <span className="font-serif text-lg font-bold tabular-nums text-lacquer">
                      {slot.runTime}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-earth">{slot.boardingTime}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly Schedule */}
          <div className="rounded-xl border border-brass/35 bg-ivory p-6 lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-lacquer uppercase">
              <Calendar className="size-4 text-brass" aria-hidden="true" />
              <span>Lịch hoạt động trong tuần</span>
            </div>

            <div className="mt-4 grid gap-3.5 sm:grid-cols-3">
              {WEEKLY_SCHEDULE.map((item) => {
                const isOff = item.status === "off";
                const isFixed = item.status === "fixed";
                return (
                  <div
                    key={item.days}
                    className={
                      isOff
                        ? "rounded-lg border border-lacquer/35 bg-lacquer/6 p-4"
                        : isFixed
                          ? "rounded-lg border border-jade/35 bg-jade/8 p-4"
                          : "rounded-lg border border-brass/35 bg-sand/60 p-4"
                    }
                  >
                    <div className="flex items-center gap-1.5">
                      {isOff ? (
                        <AlertCircle
                          className="size-4 shrink-0 text-lacquer"
                          aria-hidden="true"
                        />
                      ) : (
                        <CheckCircle2
                          className={
                            isFixed
                              ? "size-4 shrink-0 text-jade"
                              : "size-4 shrink-0 text-brass"
                          }
                          aria-hidden="true"
                        />
                      )}
                      <h3 className="text-sm font-bold text-ink">{item.days}</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-earth">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 5-Stage Visual Timeline */}
        <div className="mt-12">
          <h3 className="font-serif text-2xl font-bold text-ink">
            Chi tiết 5 chặng trải nghiệm trên hành trình
          </h3>

          <ol className="relative mt-6 space-y-6 before:absolute before:top-4 before:bottom-4 before:left-4 before:w-px before:bg-brass/50 sm:before:left-6">
            {ITINERARY_STEPS.map((step) => (
              <li
                key={step.stepNumber}
                className="scroll-reveal relative pl-12 sm:pl-16"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-1 left-0 inline-flex size-9 items-center justify-center rounded-full border border-brass bg-lacquer font-serif text-sm font-bold tabular-nums text-ivory shadow-xs sm:size-12 sm:text-lg"
                >
                  0{step.stepNumber}
                </span>

                <div className="motion-card rounded-xl border border-brass/35 bg-ivory p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-serif text-xl font-bold text-ink">
                      {step.title}
                    </h4>
                    {step.badge && (
                      <span className="inline-flex items-center rounded-full bg-jade/12 px-3 py-1 text-xs font-semibold text-jade">
                        {step.badge}
                      </span>
                    )}
                  </div>

                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-earth sm:text-sm">
                    <MapPin
                      className="size-3.5 shrink-0 text-brass"
                      aria-hidden="true"
                    />
                    <span>{step.location}</span>
                  </p>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-earth sm:text-base">
                    {step.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-lacquer"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
