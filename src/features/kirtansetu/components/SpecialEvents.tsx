import { useState } from "react";
import { AlertTriangle, CalendarPlus, Flag, MapPin, Trash2 } from "lucide-react";
import { LocationPicker } from "./LocationPicker";
import { EmptyState, Field, RemovedLog, inputCls } from "./ui";
import { MIN_REPORTS_TO_DELETE, MODE_META, modeLabel, tf } from "../lib";
import type { KirtanEvent, Lang, RemovedEntry, Temple } from "../types";
import type { T } from "../strings";

interface Props {
  t: T;
  lang: Lang;
  events: KirtanEvent[];
  temples: Temple[];
  removed: RemovedEntry[];
  /** Resolves true once saved, so the form only closes on success. */
  onAdd: (e: KirtanEvent) => Promise<boolean>;
  /** Returns false (and explains why) when the viewer can't write. */
  guard: () => boolean;
  canDelete: boolean;
  onToggleRsvp: (id: string) => void;
  onOpenTemple: (id: string) => void;
  onRequestDelete: (id: string) => void;
  onReport: (id: string) => void;
  onRestore: (id: string) => void;
}

export const SpecialEvents = ({ t, lang, events, temples, removed, onAdd, guard, canDelete, onToggleRsvp, onOpenTemple, onRequestDelete, onReport, onRestore }: Props) => {
  const [formOpen, setFormOpen] = useState(false);
  const min = MIN_REPORTS_TO_DELETE;

  return (
    <section className="space-y-5" aria-labelledby="ks-events-heading">
      <div className="bg-gradient-to-br from-orange-900/45 via-amber-800/25 to-yellow-900/45 border border-primary/30 backdrop-blur-xl rounded-2xl p-5 sm:p-6 text-foreground shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 id="ks-events-heading" className="text-xl sm:text-2xl font-bold">
            {t("eventsTitle")}
          </h2>
          <p className="text-xs sm:text-sm text-foreground/85">{t("eventsSubtitle")}</p>
        </div>
        <button
          type="button"
          aria-expanded={formOpen}
          onClick={() => (formOpen ? setFormOpen(false) : guard() && setFormOpen(true))}
          className="shrink-0 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-sm shadow transition flex items-center justify-center gap-1.5"
        >
          <CalendarPlus className="w-4 h-4" aria-hidden />
          <span>{t("addEventBtn")}</span>
        </button>
      </div>

      {formOpen && temples.length > 0 && (
        <AddEventForm
          t={t}
          lang={lang}
          temples={temples}
          onCancel={() => setFormOpen(false)}
          onSubmit={async (ev) => {
            if (await onAdd(ev)) setFormOpen(false);
          }}
        />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {events.length === 0 ? (
          <EmptyState>{t("evEmpty")}</EmptyState>
        ) : (
          events.map((ev) => {
            const temple = temples.find((tp) => tp.id === ev.templeId);
            const reports = ev.reports ?? [];
            const n = reports.length;
            return (
              <article key={ev.id} className={`bg-white/[0.06] rounded-2xl p-5 border ${n > 0 ? "border-primary/35" : "border-primary/25"} shadow-sm flex flex-col justify-between gap-4`}>
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${MODE_META[ev.mode].badgeClass}`}>{modeLabel(ev.mode, lang)}</span>
                    <span className="text-xs font-semibold text-primary">{tf(ev, "date", lang)}</span>
                  </div>
                  <h3 className="text-base font-bold text-foreground">{tf(ev, "title", lang)}</h3>
                  {temple && (
                    <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden />
                      <span>
                        {tf(temple, "name", lang)} — {tf(temple, "city", lang)}
                      </span>
                    </div>
                  )}
                  <p className="text-xs text-muted-foreground">{tf(ev, "organizer", lang)}</p>
                  {n > 0 && (
                    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-primary/10 border border-primary/35 text-secondary text-xs font-semibold">
                      <AlertTriangle className="w-4 h-4 text-primary shrink-0" aria-hidden />
                      <span>{t("evReportAlert", { n, min })}</span>
                    </div>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-border/60">
                  <button
                    type="button"
                    aria-pressed={ev.joined}
                    onClick={() => onToggleRsvp(ev.id)}
                    className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition ${ev.joined ? "bg-emerald-700 hover:bg-emerald-800 text-white" : "bg-primary hover:bg-primary/90 text-primary-foreground"}`}
                  >
                    {ev.joined ? t("evGoing") : t("evRsvp")} ({ev.rsvps})
                  </button>
                  {temple && (
                    <button type="button" onClick={() => onOpenTemple(temple.id)} className="py-2 px-3 rounded-xl border border-border hover:bg-primary/10 text-foreground/85 text-xs font-semibold transition">
                      {t("evTempleInfo")}
                    </button>
                  )}
                  {canDelete && (
                    <button
                      type="button"
                      onClick={() => onRequestDelete(ev.id)}
                      title={t("evDelete")}
                      aria-label={t("evDelete")}
                      className="p-2 rounded-xl border border-rose-400/30 text-rose-300 hover:bg-rose-600 hover:text-white transition"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden />
                    </button>
                  )}
                  <button type="button" onClick={() => onReport(ev.id)} className="py-2 px-3 rounded-xl border border-rose-400/30 bg-rose-500/10 hover:bg-rose-500/15 text-rose-300 text-xs font-bold transition flex items-center gap-1">
                    <Flag className="w-3.5 h-3.5" aria-hidden />
                    <span>{n > 0 ? t("evReportCount", { n, min }) : t("evReport")}</span>
                  </button>
                </div>
              </article>
            );
          })
        )}
      </div>

      <RemovedLog t={t} lang={lang} title={t("removedEventsTitle")} items={removed} onRestore={onRestore} />
    </section>
  );
};

const AddEventForm = ({ t, lang, temples, onCancel, onSubmit }: { t: T; lang: Lang; temples: Temple[]; onCancel: () => void; onSubmit: (e: KirtanEvent) => Promise<void> }) => {
  const [busy, setBusy] = useState(false);
  const [title, setTitle] = useState("");
  const [templeId, setTempleId] = useState(temples[0].id);
  const [date, setDate] = useState("");
  const [mode, setMode] = useState<"kirtan" | "meditation">("kirtan");
  const [organizer, setOrganizer] = useState("");
  const [lat, setLat] = useState(temples[0].lat);
  const [lng, setLng] = useState(temples[0].lng);
  const [fly, setFly] = useState(0);

  return (
    <form
      className="bg-white/[0.06] rounded-2xl p-5 shadow-sm border border-primary/25 space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();
        if (busy || !title.trim() || !date.trim()) return;
        setBusy(true);
        await onSubmit({
          id: `ev-${Date.now()}`,
          templeId,
          lat,
          lng,
          titleHi: title.trim(),
          titleEn: title.trim(),
          dateHi: date.trim(),
          dateEn: date.trim(),
          mode,
          organizerHi: organizer.trim() || "स्थानीय भक्त मंडली",
          organizerEn: organizer.trim() || "Local devotee mandali",
          rsvps: 1,
          joined: true,
          reports: [],
        });
        setBusy(false);
      }}
    >
      <h3 className="text-base font-bold text-foreground">{t("newEventHeading")}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <Field label={t("evNameLabel")}>
          <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder={t("evTitlePh")} className={inputCls} />
        </Field>
        <Field label={t("evTempleLabel")}>
          <select
            value={templeId}
            onChange={(e) => {
              setTempleId(e.target.value);
              const tp = temples.find((x) => x.id === e.target.value);
              if (tp) {
                setLat(tp.lat);
                setLng(tp.lng);
                setFly((f) => f + 1);
              }
            }}
            className={inputCls}
          >
            {temples.map((tp) => (
              <option key={tp.id} value={tp.id}>
                {tf(tp, "name", lang)} ({tf(tp, "city", lang)})
              </option>
            ))}
          </select>
        </Field>
        <Field label={t("evDateLabel")}>
          <input required value={date} onChange={(e) => setDate(e.target.value)} placeholder={t("evDatePh")} className={inputCls} />
        </Field>
        <Field label={t("evModeLabel")}>
          <select value={mode} onChange={(e) => setMode(e.target.value as "kirtan" | "meditation")} className={inputCls}>
            <option value="kirtan">{t("evModeKirtan")}</option>
            <option value="meditation">{t("evModeMeditation")}</option>
          </select>
        </Field>
        <Field label={t("evOrgLabel")} className="sm:col-span-2">
          <input value={organizer} onChange={(e) => setOrganizer(e.target.value)} placeholder={t("evOrgPh")} className={inputCls} />
        </Field>
      </div>
      <LocationPicker
        t={t}
        title={t("pinEv")}
        lat={lat}
        lng={lng}
        flyKey={fly}
        flyZoom={14}
        onChange={(la, ln) => {
          setLat(la);
          setLng(ln);
        }}
      />
      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="px-4 py-2 rounded-xl border border-border text-muted-foreground text-sm font-medium hover:bg-white/[0.04]">
          {t("cancelBtn")}
        </button>
        <button type="submit" disabled={busy} aria-busy={busy} className="px-5 py-2 rounded-xl bg-primary hover:bg-primary/90 disabled:opacity-60 disabled:cursor-wait text-primary-foreground text-sm font-semibold shadow-sm">
          {t("publishEventBtn")}
        </button>
      </div>
    </form>
  );
};
