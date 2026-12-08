export type Lang = "hi" | "en";

export type VibeMode = "kirtan" | "meditation" | "both";

export type SpiritualCityId =
  | "kashi"
  | "vrindavan"
  | "ayodhya"
  | "kanpur"
  | "rishikesh-haridwar"
  | "mayapur"
  | "ujjain"
  | "puri"
  | "tiruvannamalai"
  | "global";

/** Bundled artwork a temple card uses. Stored as a key so saved state survives asset re-hashing. */
export type TempleImageKey = "hero" | "kirtan" | "meditation";

export interface SpiritualCity {
  id: SpiritualCityId | "all";
  nameHi: string;
  nameEn: string;
  center: [number, number];
  zoom: number;
}

export interface Temple {
  id: string;
  spiritualCity: SpiritualCityId;
  nameHi: string;
  nameEn: string;
  cityHi: string;
  cityEn: string;
  countryHi: string;
  countryEn: string;
  lat: number;
  lng: number;
  mode: VibeMode;
  deityHi: string;
  deityEn: string;
  timings: string;
  scheduleHi: string;
  scheduleEn: string;
  significanceHi: string;
  significanceEn: string;
  dosHi: string[];
  dosEn: string[];
  dontsHi: string[];
  dontsEn: string[];
  equipNeedHi: string;
  equipNeedEn: string;
  equipRaised: number;
  equipTarget: number;
  /** Missing on some seed rows; the UI falls back to the prototype's data date. */
  updatedAt?: string;
  updatedBy?: string;
  image: TempleImageKey;
}

export type ReportReason = "ended" | "not_found" | "cancelled";

export interface EventReport {
  reason: ReportReason;
  note: string;
  date: string;
}

export interface KirtanEvent {
  id: string;
  templeId: string;
  titleHi: string;
  titleEn: string;
  /** Free text, e.g. "Saturday, Nov 28, 2026 • 6:30 PM – 8:30 PM". */
  dateHi: string;
  dateEn: string;
  mode: VibeMode;
  organizerHi: string;
  organizerEn: string;
  rsvps: number;
  joined: boolean;
  reports?: EventReport[];
  lat?: number | null;
  lng?: number | null;
}

export type GuruVisitType = "darshan" | "pravachan" | "jigyasa";

export interface GuruVisit {
  id: string;
  guruHi: string;
  guruEn: string;
  peethHi: string;
  peethEn: string;
  visitTitleHi: string;
  visitTitleEn: string;
  venueHi: string;
  venueEn: string;
  lat: number | null;
  lng: number | null;
  type: GuruVisitType;
  datesHi: string;
  datesEn: string;
  topicHi: string;
  topicEn: string;
  etiquetteHi: string;
  etiquetteEn: string;
  attending: number;
  joined: boolean;
  isSample: boolean;
  reports?: EventReport[];
}

export type RemovedEntry =
  | { id: string; entryType: "event"; entry: KirtanEvent; reasonHi: string; reasonEn: string; note: string; removedAt: string }
  | { id: string; entryType: "guru"; entry: GuruVisit; reasonHi: string; reasonEn: string; note: string; removedAt: string };

export interface SevaTransaction {
  id: string;
  date: string;
  actor: string;
  templeId: string;
  type: "in" | "out";
  amount: number;
  purposeHi: string;
  purposeEn: string;
  /** Demo seva kept on this device only; never part of the public totals. */
  demo?: boolean;
}

export interface HeroQuote {
  hi: string;
  en: string;
  sourceHi: string;
  sourceEn: string;
}

export interface BgArtwork {
  src: string;
  hi: string;
  en: string;
}
