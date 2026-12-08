import { useMemo, useState } from "react";
import { Eye } from "lucide-react";
import kirtanImg from "@/assets/kirtansetu/kirtan-instruments.webp";
import { inr, pct, tf, TEMPLE_SHARE } from "../lib";
import type { Lang, SevaTransaction, Temple } from "../types";
import type { T } from "../strings";

interface Props {
  t: T;
  lang: Lang;
  ledger: SevaTransaction[];
  temples: Temple[];
}

/* Validated with the dataviz validator on the dark surface: saffron vs teal, CVD ΔE 15.8, normal-vision ΔE 27.7. */
const TEMPLE_COLOR = "#F0701A";
const APP_COLOR = "#1FB5A5";

export const PublicLedger = ({ t, lang, ledger, temples }: Props) => {
  const [templeFilter, setTempleFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState<"all" | "in" | "out">("all");

  // Public totals count verified payments only; demo seva is listed but never summed.
  const inflows = ledger.filter((x) => x.type === "in" && !x.demo);
  const totalIn = inflows.reduce((s, x) => s + x.amount, 0);
  const templeFund = Math.round(totalIn * TEMPLE_SHARE);
  const appFund = totalIn - templeFund;

  const rows = useMemo(
    () => ledger.filter((tx) => (templeFilter === "all" || tx.templeId === templeFilter) && (typeFilter === "all" || tx.type === typeFilter)),
    [ledger, templeFilter, typeFilter],
  );
  const goals = useMemo(() => [...temples].filter((tp) => tp.equipTarget > 0).sort((a, b) => pct(b) - pct(a) || b.equipRaised - a.equipRaised), [temples]);

  return (
    <section className="space-y-5" aria-labelledby="ks-ledger-heading">
      <div className="bg-white/[0.06] rounded-2xl p-5 sm:p-6 shadow-sm border border-primary/25 flex flex-col md:flex-row gap-5 items-center">
        <img src={kirtanImg} alt="" className="w-full md:w-56 h-36 object-cover rounded-xl border border-primary/25 shrink-0" />
        <div className="space-y-2 flex-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-bold">
            <Eye className="w-3.5 h-3.5" aria-hidden />
            <span>{t("ledgerBadge")}</span>
          </div>
          <h2 id="ks-ledger-heading" className="text-xl sm:text-2xl font-bold text-foreground">
            {t("ledgerTitle")}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{t("ledgerDesc")}</p>
          <p className="text-[11px] text-secondary bg-primary/10 border border-primary/25 rounded-lg px-3 py-1.5 inline-block">{t("ledgerDemoNote")}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <Kpi label={t("kpiTotal")} value={inr(totalIn)} sub={t("kpiVerified")} subCls="text-emerald-300" />
        <Kpi label={t("kpiTempleFund")} value={inr(templeFund)} sub={t("kpiInstruments")} border="border-primary/25" labelCls="text-primary" swatch={TEMPLE_COLOR} />
        <Kpi label={t("kpiAppFund")} value={inr(appFund)} sub={t("kpiHosting")} border="border-teal-400/30" labelCls="text-teal-300" swatch={APP_COLOR} />
        <Kpi label={t("kpiDonors")} value={String(inflows.length)} sub={t("kpiMicro")} subCls="text-secondary" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Fund split: a 100% bar with direct labels; identity never relies on colour alone. */}
        <div className="bg-white/[0.06] rounded-2xl p-4 sm:p-5 border border-primary/25 shadow-sm">
          <h3 className="text-sm font-bold text-foreground mb-4">{t("chartSplitTitle")}</h3>
          {totalIn > 0 ? (
            <>
              <div className="flex h-10 w-full gap-[2px]" role="img" aria-label={`${t("chartTempleShare")} ${inr(templeFund)}, ${t("chartAppShare")} ${inr(appFund)}`}>
                <div className="rounded-l-md" style={{ width: `${(templeFund / totalIn) * 100}%`, background: TEMPLE_COLOR }} title={`${t("chartTempleShare")}: ${inr(templeFund)}`} />
                <div className="rounded-r-md" style={{ width: `${(appFund / totalIn) * 100}%`, background: APP_COLOR }} title={`${t("chartAppShare")}: ${inr(appFund)}`} />
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
                <LegendRow color={TEMPLE_COLOR} label={t("chartTempleShare")} value={inr(templeFund)} />
                <LegendRow color={APP_COLOR} label={t("chartAppShare")} value={inr(appFund)} />
              </dl>
            </>
          ) : (
            <div className="space-y-3">
              <div className="h-10 w-full rounded-md bg-white/10" aria-hidden />
              <p className="text-xs text-muted-foreground">{t("chartNone")}</p>
            </div>
          )}
        </div>

        {/* Raised vs goal per temple: one bar each, goal is the track. */}
        <div className="bg-white/[0.06] rounded-2xl p-4 sm:p-5 border border-primary/25 shadow-sm">
          <h3 className="text-sm font-bold text-foreground mb-3">{t("chartTempleTitle")}</h3>
          <ul className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
            {goals.map((tp) => {
              const p = pct(tp);
              return (
                <li key={tp.id} className="text-xs" title={`${tf(tp, "name", lang)}: ${inr(tp.equipRaised)} / ${inr(tp.equipTarget)}`}>
                  <div className="flex justify-between gap-2 text-foreground/85">
                    <span className="truncate">{tf(tp, "name", lang)}</span>
                    <span className="shrink-0 tabular-nums text-muted-foreground">
                      {inr(tp.equipRaised)} / {inr(tp.equipTarget)}
                    </span>
                  </div>
                  <div className="mt-1 h-2 rounded bg-white/10 overflow-hidden" role="progressbar" aria-valuenow={p} aria-valuemin={0} aria-valuemax={100} aria-label={tf(tp, "name", lang)}>
                    <div className="h-full rounded bg-primary" style={{ width: `${p}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="bg-white/[0.06] rounded-2xl p-4 sm:p-5 border border-primary/25 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="text-base font-bold text-foreground">{t("ledgerTableTitle")}</h3>
          <div className="flex flex-wrap gap-2">
            <select
              aria-label={t("thTemple")}
              value={templeFilter}
              onChange={(e) => setTempleFilter(e.target.value)}
              className="max-w-full px-3 py-1.5 rounded-xl border border-border text-xs sm:text-sm bg-white/[0.04] text-foreground outline-none focus:border-primary"
            >
              <option value="all">{t("allTemples")}</option>
              {temples.map((tp) => (
                <option key={tp.id} value={tp.id}>
                  {tf(tp, "name", lang)}
                </option>
              ))}
            </select>
            <select
              aria-label={t("thPurpose")}
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as "all" | "in" | "out")}
              className="px-3 py-1.5 rounded-xl border border-border text-xs sm:text-sm bg-white/[0.04] text-foreground outline-none focus:border-primary"
            >
              <option value="all">{t("typeAll")}</option>
              <option value="in">{t("typeIn")}</option>
              <option value="out">{t("typeOut")}</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-border text-muted-foreground bg-white/[0.04]">
                <th className="py-2.5 px-3 font-semibold">{t("thDate")}</th>
                <th className="py-2.5 px-3 font-semibold">{t("thDonor")}</th>
                <th className="py-2.5 px-3 font-semibold">{t("thTemple")}</th>
                <th className="py-2.5 px-3 font-semibold">{t("thPurpose")}</th>
                <th className="py-2.5 px-3 font-semibold text-right">{t("thAmount")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 px-4 text-center text-muted-foreground text-xs sm:text-sm">
                    {t("ledgerEmpty")}
                  </td>
                </tr>
              ) : (
                rows.map((tx) => {
                  const tp = temples.find((x) => x.id === tx.templeId);
                  const out = tx.type === "out";
                  return (
                    <tr key={tx.id} className="hover:bg-primary/10">
                      <td className="py-2.5 px-3 text-muted-foreground whitespace-nowrap">{tx.date}</td>
                      <td className="py-2.5 px-3 font-semibold text-foreground">
                        {tx.actor}
                        {tx.demo && <span className="ml-1.5 inline-block px-1.5 py-0.5 rounded-md bg-white/[0.07] text-muted-foreground text-[10px] font-semibold whitespace-nowrap">{t("demoTag")}</span>}
                      </td>
                      <td className="py-2.5 px-3 text-foreground/85">{tp ? tf(tp, "name", lang) : tx.templeId}</td>
                      <td className="py-2.5 px-3 text-muted-foreground">{lang === "hi" ? tx.purposeHi : tx.purposeEn}</td>
                      <td className={`py-2.5 px-3 text-right whitespace-nowrap font-bold tabular-nums ${out ? "text-rose-300" : "text-emerald-300"}`}>
                        {out ? "−" : "+"}
                        {inr(tx.amount)}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

const Kpi = ({ label, value, sub, border = "border-primary/25", labelCls = "text-muted-foreground", subCls = "text-muted-foreground", swatch }: { label: string; value: string; sub: string; border?: string; labelCls?: string; subCls?: string; swatch?: string }) => (
  <div className={`bg-white/[0.06] rounded-2xl p-4 border shadow-sm ${border}`}>
    <div className={`text-xs font-semibold flex items-center gap-1.5 ${labelCls}`}>
      {swatch && <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: swatch }} aria-hidden />}
      {label}
    </div>
    <div className="text-2xl font-extrabold text-foreground mt-1 tabular-nums">{value}</div>
    <div className={`text-[11px] font-medium mt-0.5 ${subCls}`}>{sub}</div>
  </div>
);

const LegendRow = ({ color, label, value }: { color: string; label: string; value: string }) => (
  <div className="flex items-start gap-2">
    <span className="mt-1 w-3 h-3 rounded-sm shrink-0" style={{ background: color }} aria-hidden />
    <div>
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-bold text-foreground tabular-nums">{value}</dd>
    </div>
  </div>
);
