"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

import { useSiteReducedMotion } from "@/components/MotionPreferences";

/**
 * One scroll engine for the whole site.
 *
 * Markup contract (no React wiring needed in pages):
 * - `data-parallax-group`            measured box. Value `top` measures from the
 *                                    page top (heroes), anything else from the
 *                                    viewport centre. Gets `--progress` (0..1).
 * - `data-parallax-pointer`          on a group: also follows the mouse and
 *                                    exposes `--mx` / `--my` (-1..1).
 * - `data-parallax="0.2"`            vertical speed factor  -> `--py`
 * - `data-parallax-x="0.3"`          horizontal speed factor -> `--px`
 * - `data-depth="18"`                pointer depth in px     -> `--depth`
 *
 * Layers only ever change `translate`, so every frame stays on the compositor.
 */

type Layer = {
  el: HTMLElement;
  y: number;
  x: number;
  lastY: number;
  lastX: number;
};

type Group = {
  el: HTMLElement;
  fromTop: boolean;
  pointer: boolean;
  layers: Layer[];
  visible: boolean;
  lastProgress: number;
};

const LAYER_SELECTOR = "[data-parallax], [data-parallax-x], [data-depth]";
const MOBILE_BREAKPOINT = 800;
const MOBILE_FACTOR = 0.5;
const POINTER_EASE = 0.08;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const readFactor = (value: string | undefined) => {
  const parsed = Number(value);

  return Number.isFinite(parsed) ? parsed : 0;
};

export function ParallaxEngine() {
  const pathname = usePathname();
  const reduced = useSiteReducedMotion();

  useEffect(() => {
    let groups: Group[] = [];
    let frame = 0;
    let pointerFrame = 0;
    let rescanTimer = 0;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const resetLayer = (el: HTMLElement) => {
      el.style.removeProperty("--py");
      el.style.removeProperty("--px");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const group = groups.find((item) => item.el === entry.target);

          if (group) group.visible = entry.isIntersecting;
        });
        schedule();
      },
      { rootMargin: "35% 0px 35% 0px" },
    );

    const scan = () => {
      observer.disconnect();
      const byElement = new Map<HTMLElement, Group>();

      document.querySelectorAll<HTMLElement>(LAYER_SELECTOR).forEach((el) => {
        const host =
          el.parentElement?.closest<HTMLElement>("[data-parallax-group]") ??
          el.parentElement;

        if (!host) return;
        let group = byElement.get(host);

        if (!group) {
          group = {
            el: host,
            fromTop: host.dataset.parallaxGroup === "top",
            pointer: host.hasAttribute("data-parallax-pointer"),
            layers: [],
            visible: true,
            lastProgress: -1,
          };
          byElement.set(host, group);
        }
        if (el.dataset.depth) el.style.setProperty("--depth", el.dataset.depth);
        group.layers.push({
          el,
          y: readFactor(el.dataset.parallax),
          x: readFactor(el.dataset.parallaxX),
          lastY: Number.NaN,
          lastX: Number.NaN,
        });
      });

      groups = Array.from(byElement.values());
      groups.forEach((group) => observer.observe(group.el));
    };

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const factor = window.innerWidth <= MOBILE_BREAKPOINT ? MOBILE_FACTOR : 1;

      groups.forEach((group) => {
        if (!group.visible) return;
        const rect = group.el.getBoundingClientRect();
        let distance: number;
        let progress: number;

        if (group.fromTop) {
          distance = clamp(-rect.top, 0, vh * 1.5);
          progress = clamp(-rect.top / Math.max(rect.height, 1), 0, 1);
        } else {
          const reach = (vh + rect.height) / 2;

          distance = clamp(
            vh / 2 - (rect.top + rect.height / 2),
            -reach,
            reach,
          );
          progress = clamp((vh - rect.top) / (vh + rect.height), 0, 1);
        }

        if (Math.abs(progress - group.lastProgress) > 0.001) {
          group.lastProgress = progress;
          group.el.style.setProperty("--progress", progress.toFixed(4));
        }

        group.layers.forEach((layer) => {
          const y = distance * layer.y * factor;
          const x = distance * layer.x * factor;

          if (Math.abs(y - layer.lastY) > 0.1 || Number.isNaN(layer.lastY)) {
            layer.lastY = y;
            layer.el.style.setProperty("--py", `${y.toFixed(2)}px`);
          }
          if (Math.abs(x - layer.lastX) > 0.1 || Number.isNaN(layer.lastX)) {
            layer.lastX = x;
            layer.el.style.setProperty("--px", `${x.toFixed(2)}px`);
          }
        });
      });
    };

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const stepPointer = () => {
      pointer.x += (pointer.tx - pointer.x) * POINTER_EASE;
      pointer.y += (pointer.ty - pointer.y) * POINTER_EASE;
      const settled =
        Math.abs(pointer.tx - pointer.x) < 0.001 &&
        Math.abs(pointer.ty - pointer.y) < 0.001;

      groups.forEach((group) => {
        if (!group.pointer || !group.visible) return;
        group.el.style.setProperty("--mx", pointer.x.toFixed(4));
        group.el.style.setProperty("--my", pointer.y.toFixed(4));
      });
      pointerFrame = settled ? 0 : requestAnimationFrame(stepPointer);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.tx = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (event.clientY / window.innerHeight) * 2 - 1;
      if (!pointerFrame) pointerFrame = requestAnimationFrame(stepPointer);
    };

    // Client navigations and streamed content add new layers after mount.
    const mutations = new MutationObserver(() => {
      window.clearTimeout(rescanTimer);
      rescanTimer = window.setTimeout(() => {
        scan();
        schedule();
      }, 120);
    });

    if (reduced) {
      document
        .querySelectorAll<HTMLElement>(LAYER_SELECTOR)
        .forEach(resetLayer);

      return () => observer.disconnect();
    }

    scan();
    update();
    mutations.observe(document.body, { childList: true, subtree: true });
    // Capture also receives scroll events from nested scroll containers.
    window.addEventListener("scroll", schedule, {
      passive: true,
      capture: true,
    });
    window.addEventListener("resize", schedule);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(pointerFrame);
      window.clearTimeout(rescanTimer);
      observer.disconnect();
      mutations.disconnect();
      window.removeEventListener("scroll", schedule, true);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pointermove", onPointerMove);
      groups.forEach((group) => {
        group.layers.forEach((layer) => resetLayer(layer.el));
        group.el.style.removeProperty("--mx");
        group.el.style.removeProperty("--my");
      });
    };
  }, [pathname, reduced]);

  return null;
}
