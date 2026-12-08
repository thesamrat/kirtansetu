import { forwardRef, useMemo } from "react";
import { Compass, MapPin, Search } from "lucide-react";
import { SPIRITUAL_CITIES } from "../data/cities";
import { MODE_META, TEMPLE_IMAGES, modeLabel, pct, tf } from "../lib";
import type { Lang, SpiritualCity, Temple, VibeMode } from "../types";
import type { T } from "../strings";
import { TempleMap, type TempleMapHandle } from "./TempleMap";

export type VibeFilter = "all" | VibeMode;

interface Props {
  t: T;
  lang: Lang;
  temples: Temple[];
  filtered: Temple[];
  search: string;
  onSearch: (q: string) => void;
  vibe: VibeFilter;
  onVibe: (v: VibeFilter) => void;
  city: SpiritualCity["id"];
  onCity: (id: SpiritualCity["id"]) => void;
  onRegion: (r: "north-india" | "india" | "global") => void;
  onOpenTemple: (id: string) => void;
  onFocusTemple: (id: string) => void;
}

const VIBE_PILLS: { id: VibeFilter; key: "filterAll" | "filterKirtan" | "filterMeditation" | "filterBoth"; idle: string }[] = [
  { id: "all", key: "filterAll", idle: "bg-white/[0.07] text-foreground/85 hover:bg-white/15" },
  { id: "kirtan", key: "filterKirtan", idle: "bg-white/[0.06] text-secondary hover:bg-primary/20" },
  { id: "meditation", key: "filterMeditation", idle: "bg-teal-500/10 text-teal-300 hover:bg-teal-500/15" },
  { id: "both", key: "filterBoth", idle: "bg-white/[0.06] text-secondary hover:bg-primary/20" },
];

export const DiscoverMap = forwardRef<TempleMapHandle, Props>(
  ({ t, lang, temples, filtered, search, onSearch, vibe, onVibe, city, onCity, onRegion, onOpenTemple, onFocusTemple }, mapRef) => {
    const counts = useMemo(() => {
      const c: Record<string, number> = { all: temples.length };
      temples.forEach((tp) => {
        const id = tp.spiritualCity || "global";
        c[id] = (c[id] || 0) + 1;
      });
      return c;
    }, [temples]);

    const cityName = (c: SpiritualCity) => (lang === "hi" ? c.nameHi : c.nameEn);

    return (
      <section className="space-y-5" aria-labelledby="ks-directory-heading">
        {/* Search & filters */}
        <div className="ks-card rounded-2xl p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
            <label className="relative flex-1">
              <span className="sr-only">{t("searchPlaceholder")}</span>
              <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden />
              <input
                type="search"
                value={search}
                onChange={(e) => onSearch(e.target.value)}
                placeholder={t("searchPlaceholder")}
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-border bg-white/[0.06] text-foreground placeholder:text-muted-foreground focus:bg-white/[0.06] focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none text-sm transition"
              />
            </label>
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Vibe">
              {VIBE_PILLS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={vibe === p.id}
                  onClick={() => onVibe(p.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition ${vibe === p.id ? "bg-primary text-primary-foreground shadow-sm" : p.idle}`}
                >
                  {t(p.key)}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-border/60 space-y-2.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <label htmlFor="ks-city-select" className="text-xs font-semibold text-secondary flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-primary" aria-hidden />
                  <span>{t("spiritualCityLabel")}</span>
                </label>
                <select
                  id="ks-city-select"
                  value={city}
                  onChange={(e) => onCity(e.target.value as SpiritualCity["id"])}
                  className="px-3 py-1.5 rounded-full border border-border bg-white/[0.06] text-xs sm:text-sm font-medium text-foreground outline-none focus:border-primary"
                >
                  {SPIRITUAL_CITIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {cityName(c)} ({counts[c.id] || 0})
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-3.5 text-[11px] font-medium text-muted-foreground">
                {(["kirtan", "meditation", "both"] as const).map((m) => (
                  <span key={m} className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ background: MODE_META[m].markerColor }} />
                    <span>{t(m === "kirtan" ? "legendKirtan" : m === "meditation" ? "legendMeditation" : "legendBoth")}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-2 pb-0.5 overflow-x-auto ks-no-scrollbar sm:flex-wrap" role="group" aria-label={t("spiritualCityLabel")}>
              {SPIRITUAL_CITIES.map((c) => {
                const active = city === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onCity(c.id)}
                    className={`shrink-0 px-3 py-1.5 rounded-xl border text-xs font-semibold transition flex items-center gap-1.5 ${
                      active ? "bg-primary text-primary-foreground border-primary shadow-sm" : "bg-primary/10 text-foreground/85 border-primary/25 hover:bg-primary/15 hover:text-primary"
                    }`}
                  >
                    <span>{cityName(c)}</span>
                    <span className={`px-1.5 rounded-full text-[10px] ${active ? "bg-black/15 text-primary-foreground" : "bg-white/[0.06] text-primary"}`}>{counts[c.id] || 0}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs pt-1">
              <span className="font-medium text-muted-foreground">{t("mapRegionLabel")}</span>
              {(
                [
                  ["north-india", "regionNorthIndia"],
                  ["india", "regionIndia"],
                  ["global", "regionGlobal"],
                ] as const
              ).map(([id, key]) => (
                <button key={id} type="button" onClick={() => onRegion(id)} className="px-3 py-1 rounded-full bg-white/[0.07] hover:bg-white/15 text-foreground/85 font-medium transition">
                  {t(key)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="ks-card rounded-3xl p-2.5">
          <TempleMap ref={mapRef} temples={filtered} lang={lang} t={t} onOpenTemple={onOpenTemple} />
        </div>

        <div className="space-y-3">
          <h2 id="ks-directory-heading" className="text-lg font-bold text-foreground flex items-center gap-2">
            <Compass className="w-5 h-5 text-primary" aria-hidden />
            <span>{t("directoryHeading")}</span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-primary/15 text-primary">{filtered.length}</span>
          </h2>
          {filtered.length === 0 ? (
            <div className="bg-white/[0.06] rounded-2xl p-8 text-center border border-primary/25 text-muted-foreground text-sm">{t("noResults")}</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((temple) => (
                <TempleCard key={temple.id} t={t} lang={lang} temple={temple} onOpen={onOpenTemple} onFocus={onFocusTemple} />
              ))}
            </div>
          )}
        </div>
      </section>
    );
  },
);
DiscoverMap.displayName = "DiscoverMap";

const TempleCard = ({ t, lang, temple, onOpen, onFocus }: { t: T; lang: Lang; temple: Temple; onOpen: (id: string) => void; onFocus: (id: string) => void }) => {
  const p = pct(temple);
  const name = tf(temple, "name", lang);
  return (
    <article className="ks-card rounded-3xl overflow-hidden flex flex-col">
      <div className="relative h-44">
        <img src={TEMPLE_IMAGES[temple.image]} alt="" loading="lazy" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/35 via-transparent to-transparent" />
        <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-semibold backdrop-blur-sm shadow-sm ${MODE_META[temple.mode].badgeClass}`}>
          {modeLabel(temple.mode, lang)}
        </span>
      </div>
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-1.5">
          <h3 className="text-base sm:text-[17px] font-bold text-foreground leading-snug">{name}</h3>
          <div className="text-xs text-muted-foreground flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden />
            <span>
              {tf(temple, "city", lang)}, {tf(temple, "country", lang)}
            </span>
          </div>
          <p className="text-xs text-muted-foreground pt-1 leading-relaxed">{tf(temple, "deity", lang)}</p>
        </div>
        <div className="space-y-3 pt-3 border-t border-border/60">
          <div>
            <div className="flex justify-between text-[11px] font-medium text-muted-foreground mb-1.5">
              <span className="truncate pr-2">{tf(temple, "equipNeed", lang)}</span>
              <span className="text-secondary font-semibold shrink-0">{p}%</span>
            </div>
            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden" role="progressbar" aria-valuenow={p} aria-valuemin={0} aria-valuemax={100}>
              <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${p}%` }} />
            </div>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => onOpen(temple.id)} className="flex-1 py-2.5 px-3.5 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold transition">
              {t("viewDetails")}
            </button>
            <button type="button" onClick={() => onFocus(temple.id)} className="py-2.5 px-3.5 rounded-full border border-border hover:bg-white/[0.07] text-foreground/85 text-xs font-medium transition">
              {t("showOnMap")}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
