import type { ReactNode } from "react";
import { Archive } from "lucide-react";
import type { T } from "../strings";
import type { Lang, RemovedEntry } from "../types";
import { tf } from "../lib";

export const inputCls =
  "w-full px-3 py-2 rounded-xl border border-border bg-white/[0.06] text-foreground placeholder:text-muted-foreground/80 text-sm focus:border-primary outline-none";

export const Field = ({ label, tone = "text-foreground/85", className, children }: { label: string; tone?: string; className?: string; children: ReactNode }) => (
  <label className={`block ${className ?? ""}`}>
    <span className={`block text-xs font-semibold mb-1 ${tone}`}>{label}</span>
    {children}
  </label>
);

export const EmptyState = ({ children }: { children: ReactNode }) => (
  <div className="col-span-full bg-white/[0.06] rounded-2xl p-8 text-center border border-primary/25 text-muted-foreground text-sm">{children}</div>
);

/** Entries removed by devotee feedback, with a one-click restore. */
export const RemovedLog = ({ t, lang, title, items, onRestore }: { t: T; lang: Lang; title: string; items: RemovedEntry[]; onRestore: (id: string) => void }) => {
  if (items.length === 0) return null;
  return (
    <div className="bg-white/[0.08] rounded-2xl p-4 sm:p-5 border border-border space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-bold text-foreground/85 flex items-center gap-1.5">
          <Archive className="w-4 h-4 text-muted-foreground" aria-hidden />
          <span>{title}</span>
        </h3>
        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-white/[0.07] text-muted-foreground">{items.length}</span>
      </div>
      <ul className="space-y-2">
        {items.map((row) => {
          const label = row.entryType === "guru" ? `${tf(row.entry, "guru", lang)} — ${tf(row.entry, "visitTitle", lang)}` : tf(row.entry, "title", lang);
          const reason = lang === "hi" ? row.reasonHi || row.reasonEn : row.reasonEn || row.reasonHi;
          return (
            <li key={row.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl bg-white/[0.04] border border-border text-xs">
              <div className="min-w-0">
                <div className="font-bold text-foreground truncate">{label}</div>
                <div className="text-muted-foreground">
                  {reason} • <span className="text-muted-foreground/80">{row.removedAt}</span>
                </div>
                {row.note && <div className="text-[11px] text-muted-foreground mt-0.5">“{row.note}”</div>}
              </div>
              <button type="button" onClick={() => onRestore(row.id)} className="shrink-0 px-3 py-1.5 rounded-lg border border-primary/40 bg-white/[0.06] hover:bg-primary/10 text-primary font-semibold transition">
                {t("restore")}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
