import { useCallback, useEffect, useState } from "react";
import { BG_GALLERY } from "./data/bgGallery";

const INTERVAL_MS = 6000;

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/**
 * Two-layer crossfade over the artwork gallery. Layer A and B swap roles each
 * step so the outgoing image fades while the incoming one is already loaded.
 */
export const useBgGallery = () => {
  const [state, setState] = useState({ index: 0, a: 0, b: 1, showA: true });
  const { index } = state;
  const [paused, setPaused] = useState(prefersReducedMotion);
  const [tick, setTick] = useState(0);

  const next = useCallback(() => {
    setState((s) => {
      const n = (s.index + 1) % BG_GALLERY.length;
      return s.showA ? { index: n, a: s.a, b: n, showA: false } : { index: n, a: n, b: s.b, showA: true };
    });
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused, next, tick]);

  // Warm the cache for the upcoming image so the fade never shows a blank layer.
  useEffect(() => {
    const img = new Image();
    img.src = BG_GALLERY[(index + 1) % BG_GALLERY.length].src;
  }, [index]);

  return {
    index,
    item: BG_GALLERY[index],
    total: BG_GALLERY.length,
    layerA: BG_GALLERY[state.a].src,
    layerB: BG_GALLERY[state.b].src,
    showA: state.showA,
    paused,
    togglePause: () => setPaused((p) => !p),
    /** Manual advance restarts the timer, as in the prototype. */
    nextManual: () => {
      next();
      setTick((x) => x + 1);
    },
  };
};

export type BgGallery = ReturnType<typeof useBgGallery>;
