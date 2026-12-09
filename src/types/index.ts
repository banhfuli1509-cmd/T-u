export type CarriageId =
  | "o-cau-den"
  | "o-quan-chuong"
  | "o-cau-giay"
  | "o-cho-dua"
  | "o-dong-mac";

export type TicketTierId = "standard-floor-1" | "standard-upper" | "vip-all";

export type TripSlotId = "morning" | "afternoon";

export interface NavItem {
  label: string;
  href: string;
}

export interface HeroMetric {
  label: string;
  value: string;
  detail: string;
}

export interface CarriageDeck {
  level: "Tầng 1" | "Tầng xép" | "Tầng 2";
  theme?: string;
  seats: number;
  priceVnd: number;
}

export interface Carriage {
  id: CarriageId;
  order: number;
  name: string;
  shortName: string;
  tier: "standard" | "vip";
  tierBadge?: string;
  style: string;
  summary: string;
  totalSeats: number;
  areaSqm: number;
  sharedTheme?: string;
  decks: CarriageDeck[];
  imageSrc: string;
  imageAlt: string;
  imageCaption: string;
}

export interface SeatRecommendation {
  id: string;
  audience: string;
  recommendation: string;
  priceLabel: string;
  note: string;
}

export interface ScheduleSlot {
  id: TripSlotId;
  name: string;
  runTime: string;
  boardingTime: string;
}

export interface WeeklyScheduleItem {
  days: string;
  status: "fixed" | "off" | "flexible";
  description: string;
}

export interface ItineraryStep {
  stepNumber: number;
  title: string;
  location: string;
  badge?: string;
  highlights: string[];
}

export interface TicketTier {
  id: TicketTierId;
  name: string;
  carriageScope: string;
  deckScope: string;
  priceVnd: number;
  isVip: boolean;
  highlight: string;
}

export interface DiscountPolicy {
  id: string;
  group: string;
  discountRate: number;
  badge: string;
  priceRangeLabel: string;
  condition: string;
}

export interface RefundRule {
  windowLabel: string;
  feeLabel: string;
  note?: string;
}

export interface PolicyAccordionItem {
  id: string;
  title: string;
  summary: string;
  items: string[];
  highlightNote?: string;
}

export interface VerifiedReferenceLink {
  id: string;
  category: "Đặt vé" | "Thông tin" | "Chính sách" | "Đơn vị vận hành" | "An toàn";
  title: string;
  domain: string;
  url: string;
  description: string;
}

export interface OfficialSocialLink {
  label: string;
  handle: string;
  url: string;
}

export interface OfficialChannels {
  websiteLabel: string;
  websiteUrl: string;
  bookingPortalLabel: string;
  bookingPortalUrl: string;
  antiScamNoticeUrl: string;
  scheduleNewsUrl: string;
  refundPolicyUrl: string;
  hotlineDisplay: string;
  hotlineHref: string;
  ticketCounter: string;
  stationAddress: string;
  meetingPoint: string;
  operators: string;
  trialStartDate: string;
  launchDate: string;
}

export interface PassengerCounts {
  adults: number;
  children: number;
  seniors: number;
  infants: number;
}

export interface PriceBreakdown {
  tierId: TicketTierId;
  tierName: string;
  unitPriceVnd: number;
  adultsCount: number;
  adultsTotalVnd: number;
  childrenCount: number;
  childUnitPriceVnd: number;
  childrenTotalVnd: number;
  seniorsCount: number;
  seniorUnitPriceVnd: number;
  seniorsTotalVnd: number;
  infantsCount: number;
  freeInfantsCount: number;
  paidInfantsCount: number;
  paidInfantsTotalVnd: number;
  totalPassengers: number;
  totalSeatedPassengers: number;
  totalVnd: number;
  hasInfantWarning: boolean;
}

export interface CalculatorTransferPayload {
  tierId: TicketTierId;
  carriageId?: CarriageId;
  passengers: PassengerCounts;
  syncedAt: number;
}

export interface CarriageQuickSelectPayload {
  carriageId: CarriageId;
  tierId: TicketTierId;
  target: "pricing" | "booking";
  selectedAt: number;
}

export interface BookingSummary {
  bookingCode: string;
  departureDate: string;
  departureDateFormatted: string;
  dayScheduleNote: string;
  tripSlotId: TripSlotId;
  tripSlotLabel: string;
  carriageId: CarriageId;
  carriageName: string;
  tierId: TicketTierId;
  tierName: string;
  fullName: string;
  phone: string;
  email: string;
  note: string;
  breakdown: PriceBreakdown;
}

