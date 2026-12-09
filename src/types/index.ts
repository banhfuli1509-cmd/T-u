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

export interface OfficialChannels {
  websiteLabel: string;
  websiteUrl: string;
  hotlineDisplay: string;
  hotlineHref: string;
  ticketCounter: string;
  stationAddress: string;
  meetingPoint: string;
  operators: string;
  trialStartDate: string;
  launchDate: string;
}
