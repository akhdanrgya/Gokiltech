"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";
import s from "./Studio.module.css";
import { useSiteReducedMotion } from "@/components/MotionPreferences";

export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useSiteReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0.7, filter: "blur(5px)", y: 24 }}
      whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduced ? 0 : 0.8 }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-linked layer. `speed` is a fraction of the viewport travel:
 * positive drifts slower than the page (feels far), negative rushes past
 * (feels close). Driven by the global ParallaxEngine, no per-instance listener.
 */
export function Parallax({
  children,
  className = "",
  speed = 0.12,
  depth,
}: {
  children: ReactNode;
  className?: string;
  speed?: number;
  depth?: number;
}) {
  return (
    <div className={`${s.parallax} ${className}`} data-parallax-group>
      <div data-parallax={speed} data-depth={depth}>
        {children}
      </div>
    </div>
  );
}

/** Image-in-frame parallax: the frame scrolls normally, the media inside drifts. */
export function ParallaxMedia({
  children,
  speed = -0.1,
}: {
  children: ReactNode;
  speed?: number;
}) {
  return (
    <span className={s.media} data-parallax={speed}>
      {children}
    </span>
  );
}
