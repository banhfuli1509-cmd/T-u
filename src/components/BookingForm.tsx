import {
  AlertTriangle,
  Calendar,
  Globe,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import {
  CARRIAGES,
  OFFICIAL_CHANNELS,
  SCHEDULE_SLOTS,
  TICKET_TIERS,
  formatVnd,
} from "@/data/trainData";

export function BookingForm() {
  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="border-b border-brass/30 bg-sand/65 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-lacquer uppercase">
            Đặt vé &amp; Tư vấn giữ chỗ nhanh
          </p>
          <h2
            id="booking-heading"
            className="mt-2 font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl"
          >
            Đăng ký lịch trình chuyến tàu mong muốn
          </h2>
          <p className="mt-3 text-base leading-relaxed text-earth">
            Chọn ngày khởi hành, khung giờ, toa Cửa Ô và để lại thông tin liên
            hệ để nhận tư vấn và hướng dẫn xác nhận vé qua kênh chính thức.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Booking Form Card */}
          <form
            action="#booking"
            className="rounded-xl border border-brass/35 bg-ivory p-6 shadow-xs sm:p-8 lg:col-span-8"
            noValidate
          >
            <div className="grid gap-5 sm:grid-cols-2">
              {/* Departure Date */}
              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-sm font-semibold text-ink"
                >
                  Ngày khởi hành <span className="text-lacquer">*</span>
                </label>
                <div className="relative mt-2">
                  <input
                    id="booking-date"
                    name="departureDate"
                    type="date"
                    required
                    className="min-h-11 w-full rounded-lg border border-brass/45 bg-ivory px-3.5 py-2.5 text-sm text-ink focus-visible:outline-2 focus-visible:outline-lacquer"
                  />
                </div>
                <p className="mt-1.5 flex items-start gap-1.5 text-xs text-earth">
                  <AlertTriangle
                    className="mt-0.5 size-3.5 shrink-0 text-lacquer"
                    aria-hidden="true"
                  />
                  <span>
                    Thứ Bảy &amp; Chủ Nhật chạy cố định ·{" "}
                    <strong className="font-semibold text-lacquer">
                      Thứ Hai nghỉ chạy cố định
                    </strong>{" "}
                    · Thứ 3–Thứ 6 linh hoạt theo đợt.
                  </span>
                </p>
              </div>

              {/* Trip Slot */}
              <div>
                <span className="block text-sm font-semibold text-ink">
                  Chọn chuyến trong ngày <span className="text-lacquer">*</span>
                </span>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  {SCHEDULE_SLOTS.map((slot, index) => (
                    <label
                      key={slot.id}
                      className="flex min-h-11 cursor-pointer flex-col justify-center rounded-lg border border-brass/45 bg-sand/45 px-3 py-2 text-xs transition-colors hover:border-lacquer/60 has-[:checked]:border-lacquer has-[:checked]:bg-lacquer/8"
                    >
                      <span className="flex items-center gap-2 font-semibold text-ink">
                        <input
                          type="radio"
                          name="tripSlot"
                          value={slot.id}
                          defaultChecked={index === 0}
                          className="size-4 accent-lacquer"
                        />
                        {slot.name}
                      </span>
                      <span className="mt-0.5 pl-6 tabular-nums text-earth">
                        {slot.runTime}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Carriage Dropdown */}
              <div>
                <label
                  htmlFor="booking-carriage"
                  className="block text-sm font-semibold text-ink"
                >
                  Chọn Toa Cửa Ô mong muốn
                </label>
                <select
                  id="booking-carriage"
                  name="carriageId"
                  defaultValue="o-cau-den"
                  className="mt-2 min-h-11 w-full rounded-lg border border-brass/45 bg-ivory px-3.5 py-2.5 text-sm text-ink focus-visible:outline-2 focus-visible:outline-lacquer"
                >
                  {CARRIAGES.map((carriage) => (
                    <option key={carriage.id} value={carriage.id}>
                      {carriage.name} ({carriage.totalSeats} ghế
                      {carriage.tier === "vip" ? " — Toa VIP duy nhất" : ""})
                    </option>
                  ))}
                </select>
              </div>

              {/* Deck / Ticket Tier Dropdown */}
              <div>
                <label
                  htmlFor="booking-deck"
                  className="block text-sm font-semibold text-ink"
                >
                  Tầng ghế &amp; Hạng vé
                </label>
                <select
                  id="booking-deck"
                  name="deckTier"
                  defaultValue="standard-floor-1"
                  className="mt-2 min-h-11 w-full rounded-lg border border-brass/45 bg-ivory px-3.5 py-2.5 text-sm text-ink focus-visible:outline-2 focus-visible:outline-lacquer"
                >
                  {TICKET_TIERS.map((tier) => (
                    <option key={tier.id} value={tier.id}>
                      {tier.name} — {formatVnd(tier.priceVnd)}
                    </option>
                  ))}
                </select>
                <p className="mt-1.5 text-xs text-earth">
                  Riêng Toa VIP Ô Chợ Dừa áp dụng đồng hạng 750.000 VNĐ mọi vị
                  trí.
                </p>
              </div>
            </div>

            {/* Passenger Counts */}
            <fieldset className="mt-6 border-t border-brass/25 pt-5">
              <legend className="text-sm font-semibold text-ink">
                Số lượng hành khách
              </legend>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div>
                  <label
                    htmlFor="booking-adults"
                    className="block text-xs font-medium text-earth"
                  >
                    Người lớn
                  </label>
                  <input
                    id="booking-adults"
                    name="adults"
                    type="number"
                    min={1}
                    max={44}
                    defaultValue={2}
                    className="mt-1.5 min-h-11 w-full rounded-lg border border-brass/45 bg-ivory px-3 text-sm font-semibold tabular-nums text-ink focus-visible:outline-2 focus-visible:outline-lacquer"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-children"
                    className="block text-xs font-medium text-earth"
                  >
                    Trẻ 3 – &lt;8 tuổi
                  </label>
                  <input
                    id="booking-children"
                    name="children"
                    type="number"
                    min={0}
                    max={44}
                    defaultValue={0}
                    className="mt-1.5 min-h-11 w-full rounded-lg border border-brass/45 bg-ivory px-3 text-sm font-semibold tabular-nums text-ink focus-visible:outline-2 focus-visible:outline-lacquer"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-seniors"
                    className="block text-xs font-medium text-earth"
                  >
                    ≥60 tuổi / Chính sách
                  </label>
                  <input
                    id="booking-seniors"
                    name="seniors"
                    type="number"
                    min={0}
                    max={44}
                    defaultValue={0}
                    className="mt-1.5 min-h-11 w-full rounded-lg border border-brass/45 bg-ivory px-3 text-sm font-semibold tabular-nums text-ink focus-visible:outline-2 focus-visible:outline-lacquer"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-infants"
                    className="block text-xs font-medium text-earth"
                  >
                    Trẻ dưới 3 tuổi
                  </label>
                  <input
                    id="booking-infants"
                    name="infants"
                    type="number"
                    min={0}
                    max={20}
                    defaultValue={0}
                    className="mt-1.5 min-h-11 w-full rounded-lg border border-brass/45 bg-ivory px-3 text-sm font-semibold tabular-nums text-ink focus-visible:outline-2 focus-visible:outline-lacquer"
                  />
                </div>
              </div>
            </fieldset>

            {/* Contact Information */}
            <fieldset className="mt-6 border-t border-brass/25 pt-5">
              <legend className="text-sm font-semibold text-ink">
                Thông tin người đặt vé
              </legend>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-semibold text-ink"
                  >
                    Họ và tên (trùng CCCD/Hộ chiếu){" "}
                    <span className="text-lacquer">*</span>
                  </label>
                  <input
                    id="booking-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="Nguyễn Văn A"
                    className="mt-1.5 min-h-11 w-full rounded-lg border border-brass/45 bg-ivory px-3.5 text-sm text-ink placeholder:text-earth/60 focus-visible:outline-2 focus-visible:outline-lacquer"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-semibold text-ink"
                  >
                    Số điện thoại <span className="text-lacquer">*</span>
                  </label>
                  <input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    placeholder="09xx xxx xxx"
                    className="mt-1.5 min-h-11 w-full rounded-lg border border-brass/45 bg-ivory px-3.5 text-sm text-ink placeholder:text-earth/60 focus-visible:outline-2 focus-visible:outline-lacquer"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-email"
                    className="block text-xs font-semibold text-ink"
                  >
                    Email nhận xác nhận <span className="text-lacquer">*</span>
                  </label>
                  <input
                    id="booking-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="ban@example.com"
                    className="mt-1.5 min-h-11 w-full rounded-lg border border-brass/45 bg-ivory px-3.5 text-sm text-ink placeholder:text-earth/60 focus-visible:outline-2 focus-visible:outline-lacquer"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-note"
                    className="block text-xs font-semibold text-ink"
                  >
                    Ghi chú thêm (tùy chọn)
                  </label>
                  <textarea
                    id="booking-note"
                    name="note"
                    rows={3}
                    placeholder="Ví dụ: Đi cùng người cao tuổi, muốn ngồi gần nhau tại Tầng xép..."
                    className="mt-1.5 w-full rounded-lg border border-brass/45 bg-ivory p-3.5 text-sm text-ink placeholder:text-earth/60 focus-visible:outline-2 focus-visible:outline-lacquer"
                  />
                </div>
              </div>
            </fieldset>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-earth">
                Thông tin sẽ được đối chiếu và xác nhận trực tiếp theo quy định
                kênh bán chính thức.
              </p>
              <button
                type="submit"
                className="motion-press inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-lacquer px-6 py-3 text-sm font-semibold text-ivory shadow-sm hover:bg-lacquer-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lacquer"
              >
                <Send className="size-4 shrink-0 text-brass" aria-hidden="true" />
                <span>Gửi yêu cầu giữ chỗ</span>
              </button>
            </div>
          </form>

          {/* Side Column: Official Booking Channels & Confirmation Flow */}
          <aside className="flex flex-col gap-6 lg:col-span-4">
            <div className="rounded-xl border border-brass/40 bg-lacquer p-6 text-ivory">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-brass uppercase">
                <ShieldCheck className="size-4" aria-hidden="true" />
                <span>Kênh đặt vé chính thức</span>
              </div>
              <h3 className="mt-2 font-serif text-2xl font-bold">
                Xác nhận &amp; Xuất vé trực tiếp
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ivory/85">
                Đặt vé trực tiếp qua hệ thống chính thức để áp dụng đầy đủ chính
                sách ưu đãi cho trẻ em, người cao tuổi và đối tượng chính sách.
              </p>

              <ul className="mt-5 space-y-3.5 text-sm">
                <li className="flex items-start gap-3">
                  <Globe
                    className="mt-0.5 size-4 shrink-0 text-brass"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-ivory/70">Website chính thức</p>
                    <a
                      href={OFFICIAL_CHANNELS.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-ivory underline decoration-brass/70 underline-offset-4 hover:text-brass"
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
                    <p className="text-xs text-ivory/70">Hotline hỗ trợ</p>
                    <a
                      href={OFFICIAL_CHANNELS.hotlineHref}
                      className="font-semibold tabular-nums text-ivory underline decoration-brass/70 underline-offset-4 hover:text-brass"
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
                    <p className="text-xs text-ivory/70">Mua vé trực tiếp</p>
                    <p className="font-semibold text-ivory">
                      {OFFICIAL_CHANNELS.ticketCounter}
                    </p>
                    <p className="text-xs text-ivory/80">
                      {OFFICIAL_CHANNELS.stationAddress}
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-brass/35 bg-ivory p-6">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-jade uppercase">
                <Calendar className="size-4 text-brass" aria-hidden="true" />
                <span>Lưu ý nhanh trước giờ lên tàu</span>
              </div>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-earth">
                <li>
                  <strong className="font-semibold text-ink">
                    Điểm tập trung:
                  </strong>{" "}
                  {OFFICIAL_CHANNELS.meetingPoint} (có mặt trước 15 – 30 phút).
                </li>
                <li>
                  <strong className="font-semibold text-ink">Giấy tờ:</strong>{" "}
                  Mang theo CCCD hoặc Hộ chiếu bản gốc trùng khớp thông tin đặt
                  vé.
                </li>
                <li>
                  <strong className="font-semibold text-ink">Đổi tên:</strong>{" "}
                  Hỗ trợ trước 12 giờ với phí 50.000 VNĐ (không đổi ngày/lịch
                  trình).
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
