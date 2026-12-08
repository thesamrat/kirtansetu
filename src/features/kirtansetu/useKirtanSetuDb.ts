import { useCallback, useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { INITIAL_TEMPLES } from "./data/temples";
import { formatNowStamp, formatToday } from "./lib";
import { getStrings } from "./strings";
import type { EventReport, GuruVisit, GuruVisitType, KirtanEvent, RemovedEntry, ReportReason, SevaTransaction, SpiritualCityId, Temple, TempleImageKey, VibeMode } from "./types";

type Tables = Database["public"]["Tables"];
type TempleRow = Tables["kirtansetu_temples"]["Row"];
type EventRow = Tables["kirtansetu_events"]["Row"];
type GuruRow = Tables["kirtansetu_guru_visits"]["Row"];
type LedgerRow = Tables["kirtansetu_seva_ledger"]["Row"];
export type TempleInsert = Tables["kirtansetu_temples"]["Insert"];
export type TempleUpdate = Tables["kirtansetu_temples"]["Update"];
export type EventInsert = Tables["kirtansetu_events"]["Insert"];
export type GuruInsert = Tables["kirtansetu_guru_visits"]["Insert"];

/** "db": live Supabase data. "offline": tables unreachable, curated temples shown read-only. */
export type DataSource = "loading" | "db" | "offline";

export interface KsData {
  temples: Temple[];
  events: KirtanEvent[];
  guruVisits: GuruVisit[];
  removed: RemovedEntry[];
  /** Verified seva only (written by the payment webhook). */
  ledger: SevaTransaction[];
}

export interface Viewer {
  userId: string | null;
  isAdmin: boolean;
}

/** Reported listings stay restorable for this long before dropping out of the log. */
const REMOVED_LOG_DAYS = 30;
const DEMO_SEVA_KEY = "kirtansetu_demo_seva_v1";
const SEED_ORDER = new Map(INITIAL_TEMPLES.map((t, i) => [t.id, i]));
const IMAGE_KEYS: TempleImageKey[] = ["hero", "kirtan", "meditation"];

const EMPTY: KsData = { temples: [], events: [], guruVisits: [], removed: [], ledger: [] };
const OFFLINE: KsData = { ...EMPTY, temples: INITIAL_TEMPLES };

/* ── Row mapping ─────────────────────────────────────────────── */

const toTemple = (r: TempleRow): Temple => ({
  id: r.id,
  spiritualCity: r.spiritual_city as SpiritualCityId,
  nameHi: r.name_hi,
  nameEn: r.name_en,
  cityHi: r.city_hi,
  cityEn: r.city_en,
  countryHi: r.country_hi,
  countryEn: r.country_en,
  lat: r.lat,
  lng: r.lng,
  mode: r.mode as VibeMode,
  deityHi: r.deity_hi,
  deityEn: r.deity_en,
  timings: r.timings,
  scheduleHi: r.schedule_hi,
  scheduleEn: r.schedule_en,
  significanceHi: r.significance_hi,
  significanceEn: r.significance_en,
  dosHi: r.dos_hi,
  dosEn: r.dos_en,
  dontsHi: r.donts_hi,
  dontsEn: r.donts_en,
  equipNeedHi: r.equip_need_hi,
  equipNeedEn: r.equip_need_en,
  equipRaised: r.equip_raised,
  equipTarget: r.equip_target,
  updatedAt: formatToday(new Date(r.updated_at)),
  updatedBy: r.updated_by_label ?? undefined,
  image: IMAGE_KEYS.includes(r.image as TempleImageKey) ? (r.image as TempleImageKey) : "hero",
});

type ReportView = { event_id: string | null; guru_visit_id: string | null; reason: string; note: string; created_at: string };
type CountView = { event_id: string | null; guru_visit_id: string | null; n: number };

const toReport = (r: ReportView): EventReport => ({ reason: r.reason as ReportReason, note: r.note, date: formatToday(new Date(r.created_at)) });

const toEvent = (r: EventRow, counts: Map<string, number>, mine: Set<string>, reports: EventReport[]): KirtanEvent => ({
  id: r.id,
  templeId: r.temple_id,
  titleHi: r.title_hi,
  titleEn: r.title_en,
  dateHi: r.date_hi,
  dateEn: r.date_en,
  mode: r.mode as VibeMode,
  organizerHi: r.organizer_hi,
  organizerEn: r.organizer_en,
  rsvps: counts.get(r.id) ?? 0,
  joined: mine.has(r.id),
  reports,
  lat: r.lat,
  lng: r.lng,
});

const toGuru = (r: GuruRow, counts: Map<string, number>, mine: Set<string>, reports: EventReport[]): GuruVisit => ({
  id: r.id,
  guruHi: r.guru_hi,
  guruEn: r.guru_en,
  peethHi: r.peeth_hi,
  peethEn: r.peeth_en,
  visitTitleHi: r.visit_title_hi,
  visitTitleEn: r.visit_title_en,
  venueHi: r.venue_hi,
  venueEn: r.venue_en,
  lat: r.lat,
  lng: r.lng,
  type: r.type as GuruVisitType,
  datesHi: r.dates_hi,
  datesEn: r.dates_en,
  topicHi: r.topic_hi,
  topicEn: r.topic_en,
  etiquetteHi: r.etiquette_hi,
  etiquetteEn: r.etiquette_en,
  attending: counts.get(r.id) ?? 0,
  joined: mine.has(r.id),
  isSample: false,
  reports,
});

const tHi = getStrings("hi");
const tEn = getStrings("en");
const REASON_LOG = { ended: "fbReasonEndedLog", not_found: "fbReasonNotFoundLog", cancelled: "fbReasonCancelledLog" } as const;

const removedMeta = (r: { removed_at: string | null; removed_reason: string | null; removed_note: string | null }) => {
  const key = REASON_LOG[r.removed_reason as ReportReason] ?? REASON_LOG.ended;
  return { reasonHi: tHi(key), reasonEn: tEn(key), note: r.removed_note ?? "", removedAt: formatNowStamp(new Date(r.removed_at ?? Date.now())) };
};

const toLedger = (r: LedgerRow): SevaTransaction => ({
  id: r.payment_ref,
  date: formatToday(new Date(r.created_at)),
  actor: r.actor,
  templeId: r.temple_id ?? "",
  type: r.direction === "out" ? "out" : "in",
  amount: r.amount,
  purposeHi: r.purpose_hi,
  purposeEn: r.purpose_en,
});

/* ── Fetch ───────────────────────────────────────────────────── */

const fetchAll = async (userId: string | null): Promise<KsData> => {
  const since = new Date(Date.now() - REMOVED_LOG_DAYS * 86_400_000).toISOString();
  const visible = `removed_at.is.null,removed_at.gte.${since}`;
  const [temples, events, gurus, reports, counts, mine, ledger] = await Promise.all([
    supabase.from("kirtansetu_temples").select("*").order("created_at", { ascending: false }),
    supabase.from("kirtansetu_events").select("*").or(visible).order("created_at", { ascending: false }),
    supabase.from("kirtansetu_guru_visits").select("*").or(visible).order("created_at", { ascending: false }),
    supabase.from("kirtansetu_reports").select("event_id, guru_visit_id, reason, note, created_at").order("created_at"),
    supabase.rpc("kirtansetu_rsvp_counts"),
    userId ? supabase.from("kirtansetu_rsvps").select("event_id, guru_visit_id") : Promise.resolve({ data: [], error: null }),
    supabase.from("kirtansetu_seva_ledger").select("*").order("created_at", { ascending: false }).limit(500),
  ]);
  const err = temples.error ?? events.error ?? gurus.error ?? reports.error ?? counts.error ?? mine.error ?? ledger.error;
  if (err) throw err;

  const countMap = new Map<string, number>();
  for (const c of (counts.data ?? []) as CountView[]) countMap.set((c.event_id ?? c.guru_visit_id)!, c.n);
  const mineSet = new Set<string>();
  for (const m of (mine.data ?? []) as { event_id: string | null; guru_visit_id: string | null }[]) mineSet.add((m.event_id ?? m.guru_visit_id)!);
  const reportsBy = new Map<string, EventReport[]>();
  for (const r of (reports.data ?? []) as ReportView[]) {
    const key = (r.event_id ?? r.guru_visit_id)!;
    reportsBy.set(key, [...(reportsBy.get(key) ?? []), toReport(r)]);
  }

  // Seeds share one created_at; keep the prototype's curated order for them.
  const templeRows = [...(temples.data ?? [])].sort((a, b) => {
    const byTime = b.created_at.localeCompare(a.created_at);
    return byTime || (SEED_ORDER.get(a.id) ?? 0) - (SEED_ORDER.get(b.id) ?? 0);
  });

  const removed: RemovedEntry[] = [];
  const liveEvents: KirtanEvent[] = [];
  for (const r of events.data ?? []) {
    const ev = toEvent(r, countMap, mineSet, reportsBy.get(r.id) ?? []);
    if (r.removed_at) removed.push({ id: r.id, entryType: "event", entry: ev, ...removedMeta(r) });
    else liveEvents.push(ev);
  }
  const liveGurus: GuruVisit[] = [];
  for (const r of gurus.data ?? []) {
    const g = toGuru(r, countMap, mineSet, reportsBy.get(r.id) ?? []);
    if (r.removed_at) removed.push({ id: r.id, entryType: "guru", entry: g, ...removedMeta(r) });
    else liveGurus.push(g);
  }

  return { temples: templeRows.map(toTemple), events: liveEvents, guruVisits: liveGurus, removed, ledger: (ledger.data ?? []).map(toLedger) };
};

/* ── Viewer (session + admin role) ───────────────────────────── */

const useViewer = (): Viewer & { ready: boolean } => {
  const [viewer, setViewer] = useState<Viewer & { ready: boolean }>({ userId: null, isAdmin: false, ready: false });

  useEffect(() => {
    let alive = true;
    const resolve = async (userId: string | null) => {
      let isAdmin = false;
      if (userId) {
        const { data } = await supabase.from("user_roles").select("role").eq("user_id", userId).eq("role", "admin").maybeSingle();
        isAdmin = !!data;
      }
      if (alive) setViewer({ userId, isAdmin, ready: true });
    };
    supabase.auth.getSession().then(({ data }) => resolve(data.session?.user.id ?? null));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      // Defer the follow-up query so it never runs inside the auth callback.
      setTimeout(() => resolve(session?.user.id ?? null), 0);
    });
    return () => {
      alive = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  return viewer;
};

/* ── Demo seva (this device only) ────────────────────────────── */

const loadDemo = (): SevaTransaction[] => {
  try {
    const raw = localStorage.getItem(DEMO_SEVA_KEY);
    const parsed = raw ? (JSON.parse(raw) as SevaTransaction[]) : [];
    return Array.isArray(parsed) ? parsed.map((x) => ({ ...x, demo: true })) : [];
  } catch {
    return [];
  }
};

const useDemoSeva = () => {
  const [demo, setDemo] = useState<SevaTransaction[]>(loadDemo);
  const add = useCallback((tx: SevaTransaction) => {
    setDemo((prev) => {
      const next = [{ ...tx, demo: true }, ...prev].slice(0, 100);
      try {
        localStorage.setItem(DEMO_SEVA_KEY, JSON.stringify(next));
      } catch {
        // Storage can be full or blocked; the receipt still shows for this visit.
      }
      return next;
    });
  }, []);
  return { demo, addDemo: add };
};

/* ── Public hook ─────────────────────────────────────────────── */

export const useKirtanSetuDb = () => {
  const viewer = useViewer();
  const qc = useQueryClient();
  const key = ["kirtansetu", viewer.userId] as const;

  const query = useQuery({
    queryKey: key,
    queryFn: () => fetchAll(viewer.userId),
    enabled: viewer.ready,
    // postgrest-js already retries network failures (3x with backoff); a second layer doubles the wait.
    retry: false,
    staleTime: 30_000,
  });

  const source: DataSource = !viewer.ready || query.isPending ? "loading" : query.isError ? "offline" : "db";
  const data = source === "db" ? query.data! : source === "offline" ? OFFLINE : EMPTY;
  const refresh = useCallback(() => qc.invalidateQueries({ queryKey: ["kirtansetu"] }), [qc]);
  const { demo, addDemo } = useDemoSeva();

  return { data, source, viewer, refresh, demoLedger: demo, addDemo };
};

/* ── Mutations (throw on failure; the page turns errors into toasts) ── */

const must = <R extends { error: unknown }>(res: R): R => {
  if (res.error) throw res.error;
  return res;
};

export const ksDb = {
  insertTemple: async (row: TempleInsert) => must(await supabase.from("kirtansetu_temples").insert(row).select("id").single()).data!.id,
  updateTemple: async (id: string, patch: TempleUpdate) => {
    must(await supabase.from("kirtansetu_temples").update(patch).eq("id", id));
  },
  deleteTemple: async (id: string) => {
    const { count } = must(await supabase.from("kirtansetu_temples").delete({ count: "exact" }).eq("id", id));
    if (!count) throw Object.assign(new Error("Not allowed"), { code: "42501" });
  },
  insertEvent: async (row: EventInsert) => {
    must(await supabase.from("kirtansetu_events").insert(row));
  },
  deleteEvent: async (id: string) => {
    const { count } = must(await supabase.from("kirtansetu_events").delete({ count: "exact" }).eq("id", id));
    if (!count) throw Object.assign(new Error("Not allowed"), { code: "42501" });
  },
  insertGuru: async (row: GuruInsert) => {
    must(await supabase.from("kirtansetu_guru_visits").insert(row));
  },
  /** RLS limits RSVP rows to the signed-in user's own, so no user filter is needed (or allowed). */
  setRsvp: async (kind: "event" | "guru", id: string, on: boolean) => {
    const target: { event_id?: string; guru_visit_id?: string } = kind === "event" ? { event_id: id } : { guru_visit_id: id };
    if (on) must(await supabase.from("kirtansetu_rsvps").insert(target));
    else must(await supabase.from("kirtansetu_rsvps").delete().match(target));
  },
  report: async (kind: "event" | "guru", id: string, reason: ReportReason, note: string) => {
    const target: { event_id?: string; guru_visit_id?: string } = kind === "event" ? { event_id: id } : { guru_visit_id: id };
    must(await supabase.from("kirtansetu_reports").insert({ ...target, reason, note }));
  },
  restore: async (kind: "event" | "guru", id: string) => {
    must(await supabase.rpc("kirtansetu_restore", { _kind: kind, _id: id }));
  },
};

/** Postgres error code from a Supabase error, if any. */
export const pgCode = (e: unknown) => (e && typeof e === "object" && "code" in e ? String((e as { code: unknown }).code) : "");
