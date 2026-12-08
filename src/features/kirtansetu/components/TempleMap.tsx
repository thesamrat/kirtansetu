import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MODE_META, TILE_ATTRIBUTION, TILE_URL, disposeMap, modeLabel, tf } from "../lib";
import type { Lang, Temple } from "../types";
import type { T } from "../strings";

export interface TempleMapHandle {
  setView: (center: [number, number], zoom: number) => void;
  focusTemple: (id: string) => void;
}

interface Props {
  temples: Temple[];
  lang: Lang;
  t: T;
  onOpenTemple: (id: string) => void;
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/** Discover map: one colour-coded marker per visible temple, popup opens the detail sheet. */
export const TempleMap = forwardRef<TempleMapHandle, Props>(({ temples, lang, t, onOpenTemple }, ref) => {
  const elRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});
  const openRef = useRef(onOpenTemple);
  openRef.current = onOpenTemple;
  const pendingPopup = useRef<string | null>(null);
  const popupTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!elRef.current) return;
    const map = L.map(elRef.current, { scrollWheelZoom: false }).setView([26.8, 80.5], 6);
    L.tileLayer(TILE_URL, { attribution: TILE_ATTRIBUTION, maxZoom: 18 }).addTo(map);
    layerRef.current = L.layerGroup().addTo(map);
    map.on("popupopen", (e: L.PopupEvent) => {
      const btn = e.popup.getElement()?.querySelector<HTMLButtonElement>("[data-open-temple]");
      btn?.addEventListener("click", () => openRef.current(btn.dataset.openTemple || ""));
    });
    mapRef.current = map;
    // Recompute size if the container resizes (tab switches, sidebar, rotation).
    const ro = new ResizeObserver(() => map.invalidateSize());
    ro.observe(elRef.current);
    return () => {
      ro.disconnect();
      window.clearTimeout(popupTimer.current);
      disposeMap(map);
      mapRef.current = null;
      layerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;
    layer.clearLayers();
    markersRef.current = {};
    temples.forEach((temple) => {
      const meta = MODE_META[temple.mode];
      const icon = L.divIcon({
        className: "",
        html: `<div class="ks-marker" style="background:${meta.markerColor}">${meta.symbol}</div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 17],
        popupAnchor: [0, -18],
      });
      const marker = L.marker([temple.lat, temple.lng], { icon, title: tf(temple, "name", lang) }).addTo(layer);
      marker.bindPopup(`
        <div style="min-width:210px;font-family:inherit;">
          <div style="font-size:11px;font-weight:700;color:#C2410C;margin-bottom:2px;">${esc(modeLabel(temple.mode, lang))}</div>
          <div style="font-size:14px;font-weight:800;color:#1C1917;line-height:1.25;">${esc(tf(temple, "name", lang))}</div>
          <div style="font-size:12px;color:#57534E;margin:3px 0 8px;">${esc(`${tf(temple, "city", lang)}, ${tf(temple, "country", lang)}`)}</div>
          <button type="button" data-open-temple="${esc(temple.id)}" style="width:100%;padding:7px 10px;border-radius:8px;background:#EA580C;color:#fff;font-weight:700;font-size:12px;border:none;cursor:pointer;">${esc(t("popupBtn"))}</button>
        </div>`);
      markersRef.current[temple.id] = marker;
    });
    if (pendingPopup.current) {
      const m = markersRef.current[pendingPopup.current];
      pendingPopup.current = null;
      if (m) {
        mapRef.current?.setView(m.getLatLng(), 10, { animate: true });
        // Let the view settle before opening, or Leaflet pans the popup off-centre.
        window.clearTimeout(popupTimer.current);
        popupTimer.current = window.setTimeout(() => {
          if (mapRef.current && layerRef.current?.hasLayer(m)) m.openPopup();
        }, 350);
      }
    }
  }, [temples, lang, t]);

  useImperativeHandle(ref, () => ({
    setView: (center, zoom) => mapRef.current?.setView(center, zoom, { animate: true }),
    focusTemple: (id) => {
      const m = markersRef.current[id];
      if (!m) {
        // Marker not rendered yet (filters just reset); open it on the next render.
        pendingPopup.current = id;
        return;
      }
      mapRef.current?.setView(m.getLatLng(), 12, { animate: true });
      m.openPopup();
    },
  }));

  return <div ref={elRef} className="w-full rounded-2xl overflow-hidden" style={{ height: 380 }} aria-label="KirtanSetu map" />;
});
TempleMap.displayName = "TempleMap";
