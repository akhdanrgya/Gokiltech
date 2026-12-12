"use client";

import { useEffect, useRef } from "react";

import styles from "./Grain.module.css";

const TILE = 320;

/** Gaussian luminance noise: denser mid-tones than uniform noise, like film. */
function paintNoise(ctx: CanvasRenderingContext2D, size: number) {
  const image = ctx.createImageData(size, size);
  const { data } = image;

  for (let i = 0; i < data.length; i += 4) {
    // Box-Muller transform, clamped to ±3σ.
    const u = Math.random() || Number.EPSILON;
    const v = Math.random();
    const gaussian = Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    const value = Math.round(128 + Math.max(-3, Math.min(3, gaussian)) * 42);

    data[i] = value;
    data[i + 1] = value;
    data[i + 2] = value;
    data[i + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
}

/**
 * Site-wide film grain. Rendered once to a canvas at device-pixel resolution
 * (crisp, unlike a scaled SVG feTurbulence), then jittered with a stepped
 * transform so it shimmers without repainting.
 */
export function Grain() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;

    if (!layer) return;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    if (!ctx) return;
    canvas.width = TILE;
    canvas.height = TILE;
    paintNoise(ctx, TILE);

    let url = "";
    let cancelled = false;

    canvas.toBlob((blob) => {
      if (!blob || cancelled) return;
      url = URL.createObjectURL(blob);
      const dpr = Math.min(window.devicePixelRatio || 1, 3);

      layer.style.setProperty("--grain-image", `url(${url})`);
      layer.style.setProperty("--grain-size", `${TILE / dpr}px`);
      layer.dataset.ready = "true";
    }, "image/png");

    return () => {
      cancelled = true;
      if (url) URL.revokeObjectURL(url);
    };
  }, []);

  return (
    <div aria-hidden="true" className={styles.root}>
      <div ref={ref} className={styles.grain} />
      <div className={styles.vignette} />
    </div>
  );
}
