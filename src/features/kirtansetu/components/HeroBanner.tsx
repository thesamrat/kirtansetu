import { useEffect, useState } from "react";
import { Pause, Play, SkipForward, Sparkles } from "lucide-react";
import { HERO_QUOTES } from "../data/quotes";
import type { BgGallery } from "../useBgGallery";
import type { Lang } from "../types";
import type { T } from "../strings";
import { inr } from "../lib";

interface Props {
  t: T;
  lang: Lang;
  gallery: BgGallery;
  stats: { temples: number; events: number; seva: number };
}

const QUOTE_MS = 7000;

export const HeroBanner = ({ t, lang, gallery, stats }: Props) => {
  const [qi, setQi] = useState(0);
  const [qTick, setQTick] = useState(0);
  const q = HERO_QUOTES[qi];

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setQi((i) => (i + 1) % HERO_QUOTES.length), QUOTE_MS);
    return () => clearInterval(id);
  }, [qTick]);

  const goQuote = (i: number) => {
    setQi(i);
    setQTick((x) => x + 1);
  };

  const layer = (src: string, visible: boolean) => (
    <img
      src={src}
      alt=""
      aria-hidden
      className={`ks-fade absolute inset-0 w-full h-full object-cover ${visible ? "opacity-100 scale-105" : "opacity-0 scale-100"}`}
      style={{ filter: "contrast(1.08) saturate(1.06)" }}
    />
  );

  return (
    <div className="relative rounded-3xl overflow-hidden shadow-md border border-border min-h-[270px] sm:min-h-[300px] flex items-center bg-[#160F0A]">
      {layer(gallery.layerA, gallery.showA)}
      {layer(gallery.layerB, !gallery.showA)}
      <div className="absolute inset-0 bg-gradient-to-r from-[#160F0A]/90 via-[#1C130C]/75 to-[#241810]/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#120C08]/85 via-transparent to-[#160F0A]/40" />

      <div className="relative z-10 w-full p-4 sm:p-8">
        <div className="max-w-2xl bg-[#160F0A]/60 backdrop-blur-md border border-amber-200/20 rounded-2xl p-5 sm:p-6 shadow-xl space-y-3.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2A1C12]/90 border border-amber-300/40 text-amber-100 text-xs font-semibold shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>{t("heroBadge")}</span>
          </span>

          <div className="space-y-2" aria-live="polite">
            <h1 lang="sa" className="text-xl sm:text-2xl md:text-[26px] font-bold text-white leading-relaxed drop-shadow">
              {q.hi}
            </h1>
            {lang === "en" && <p className="text-sm text-amber-50/90 leading-relaxed">{q.en}</p>}
            <div className="flex flex-wrap items-center gap-3 pt-0.5">
              <span className="text-xs sm:text-sm font-bold text-amber-300">{lang === "hi" ? q.sourceHi : q.sourceEn}</span>
              <div className="flex items-center gap-1.5" role="group" aria-label="Quotes">
                {HERO_QUOTES.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => goQuote(i)}
                    aria-label={`Quote ${i + 1}`}
                    aria-current={i === qi}
                    className={`h-1.5 rounded-full transition-all ${i === qi ? "w-5 bg-amber-300" : "w-1.5 bg-white/40 hover:bg-white/[0.08]"}`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => goQuote((qi + 1) % HERO_QUOTES.length)}
                className="text-xs font-semibold text-amber-100 hover:text-white px-2.5 py-0.5 rounded-full border border-amber-200/40 bg-[#2C1E14]/90 hover:bg-primary/90 transition"
              >
                {t("nextVerse")}
              </button>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#FAF3E8] leading-relaxed">{t("heroDesc")}</p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 border-t border-amber-200/20 text-xs sm:text-sm text-amber-50">
            <span className="inline-flex items-baseline gap-1.5">
              <strong className="text-base sm:text-lg font-extrabold text-white">{stats.temples}</strong>
              <span className="text-amber-100/95">{t("statPlaces")}</span>
            </span>
            <span className="text-amber-200/40">•</span>
            <span className="inline-flex items-baseline gap-1.5">
              <strong className="text-base sm:text-lg font-extrabold text-white">{stats.events}</strong>
              <span className="text-amber-100/95">{t("statEvents")}</span>
            </span>
            <span className="text-amber-200/40">•</span>
            <span className="inline-flex items-baseline gap-1.5">
              <strong className="text-base sm:text-lg font-extrabold text-amber-300">{inr(stats.seva)}</strong>
              <span className="text-amber-100/95">{t("statSeva")}</span>
            </span>
          </div>
        </div>
      </div>

      <div className="hidden sm:flex items-center gap-2 absolute bottom-3.5 right-4 z-20 px-3 py-1.5 rounded-full bg-stone-950/60 border border-amber-200/25 backdrop-blur-md text-[11px] text-[#FDEBD0]">
        <span className="font-medium max-w-[190px] truncate">
          {gallery.index + 1}/{gallery.total} • {lang === "hi" ? gallery.item.hi : gallery.item.en}
        </span>
        <button
          type="button"
          onClick={gallery.togglePause}
          aria-label={gallery.paused ? t("bgPlay") : t("bgPause")}
          title={gallery.paused ? t("bgPlay") : t("bgPause")}
          className="p-1 rounded-full bg-white/15 hover:bg-white/25 text-white transition"
        >
          {gallery.paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
        </button>
        <button
          type="button"
          onClick={gallery.nextManual}
          aria-label={t("bgNext")}
          title={t("bgNext")}
          className="p-1 rounded-full bg-white/15 hover:bg-white/25 text-white transition"
        >
          <SkipForward className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
