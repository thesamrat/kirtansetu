import { useEffect, useState } from "react";
import { AlertTriangle, Flag, MessageSquareWarning, ShieldAlert, Trash2, X } from "lucide-react";
import { KsModal, DialogClose } from "./KsModal";
import { MIN_REPORTS_TO_DELETE } from "../lib";
import type { EventReport, ReportReason } from "../types";
import type { T } from "../strings";

/* ── Delete confirm ─────────────────────────────────────────── */

export const ConfirmDeleteDialog = ({ t, target, onCancel, onConfirm }: { t: T; target: { kind: "temple" | "event"; label: string } | null; onCancel: () => void; onConfirm: () => void }) => (
  <KsModal open={!!target} onOpenChange={(o) => !o && onCancel()} title={target?.kind === "temple" ? t("deleteTempleTitle") : t("deleteEventTitle")} className="max-w-md">
    <div className="p-5 space-y-4">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-rose-500/15 text-rose-300 flex items-center justify-center shrink-0">
          <Trash2 className="w-5 h-5" aria-hidden />
        </div>
        <div className="space-y-1">
          <h3 className="text-base font-bold text-foreground">{target?.kind === "temple" ? t("deleteTempleTitle") : t("deleteEventTitle")}</h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{t("deleteDesc", { label: target?.label ?? "" })}</p>
          <p className="text-[11px] text-muted-foreground">{t("deleteNote")}</p>
        </div>
      </div>
      <div className="flex items-center justify-end gap-2 pt-2 border-t border-border/60">
        <button type="button" onClick={onCancel} className="px-4 py-2 rounded-xl border border-border text-foreground/85 hover:bg-white/[0.04] text-xs sm:text-sm font-semibold transition">
          {t("cancelBtn")}
        </button>
        <button type="button" onClick={onConfirm} className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold shadow-sm transition">
          {t("deleteYes")}
        </button>
      </div>
    </div>
  </KsModal>
);

/* ── Shared reason picker ───────────────────────────────────── */

const REASONS: { id: ReportReason; key: "reasonEnded" | "reasonNotFound" | "reasonCancelled" }[] = [
  { id: "ended", key: "reasonEnded" },
  { id: "not_found", key: "reasonNotFound" },
  { id: "cancelled", key: "reasonCancelled" },
];

const reasonLabel = (t: T, r: ReportReason) => t(r === "not_found" ? "reasonNotFound" : r === "cancelled" ? "reasonCancelled" : "reasonEnded");

const ReasonPicker = ({ t, name, value, onChange }: { t: T; name: string; value: ReportReason; onChange: (r: ReportReason) => void }) => (
  <fieldset className="space-y-2">
    <legend className="text-xs font-bold text-foreground/85 mb-2">{t("reportReasonHeading")}</legend>
    {REASONS.map((r) => (
      <label key={r.id} className="flex items-center gap-2.5 p-3 rounded-xl bg-white/[0.06] border border-border hover:border-rose-400/30 cursor-pointer text-xs sm:text-sm text-foreground transition">
        <input type="radio" name={name} value={r.id} checked={value === r.id} onChange={() => onChange(r.id)} className="accent-rose-600 w-4 h-4 shrink-0" />
        <span>{t(r.key)}</span>
      </label>
    ))}
  </fieldset>
);

const Header = ({ t, title }: { t: T; title: string }) => (
  <div className="px-5 py-4 bg-rose-500/10 border-b border-rose-400/30 flex items-center justify-between gap-3">
    <div className="flex items-center gap-2 text-rose-300">
      <MessageSquareWarning className="w-5 h-5 text-rose-300 shrink-0" aria-hidden />
      <h3 className="text-base sm:text-lg font-bold">{title}</h3>
    </div>
    <DialogClose className="w-8 h-8 rounded-full hover:bg-rose-500/15 text-rose-300 flex items-center justify-center transition" aria-label={t("close")}>
      <X className="w-4 h-4" />
    </DialogClose>
  </div>
);

const noteCls = "w-full px-3.5 py-2.5 rounded-xl border border-border bg-white/[0.06] text-foreground text-sm focus:border-rose-400 outline-none";

/* ── Report an event or Dharmaguru visit (2 reports hide it) ── */

export const ReportEventDialog = ({
  t,
  item,
  onClose,
  onSubmit,
}: {
  t: T;
  item: { title: string; sub: string; reports: EventReport[] } | null;
  onClose: () => void;
  onSubmit: (reason: ReportReason, note: string) => void;
}) => {
  const [reason, setReason] = useState<ReportReason>("ended");
  const [note, setNote] = useState("");
  useEffect(() => {
    setReason("ended");
    setNote("");
  }, [item?.title]);

  const min = MIN_REPORTS_TO_DELETE;
  const count = item?.reports.length ?? 0;
  const prev = count > 0 ? item!.reports[count - 1] : null;

  return (
    <KsModal open={!!item} onOpenChange={(o) => !o && onClose()} title={t("reportModalTitle")} className="max-w-lg">
      <Header t={t} title={t("reportModalTitle")} />
      <form
        className="p-5 overflow-y-auto space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit(reason, note.trim());
        }}
      >
        <div className="bg-primary/10 border border-primary/25 rounded-xl p-3.5 space-y-0.5">
          <div className="text-sm font-bold text-foreground">{item?.title}</div>
          <div className="text-xs text-muted-foreground">{item?.sub}</div>
        </div>

        {prev ? (
          <div className="rounded-xl p-3.5 border bg-primary/10 border-primary/35 text-secondary text-xs space-y-1.5">
            <div className="font-bold text-secondary flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-primary shrink-0" aria-hidden />
              <span>{t("reportStatus1", { n: count, min })}</span>
            </div>
            <div>{t("reportStatus1Body", { min })}</div>
            <div className="bg-white/[0.08] rounded-lg px-2.5 py-1.5 border border-primary/25 text-[11px] text-foreground/85">
              <strong>
                {t("reportPrev")} ({prev.date}):
              </strong>{" "}
              {reasonLabel(t, prev.reason)}
              {prev.note ? ` — “${prev.note}”` : ""}
            </div>
          </div>
        ) : (
          <div className="rounded-xl p-3.5 border bg-white/[0.04] border-border text-foreground/85 text-xs space-y-1">
            <div className="font-bold text-foreground flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-primary shrink-0" aria-hidden />
              <span>{t("reportStatus0", { min })}</span>
            </div>
            <div>{t("reportStatus0Body", { min })}</div>
          </div>
        )}

        <ReasonPicker t={t} name="ks-report-reason" value={reason} onChange={setReason} />

        <label className="block">
          <span className="block text-xs font-semibold text-muted-foreground mb-1">{t("reportNoteLabel")}</span>
          <input type="text" value={note} onChange={(e) => setNote(e.target.value)} placeholder={t("notePh")} maxLength={200} className={noteCls} />
        </label>

        <div className="flex items-center justify-end gap-2 pt-2 border-t border-border/60">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl border border-border bg-white/[0.06] hover:bg-white/[0.04] text-foreground/85 text-sm font-semibold transition">
            {t("cancelBtn")}
          </button>
          <button type="submit" className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold shadow-sm transition flex items-center gap-1.5">
            {prev ? <Trash2 className="w-4 h-4" aria-hidden /> : <Flag className="w-4 h-4" aria-hidden />}
            <span>{prev ? t("reportSubmit2", { min }) : t("reportSubmit1", { min })}</span>
          </button>
        </div>
      </form>
    </KsModal>
  );
};
