import { useState, type ReactNode } from "react";
import { CheckCircle2, Landmark } from "lucide-react";
import { LocationPicker } from "./LocationPicker";
import { Field, inputCls } from "./ui";
import type { T } from "../strings";
import type { Lang, VibeMode } from "../types";

export interface RegisterInput {
  name: string;
  deity: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
  mode: VibeMode;
  timings: string;
  equip: string;
  equipTarget: number;
  significance: string;
  dos: string;
  donts: string;
}

/* Presets from the prototype; city names are stored in the language they were picked in. */
const PRESETS = [
  { lat: 26.7956, lng: 82.2016, hi: ["अयोध्या", "भारत"], en: ["Ayodhya", "India"] },
  { lat: 25.4358, lng: 81.8463, hi: ["प्रयागराज", "भारत"], en: ["Prayagraj", "India"] },
  { lat: 23.1828, lng: 75.7682, hi: ["उज्जैन", "भारत"], en: ["Ujjain", "India"] },
  { lat: 29.9457, lng: 78.1642, hi: ["हरिद्वार", "भारत"], en: ["Haridwar", "India"] },
  { lat: 26.9124, lng: 75.7873, hi: ["जयपुर", "भारत"], en: ["Jaipur", "India"] },
  { lat: 43.6532, lng: -79.3832, hi: ["टोरंटो", "कनाडा"], en: ["Toronto", "Canada"] },
  { lat: -33.8688, lng: 151.2093, hi: ["सिडनी", "ऑस्ट्रेलिया"], en: ["Sydney", "Australia"] },
];

interface Props {
  t: T;
  lang: Lang;
  /** Resolves true once saved; the form keeps its input otherwise. */
  onSubmit: (r: RegisterInput) => Promise<boolean>;
  /** Shown above the form, e.g. a sign-in prompt. */
  notice?: ReactNode;
}

export const RegisterTemple = ({ t, lang, onSubmit, notice }: Props) => {
  const [busy, setBusy] = useState(false);
  const blank = () => ({ name: "", deity: "", city: "", country: t("regCountryDefault"), mode: "kirtan" as VibeMode, timings: "", equip: "", equipTarget: "3500", significance: "", dos: "", donts: "" });
  const [f, setF] = useState(blank);
  const [preset, setPreset] = useState("");
  const [lat, setLat] = useState(26.4738);
  const [lng, setLng] = useState(80.3062);
  const [fly, setFly] = useState(0);
  const set = (k: keyof ReturnType<typeof blank>) => (e: { target: { value: string } }) => setF((s) => ({ ...s, [k]: e.target.value }));

  return (
    <section className="max-w-4xl mx-auto" aria-labelledby="ks-register-heading">
      <div className="bg-white/[0.06] rounded-2xl p-5 sm:p-7 shadow-sm border border-primary/25 space-y-5">
        <div className="space-y-1 border-b border-border/60 pb-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-full">
            <Landmark className="w-3.5 h-3.5" aria-hidden />
            <span>{t("regBadge")}</span>
          </span>
          <h2 id="ks-register-heading" className="text-xl sm:text-2xl font-bold text-foreground">
            {t("regTitle")}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">{t("regDesc")}</p>
        </div>
        {notice}

        <form
          className="space-y-4"
          onSubmit={async (e) => {
            e.preventDefault();
            const target = Number(f.equipTarget);
            if (busy || !f.name.trim() || !f.city.trim() || !Number.isFinite(lat) || !Number.isFinite(lng)) return;
            setBusy(true);
            const ok = await onSubmit({
              name: f.name.trim(),
              deity: f.deity.trim(),
              city: f.city.trim(),
              country: f.country.trim(),
              lat,
              lng,
              mode: f.mode,
              timings: f.timings.trim(),
              equip: f.equip.trim(),
              equipTarget: Number.isFinite(target) && target >= 0 ? Math.round(target) : 0,
              significance: f.significance.trim(),
              dos: f.dos,
              donts: f.donts,
            });
            setBusy(false);
            if (!ok) return;
            setF(blank());
            setPreset("");
          }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label={t("regNameLabel")}>
              <input required value={f.name} onChange={set("name")} placeholder={t("regNamePh")} className={inputCls} />
            </Field>
            <Field label={t("regDeityLabel")}>
              <input required value={f.deity} onChange={set("deity")} placeholder={t("regDeityPh")} className={inputCls} />
            </Field>
            <Field label={t("regCityPresetLabel")}>
              <select
                value={preset}
                onChange={(e) => {
                  setPreset(e.target.value);
                  const p = PRESETS[Number(e.target.value)];
                  if (!e.target.value || !p) return;
                  const [city, country] = lang === "hi" ? p.hi : p.en;
                  setF((s) => ({ ...s, city, country }));
                  setLat(p.lat);
                  setLng(p.lng);
                  setFly((x) => x + 1);
                }}
                className={inputCls}
              >
                <option value="">{t("regCityPresetNone")}</option>
                {PRESETS.map((p, i) => (
                  <option key={i} value={i}>
                    {p.hi.join(", ")} ({p.en[0]})
                  </option>
                ))}
              </select>
            </Field>
            <div className="grid grid-cols-2 gap-2">
              <Field label={t("regCityLabel")}>
                <input required value={f.city} onChange={set("city")} placeholder={t("regCityPh")} className={inputCls} />
              </Field>
              <Field label={t("regCountryLabel")}>
                <input required value={f.country} onChange={set("country")} className={inputCls} />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <LocationPicker
                t={t}
                title={t("pinReg")}
                lat={lat}
                lng={lng}
                height={270}
                flyKey={fly}
                onChange={(la, ln) => {
                  setLat(la);
                  setLng(ln);
                }}
              />
            </div>
            <Field label={t("regModeLabel")}>
              <select value={f.mode} onChange={set("mode")} className={inputCls}>
                <option value="kirtan">{t("regModeKirtan")}</option>
                <option value="meditation">{t("regModeMeditation")}</option>
                <option value="both">{t("regModeBoth")}</option>
              </select>
            </Field>
            <Field label={t("regTimingsLabel")}>
              <input required value={f.timings} onChange={set("timings")} placeholder={t("regTimingsPh")} className={inputCls} />
            </Field>
            <Field label={t("regEquipLabel")}>
              <input value={f.equip} onChange={set("equip")} placeholder={t("regEquipPh")} className={inputCls} />
            </Field>
            <Field label={t("regEquipTargetLabel")}>
              <input required type="number" min={0} max={500000} step={50} value={f.equipTarget} onChange={set("equipTarget")} className={inputCls} />
            </Field>
          </div>

          <Field label={t("regSigLabel")}>
            <textarea required rows={3} value={f.significance} onChange={set("significance")} placeholder={t("regSigPh")} className={inputCls} />
          </Field>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label={t("regDosLabel")} tone="text-emerald-300">
              <input value={f.dos} onChange={set("dos")} placeholder={t("regDosPh")} className={`${inputCls} border-emerald-400/30 bg-emerald-500/10`} />
            </Field>
            <Field label={t("regDontsLabel")} tone="text-rose-300">
              <input value={f.donts} onChange={set("donts")} placeholder={t("regDontsPh")} className={`${inputCls} border-rose-400/30 bg-rose-500/10`} />
            </Field>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button type="submit" disabled={busy} aria-busy={busy} className="px-6 py-2.5 rounded-xl bg-primary hover:bg-primary/90 disabled:opacity-60 disabled:cursor-wait text-primary-foreground font-semibold text-sm shadow-md transition flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" aria-hidden />
              <span>{t("regSubmitBtn")}</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
