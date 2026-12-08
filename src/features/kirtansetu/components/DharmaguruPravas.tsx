import { useState, type ChangeEvent } from "react";
import { BookOpen, Clock, Flag, MapPin, Navigation, PlusCircle, Sun } from "lucide-react";
import { LocationPicker } from "./LocationPicker";
import { EmptyState, Field, RemovedLog, inputCls } from "./ui";
import { MIN_REPORTS_TO_DELETE, gmapsUrl, tf } from "../lib";
import type { GuruVisit, GuruVisitType, Lang, RemovedEntry } from "../types";
import type { T } from "../strings";

type GuruFilter = "all" | GuruVisitType;

interface Props {
  t: T;
  lang: Lang;
  visits: GuruVisit[];
  removed: RemovedEntry[];
  /** Resolves true once saved, so the form only closes on success. */
  onAdd: (v: GuruVisit) => Promise<boolean>;
  /** Returns false (and explains why) when the viewer can't write. */
  guard: () => boolean;
  onToggleRsvp: (id: string) => void;
  onFeedbackDelete: (id: string) => void;
  onRestore: (id: string) => void;
}

const TYPE_META: Record<GuruVisitType, { hi: string; en: string; cls: string }> = {
  darshan: { hi: "दर्शन एवं आशीर्वचन", en: "Darshan & Blessings", cls: "bg-primary/15 text-secondary border border-primary/35" },
  pravachan: { hi: "प्रवचन एवं धर्मसभा", en: "Pravachan & Discourse", cls: "bg-primary/15 text-primary border border-primary/40" },
  jigyasa: { hi: "दर्शन व जिज्ञासा समाधान", en: "Darshan & Jigyasa Q&A", cls: "bg-white/[0.07] text-foreground border border-border" },
};

const FILTERS: { id: GuruFilter; key: "guruFilterAll" | "guruFilterDarshan" | "guruFilterPravachan" | "guruFilterJigyasa" }[] = [
  { id: "all", key: "guruFilterAll" },
  { id: "darshan", key: "guruFilterDarshan" },
  { id: "pravachan", key: "guruFilterPravachan" },
  { id: "jigyasa", key: "guruFilterJigyasa" },
];

export const DharmaguruPravas = ({ t, lang, visits, removed, onAdd, guard, onToggleRsvp, onFeedbackDelete, onRestore }: Props) => {
  const [filter, setFilter] = useState<GuruFilter>("all");
  const [formOpen, setFormOpen] = useState(false);
  const shown = visits.filter((g) => filter === "all" || g.type === filter);

  return (
    <section className="space-y-5" aria-labelledby="ks-guru-heading">
      <div className="bg-gradient-to-br from-orange-900/45 via-amber-800/25 to-yellow-900/45 border border-primary/30 backdrop-blur-xl rounded-2xl p-5 sm:p-6 text-foreground shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-200/40 text-amber-100 text-[11px] font-bold">
            <Sun className="w-3.5 h-3.5" aria-hidden />
            <span>{t("guruBadge")}</span>
          </span>
          <h2 id="ks-guru-heading" className="text-xl sm:text-2xl font-extrabold tracking-tight">
            {t("guruTitle")}
          </h2>
          <p className="text-xs sm:text-sm text-foreground/85 leading-relaxed">{t("guruSubtitle")}</p>
        </div>
        <button
          type="button"
          aria-expanded={formOpen}
          onClick={() => (formOpen ? setFormOpen(false) : guard() && setFormOpen(true))}
          className="shrink-0 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-sm shadow transition flex items-center justify-center gap-1.5"
        >
          <PlusCircle className="w-4 h-4" aria-hidden />
          <span>{t("addGuruBtn")}</span>
        </button>
      </div>

      <div className="bg-white/[0.06] rounded-2xl p-4 shadow-sm border border-primary/25 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={t("guruFilterAll")}>
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition ${filter === f.id ? "bg-primary text-primary-foreground ring-2 ring-primary/50" : "bg-primary/10 text-secondary hover:bg-primary/15"}`}
            >
              {t(f.key)}
            </button>
          ))}
        </div>
        <div className="text-[11px] text-secondary bg-primary/10 border border-primary/25 rounded-lg px-3 py-1.5">{t("guruDemoNote")}</div>
      </div>

      {formOpen && (
        <AddGuruVisitForm
          t={t}
          onCancel={() => setFormOpen(false)}
          onSubmit={async (v) => {
            if (!(await onAdd(v))) return;
            setFormOpen(false);
            setFilter("all");
          }}
        />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {shown.length === 0 ? (
          <EmptyState>{t("gvEmpty")}</EmptyState>
        ) : (
          shown.map((g) => {
            const meta = TYPE_META[g.type] ?? TYPE_META.jigyasa;
            const mapHref = g.lat != null && g.lng != null ? gmapsUrl(g.lat, g.lng) : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(tf(g, "venue", lang))}`;
            return (
              <article key={g.id} className="bg-white/[0.06] rounded-2xl p-5 border border-primary/35 shadow-sm flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${meta.cls}`}>{lang === "hi" ? meta.hi : meta.en}</span>
                    {g.isSample ? (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/[0.07] text-muted-foreground border border-border">{t("gvSample")}</span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">{t("gvAdded")}</span>
                    )}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-secondary">{tf(g, "peeth", lang)}</div>
                    <h3 className="text-base sm:text-lg font-extrabold text-foreground leading-snug mt-0.5">{tf(g, "guru", lang)}</h3>
                    <div className="text-sm font-bold text-primary mt-1">{tf(g, "visitTitle", lang)}</div>
                  </div>
                  <div className="space-y-1 text-xs text-muted-foreground pt-1">
                    <div className="flex items-start gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-secondary shrink-0 mt-0.5" aria-hidden />
                      <span>{tf(g, "venue", lang)}</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-secondary shrink-0 mt-0.5" aria-hidden />
                      <span>{tf(g, "dates", lang)}</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-secondary shrink-0 mt-0.5" aria-hidden />
                      <span>
                        <strong>{t("gvTopic")}</strong> {tf(g, "topic", lang)}
                      </span>
                    </div>
                  </div>
                  <div className="bg-primary/10 border border-primary/25 rounded-xl p-3 text-xs text-secondary leading-relaxed">
                    <span className="font-bold text-secondary">{t("gvEtiquette")}</span> {tf(g, "etiquette", lang)}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-border/60">
                  <button
                    type="button"
                    aria-pressed={g.joined}
                    onClick={() => onToggleRsvp(g.id)}
                    className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition ${g.joined ? "bg-emerald-700 hover:bg-emerald-800 text-white" : "bg-primary hover:bg-primary/90 text-primary-foreground"}`}
                  >
                    {g.joined ? t("gvAttending") : t("gvPlan")} ({g.attending})
                  </button>
                  <a href={mapHref} target="_blank" rel="noopener noreferrer" className="py-2 px-3 rounded-xl border border-primary/25 hover:bg-primary/10 text-secondary text-xs font-semibold transition flex items-center gap-1">
                    <Navigation className="w-3.5 h-3.5 text-primary" aria-hidden />
                    <span>Google Maps</span>
                  </a>
                  <button type="button" onClick={() => onFeedbackDelete(g.id)} className="py-2 px-3 rounded-xl border border-rose-400/30 bg-rose-500/10 hover:bg-rose-500/15 text-rose-300 text-xs font-semibold transition flex items-center gap-1">
                    <Flag className="w-3.5 h-3.5" aria-hidden />
                    <span>{g.reports?.length ? t("evReportCount", { n: g.reports.length, min: MIN_REPORTS_TO_DELETE }) : t("gvNotFound")}</span>
                  </button>
                </div>
              </article>
            );
          })
        )}
      </div>

      <RemovedLog t={t} lang={lang} title={t("removedGuruTitle")} items={removed} onRestore={onRestore} />
    </section>
  );
};

const AddGuruVisitForm = ({ t, onCancel, onSubmit }: { t: T; onCancel: () => void; onSubmit: (v: GuruVisit) => Promise<void> }) => {
  const [busy, setBusy] = useState(false);
  const [f, setF] = useState({ name: "", peeth: "", type: "darshan" as GuruVisitType, venue: "", dates: "", topic: "", etiquette: "" });
  const [lat, setLat] = useState(25.2821);
  const [lng, setLng] = useState(83.0);
  const set = (k: keyof typeof f) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF((s) => ({ ...s, [k]: e.target.value }));

  return (
    <form
      className="bg-white/[0.06] rounded-2xl p-5 shadow-sm border border-primary/35 space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();
        if (busy) return;
        const name = f.name.trim();
        const peeth = f.peeth.trim();
        const venue = f.venue.trim();
        const dates = f.dates.trim();
        if (!name || !peeth || !venue || !dates) return;
        const topicHi = f.topic.trim() || "धर्म, वेदांत एवं आध्यात्मिक मार्गदर्शन";
        const etiqHi = f.etiquette.trim() || "शालीन वस्त्र धारण करें, मोबाइल साइलेंट रखें और शांत भाव से दर्शन-श्रवण करें।";
        setBusy(true);
        await onSubmit({
          id: `gv-${Date.now()}`,
          guruHi: name,
          guruEn: name,
          peethHi: peeth,
          peethEn: peeth,
          visitTitleHi: `${venue} — दर्शन एवं प्रवचन प्रवास`,
          visitTitleEn: `${venue} — Darshan & Pravachan Visit`,
          venueHi: venue,
          venueEn: venue,
          lat,
          lng,
          type: f.type,
          datesHi: dates,
          datesEn: dates,
          topicHi,
          topicEn: f.topic.trim() || "Dharma, Vedanta & spiritual guidance",
          etiquetteHi: etiqHi,
          etiquetteEn: f.etiquette.trim() || "Dress modestly, keep phones silent and attend darshan quietly.",
          attending: 1,
          joined: true,
          isSample: false,
        });
        setBusy(false);
      }}
    >
      <h3 className="text-base font-bold text-foreground">{t("newGuruHeading")}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <Field label={t("gvNameLabel")}>
          <input required value={f.name} onChange={set("name")} placeholder={t("gvNamePh")} className={inputCls} />
        </Field>
        <Field label={t("gvPeethLabel")}>
          <input required value={f.peeth} onChange={set("peeth")} placeholder={t("gvPeethPh")} className={inputCls} />
        </Field>
        <Field label={t("gvTypeLabel")}>
          <select value={f.type} onChange={set("type")} className={inputCls}>
            <option value="darshan">{t("gvTypeDarshan")}</option>
            <option value="pravachan">{t("gvTypePravachan")}</option>
            <option value="jigyasa">{t("gvTypeJigyasa")}</option>
          </select>
        </Field>
        <Field label={t("gvCityLabel")}>
          <input required value={f.venue} onChange={set("venue")} placeholder={t("gvVenuePh")} className={inputCls} />
        </Field>
        <Field label={t("gvDateLabel")}>
          <input required value={f.dates} onChange={set("dates")} placeholder={t("gvDatesPh")} className={inputCls} />
        </Field>
        <Field label={t("gvTopicLabel")}>
          <input value={f.topic} onChange={set("topic")} placeholder={t("gvTopicPh")} className={inputCls} />
        </Field>
      </div>
      <Field label={t("gvEtiquetteLabel")}>
        <input value={f.etiquette} onChange={set("etiquette")} placeholder={t("gvEtiquettePh")} className={inputCls} />
      </Field>
      <LocationPicker
        t={t}
        title={t("pinGv")}
        lat={lat}
        lng={lng}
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
          {t("publishGuruBtn")}
        </button>
      </div>
    </form>
  );
};
