import type { Map as LeafletMap } from "leaflet";
import type { Lang, SpiritualCityId, Temple, TempleImageKey, VibeMode } from "./types";
import heroImg from "@/assets/kirtansetu/temple-twilight.webp";
import kirtanImg from "@/assets/kirtansetu/kirtan-instruments.webp";
import meditationImg from "@/assets/kirtansetu/meditation-courtyard.webp";

export const TEMPLE_IMAGES: Record<TempleImageKey, string> = {
  hero: heroImg,
  kirtan: kirtanImg,
  meditation: meditationImg,
};

export const imageForMode = (mode: VibeMode): TempleImageKey =>
  mode === "meditation" ? "meditation" : mode === "kirtan" ? "kirtan" : "hero";

/** Pick the Hindi or English variant of a bilingual field, falling back to the other. */
export const tf = <O extends object>(obj: O, base: string, lang: Lang): string => {
  const rec = obj as Record<string, unknown>;
  const hi = rec[`${base}Hi`] as string | undefined;
  const en = rec[`${base}En`] as string | undefined;
  return (lang === "hi" ? hi || en : en || hi) || "";
};

export const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

export const MIN_REPORTS_TO_DELETE = 2;
export const SEVA_PRESETS = [10, 15, 20, 51, 101] as const;
export const TEMPLE_SHARE = 0.8;

export const splitSeva = (amount: number) => {
  const valid = Number.isFinite(amount) && amount >= 5 ? Math.round(amount) : 0;
  const temple = Math.round(valid * TEMPLE_SHARE);
  return { amount: valid, temple, app: valid - temple };
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2 Dec 2026, 4:05 PM" in India time, matching the prototype's stamp format. */
export const formatNowStamp = (d = new Date()) => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).formatToParts(d);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${Number(get("day"))} ${MONTHS[Number(get("month")) - 1]} ${get("year")}, ${get("hour")}:${get("minute")} ${get("dayPeriod").toUpperCase()}`;
};

/** "2 Dec 2026" in India time. */
export const formatToday = (d = new Date()) => formatNowStamp(d).split(",")[0];

/** Extract coordinates from a Google Maps URL or a plain "lat, lng" string. */
export const parseCoordsFromText = (text: string): [number, number] | null => {
  if (!text) return null;
  const patterns = [
    /@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/,
    /[?&](?:q|query|ll)=(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)/,
    /!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/,
    /(-?\d{1,2}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)/,
  ];
  for (const re of patterns) {
    const m = text.match(re);
    if (m) {
      const lat = Number(m[1]);
      const lng = Number(m[2]);
      if (isValidLatLng(lat, lng)) return [lat, lng];
    }
  }
  return null;
};

export const isValidLatLng = (lat: number, lng: number) =>
  Number.isFinite(lat) && Number.isFinite(lng) && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;

/** Put a newly registered temple into its spiritual-city folder by name. */
export const assignSpiritualCity = (city: string): SpiritualCityId => {
  const c = city.toLowerCase();
  const has = (...words: string[]) => words.some((w) => c.includes(w));
  if (has("काशी", "वाराणसी", "kashi", "varanasi", "banaras")) return "kashi";
  if (has("वृंदावन", "वृन्दावन", "मथुरा", "vrindavan", "mathura")) return "vrindavan";
  if (has("अयोध्या", "ayodhya")) return "ayodhya";
  if (has("कानपुर", "kanpur")) return "kanpur";
  if (has("ऋषिकेश", "हरिद्वार", "rishikesh", "haridwar")) return "rishikesh-haridwar";
  if (has("मायापुर", "mayapur")) return "mayapur";
  if (has("उज्जैन", "ujjain")) return "ujjain";
  if (has("पुरी", "puri")) return "puri";
  if (has("तिरुवन्नमलाई", "तिरुवण्णामलै", "tiruvannamalai")) return "tiruvannamalai";
  return "global";
};

export const splitList = (raw: string) =>
  raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

export const gmapsUrl = (lat: number, lng: number) => `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

export const pct = (t: Pick<Temple, "equipRaised" | "equipTarget">) =>
  t.equipTarget > 0 ? Math.min(100, Math.round((t.equipRaised / t.equipTarget) * 100)) : 0;

export interface ModeMeta {
  labelHi: string;
  labelEn: string;
  symbol: string;
  markerColor: string;
  badgeClass: string;
  bannerClass: string;
  bannerTitleHi: string;
  bannerTitleEn: string;
  bannerBodyHi: string;
  bannerBodyEn: string;
}

export const MODE_META: Record<VibeMode, ModeMeta> = {
  kirtan: {
    labelHi: "कीर्तन व ताली क्षेत्र",
    labelEn: "Loud Kirtan & Clapping",
    symbol: "♪",
    markerColor: "#C2591A",
    badgeClass: "bg-background/90 text-primary border border-primary/40",
    bannerClass: "bg-primary/10 border-primary/40 text-primary",
    bannerTitleHi: "उत्साहपूर्ण संकीर्तन क्षेत्र — खुलकर गाएँ और ताली बजाएँ!",
    bannerTitleEn: "Joyous Sankirtan Zone — Sing & Clap Wholeheartedly!",
    bannerBodyHi: "यहाँ सामूहिक कीर्तन, जयकारा और ताली बजाना प्रोत्साहित है। यदि आपके पास कोई वाद्ययंत्र नहीं है, तो ताली बजाकर भाव से जुड़ें।",
    bannerBodyEn: "Collective chanting, rhythmic clapping, and joyous devotion are warmly encouraged here. Even without an instrument, clap along!",
  },
  meditation: {
    labelHi: "पूर्ण मौन ध्यान क्षेत्र",
    labelEn: "Strict Silent Meditation",
    symbol: "ॐ",
    markerColor: "#115E59",
    badgeClass: "bg-background/90 text-teal-300 border border-teal-400/40",
    bannerClass: "bg-teal-500/10 border-teal-400/30 text-teal-300",
    bannerTitleHi: "पूर्ण मौन ध्यान क्षेत्र — जयकारा या शोर न करें",
    bannerTitleEn: "Strict Silent Meditation Zone — No Loud Chanting",
    bannerBodyHi: "यह स्थान गहन शांति और आंतरिक ध्यान के लिए है। यहाँ जयकारा लगाना, ताली बजाना या ज़ोर से बोलना वर्जित है — केवल मौन ध्यान करें।",
    bannerBodyEn: "This sanctuary is dedicated to deep inner stillness. Please avoid loud slogans (jaikara), clapping, or talking — observe silence.",
  },
  both: {
    labelHi: "संध्या कीर्तन + प्रातः ध्यान",
    labelEn: "Evening Aarti + Morning Dhyan",
    symbol: "✦",
    markerColor: "#B45309",
    badgeClass: "bg-background/90 text-secondary border border-secondary/40",
    bannerClass: "bg-primary/10 border-primary/35 text-secondary",
    bannerTitleHi: "संतुलित भक्ति स्थल — समय के अनुसार आचरण करें",
    bannerTitleEn: "Balanced Sanctuary — Follow Time-Based Etiquette",
    bannerBodyHi: "प्रातःकाल यहाँ शांत ध्यान और जप का वातावरण रहता है, जबकि संध्या आरती के समय मधुर भजन व सामूहिक संकीर्तन होता है।",
    bannerBodyEn: "Mornings are serene for silent meditation and japa, while evening aarti welcomes melodious collective bhajan and clapping.",
  },
};

export const modeLabel = (mode: VibeMode, lang: Lang) => (lang === "hi" ? MODE_META[mode].labelHi : MODE_META[mode].labelEn);

export const TILE_URL = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}";
export const TILE_ATTRIBUTION = "Tiles &copy; Esri &mdash; Source: Esri, HERE, Garmin, USGS, NGA";

/**
 * Remove a Leaflet map safely. Leaflet 1.9 finishes a zoom animation from a 250 ms timer that
 * reads the map pane; if the map was removed mid-zoom (e.g. a tab switch) that timer throws.
 */
export const disposeMap = (map: LeafletMap) => {
  map.stop();
  // The pending timer returns early when no zoom is marked as running.
  (map as unknown as { _animatingZoom: boolean })._animatingZoom = false;
  map.remove();
};
