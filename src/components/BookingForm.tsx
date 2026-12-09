"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  AlertTriangle,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Crown,
  Globe,
  Info,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  CARRIAGES,
  OFFICIAL_CHANNELS,
  SCHEDULE_SLOTS,
  TICKET_TIERS,
  formatVnd,
} from "@/data/trainData";
import {
  MAX_PASSENGERS_PER_GROUP,
  calculateTicketEstimate,
  clampPassengerCount,
  generateBookingReferenceCode,
  getTodayLocalDateString,
  inspectDepartureDate,
  isValidEmail,
  isValidVietnamPhone,
} from "@/lib/pricing";
import type {
  BookingSummary,
  CalculatorTransferPayload,
  CarriageId,
  CarriageQuickSelectPayload,
  PassengerCounts,
  TicketTierId,
  TripSlotId,
} from "@/types";

interface BookingFormProps {
  transferPayload?: CalculatorTransferPayload | null;
  quickSelection?: CarriageQuickSelectPayload | null;
}

type ValidatedField = "departureDate" | "fullName" | "phone" | "email" | "passengers";

interface FormErrors {
  departureDate?: string;
  fullName?: string;
  phone?: string;
  email?: string;
  passengers?: string;
}

const STANDARD_TIERS = TICKET_TIERS.filter((tier) => !tier.isVip);

export function BookingForm({
  transferPayload,
  quickSelection,
}: BookingFormProps) {
  const [departureDate, setDepartureDate] = useState<string>("");
  const [tripSlot, setTripSlot] = useState<TripSlotId>("morning");
  const [carriageId, setCarriageId] = useState<CarriageId>("o-cau-den");
  const [tierId, setTierId] = useState<TicketTierId>("standard-floor-1");
  const [passengers, setPassengers] = useState<PassengerCounts>({
    adults: 2,
    children: 0,
    seniors: 0,
    infants: 0,
  });
  const [fullName, setFullName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [note, setNote] = useState<string>("");

  const [touched, setTouched] = useState<Record<ValidatedField, boolean>>({
    departureDate: false,
    fullName: false,
    phone: false,
    email: false,
    passengers: false,
  });
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(false);
  const [syncNotice, setSyncNotice] = useState<string | null>(null);
  const [todayStr, setTodayStr] = useState<string>("");
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);
  const [confirmedBooking, setConfirmedBooking] =
    useState<BookingSummary | null>(null);

  const dateRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const adultsRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const isVipCarriage = carriageId === "o-cho-dua";
  const effectiveTierId: TicketTierId = isVipCarriage ? "vip-all" : tierId;

  // Hydrate client local date on mount to prevent SSR/client hydration mismatches
  useEffect(() => {
    setTodayStr(getTodayLocalDateString());
  }, []);

  // Sync from PricingCalculator when user clicks "Chuyển sang đặt vé"
  useEffect(() => {
    if (!transferPayload) return;

    setPassengers(transferPayload.passengers);
    if (transferPayload.tierId === "vip-all") {
      setCarriageId("o-cho-dua");
      setTierId("vip-all");
    } else {
      setTierId(transferPayload.tierId);
      if (
        transferPayload.carriageId &&
        transferPayload.carriageId !== "o-cho-dua"
      ) {
        setCarriageId(transferPayload.carriageId);
      } else {
        setCarriageId((prev) => (prev === "o-cho-dua" ? "o-cau-den" : prev));
      }
    }
    setSyncNotice(
      "Đã đồng bộ hạng vé và số lượng hành khách từ công cụ ước tính chi phí.",
    );
  }, [transferPayload]);

  // Sync direct carriage quick-selection from CarriagesSection
  useEffect(() => {
    if (!quickSelection || quickSelection.target !== "booking") return;
    setCarriageId(quickSelection.carriageId);
    setTierId(quickSelection.tierId);
    const chosen = CARRIAGES.find((c) => c.id === quickSelection.carriageId);
    if (chosen) {
      setSyncNotice(`Đã chọn sẵn ${chosen.name} vào mẫu giữ chỗ bên dưới.`);
    }
  }, [quickSelection]);

  // Open native <dialog> when a booking is confirmed
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !confirmedBooking) return;
    if (!dialog.open) {
      dialog.showModal();
    }
  }, [confirmedBooking]);

  // Safari fallback for closedby="any" (pointerdown + pointerup outside bounding box)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || typeof window === "undefined") return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (event: PointerEvent): boolean => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };
    const handlePointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event) && dialog.open) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  const selectedCarriage = useMemo(
    () => CARRIAGES.find((c) => c.id === carriageId) ?? CARRIAGES[0],
    [carriageId],
  );

  const parsedDate = useMemo(
    () => (departureDate ? inspectDepartureDate(departureDate) : null),
    [departureDate],
  );

  const isPastDate = Boolean(todayStr && departureDate && departureDate < todayStr);

  const breakdown = useMemo(
    () => calculateTicketEstimate(effectiveTierId, passengers),
    [effectiveTierId, passengers],
  );

  const errors: FormErrors = useMemo(() => {
    const next: FormErrors = {};

    if (!departureDate) {
      next.departureDate = "Vui lòng chọn ngày khởi hành dự kiến.";
    } else if (!parsedDate) {
      next.departureDate = "Ngày khởi hành không hợp lệ.";
    } else if (isPastDate) {
      next.departureDate =
        "Ngày khởi hành không thể nằm trong quá khứ. Vui lòng chọn từ hôm nay trở đi.";
    } else if (parsedDate.status === "monday-off") {
      next.departureDate =
        "Thứ Hai đoàn tàu nghỉ chạy cố định. Vui lòng chọn một ngày khác.";
    }

    const accompanyingAdults = breakdown.adultsCount + breakdown.seniorsCount;
    if (breakdown.totalSeatedPassengers < 1) {
      next.passengers =
        "Vui lòng nhập tối thiểu 1 hành khách có ghế để đăng ký giữ chỗ.";
    } else if (breakdown.infantsCount > 0 && accompanyingAdults < 1) {
      next.passengers =
        "Trẻ em dưới 3 tuổi cần có tối thiểu 1 người lớn (hoặc người cao tuổi ≥60) đi kèm.";
    } else if (
      selectedCarriage &&
      breakdown.totalSeatedPassengers > selectedCarriage.totalSeats
    ) {
      next.passengers = `${selectedCarriage.name} có tối đa ${selectedCarriage.totalSeats} ghế. Hiện bạn đang chọn ${breakdown.totalSeatedPassengers} ghế có vé.`;
    }

    if (fullName.trim().length < 2) {
      next.fullName =
        "Vui lòng nhập đầy đủ họ và tên (trùng khớp CCCD/Hộ chiếu bản gốc).";
    }

    if (!phone.trim()) {
      next.phone = "Vui lòng nhập số điện thoại liên hệ.";
    } else if (!isValidVietnamPhone(phone)) {
      next.phone =
        "Số điện thoại Việt Nam chưa đúng định dạng (ví dụ: 0912 345 678 hoặc +84912345678).";
    }

    if (!email.trim()) {
      next.email = "Vui lòng nhập địa chỉ email để nhận thông tin xác nhận.";
    } else if (!isValidEmail(email)) {
      next.email = "Nhập địa chỉ email đúng định dạng, ví dụ: ban@example.com.";
    }

    return next;
  }, [
    departureDate,
    parsedDate,
    isPastDate,
    selectedCarriage,
    breakdown.adultsCount,
    breakdown.seniorsCount,
    breakdown.infantsCount,
    breakdown.totalSeatedPassengers,
    fullName,
    phone,
    email,
  ]);

  const shouldShowError = (field: ValidatedField): boolean =>
    Boolean(errors[field]) && (touched[field] || hasSubmitted);

  const markTouched = (field: ValidatedField) => {
    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
  };

  const handleCarriageChange = (nextCarriageId: CarriageId) => {
    setCarriageId(nextCarriageId);
    if (nextCarriageId === "o-cho-dua") {
      setTierId("vip-all");
    } else if (tierId === "vip-all") {
      setTierId("standard-floor-1");
    }
  };

  const updatePassenger = (key: keyof PassengerCounts, value: string, max: number) => {
    setPassengers((prev) => ({
      ...prev,
      [key]: clampPassengerCount(Number.parseInt(value || "0", 10), max),
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setHasSubmitted(true);

    if (errors.departureDate) {
      dateRef.current?.focus();
      return;
    }
    if (errors.passengers) {
      adultsRef.current?.focus();
      return;
    }
    if (errors.fullName) {
      nameRef.current?.focus();
      return;
    }
    if (errors.phone) {
      phoneRef.current?.focus();
      return;
    }
    if (errors.email) {
      emailRef.current?.focus();
      return;
    }

    const chosenCarriage = selectedCarriage ?? CARRIAGES[0];
    const selectedSlot =
      SCHEDULE_SLOTS.find((s) => s.id === tripSlot) ?? SCHEDULE_SLOTS[0];
    if (!chosenCarriage || !selectedSlot) return;

    const summary: BookingSummary = {
      bookingCode: generateBookingReferenceCode(),
      departureDate,
      departureDateFormatted: parsedDate?.formattedVi ?? departureDate,
      dayScheduleNote: parsedDate?.scheduleMessage ?? "",
      tripSlotId: selectedSlot.id,
      tripSlotLabel: `${selectedSlot.name} (${selectedSlot.runTime} · ${selectedSlot.boardingTime})`,
      carriageId: chosenCarriage.id,
      carriageName: chosenCarriage.name,
      tierId: effectiveTierId,
      tierName: breakdown.tierName,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      note: note.trim(),
      breakdown,
    };

    setConfirmedBooking(summary);
  };

  const handleDialogClose = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.returnValue = "";
    }
    setCopiedSummary(false);
    setConfirmedBooking(null);
  };

  const handleCopySummary = async () => {
    if (!confirmedBooking || typeof navigator === "undefined" || !navigator.clipboard) {
      return;
    }
    const text = [
      `YÊU CẦU TƯ VẤN / ĐẶT VÉ TÀU DI SẢN HÀ NỘI 5 CỬA Ô (${confirmedBooking.bookingCode})`,
      `- Ngày khởi hành dự kiến: ${confirmedBooking.departureDateFormatted}`,
      `- Chuyến tàu: ${confirmedBooking.tripSlotLabel}`,
      `- Toa & Hạng vé: ${confirmedBooking.carriageName} · ${confirmedBooking.tierName}`,
      `- Hành khách: ${confirmedBooking.breakdown.totalPassengers} khách (${confirmedBooking.breakdown.totalSeatedPassengers} ghế có vé)`,
      `- Tạm tính tham khảo: ${formatVnd(confirmedBooking.breakdown.totalVnd)}`,
      `- Người liên hệ: ${confirmedBooking.fullName} · ${confirmedBooking.phone} · ${confirmedBooking.email}`,
      ...(confirmedBooking.note ? [`- Ghi chú: ${confirmedBooking.note}`] : []),
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopiedSummary(true);
    } catch {
      setCopiedSummary(false);
    }
  };

  const dialogExtraAttrs = { closedby: "any" } as Record<string, string>;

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
            Chọn ngày khởi hành, khung giờ, toa Cửa Ô để tạo{" "}
            <strong className="font-semibold text-ink">
              bản tóm tắt yêu cầu tham khảo
            </strong>{" "}
            trên thiết bị của bạn và chuyển tiếp đặt vé chính thức qua website,
            hotline hoặc quầy vé Ga Hà Nội.
          </p>
        </div>

        {/* Sync Notification Banner */}
        {syncNotice && (
          <div
            role="status"
            className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-jade/35 bg-jade/10 px-4 py-3 text-sm text-ink"
          >
            <div className="flex items-center gap-2.5">
              <CheckCircle2
                className="size-4 shrink-0 text-jade"
                aria-hidden="true"
              />
              <span>{syncNotice}</span>
            </div>
            <button
              type="button"
              onClick={() => setSyncNotice(null)}
              aria-label="Đóng thông báo đồng bộ"
              className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-md text-earth hover:bg-ivory hover:text-ink focus-visible:outline-2 focus-visible:outline-lacquer"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        )}

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Interactive Booking Form */}
          <form
            onSubmit={handleSubmit}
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
                <span
                  id="booking-date-hint"
                  className="mt-1 block text-xs text-earth"
                >
                  T7 &amp; CN chạy cố định · Thứ Hai nghỉ chạy cố định
                </span>
                <input
                  ref={dateRef}
                  id="booking-date"
                  name="departureDate"
                  type="date"
                  min={todayStr || undefined}
                  required
                  value={departureDate}
                  onChange={(event) => {
                    setDepartureDate(event.target.value);
                    markTouched("departureDate");
                  }}
                  onBlur={() => markTouched("departureDate")}
                  aria-invalid={shouldShowError("departureDate") ? "true" : "false"}
                  aria-describedby={
                    shouldShowError("departureDate")
                      ? "booking-date-hint booking-date-error"
                      : "booking-date-hint"
                  }
                  className={
                    shouldShowError("departureDate")
                      ? "mt-2 min-h-11 w-full rounded-lg border-2 border-lacquer bg-lacquer/5 px-3.5 py-2.5 text-sm text-ink focus-visible:outline-2 focus-visible:outline-lacquer"
                      : "mt-2 min-h-11 w-full rounded-lg border border-brass/45 bg-ivory px-3.5 py-2.5 text-sm text-ink focus-visible:outline-2 focus-visible:outline-lacquer"
                  }
                />

                {/* Unified Live Schedule & Error Feedback (single unique error id) */}
                {shouldShowError("departureDate") ? (
                  <p
                    id="booking-date-error"
                    role="alert"
                    className="mt-2 flex items-start gap-1.5 rounded-lg border border-lacquer/40 bg-lacquer/8 p-2.5 text-xs font-medium text-lacquer"
                  >
                    <AlertTriangle
                      className="mt-0.5 size-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{errors.departureDate}</span>
                  </p>
                ) : (
                  parsedDate &&
                  !isPastDate &&
                  (parsedDate.status === "fixed-weekend" ? (
                    <p className="mt-2 flex items-start gap-1.5 rounded-lg border border-jade/30 bg-jade/8 p-2.5 text-xs text-jade">
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        <strong>{parsedDate.formattedVi}:</strong>{" "}
                        {parsedDate.scheduleMessage}
                      </span>
                    </p>
                  ) : parsedDate.status === "flexible-weekday" ? (
                    <p className="mt-2 flex items-start gap-1.5 rounded-lg border border-brass/45 bg-sand/70 p-2.5 text-xs text-earth">
                      <Info
                        className="mt-0.5 size-4 shrink-0 text-brass"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="text-ink">
                          {parsedDate.formattedVi}:
                        </strong>{" "}
                        {parsedDate.scheduleMessage}
                      </span>
                    </p>
                  ) : null)
                )}
              </div>

              {/* Trip Slot */}
              <div>
                <span className="block text-sm font-semibold text-ink">
                  Chọn chuyến trong ngày <span className="text-lacquer">*</span>
                </span>
                <span className="mt-1 block text-xs text-earth">
                  Có mặt trước giờ khởi hành ít nhất 15 – 30 phút
                </span>
                <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {SCHEDULE_SLOTS.map((slot) => {
                    const checked = tripSlot === slot.id;
                    return (
                      <label
                        key={slot.id}
                        className={
                          checked
                            ? "flex min-h-11 cursor-pointer flex-col justify-center rounded-lg border-2 border-lacquer bg-lacquer/8 px-3 py-2 text-xs transition-colors"
                            : "flex min-h-11 cursor-pointer flex-col justify-center rounded-lg border border-brass/45 bg-sand/45 px-3 py-2 text-xs transition-colors hover:border-lacquer/60"
                        }
                      >
                        <span className="flex items-center gap-2 font-semibold text-ink">
                          <input
                            type="radio"
                            name="tripSlot"
                            value={slot.id}
                            checked={checked}
                            onChange={() => setTripSlot(slot.id)}
                            className="size-4 accent-lacquer"
                          />
                          {slot.name}
                        </span>
                        <span className="mt-0.5 pl-6 tabular-nums text-earth">
                          {slot.runTime}
                        </span>
                      </label>
                    );
                  })}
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
                  value={carriageId}
                  onChange={(event) =>
                    handleCarriageChange(event.target.value as CarriageId)
                  }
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

              {/* Deck / Ticket Tier Dropdown (auto-locked when VIP carriage selected) */}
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
                  value={effectiveTierId}
                  disabled={isVipCarriage}
                  onChange={(event) =>
                    setTierId(event.target.value as TicketTierId)
                  }
                  className="mt-2 min-h-11 w-full rounded-lg border border-brass/45 bg-ivory px-3.5 py-2.5 text-sm text-ink disabled:cursor-not-allowed disabled:border-brass disabled:bg-sand/80 disabled:font-semibold disabled:text-lacquer focus-visible:outline-2 focus-visible:outline-lacquer"
                >
                  {isVipCarriage ? (
                    <option value="vip-all">
                      Toa VIP Ô Chợ Dừa — Đồng hạng mọi vị trí (750.000 VNĐ)
                    </option>
                  ) : (
                    STANDARD_TIERS.map((tier) => (
                      <option key={tier.id} value={tier.id}>
                        {tier.name} — {formatVnd(tier.priceVnd)}
                      </option>
                    ))
                  )}
                </select>
                {isVipCarriage ? (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-lacquer">
                    <Crown
                      className="size-3.5 shrink-0 text-brass"
                      aria-hidden="true"
                    />
                    <span>
                      Toa VIP Ô Chợ Dừa tự động áp dụng đồng hạng 750.000 VNĐ
                      cho mọi vị trí.
                    </span>
                  </p>
                ) : (
                  <p className="mt-1.5 text-xs text-earth">
                    Chọn Tầng 1 (550.000 VNĐ) hoặc Tầng xép &amp; Tầng 2
                    (650.000 VNĐ).
                  </p>
                )}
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
                    ref={adultsRef}
                    id="booking-adults"
                    name="adults"
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={MAX_PASSENGERS_PER_GROUP}
                    value={passengers.adults}
                    onChange={(event) =>
                      updatePassenger(
                        "adults",
                        event.target.value,
                        MAX_PASSENGERS_PER_GROUP,
                      )
                    }
                    onBlur={() => markTouched("passengers")}
                    aria-invalid={shouldShowError("passengers") ? "true" : "false"}
                    aria-describedby={
                      shouldShowError("passengers")
                        ? "booking-passengers-error"
                        : undefined
                    }
                    className="mt-1.5 min-h-11 w-full rounded-lg border border-brass/45 bg-ivory px-3 text-sm font-semibold tabular-nums text-ink focus-visible:outline-2 focus-visible:outline-lacquer"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-children"
                    className="block text-xs font-medium text-earth"
                  >
                    Trẻ 3 – &lt;8 tuổi (-10%)
                  </label>
                  <input
                    id="booking-children"
                    name="children"
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={MAX_PASSENGERS_PER_GROUP}
                    value={passengers.children}
                    onChange={(event) =>
                      updatePassenger(
                        "children",
                        event.target.value,
                        MAX_PASSENGERS_PER_GROUP,
                      )
                    }
                    onBlur={() => markTouched("passengers")}
                    className="mt-1.5 min-h-11 w-full rounded-lg border border-brass/45 bg-ivory px-3 text-sm font-semibold tabular-nums text-ink focus-visible:outline-2 focus-visible:outline-lacquer"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-seniors"
                    className="block text-xs font-medium text-earth"
                  >
                    ≥60 / Chính sách (-5%)
                  </label>
                  <input
                    id="booking-seniors"
                    name="seniors"
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={MAX_PASSENGERS_PER_GROUP}
                    value={passengers.seniors}
                    onChange={(event) =>
                      updatePassenger(
                        "seniors",
                        event.target.value,
                        MAX_PASSENGERS_PER_GROUP,
                      )
                    }
                    onBlur={() => markTouched("passengers")}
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
                    inputMode="numeric"
                    min={0}
                    max={20}
                    value={passengers.infants}
                    onChange={(event) =>
                      updatePassenger("infants", event.target.value, 20)
                    }
                    onBlur={() => markTouched("passengers")}
                    className="mt-1.5 min-h-11 w-full rounded-lg border border-brass/45 bg-ivory px-3 text-sm font-semibold tabular-nums text-ink focus-visible:outline-2 focus-visible:outline-lacquer"
                  />
                </div>
              </div>

              {shouldShowError("passengers") && (
                <p
                  id="booking-passengers-error"
                  className="mt-2 flex items-start gap-1.5 text-xs font-medium text-lacquer"
                >
                  <AlertTriangle
                    className="mt-0.5 size-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{errors.passengers}</span>
                </p>
              )}

              {breakdown.hasInfantWarning && (
                <p className="mt-2.5 flex items-start gap-1.5 rounded-lg border border-lacquer/35 bg-lacquer/6 p-2.5 text-xs text-lacquer">
                  <AlertTriangle
                    className="mt-0.5 size-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    Có {breakdown.paidInfantsCount} trẻ dưới 3 tuổi vượt định
                    mức miễn vé (tối đa 1 trẻ/người lớn), được tính giá vé thông
                    thường ({formatVnd(breakdown.unitPriceVnd)}/vé).
                  </span>
                </p>
              )}

              {/* Inline Estimate Bar */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-brass/35 bg-sand/65 px-4 py-3 text-sm">
                <span className="text-earth">
                  Tạm tính ({breakdown.totalPassengers} khách ·{" "}
                  {breakdown.tierName})
                </span>
                <span className="font-serif text-xl font-bold tabular-nums text-lacquer">
                  {formatVnd(breakdown.totalVnd)}
                </span>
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
                    Họ và tên <span className="text-lacquer">*</span>
                  </label>
                  <span
                    id="booking-name-hint"
                    className="mt-0.5 block text-xs text-earth"
                  >
                    Nhập đúng họ tên trên CCCD hoặc Hộ chiếu bản gốc
                  </span>
                  <input
                    ref={nameRef}
                    id="booking-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    maxLength={100}
                    required
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    onBlur={() => markTouched("fullName")}
                    aria-invalid={shouldShowError("fullName") ? "true" : "false"}
                    aria-describedby={
                      shouldShowError("fullName")
                        ? "booking-name-hint booking-name-error"
                        : "booking-name-hint"
                    }
                    placeholder="Nguyễn Văn A"
                    className={
                      shouldShowError("fullName")
                        ? "mt-1.5 min-h-11 w-full rounded-lg border-2 border-lacquer bg-lacquer/5 px-3.5 text-sm text-ink placeholder:text-earth/60 focus-visible:outline-2 focus-visible:outline-lacquer"
                        : "mt-1.5 min-h-11 w-full rounded-lg border border-brass/45 bg-ivory px-3.5 text-sm text-ink placeholder:text-earth/60 focus-visible:outline-2 focus-visible:outline-lacquer"
                    }
                  />
                  {shouldShowError("fullName") && (
                    <p
                      id="booking-name-error"
                      className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-lacquer"
                    >
                      <AlertTriangle
                        className="mt-0.5 size-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-semibold text-ink"
                  >
                    Số điện thoại <span className="text-lacquer">*</span>
                  </label>
                  <span
                    id="booking-phone-hint"
                    className="mt-0.5 block text-xs text-earth"
                  >
                    Định dạng SĐT Việt Nam (10 chữ số, đầu 03/05/07/08/09)
                  </span>
                  <input
                    ref={phoneRef}
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={20}
                    required
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    onBlur={() => markTouched("phone")}
                    aria-invalid={shouldShowError("phone") ? "true" : "false"}
                    aria-describedby={
                      shouldShowError("phone")
                        ? "booking-phone-hint booking-phone-error"
                        : "booking-phone-hint"
                    }
                    placeholder="0912 345 678"
                    className={
                      shouldShowError("phone")
                        ? "mt-1.5 min-h-11 w-full rounded-lg border-2 border-lacquer bg-lacquer/5 px-3.5 text-sm text-ink placeholder:text-earth/60 focus-visible:outline-2 focus-visible:outline-lacquer"
                        : "mt-1.5 min-h-11 w-full rounded-lg border border-brass/45 bg-ivory px-3.5 text-sm text-ink placeholder:text-earth/60 focus-visible:outline-2 focus-visible:outline-lacquer"
                    }
                  />
                  {shouldShowError("phone") && (
                    <p
                      id="booking-phone-error"
                      className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-lacquer"
                    >
                      <AlertTriangle
                        className="mt-0.5 size-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-email"
                    className="block text-xs font-semibold text-ink"
                  >
                    Email nhận xác nhận <span className="text-lacquer">*</span>
                  </label>
                  <span
                    id="booking-email-hint"
                    className="mt-0.5 block text-xs text-earth"
                  >
                    Ví dụ: ban@example.com
                  </span>
                  <input
                    ref={emailRef}
                    id="booking-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={120}
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    onBlur={() => markTouched("email")}
                    aria-invalid={shouldShowError("email") ? "true" : "false"}
                    aria-describedby={
                      shouldShowError("email")
                        ? "booking-email-hint booking-email-error"
                        : "booking-email-hint"
                    }
                    placeholder="ban@example.com"
                    className={
                      shouldShowError("email")
                        ? "mt-1.5 min-h-11 w-full rounded-lg border-2 border-lacquer bg-lacquer/5 px-3.5 text-sm text-ink placeholder:text-earth/60 focus-visible:outline-2 focus-visible:outline-lacquer"
                        : "mt-1.5 min-h-11 w-full rounded-lg border border-brass/45 bg-ivory px-3.5 text-sm text-ink placeholder:text-earth/60 focus-visible:outline-2 focus-visible:outline-lacquer"
                    }
                  />
                  {shouldShowError("email") && (
                    <p
                      id="booking-email-error"
                      className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-lacquer"
                    >
                      <AlertTriangle
                        className="mt-0.5 size-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.email}</span>
                    </p>
                  )}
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
                    maxLength={500}
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                    placeholder="Ví dụ: Đi cùng người cao tuổi, muốn ngồi gần nhau tại Tầng xép..."
                    className="mt-1.5 w-full rounded-lg border border-brass/45 bg-ivory p-3.5 text-sm text-ink placeholder:text-earth/60 focus-visible:outline-2 focus-visible:outline-lacquer"
                  />
                </div>
              </div>
            </fieldset>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-relaxed text-earth">
                Biểu mẫu chỉ tạo{" "}
                <strong className="font-semibold text-ink">
                  bản tóm tắt tham khảo trên trình duyệt
                </strong>{" "}
                (chưa giữ ghế, chưa thanh toán và không tự gửi dữ liệu cá nhân
                lên máy chủ).
              </p>
              <button
                type="submit"
                className="motion-press inline-flex min-h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-lacquer px-6 py-3 text-sm font-semibold text-ivory shadow-sm hover:bg-lacquer-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lacquer"
              >
                <Send className="size-4 shrink-0 text-brass" aria-hidden="true" />
                <span>Tạo bản tóm tắt yêu cầu</span>
              </button>
            </div>
          </form>

          {/* Side Column: Official Booking Channels */}
          <aside className="flex flex-col gap-6 lg:col-span-4">
            <div className="rounded-xl border border-brass/40 bg-lacquer p-6 text-ivory">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-sand uppercase">
                <ShieldCheck className="size-4 text-brass" aria-hidden="true" />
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
                    <p className="text-xs text-ivory/80">
                      Cổng đặt vé trực tuyến chính thức
                    </p>
                    <a
                      href={OFFICIAL_CHANNELS.bookingPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center font-semibold text-ivory underline decoration-brass/70 underline-offset-4 hover:text-brass focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
                    >
                      {OFFICIAL_CHANNELS.bookingPortalLabel}
                    </a>
                    <p className="flex flex-wrap items-center gap-x-1.5 text-xs text-ivory/80">
                      <span>Trang thông tin:</span>
                      <a
                        href={OFFICIAL_CHANNELS.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center underline decoration-brass/60 underline-offset-2 hover:text-brass focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
                      >
                        {OFFICIAL_CHANNELS.websiteLabel}
                      </a>
                    </p>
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
                      className="inline-flex min-h-11 items-center font-semibold tabular-nums text-ivory underline decoration-brass/70 underline-offset-4 hover:text-brass focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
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
              <div className="mt-4 border-t border-brass/30 pt-3.5 text-xs leading-relaxed text-ivory/85">
                <p>Tránh kênh mạo danh — xem cảnh báo chính thức:</p>
                <a
                  href={OFFICIAL_CHANNELS.antiScamNoticeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center font-semibold text-ivory underline decoration-brass underline-offset-2 hover:text-brass focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
                >
                  Cảnh báo kênh giả mạo chính thức trên hanoitrain.vn
                </a>
              </div>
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

      {/* Native <dialog> Confirmation Modal (No role="dialog", no aria-modal, no manual Esc trap) */}
      <dialog
        ref={dialogRef}
        aria-labelledby="booking-modal-title"
        onClose={handleDialogClose}
        {...dialogExtraAttrs}
        className="m-auto w-[min(92vw,36rem)] max-h-[90dvh] overflow-y-auto rounded-2xl border-2 border-brass bg-ivory p-0 text-ink shadow-2xl"
      >
        {confirmedBooking && (
          <div className="p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-brass/30 pb-4">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-brass/50 bg-sand px-3 py-1 text-xs font-semibold text-lacquer">
                  <Info className="size-3.5" aria-hidden="true" />
                  <span>Bản tóm tắt yêu cầu · Chưa phải vé xác nhận</span>
                </div>
                <h1
                  id="booking-modal-title"
                  className="mt-2 font-serif text-2xl font-bold text-ink"
                >
                  Tóm tắt lịch trình dự kiến của bạn
                </h1>
                <p className="mt-1 text-xs tabular-nums text-earth">
                  Mã tham khảo cục bộ:{" "}
                  <strong className="font-semibold text-lacquer">
                    {confirmedBooking.bookingCode}
                  </strong>
                </p>
              </div>

              <form method="dialog">
                <button
                  type="submit"
                  value="close"
                  aria-label="Đóng hộp thoại xác nhận"
                  className="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg border border-brass/35 bg-sand/70 text-ink hover:bg-sand focus-visible:outline-2 focus-visible:outline-lacquer"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </form>
            </div>

            <dl className="mt-5 space-y-2.5 text-sm">
              <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-3">
                <dt className="shrink-0 text-earth">Ngày khởi hành</dt>
                <dd className="font-semibold text-ink sm:text-right">
                  {confirmedBooking.departureDateFormatted}
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-3">
                <dt className="shrink-0 text-earth">Khung giờ</dt>
                <dd className="font-semibold tabular-nums text-ink sm:text-right">
                  {confirmedBooking.tripSlotLabel}
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-3">
                <dt className="shrink-0 text-earth">Toa &amp; Hạng vé</dt>
                <dd className="font-semibold text-ink sm:text-right">
                  {confirmedBooking.carriageName} · {confirmedBooking.tierName}
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-3">
                <dt className="shrink-0 text-earth">Hành khách</dt>
                <dd className="font-semibold tabular-nums text-ink sm:text-right">
                  {confirmedBooking.breakdown.totalPassengers} khách (
                  {confirmedBooking.breakdown.totalSeatedPassengers} ghế có vé)
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-3">
                <dt className="shrink-0 text-earth">Người đặt</dt>
                <dd className="break-words font-semibold text-ink sm:text-right">
                  {confirmedBooking.fullName} · {confirmedBooking.phone}
                </dd>
              </div>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-3">
                <dt className="shrink-0 text-earth">Email</dt>
                <dd className="break-all font-medium text-ink sm:text-right">
                  {confirmedBooking.email}
                </dd>
              </div>
              {confirmedBooking.note && (
                <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-3">
                  <dt className="shrink-0 text-earth">Ghi chú</dt>
                  <dd className="break-words text-earth sm:max-w-xs sm:text-right">
                    {confirmedBooking.note}
                  </dd>
                </div>
              )}
              <div className="flex items-baseline justify-between gap-3 border-t border-brass/30 pt-3">
                <dt className="font-semibold text-ink">Tổng tạm tính</dt>
                <dd className="shrink-0 font-serif text-2xl font-bold tabular-nums text-lacquer">
                  {formatVnd(confirmedBooking.breakdown.totalVnd)}
                </dd>
              </div>
            </dl>

            <div className="mt-5 rounded-xl border border-lacquer/30 bg-sand/75 p-4 text-xs leading-relaxed text-earth">
              <p className="font-semibold text-lacquer">
                Lưu ý quan trọng: Đây chưa phải vé đã xác nhận hay thanh toán
              </p>
              <p className="mt-1">
                Thông tin trên chỉ hiển thị tại trình duyệt để bạn tiện đối
                chiếu (chưa giữ ghế và chưa gửi dữ liệu cá nhân lên máy chủ). Để
                đặt vé chính thức, vui lòng hoàn tất qua website{" "}
                <a
                  href={OFFICIAL_CHANNELS.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-lacquer underline underline-offset-2"
                >
                  {OFFICIAL_CHANNELS.websiteLabel}
                </a>
                , gọi Hotline{" "}
                <a
                  href={OFFICIAL_CHANNELS.hotlineHref}
                  className="font-semibold tabular-nums text-lacquer underline underline-offset-2"
                >
                  {OFFICIAL_CHANNELS.hotlineDisplay}
                </a>{" "}
                hoặc mua trực tiếp tại {OFFICIAL_CHANNELS.ticketCounter} (
                {OFFICIAL_CHANNELS.stationAddress}).
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5">
              <button
                type="button"
                onClick={handleCopySummary}
                className="motion-press inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-brass/50 bg-ivory px-4 py-2 text-xs font-semibold text-ink hover:bg-sand focus-visible:outline-2 focus-visible:outline-lacquer"
              >
                {copiedSummary ? (
                  <>
                    <Check
                      className="size-4 text-jade"
                      aria-hidden="true"
                    />
                    <span className="text-jade">Đã sao chép bản tóm tắt</span>
                  </>
                ) : (
                  <>
                    <Copy
                      className="size-4 text-lacquer"
                      aria-hidden="true"
                    />
                    <span>Sao chép tóm tắt để đặt vé</span>
                  </>
                )}
              </button>
              <span aria-live="polite" className="sr-only">
                {copiedSummary ? "Đã sao chép bản tóm tắt vào bộ nhớ tạm" : ""}
              </span>
            </div>

            <form
              method="dialog"
              className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:justify-end"
            >
              <a
                href={OFFICIAL_CHANNELS.bookingPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="motion-press inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-brass/45 bg-sand/70 px-4 py-2.5 text-sm font-semibold text-ink hover:bg-sand focus-visible:outline-2 focus-visible:outline-lacquer"
              >
                <Globe className="size-4 text-lacquer" aria-hidden="true" />
                <span>Đặt vé tại {OFFICIAL_CHANNELS.bookingPortalLabel}</span>
              </a>
              <a
                href={OFFICIAL_CHANNELS.hotlineHref}
                className="motion-press inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-brass/45 bg-sand/70 px-4 py-2.5 text-sm font-semibold text-ink hover:bg-sand focus-visible:outline-2 focus-visible:outline-lacquer"
              >
                <Phone className="size-4 text-lacquer" aria-hidden="true" />
                <span>Gọi {OFFICIAL_CHANNELS.hotlineDisplay}</span>
              </a>
              <button
                type="submit"
                value="confirm"
                autoFocus
                className="motion-press inline-flex min-h-11 cursor-pointer items-center justify-center rounded-lg bg-lacquer px-5 py-2.5 text-sm font-semibold text-ivory hover:bg-lacquer-dark focus-visible:outline-2 focus-visible:outline-lacquer"
              >
                Đóng bản tóm tắt
              </button>
            </form>
          </div>
        )}
      </dialog>
    </section>
  );
}
