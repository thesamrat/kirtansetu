import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { CalendarHeart, CloudOff, Loader2, LogIn, MapPin, PlusCircle, ShieldCheck, Sun } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { useLang } from "@/lib/lang";
import "@/features/kirtansetu/kirtansetu.css";
import { getStrings, type T } from "@/features/kirtansetu/strings";
import { ksDb, pgCode, useKirtanSetuDb, type TempleUpdate } from "@/features/kirtansetu/useKirtanSetuDb";
import { useBgGallery } from "@/features/kirtansetu/useBgGallery";
import { SPIRITUAL_CITIES } from "@/features/kirtansetu/data/cities";
import { assignSpiritualCity, formatNowStamp, formatToday, imageForMode, splitList, splitSeva, tf, MIN_REPORTS_TO_DELETE } from "@/features/kirtansetu/lib";
import type { Lang, ReportReason, SpiritualCity } from "@/features/kirtansetu/types";
import { HeroBanner } from "@/features/kirtansetu/components/HeroBanner";
import { DiscoverMap, type VibeFilter } from "@/features/kirtansetu/components/DiscoverMap";
import type { TempleMapHandle } from "@/features/kirtansetu/components/TempleMap";
import { DharmaguruPravas } from "@/features/kirtansetu/components/DharmaguruPravas";
import { SpecialEvents } from "@/features/kirtansetu/components/SpecialEvents";
import { PublicLedger } from "@/features/kirtansetu/components/PublicLedger";
import { RegisterTemple, type RegisterInput } from "@/features/kirtansetu/components/RegisterTemple";
import { TempleDetailModal, type TempleEdit } from "@/features/kirtansetu/components/TempleDetailModal";
import { ConfirmDeleteDialog, ReportEventDialog } from "@/features/kirtansetu/components/FeedbackDialogs";

type Tab = "discover" | "dharmaguru" | "events" | "ledger" | "register";

const TABS: { id: Tab; key: "navDiscover" | "navDharmaguru" | "navEvents" | "navLedger" | "navRegister"; icon: typeof MapPin }[] = [
  { id: "discover", key: "navDiscover", icon: MapPin },
  { id: "dharmaguru", key: "navDharmaguru", icon: Sun },
  { id: "events", key: "navEvents", icon: CalendarHeart },
  { id: "ledger", key: "navLedger", icon: ShieldCheck },
  { id: "register", key: "navRegister", icon: PlusCircle },
];

const REGION_VIEWS: Record<"north-india" | "india" | "global", { center: [number, number]; zoom: number }> = {
  "north-india": { center: [26.8, 80.5], zoom: 6 },
  india: { center: [21.5, 79.0], zoom: 5 },
  global: { center: [28.0, 15.0], zoom: 2 },
};

const SIGN_IN_PATH = `/auth?next=${encodeURIComponent("/")}`;

const SignInNotice = ({ t, onSignIn }: { t: T; onSignIn: () => void }) => (
  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-primary/35 bg-primary/10 px-4 py-3 text-xs sm:text-sm text-secondary">
    <span>{t("signInNotice")}</span>
    <button type="button" onClick={onSignIn} className="shrink-0 px-3.5 py-1.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold flex items-center justify-center gap-1.5 transition">
      <LogIn className="w-4 h-4" aria-hidden />
      <span>{t("signInBtn")}</span>
    </button>
  </div>
);

const KirtanSetu = () => {
  const navigate = useNavigate();
  // Language is owned by the single header switcher (src/lib/lang.ts, persisted in localStorage).
  const lang: Lang = useLang();
  const t = useMemo(() => getStrings(lang), [lang]);

  useEffect(() => {
    document.title = lang === "hi"
      ? "कीर्तनसेतु — मंदिर कीर्तन एवं मौन ध्यान मानचित्र"
      : "KirtanSetu — Temple Kirtan & Silent Meditation Map";
  }, [lang]);
  const tHi = useMemo(() => getStrings("hi"), []);
  const tEn = useMemo(() => getStrings("en"), []);

  const { data, source, viewer, refresh, demoLedger, addDemo } = useKirtanSetuDb();
  const gallery = useBgGallery();
  const mapRef = useRef<TempleMapHandle>(null);

  const [tab, setTab] = useState<Tab>("discover");
  const [search, setSearch] = useState("");
  const [vibe, setVibe] = useState<VibeFilter>("all");
  const [city, setCity] = useState<SpiritualCity["id"]>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [pendingDelete, setPendingDelete] = useState<{ kind: "temple" | "event"; id: string; label: string } | null>(null);
  const [reporting, setReporting] = useState<{ kind: "event" | "guru"; id: string } | null>(null);

  const live = source === "db";
  const signedIn = !!viewer.userId;
  const canDelete = live && viewer.isAdmin;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return data.temples.filter((tp) => {
      if (city !== "all" && (tp.spiritualCity || "global") !== city) return false;
      if (vibe !== "all" && tp.mode !== vibe) return false;
      if (!q) return true;
      return [tp.nameHi, tp.nameEn, tp.cityHi, tp.cityEn, tp.countryHi, tp.countryEn, tp.deityHi, tp.deityEn, tp.significanceHi, tp.significanceEn].join(" ").toLowerCase().includes(q);
    });
  }, [data.temples, search, vibe, city]);

  const verifiedSeva = data.ledger.filter((x) => x.type === "in").reduce((s, x) => s + x.amount, 0);
  const ledgerRows = useMemo(() => [...demoLedger, ...data.ledger], [demoLedger, data.ledger]);
  const selected = data.temples.find((tp) => tp.id === selectedId) ?? null;

  const switchTab = (next: Tab) => {
    setTab(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const selectCity = (id: SpiritualCity["id"]) => {
    setCity(id);
    const c = SPIRITUAL_CITIES.find((x) => x.id === id);
    if (c) mapRef.current?.setView(c.center, c.zoom);
  };

  const focusTemple = (id: string) => {
    mapRef.current?.focusTemple(id);
    document.getElementById("ks-map-anchor")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const goSignIn = useCallback(() => navigate(SIGN_IN_PATH), [navigate]);

  /** Every write needs the live directory and a signed-in user; explain otherwise. */
  const guard = useCallback(() => {
    if (source === "loading") return false;
    if (!live) {
      toast.error(t("offlineAction"));
      return false;
    }
    if (!signedIn) {
      toast(t("signInRequired"), { action: { label: t("signInBtn"), onClick: goSignIn } });
      return false;
    }
    return true;
  }, [source, live, signedIn, t, goSignIn]);

  /** Run a write, refresh shared data, and turn database errors into plain messages. */
  const run = async (fn: () => Promise<unknown>, opts: { ok?: string; duplicate?: string } = {}): Promise<boolean> => {
    if (!guard()) return false;
    try {
      await fn();
      await refresh();
      if (opts.ok) toast.success(opts.ok);
      return true;
    } catch (e) {
      const code = pgCode(e);
      if (code === "23505" && opts.duplicate) {
        toast.info(opts.duplicate);
        await refresh();
        return true;
      }
      if (code === "42501" || code === "PGRST301") toast.error(t("notAllowed"));
      else toast.error(t("saveFailed"));
      console.error("KirtanSetu write failed", e);
      return false;
    }
  };

  // ── Temples ──
  const saveEdit = (id: string, e: TempleEdit) => {
    const sfx = lang === "hi" ? "hi" : "en";
    const patch: TempleUpdate = {
      [`name_${sfx}`]: e.name,
      [`schedule_${sfx}`]: e.schedule,
      ...(e.dos.length ? { [`dos_${sfx}`]: e.dos } : {}),
      ...(e.donts.length ? { [`donts_${sfx}`]: e.donts } : {}),
      mode: e.mode,
      timings: e.timings,
      lat: e.lat,
      lng: e.lng,
      updated_by_label: e.updaterName ? `${e.updaterName} (${e.role})` : e.role,
    };
    return run(() => ksDb.updateTemple(id, patch), { ok: t("editSaved", { at: formatNowStamp() }) });
  };

  const saveNeed = (id: string, desc: string, target: number) =>
    run(() => ksDb.updateTemple(id, { ...(desc ? { equip_need_hi: desc, equip_need_en: desc } : {}), equip_target: target }), {
      ok: t("needUpdated", { amt: target.toLocaleString("en-IN") }),
    });

  /** Demo only: the receipt and ledger row stay on this device and no money moves. */
  const donate = (id: string, amount: number, donor: string) => {
    const { temple: templeShare, app } = splitSeva(amount);
    const receiptId = `KS-DEMO-${Math.floor(100000 + Math.random() * 900000)}`;
    addDemo({ id: receiptId, date: formatToday(), actor: donor, templeId: id, type: "in", amount, purposeHi: tHi("purpose", { t: templeShare, a: app }), purposeEn: tEn("purpose", { t: templeShare, a: app }) });
    return receiptId;
  };

  const register = async (r: RegisterInput) => {
    const dos = r.dos.trim() ? splitList(r.dos) : null;
    const donts = r.donts.trim() ? splitList(r.donts) : null;
    const equip = r.equip || (lang === "hi" ? tHi("regDefaultEquip") : tEn("regDefaultEquip"));
    const sched = r.mode === "meditation" ? { hi: tHi("regSchedMeditation"), en: tEn("regSchedMeditation") } : { hi: tHi("regSchedKirtan"), en: tEn("regSchedKirtan") };
    let newId = "";
    const ok = await run(
      async () => {
        newId = await ksDb.insertTemple({
          spiritual_city: assignSpiritualCity(r.city),
          name_hi: r.name,
          name_en: r.name,
          city_hi: r.city,
          city_en: r.city,
          country_hi: r.country,
          country_en: r.country,
          lat: r.lat,
          lng: r.lng,
          mode: r.mode,
          deity_hi: r.deity,
          deity_en: r.deity,
          timings: r.timings,
          schedule_hi: sched.hi,
          schedule_en: sched.en,
          significance_hi: r.significance,
          significance_en: r.significance,
          dos_hi: dos ?? [tHi("regDefaultDo")],
          dos_en: dos ?? [tEn("regDefaultDo")],
          donts_hi: donts ?? [tHi("regDefaultDont")],
          donts_en: donts ?? [tEn("regDefaultDont")],
          equip_need_hi: equip,
          equip_need_en: equip,
          equip_target: r.equipTarget,
          image: imageForMode(r.mode),
          updated_by_label: t("regNew"),
        });
      },
      { ok: t("regAdded", { name: r.name }) },
    );
    if (!ok) return false;
    setCity("all");
    setVibe("all");
    setSearch("");
    setTab("discover");
    // The map remounts with the discover tab; focus once it has the new marker.
    setTimeout(() => focusTemple(newId), 200);
    return true;
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    const { kind, id, label } = pendingDelete;
    const ok = await run(() => (kind === "temple" ? ksDb.deleteTemple(id) : ksDb.deleteEvent(id)), {
      ok: kind === "temple" ? t("deletedTemple", { label }) : t("deletedEvent", { label }),
    });
    if (ok && kind === "temple" && selectedId === id) setSelectedId(null);
    setPendingDelete(null);
  };

  // ── Events & Dharmaguru visits ──
  const toggleRsvp = (kind: "event" | "guru", id: string) => {
    const item = kind === "event" ? data.events.find((x) => x.id === id) : data.guruVisits.find((x) => x.id === id);
    if (!item) return;
    run(() => ksDb.setRsvp(kind, id, !item.joined), { ok: item.joined ? t("rsvpOff") : kind === "event" ? t("evRsvpOn") : t("gvRsvpOn"), duplicate: t("alreadyRsvp") });
  };

  const openReport = (kind: "event" | "guru", id: string) => {
    if (guard()) setReporting({ kind, id });
  };

  const reportingEvent = reporting?.kind === "event" ? data.events.find((e) => e.id === reporting.id) : undefined;
  const reportingGuru = reporting?.kind === "guru" ? data.guruVisits.find((g) => g.id === reporting.id) : undefined;
  const reportingTemple = reportingEvent ? data.temples.find((tp) => tp.id === reportingEvent.templeId) : undefined;
  const reportItem = reportingEvent
    ? {
        title: tf(reportingEvent, "title", lang),
        sub: [reportingTemple ? `${tf(reportingTemple, "name", lang)} • ${tf(reportingTemple, "city", lang)}` : "", tf(reportingEvent, "date", lang)].filter(Boolean).join(" • "),
        reports: reportingEvent.reports ?? [],
      }
    : reportingGuru
      ? { title: `${tf(reportingGuru, "guru", lang)} — ${tf(reportingGuru, "visitTitle", lang)}`, sub: `${tf(reportingGuru, "venue", lang)} • ${tf(reportingGuru, "dates", lang)}`, reports: reportingGuru.reports ?? [] }
      : null;

  const submitReport = async (reason: ReportReason, note: string) => {
    if (!reporting || !reportItem) return;
    const n = reportItem.reports.length + 1;
    const ok = await run(() => ksDb.report(reporting.kind, reporting.id, reason, note), {
      ok: n >= MIN_REPORTS_TO_DELETE ? t("reportDone2", { min: MIN_REPORTS_TO_DELETE, title: reportItem.title }) : t("reportDone1", { min: MIN_REPORTS_TO_DELETE }),
      duplicate: t("alreadyReported"),
    });
    if (ok) setReporting(null);
  };

  const restore = (id: string) => {
    const row = data.removed.find((x) => x.id === id);
    if (row) run(() => ksDb.restore(row.entryType, id), { ok: t("restored") });
  };

  return (
    <div className="min-h-screen">
      <AppHeader />

      <div className="ks-root relative isolate min-h-screen pt-16">
        {/* Ambient artwork behind the whole page, kept low so the site's cosmic gradient leads. */}
        <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden>
          {[gallery.layerA, gallery.layerB].map((src, i) => {
            const visible = i === 0 ? gallery.showA : !gallery.showA;
            return (
              <img
                key={i}
                src={src}
                alt=""
                className={`ks-fade absolute inset-0 w-full h-full object-cover ${visible ? "scale-105" : "scale-100"}`}
                style={{ opacity: visible ? "var(--ks-art-opacity)" : 0, filter: "contrast(1.06) saturate(1.08)" }}
              />
            );
          })}
          <div className="absolute inset-0" style={{ background: "var(--ks-veil)" }} />
        </div>

        {/* KirtanSetu section bar */}
        <div className="sticky top-16 z-30 bg-background/90 backdrop-blur-md border-b border-border">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 shrink-0">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-sm text-primary-foreground ring-2 ring-white/10" aria-hidden>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3c2 3.5 3.5 6.5 3.5 9.5a3.5 3.5 0 1 1-7 0C8.5 9.5 10 6.5 12 3z" />
                  <path d="M5 14c1.5-2 3.5-3 7-3s5.5 1 7 3c-1.5 3-4 5-7 5s-5.5-2-7-5z" />
                </svg>
              </div>
              <div className="leading-none">
                <div className="ks-sacred text-base font-bold text-foreground">{t("brand")}</div>
                <div className="text-[11px] font-medium text-secondary mt-0.5 hidden sm:block">{t("brandSub")}</div>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-1 bg-white/[0.07] p-1 rounded-full border border-border" aria-label={t("brand")}>
              {TABS.map(({ id, key, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  aria-current={tab === id ? "page" : undefined}
                  onClick={() => switchTab(id)}
                  className={`px-3 py-1.5 rounded-full text-xs lg:text-sm font-semibold transition flex items-center gap-1.5 whitespace-nowrap ${
                    tab === id ? "bg-primary text-primary-foreground shadow-[0_2px_12px_hsl(var(--primary)/0.35)]" : "text-muted-foreground hover:bg-white/10 hover:text-secondary"
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden />
                  <span>{t(key)}</span>
                </button>
              ))}
            </nav>
          </div>
          {/* Phones: tabs scroll sideways instead of hiding behind a second menu button. */}
          <nav className="md:hidden flex gap-1.5 overflow-x-auto ks-no-scrollbar px-4 pb-2" aria-label={t("brand")}>
            {TABS.map(({ id, key, icon: Icon }) => (
              <button
                key={id}
                type="button"
                aria-current={tab === id ? "page" : undefined}
                onClick={() => switchTab(id)}
                className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 border ${
                  tab === id ? "bg-primary text-primary-foreground border-primary" : "bg-white/[0.06] text-muted-foreground border-border"
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden />
                <span>{t(key)}</span>
              </button>
            ))}
          </nav>
        </div>

        <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-7 space-y-7">
          {source === "offline" && (
            <div role="status" className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-border bg-white/[0.08] px-4 py-3 text-xs sm:text-sm text-foreground/85">
              <span className="flex items-center gap-2">
                <CloudOff className="w-4 h-4 text-muted-foreground shrink-0" aria-hidden />
                {t("offlineNotice")}
              </span>
              <button type="button" onClick={() => refresh()} className="shrink-0 px-3.5 py-1.5 rounded-xl border border-border hover:bg-white/[0.04] font-semibold transition">
                {t("retry")}
              </button>
            </div>
          )}
          {live && !signedIn && (tab === "dharmaguru" || tab === "events") && <SignInNotice t={t} onSignIn={goSignIn} />}

          {source === "loading" ? (
            <div role="status" className="flex items-center justify-center gap-2 py-24 text-sm text-muted-foreground">
              <Loader2 className="w-5 h-5 animate-spin text-primary" aria-hidden />
              <span>{t("loadingDir")}</span>
            </div>
          ) : (
            <>
              {tab === "discover" && (
                <>
                  <HeroBanner t={t} lang={lang} gallery={gallery} stats={{ temples: data.temples.length, events: data.events.length, seva: verifiedSeva }} />
                  <div id="ks-map-anchor" />
                  <DiscoverMap
                    ref={mapRef}
                    t={t}
                    lang={lang}
                    temples={data.temples}
                    filtered={filtered}
                    search={search}
                    onSearch={setSearch}
                    vibe={vibe}
                    onVibe={setVibe}
                    city={city}
                    onCity={selectCity}
                    onRegion={(r) => mapRef.current?.setView(REGION_VIEWS[r].center, REGION_VIEWS[r].zoom)}
                    onOpenTemple={setSelectedId}
                    onFocusTemple={focusTemple}
                  />
                </>
              )}
              {tab === "dharmaguru" && (
                <DharmaguruPravas
                  t={t}
                  lang={lang}
                  visits={data.guruVisits}
                  removed={data.removed.filter((r) => r.entryType === "guru")}
                  guard={guard}
                  onAdd={(v) =>
                    run(
                      () =>
                        ksDb.insertGuru({
                          guru_hi: v.guruHi,
                          guru_en: v.guruEn,
                          peeth_hi: v.peethHi,
                          peeth_en: v.peethEn,
                          visit_title_hi: v.visitTitleHi,
                          visit_title_en: v.visitTitleEn,
                          venue_hi: v.venueHi,
                          venue_en: v.venueEn,
                          lat: v.lat,
                          lng: v.lng,
                          type: v.type,
                          dates_hi: v.datesHi,
                          dates_en: v.datesEn,
                          topic_hi: v.topicHi,
                          topic_en: v.topicEn,
                          etiquette_hi: v.etiquetteHi,
                          etiquette_en: v.etiquetteEn,
                        }),
                      { ok: t("gvPublished") },
                    )
                  }
                  onToggleRsvp={(id) => toggleRsvp("guru", id)}
                  onFeedbackDelete={(id) => openReport("guru", id)}
                  onRestore={restore}
                />
              )}
              {tab === "events" && (
                <SpecialEvents
                  t={t}
                  lang={lang}
                  events={data.events}
                  temples={data.temples}
                  removed={data.removed.filter((r) => r.entryType === "event")}
                  guard={guard}
                  canDelete={canDelete}
                  onAdd={(ev) =>
                    run(
                      () =>
                        ksDb.insertEvent({
                          temple_id: ev.templeId,
                          title_hi: ev.titleHi,
                          title_en: ev.titleEn,
                          date_hi: ev.dateHi,
                          date_en: ev.dateEn,
                          mode: ev.mode,
                          organizer_hi: ev.organizerHi,
                          organizer_en: ev.organizerEn,
                          lat: ev.lat ?? null,
                          lng: ev.lng ?? null,
                        }),
                      { ok: t("evPublished") },
                    )
                  }
                  onToggleRsvp={(id) => toggleRsvp("event", id)}
                  onOpenTemple={setSelectedId}
                  onRequestDelete={(id) => {
                    const ev = data.events.find((x) => x.id === id);
                    if (ev) setPendingDelete({ kind: "event", id, label: tf(ev, "title", lang) });
                  }}
                  onReport={(id) => openReport("event", id)}
                  onRestore={restore}
                />
              )}
              {tab === "ledger" && <PublicLedger t={t} lang={lang} ledger={ledgerRows} temples={data.temples} />}
              {tab === "register" && <RegisterTemple t={t} lang={lang} onSubmit={register} notice={live && !signedIn ? <SignInNotice t={t} onSignIn={goSignIn} /> : null} />}
            </>
          )}
        </main>

        <footer className="border-t border-primary/25 bg-white/[0.08] mt-8 py-4 px-4 text-center text-xs text-muted-foreground space-y-0.5">
          <div>{t("footerText")}</div>
          <div className="text-[11px] text-muted-foreground/80">{t("localNote")}</div>
        </footer>
      </div>

      <TempleDetailModal
        t={t}
        lang={lang}
        temple={selected}
        onClose={() => setSelectedId(null)}
        guard={guard}
        canDelete={canDelete}
        onRequestDelete={(id) => {
          const tp = data.temples.find((x) => x.id === id);
          if (tp) setPendingDelete({ kind: "temple", id, label: tf(tp, "name", lang) });
        }}
        onSaveEdit={saveEdit}
        onSaveNeed={saveNeed}
        onDonate={donate}
      />
      <ConfirmDeleteDialog t={t} target={pendingDelete} onCancel={() => setPendingDelete(null)} onConfirm={confirmDelete} />
      <ReportEventDialog t={t} item={reportItem} onClose={() => setReporting(null)} onSubmit={submitReport} />
    </div>
  );
};

export default KirtanSetu;
