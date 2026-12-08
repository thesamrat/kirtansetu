import { useEffect, useState } from "react";
import { BookOpen, CheckCircle, Clock, Edit3, HeartHandshake, History, IndianRupee, MapPin, Music, Navigation, Pencil, Save, Trash2, X, XCircle } from "lucide-react";
import { toast } from "sonner";
import { KsModal, DialogClose } from "./KsModal";
import { LocationPicker } from "./LocationPicker";
import { Field } from "./ui";
import { MODE_META, SEVA_PRESETS, TEMPLE_IMAGES, gmapsUrl, inr, modeLabel, pct, splitList, splitSeva, tf } from "../lib";
import type { Lang, Temple, VibeMode } from "../types";
import type { T } from "../strings";

export interface TempleEdit {
  name: string;
  mode: VibeMode;
  timings: string;
  schedule: string;
  dos: string[];
  donts: string[];
  lat: number;
  lng: number;
  role: string;
  updaterName: string;
}

interface Props {
  t: T;
  lang: Lang;
  temple: Temple | null;
  onClose: () => void;
  onRequestDelete: (id: string) => void;
  /** Both resolve true once saved, so the editor only closes on success. */
  onSaveEdit: (id: string, edit: TempleEdit) => Promise<boolean>;
  onSaveNeed: (id: string, desc: string, target: number) => Promise<boolean>;
  /** Returns false (and explains why) when the viewer can't write. */
  guard: () => boolean;
  canDelete: boolean;
  /** Records a demo seva and returns the receipt id. */
  onDonate: (id: string, amount: number, donor: string) => string;
}

/** Date the seed directory was last checked, per the prototype. */
const SEED_DATA_DATE = "26 Nov 2026";

const inputCls = "w-full px-3 py-2 rounded-xl border border-border bg-white/[0.06] text-foreground text-xs sm:text-sm focus:border-primary outline-none";

export const TempleDetailModal = ({ t, lang, temple, onClose, onRequestDelete, onSaveEdit, onSaveNeed, guard, canDelete, onDonate }: Props) => {
  const [editing, setEditing] = useState(false);
  const [needOpen, setNeedOpen] = useState(false);
  const [amountText, setAmountText] = useState("20");
  const [donor, setDonor] = useState("");
  const [receipt, setReceipt] = useState<{ id: string; amount: number; share: number; name: string } | null>(null);

  // Reset transient UI whenever a different temple is opened.
  useEffect(() => {
    setEditing(false);
    setNeedOpen(false);
    setAmountText("20");
    setDonor("");
    setReceipt(null);
  }, [temple?.id]);

  if (!temple) return null;

  const meta = MODE_META[temple.mode];
  const name = tf(temple, "name", lang);
  const dos = lang === "hi" ? temple.dosHi : temple.dosEn?.length ? temple.dosEn : temple.dosHi;
  const donts = lang === "hi" ? temple.dontsHi : temple.dontsEn?.length ? temple.dontsEn : temple.dontsHi;
  const progress = pct(temple);
  const amount = Number(amountText);
  const split = splitSeva(amount);

  const donate = () => {
    if (!Number.isFinite(amount) || amount < 5 || amount > 5000) {
      toast.error(t("amountInvalid"));
      return;
    }
    const donorName = donor.trim() || t("anonDonor");
    const rounded = Math.round(amount);
    const id = onDonate(temple.id, rounded, donorName);
    setReceipt({ id, amount: rounded, share: splitSeva(rounded).temple, name: donorName });
    toast.success(t("donationToast", { amt: rounded }));
  };

  return (
    <KsModal open onOpenChange={(o) => !o && onClose()} title={name} className="max-w-3xl rounded-3xl">
      <div className="relative h-44 sm:h-52 shrink-0">
        <img src={TEMPLE_IMAGES[temple.image]} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-900/35 to-transparent" />
        <DialogClose className="absolute top-3 right-3 w-9 h-9 rounded-full bg-stone-950/60 hover:bg-stone-950 text-white flex items-center justify-center transition" aria-label={t("close")}>
          <X className="w-5 h-5" />
        </DialogClose>
        <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-end justify-between gap-2">
          <div className="min-w-0">
            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold mb-1.5 ${meta.badgeClass}`}>{modeLabel(temple.mode, lang)}</span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">{name}</h2>
            <p className="text-xs sm:text-sm text-amber-100 flex items-center gap-1 mt-0.5">
              <MapPin className="w-3.5 h-3.5" aria-hidden />
              {tf(temple, "city", lang)}, {tf(temple, "country", lang)}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a href={gmapsUrl(temple.lat, temple.lng)} target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-xl bg-white/[0.06] hover:bg-primary/10 text-foreground text-xs font-bold shadow flex items-center gap-1.5 transition">
              <Navigation className="w-3.5 h-3.5 text-primary" aria-hidden />
              <span>{t("openGMaps")}</span>
            </a>
            {canDelete && (
              <button type="button" onClick={() => onRequestDelete(temple.id)} className="px-3 py-2 rounded-xl bg-rose-600/90 hover:bg-rose-700 text-white text-xs font-bold shadow flex items-center gap-1 transition">
                <Trash2 className="w-3.5 h-3.5" aria-hidden />
                <span>{t("deleteBtn")}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1">
        <div className="flex flex-wrap items-center justify-between gap-2 bg-white/[0.06] rounded-xl px-3.5 py-2.5 border border-primary/25">
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
            <History className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden />
            <span className="font-semibold text-foreground/85">{t("updatedOnLabel")}</span>
            <span className="font-bold text-foreground">{temple.updatedAt ?? SEED_DATA_DATE}</span>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-primary/15 text-secondary font-medium">{temple.updatedBy || t("communityVerified")}</span>
          </div>
          <button
            type="button"
            aria-expanded={editing}
            onClick={() => (editing ? setEditing(false) : guard() && setEditing(true))}
            className="px-3 py-1.5 rounded-lg bg-primary/10 hover:bg-primary/15 border border-primary/40 text-primary text-xs font-bold transition flex items-center gap-1.5"
          >
            <Pencil className="w-3.5 h-3.5" aria-hidden />
            <span>{t("editTempleBtn")}</span>
          </button>
        </div>

        {editing && (
          <EditTempleForm
            t={t}
            lang={lang}
            temple={temple}
            onCancel={() => setEditing(false)}
            onSave={async (edit) => {
              if (await onSaveEdit(temple.id, edit)) setEditing(false);
            }}
          />
        )}

        <div className={`rounded-xl p-4 border ${meta.bannerClass}`} role="note">
          <div className="font-bold text-sm mb-1">{lang === "hi" ? meta.bannerTitleHi : meta.bannerTitleEn}</div>
          <div className="text-xs leading-relaxed opacity-90">{lang === "hi" ? meta.bannerBodyHi : meta.bannerBodyEn}</div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-emerald-500/10 border border-emerald-400/30 rounded-xl p-3.5">
            <h3 className="text-xs font-bold text-emerald-300 uppercase tracking-wide flex items-center gap-1.5 mb-2">
              <CheckCircle className="w-4 h-4 text-emerald-300" aria-hidden />
              <span>{t("dosHeading")}</span>
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-emerald-300">
              {dos.map((d, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="text-emerald-300 font-bold" aria-hidden>•</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-rose-500/10 border border-rose-400/30 rounded-xl p-3.5">
            <h3 className="text-xs font-bold text-rose-300 uppercase tracking-wide flex items-center gap-1.5 mb-2">
              <XCircle className="w-4 h-4 text-rose-300" aria-hidden />
              <span>{t("dontsHeading")}</span>
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-rose-300">
              {donts.map((d, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="text-rose-300 font-bold" aria-hidden>•</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-white/[0.06] rounded-xl p-4 border border-primary/25 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm sm:text-base font-bold text-foreground flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-primary" aria-hidden />
              <span>{t("sigHeading")}</span>
            </h3>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-primary/15 text-secondary">{tf(temple, "deity", lang)}</span>
          </div>
          <p className="text-xs sm:text-sm text-foreground/85 leading-relaxed">{tf(temple, "significance", lang)}</p>
          <div className="pt-2 border-t border-border/60 flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-4 text-xs text-muted-foreground">
            <span className="flex items-start gap-1.5">
              <Clock className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" aria-hidden />
              <span>
                <strong>{t("timingsLabel")}</strong> {temple.timings}
              </span>
            </span>
            <span className="flex items-start gap-1.5">
              <Music className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" aria-hidden />
              <span>
                <strong>{t("kirtanSchedLabel")}</strong> {tf(temple, "schedule", lang)}
              </span>
            </span>
          </div>
        </div>

        {/* Micro-seva (demo: no money moves) */}
        <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-4 sm:p-5 border border-primary/25 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-primary flex items-center gap-1.5">
                <HeartHandshake className="w-4 h-4 text-primary" aria-hidden />
                <span>{t("sevaHeading")}</span>
              </h3>
              <p className="text-xs text-secondary mt-0.5">{tf(temple, "equipNeed", lang)}</p>
            </div>
            <div className="sm:text-right shrink-0 space-y-1">
              <span className="text-sm font-extrabold text-primary block">
                {temple.equipTarget > 0 ? `${inr(temple.equipRaised)} / ${inr(temple.equipTarget)} (${progress}%)` : `${inr(temple.equipRaised)} ${t("noTarget")}`}
              </span>
              <button type="button" aria-expanded={needOpen} onClick={() => (needOpen ? setNeedOpen(false) : guard() && setNeedOpen(true))} className="text-[11px] font-semibold text-primary hover:text-primary underline">
                {t("editNeedBtn")}
              </button>
            </div>
          </div>

          {needOpen && (
            <EditNeedBox
              t={t}
              initialDesc={tf(temple, "equipNeed", lang)}
              initialTarget={temple.equipTarget}
              onCancel={() => setNeedOpen(false)}
              onSave={async (desc, target) => {
                if (await onSaveNeed(temple.id, desc, target)) setNeedOpen(false);
              }}
            />
          )}

          <div className="w-full h-2.5 bg-primary/20 rounded-full overflow-hidden" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
            <div className="h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>

          <div className="space-y-2.5">
            <div className="flex flex-wrap gap-2" role="group" aria-label={t("sevaHeading")}>
              {SEVA_PRESETS.map((a) => {
                const active = amount === a;
                return (
                  <button
                    key={a}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setAmountText(String(a))}
                    className={`px-3.5 py-1.5 rounded-xl font-bold text-sm transition ${
                      active ? "border-2 border-primary bg-primary text-primary-foreground shadow-sm" : "border border-primary/40 bg-white/[0.06] text-primary hover:bg-primary/15"
                    }`}
                  >
                    ₹{a}
                  </button>
                );
              })}
              <input
                type="number"
                min={5}
                max={5000}
                inputMode="numeric"
                value={amountText}
                onChange={(e) => setAmountText(e.target.value)}
                aria-label={t("customAmount")}
                className="w-24 px-3 py-1.5 rounded-xl border border-primary/40 bg-white/[0.06] text-sm font-bold text-foreground focus:border-primary outline-none"
              />
            </div>
            <div className="text-xs font-medium text-foreground/85 bg-white/[0.08] rounded-lg px-3 py-2 border border-primary/25">
              {t("splitPreview")} <strong className="text-primary">₹{split.temple} (80%) {t("splitTemple")}</strong> + <strong className="text-teal-300">₹{split.app} (20%) {t("splitApp")}</strong>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={donor}
                onChange={(e) => setDonor(e.target.value)}
                placeholder={t("donorPh")}
                aria-label={t("donorPh")}
                maxLength={60}
                className="flex-1 px-3.5 py-2 rounded-xl border border-primary/25 bg-white/[0.06] text-foreground text-sm outline-none focus:border-primary"
              />
              <button type="button" onClick={donate} className="px-5 py-2 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-sm shadow transition flex items-center justify-center gap-1.5">
                <IndianRupee className="w-4 h-4" aria-hidden />
                <span>{t("donateBtn")}</span>
              </button>
            </div>
          </div>

          {receipt && (
            <div role="status" className="bg-emerald-500/10 border border-emerald-400/30 rounded-xl p-3.5 text-xs sm:text-sm text-emerald-300 space-y-1">
              <div className="font-bold text-emerald-300">{t("receiptTitle", { amt: receipt.amount, id: receipt.id })}</div>
              <div>{t("receiptBody", { name: receipt.name, share: receipt.share, temple: name })}</div>
            </div>
          )}
        </div>
      </div>
    </KsModal>
  );
};

const EditNeedBox = ({ t, initialDesc, initialTarget, onCancel, onSave }: { t: T; initialDesc: string; initialTarget: number; onCancel: () => void; onSave: (desc: string, target: number) => void }) => {
  const [desc, setDesc] = useState(initialDesc);
  const [target, setTarget] = useState(String(initialTarget));
  return (
    <div className="bg-white/[0.08] rounded-xl p-3 border border-primary/25 space-y-2">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder={t("needDescPh")} aria-label={t("needDescPh")} className="sm:col-span-2 px-3 py-1.5 rounded-lg border border-border bg-white/[0.06] text-foreground text-xs outline-none focus:border-primary" />
        <input type="number" min={0} max={500000} step={50} value={target} onChange={(e) => setTarget(e.target.value)} placeholder={t("needAmountPh")} aria-label={t("needAmountPh")} className="px-3 py-1.5 rounded-lg border border-border bg-white/[0.06] text-foreground text-xs font-bold outline-none focus:border-primary" />
      </div>
      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="px-3 py-1 rounded-lg border border-border text-xs text-muted-foreground hover:bg-white/[0.04]">
          {t("cancelBtn")}
        </button>
        <button
          type="button"
          onClick={() => {
            const amt = Number(target);
            if (!Number.isFinite(amt) || amt < 0 || amt > 500000) {
              toast.error(t("needInvalid"));
              return;
            }
            onSave(desc.trim(), Math.round(amt));
          }}
          className="px-3 py-1 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold"
        >
          {t("saveNeedBtn")}
        </button>
      </div>
    </div>
  );
};

const EditTempleForm = ({ t, lang, temple, onCancel, onSave }: { t: T; lang: Lang; temple: Temple; onCancel: () => void; onSave: (e: TempleEdit) => void }) => {
  const [name, setName] = useState(tf(temple, "name", lang));
  const [mode, setMode] = useState<VibeMode>(temple.mode);
  const [timings, setTimings] = useState(temple.timings);
  const [schedule, setSchedule] = useState(tf(temple, "schedule", lang));
  const [dos, setDos] = useState((lang === "hi" ? temple.dosHi : temple.dosEn?.length ? temple.dosEn : temple.dosHi).join(", "));
  const [donts, setDonts] = useState((lang === "hi" ? temple.dontsHi : temple.dontsEn?.length ? temple.dontsEn : temple.dontsHi).join(", "));
  const [role, setRole] = useState("visitor");
  const [updater, setUpdater] = useState("");
  const [lat, setLat] = useState(temple.lat);
  const [lng, setLng] = useState(temple.lng);

  const roleLabel = (r: string) => t(r === "mandali" ? "editRoleMandali" : r === "organizer" ? "editRoleOrganizer" : "editRoleVisitor");

  return (
    <form
      className="bg-white/[0.06] rounded-2xl p-4 border-2 border-primary/40 shadow-sm space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        if (!name.trim() || !timings.trim()) return;
        onSave({ name: name.trim(), mode, timings: timings.trim(), schedule: schedule.trim(), dos: splitList(dos), donts: splitList(donts), lat, lng, role: roleLabel(role), updaterName: updater.trim() });
      }}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-primary flex items-center gap-1.5">
          <Edit3 className="w-4 h-4 text-primary" aria-hidden />
          <span>{t("editFormTitle")}</span>
        </h3>
        <button type="button" onClick={onCancel} className="text-xs font-semibold text-muted-foreground hover:text-foreground">
          {t("cancelBtn")}
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Field label={t("regNameLabel")}>
          <input required value={name} onChange={(e) => setName(e.target.value)} className={inputCls} />
        </Field>
        <Field label={t("regModeLabel")}>
          <select value={mode} onChange={(e) => setMode(e.target.value as VibeMode)} className={`${inputCls} font-semibold`}>
            <option value="kirtan">{t("editModeKirtan")}</option>
            <option value="meditation">{t("editModeMeditation")}</option>
            <option value="both">{t("editModeBoth")}</option>
          </select>
        </Field>
        <Field label={t("regTimingsLabel")}>
          <input required value={timings} onChange={(e) => setTimings(e.target.value)} className={inputCls} />
        </Field>
        <Field label={t("kirtanSchedLabel")}>
          <input required value={schedule} onChange={(e) => setSchedule(e.target.value)} className={inputCls} />
        </Field>
        <Field label={t("regDosLabel")} tone="text-emerald-300">
          <input value={dos} onChange={(e) => setDos(e.target.value)} className={`${inputCls} border-emerald-400/30 bg-emerald-500/10`} />
        </Field>
        <Field label={t("regDontsLabel")} tone="text-rose-300">
          <input value={donts} onChange={(e) => setDonts(e.target.value)} className={`${inputCls} border-rose-400/30 bg-rose-500/10`} />
        </Field>
        <Field label={t("editRoleLabel")}>
          <select value={role} onChange={(e) => setRole(e.target.value)} className={inputCls}>
            <option value="visitor">{t("editRoleVisitor")}</option>
            <option value="mandali">{t("editRoleMandali")}</option>
            <option value="organizer">{t("editRoleOrganizer")}</option>
          </select>
        </Field>
        <Field label={t("editUpdaterLabel")}>
          <input value={updater} onChange={(e) => setUpdater(e.target.value)} placeholder={t("editUpdaterPh")} maxLength={60} className={inputCls} />
        </Field>
      </div>
      <LocationPicker
        t={t}
        title={t("pinEdit")}
        lat={lat}
        lng={lng}
        height={210}
        onChange={(la, ln) => {
          setLat(la);
          setLng(ln);
        }}
      />
      <div className="flex justify-end gap-2 pt-1">
        <button type="submit" className="px-4 py-2 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs sm:text-sm font-bold shadow-sm transition flex items-center gap-1.5">
          <Save className="w-3.5 h-3.5" aria-hidden />
          <span>{t("editSaveBtn")}</span>
        </button>
      </div>
    </form>
  );
};

