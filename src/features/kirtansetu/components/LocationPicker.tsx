import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Crosshair, MapPin } from "lucide-react";
import { TILE_URL, disposeMap, isValidLatLng, parseCoordsFromText } from "../lib";
import type { T } from "../strings";

interface Props {
  t: T;
  title: string;
  lat: number;
  lng: number;
  onChange: (lat: number, lng: number) => void;
  height?: number;
  /** Bump to recenter the map on lat/lng with this zoom (e.g. after a city preset). */
  flyKey?: number;
  flyZoom?: number;
}

const pinIcon = L.divIcon({
  className: "",
  html: `<div class="ks-marker" style="background:#C2591A;width:36px;height:36px;font-size:16px;cursor:grab;border-width:3px;">📍</div>`,
  iconSize: [36, 36],
  iconAnchor: [18, 18],
});

const fmt = (n: number) => n.toFixed(5);

/** Click, drag, GPS or paste a Google Maps link to set coordinates. */
export const LocationPicker = ({ t, title, lat, lng, onChange, height = 230, flyKey, flyZoom = 13 }: Props) => {
  const elRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const tRef = useRef(t);
  tRef.current = t;
  const [status, setStatus] = useState<{ msg: string; ok: boolean } | null>(null);
  const [paste, setPaste] = useState("");
  const [latText, setLatText] = useState(fmt(lat));
  const [lngText, setLngText] = useState(fmt(lng));

  const set = (la: number, ln: number, zoom?: number) => {
    if (!isValidLatLng(la, ln)) return;
    const rla = Number(fmt(la));
    const rln = Number(fmt(ln));
    onChangeRef.current(rla, rln);
    markerRef.current?.setLatLng([rla, rln]);
    if (mapRef.current) {
      if (typeof zoom === "number") mapRef.current.setView([rla, rln], zoom, { animate: true });
      else mapRef.current.panTo([rla, rln], { animate: true });
    }
  };

  useEffect(() => {
    if (!elRef.current) return;
    const map = L.map(elRef.current, { scrollWheelZoom: true }).setView([lat, lng], 13);
    L.tileLayer(TILE_URL, { attribution: "Tiles &copy; Esri", maxZoom: 18 }).addTo(map);
    const marker = L.marker([lat, lng], { icon: pinIcon, draggable: true }).addTo(map);
    marker.on("dragend", () => {
      const p = marker.getLatLng();
      set(p.lat, p.lng);
      setStatus({ msg: tRef.current("pinUpdated") + `${fmt(p.lat)}, ${fmt(p.lng)}`, ok: true });
    });
    map.on("click", (ev: L.LeafletMouseEvent) => {
      set(ev.latlng.lat, ev.latlng.lng);
      setStatus({ msg: tRef.current("pinPinned") + `${fmt(ev.latlng.lat)}, ${fmt(ev.latlng.lng)}`, ok: true });
    });
    mapRef.current = map;
    markerRef.current = marker;
    const timer = setTimeout(() => map.invalidateSize(), 150);
    return () => {
      clearTimeout(timer);
      disposeMap(map);
      mapRef.current = null;
      markerRef.current = null;
    };
    // The map is created once; later coordinate changes go through `set`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the text fields and marker in step with coordinates set from outside.
  useEffect(() => {
    setLatText(fmt(lat));
    setLngText(fmt(lng));
    markerRef.current?.setLatLng([lat, lng]);
  }, [lat, lng]);

  useEffect(() => {
    if (flyKey === undefined) return;
    mapRef.current?.setView([lat, lng], flyZoom, { animate: true });
    // Only fly when the caller asks for it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flyKey]);

  const fromPaste = () => {
    const c = parseCoordsFromText(paste.trim());
    if (!c) return setStatus({ msg: t("pinNoCoords"), ok: false });
    set(c[0], c[1], 15);
    setStatus({ msg: t("pinFromLink") + `${fmt(c[0])}, ${fmt(c[1])}`, ok: true });
  };

  const fromGps = () => {
    if (!navigator.geolocation) return setStatus({ msg: t("gpsUnavailable"), ok: false });
    setStatus({ msg: t("gpsFetching"), ok: false });
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude, accuracy } = pos.coords;
        set(latitude, longitude, 16);
        setStatus({ msg: t("gpsPinned") + `${fmt(latitude)}, ${fmt(longitude)} (±${Math.round(accuracy || 0)}m)`, ok: true });
      },
      () => setStatus({ msg: t("gpsDenied"), ok: false }),
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 },
    );
  };

  const commitText = () => {
    const la = Number(latText);
    const ln = Number(lngText);
    if (isValidLatLng(la, ln)) set(la, ln);
  };

  return (
    <div className="bg-primary/10 border border-primary/25 rounded-2xl p-3.5 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-xs sm:text-sm font-bold text-foreground flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-primary" />
            <span>{title}</span>
          </div>
          <p className="text-[11px] text-muted-foreground">{t("pinPickerHint")}</p>
        </div>
        <button type="button" onClick={fromGps} className="px-3 py-1.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold shadow-sm transition flex items-center gap-1.5">
          <Crosshair className="w-3.5 h-3.5" />
          <span>{t("useGpsBtn")}</span>
        </button>
      </div>
      {status && (
        <div role="status" className={`text-xs rounded-xl px-3 py-2 border ${status.ok ? "bg-emerald-500/10 border-emerald-400/30 text-emerald-300" : "bg-primary/10 border-primary/35 text-secondary"}`}>
          {status.msg}
        </div>
      )}
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={paste}
          onChange={(e) => setPaste(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              fromPaste();
            }
          }}
          placeholder={t("pastePlaceholder")}
          className="flex-1 px-3 py-1.5 rounded-xl border border-primary/35 bg-white/[0.06] text-xs sm:text-sm focus:border-primary outline-none"
        />
        <button type="button" onClick={fromPaste} className="px-3 py-1.5 rounded-xl bg-white/[0.06] hover:bg-primary/10 border border-primary/40 text-secondary text-xs font-bold transition shrink-0">
          {t("pastePinBtn")}
        </button>
      </div>
      <div className="relative rounded-xl overflow-hidden border border-primary/35 shadow-inner bg-white/[0.07]">
        <div ref={elRef} className="w-full" style={{ height }} />
        <div className="pointer-events-none absolute bottom-2.5 left-2.5 z-[400] bg-stone-900/85 backdrop-blur-sm text-white rounded-lg px-2.5 py-1 text-[11px] font-semibold shadow">
          {t("pinnedCoordsLabel")} <span className="text-amber-300 font-bold">{fmt(lat)}, {fmt(lng)}</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2.5 pt-1">
        <label className="block">
          <span className="block text-xs font-semibold text-foreground/85 mb-1">Latitude *</span>
          <input
            type="number"
            step="0.00001"
            min={-90}
            max={90}
            required
            value={latText}
            onChange={(e) => setLatText(e.target.value)}
            onBlur={commitText}
            className="w-full px-3 py-2 rounded-xl border border-border bg-white/[0.06] text-sm font-mono focus:border-primary outline-none"
          />
        </label>
        <label className="block">
          <span className="block text-xs font-semibold text-foreground/85 mb-1">Longitude *</span>
          <input
            type="number"
            step="0.00001"
            min={-180}
            max={180}
            required
            value={lngText}
            onChange={(e) => setLngText(e.target.value)}
            onBlur={commitText}
            className="w-full px-3 py-2 rounded-xl border border-border bg-white/[0.06] text-sm font-mono focus:border-primary outline-none"
          />
        </label>
      </div>
    </div>
  );
};
