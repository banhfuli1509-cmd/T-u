import { TICKET_TIERS } from "@/data/trainData";
import type {
  PassengerCounts,
  PriceBreakdown,
  TicketTier,
  TicketTierId,
} from "@/types";

export const MAX_PASSENGERS_PER_GROUP = 44;

const FALLBACK_TIER: TicketTier = {
  id: "standard-floor-1",
  name: "Toa thường — Tầng 1",
  carriageScope: "Ô Cầu Dền, Ô Quan Chưởng, Ô Cầu Giấy, Ô Đống Mác",
  deckScope: "Tầng 1",
  priceVnd: 550_000,
  isVip: false,
  highlight: "Lựa chọn tiết kiệm nhất",
};

export function clampPassengerCount(
  value: number,
  max = MAX_PASSENGERS_PER_GROUP,
): number {
  if (!Number.isFinite(value) || Number.isNaN(value)) {
    return 0;
  }
  return Math.max(0, Math.min(max, Math.floor(value)));
}

export function getTicketTierById(tierId: TicketTierId): TicketTier {
  return (
    TICKET_TIERS.find((tier) => tier.id === tierId) ??
    TICKET_TIERS[0] ??
    FALLBACK_TIER
  );
}

/**
 * Tính tạm tính chi phí vé chuẩn theo tau_di_san_ha_noi_5_cua_o.txt:
 * - Người lớn: 100% giá vé
 * - Trẻ em từ 3 đến dưới 8 tuổi: Giảm 10% (495.000đ - 675.000đ)
 * - Công dân VN từ 60 tuổi, người khuyết tật, thương binh, đối tượng chính sách: Giảm 5% (522.500đ - 712.500đ)
 * - Trẻ em dưới 3 tuổi: Miễn vé ngồi chung tối đa 1 trẻ / 1 người lớn đi kèm (gồm người lớn tiêu chuẩn & người cao tuổi ≥60);
 *   từ trẻ thứ 2 vượt quá số người lớn đi kèm tính giá vé thông thường (100%).
 */
export function calculateTicketEstimate(
  tierId: TicketTierId,
  passengers: PassengerCounts,
): PriceBreakdown {
  const tier = getTicketTierById(tierId);
  const unitPriceVnd = tier.priceVnd;

  const adultsCount = clampPassengerCount(passengers.adults);
  const childrenCount = clampPassengerCount(passengers.children);
  const seniorsCount = clampPassengerCount(passengers.seniors);
  const infantsCount = clampPassengerCount(passengers.infants, 20);

  const childUnitPriceVnd = Math.round(unitPriceVnd * 0.9);
  const seniorUnitPriceVnd = Math.round(unitPriceVnd * 0.95);

  const adultsTotalVnd = adultsCount * unitPriceVnd;
  const childrenTotalVnd = childrenCount * childUnitPriceVnd;
  const seniorsTotalVnd = seniorsCount * seniorUnitPriceVnd;

  // Người lớn đi kèm hợp lệ cho trẻ <3 tuổi gồm cả hành khách tiêu chuẩn và người cao tuổi ≥60
  const accompanyingAdultsCount = adultsCount + seniorsCount;
  const freeInfantsCount = Math.min(infantsCount, accompanyingAdultsCount);
  const paidInfantsCount = Math.max(0, infantsCount - accompanyingAdultsCount);
  const paidInfantsTotalVnd = paidInfantsCount * unitPriceVnd;

  const totalSeatedPassengers =
    adultsCount + childrenCount + seniorsCount + paidInfantsCount;
  const totalPassengers =
    adultsCount + childrenCount + seniorsCount + infantsCount;
  const totalVnd =
    adultsTotalVnd +
    childrenTotalVnd +
    seniorsTotalVnd +
    paidInfantsTotalVnd;

  return {
    tierId: tier.id,
    tierName: tier.name,
    unitPriceVnd,
    adultsCount,
    adultsTotalVnd,
    childrenCount,
    childUnitPriceVnd,
    childrenTotalVnd,
    seniorsCount,
    seniorUnitPriceVnd,
    seniorsTotalVnd,
    infantsCount,
    freeInfantsCount,
    paidInfantsCount,
    paidInfantsTotalVnd,
    totalPassengers,
    totalSeatedPassengers,
    totalVnd,
    hasInfantWarning: paidInfantsCount > 0,
  };
}

export type DateScheduleStatus =
  | "fixed-weekend"
  | "monday-off"
  | "flexible-weekday";

export interface ParsedDepartureDate {
  dateStr: string;
  dayOfWeek: number; // 0 = CN, 1 = Thứ 2, ..., 6 = Thứ 7
  dayNameVi: string;
  formattedVi: string;
  status: DateScheduleStatus;
  scheduleMessage: string;
}

const DAY_NAMES_VI = [
  "Chủ Nhật",
  "Thứ Hai",
  "Thứ Ba",
  "Thứ Tư",
  "Thứ Năm",
  "Thứ Sáu",
  "Thứ Bảy",
] as const;

/**
 * Phân tích chuỗi YYYY-MM-DD theo lịch địa phương (không bị lệch múi giờ UTC).
 */
export function inspectDepartureDate(
  dateStr: string,
): ParsedDepartureDate | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (!match) {
    return null;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const localDate = new Date(year, month - 1, day);

  if (
    localDate.getFullYear() !== year ||
    localDate.getMonth() !== month - 1 ||
    localDate.getDate() !== day
  ) {
    return null;
  }

  const dayOfWeek = localDate.getDay();
  const dayNameVi = DAY_NAMES_VI[dayOfWeek] ?? "";
  const dd = String(day).padStart(2, "0");
  const mm = String(month).padStart(2, "0");
  const formattedVi = `${dayNameVi}, ${dd}/${mm}/${year}`;

  if (dayOfWeek === 1) {
    return {
      dateStr,
      dayOfWeek,
      dayNameVi,
      formattedVi,
      status: "monday-off",
      scheduleMessage:
        "Thứ Hai đoàn tàu nghỉ chạy cố định. Vui lòng chọn Thứ Bảy, Chủ Nhật hoặc một ngày từ Thứ Ba đến Thứ Sáu.",
    };
  }

  if (dayOfWeek === 0 || dayOfWeek === 6) {
    return {
      dateStr,
      dayOfWeek,
      dayNameVi,
      formattedVi,
      status: "fixed-weekend",
      scheduleMessage:
        "Thứ Bảy & Chủ Nhật tàu chạy cố định hàng tuần với 2 chuyến (Sáng 08:00 và Chiều 13:30).",
    };
  }

  return {
    dateStr,
    dayOfWeek,
    dayNameVi,
    formattedVi,
    status: "flexible-weekday",
    scheduleMessage:
      "Thứ Ba đến Thứ Sáu tàu vận hành lịch linh hoạt theo từng đợt/tháng. Kênh chính thức sẽ xác nhận lịch chạy của ngày này.",
  };
}

export function isValidVietnamPhone(rawPhone: string): boolean {
  const normalized = rawPhone.replace(/[\s.-]/g, "");
  return /^(0|\+84)(3|5|7|8|9)\d{8}$/.test(normalized);
}

export function isValidEmail(rawEmail: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(rawEmail.trim());
}

export function getTodayLocalDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function generateBookingReferenceCode(): string {
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    const num = 100000 + ((buf[0] ?? 0) % 900000);
    return `HNT-${num}`;
  }
  const fallbackNum = Math.floor(100000 + Math.random() * 900000);
  return `HNT-${fallbackNum}`;
}
