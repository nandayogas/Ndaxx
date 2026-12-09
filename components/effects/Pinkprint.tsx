"use client";

import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

const LINE_COLOR = "#2D8CFF";

const PATHS = [
  "M120 40 L880 40 L880 960 L120 960 Z",
  "M500 40 L500 960",
  "M120 500 L880 500",
  "M120 40 L500 500 L880 960",
];

export default function Pinkprint() {
  const { scrollYProgress } = useScroll();
  const [pct, setPct] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setPct(Math.round(v * 100));
  });

  return (
    <>
      <svg
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[5] h-full w-full opacity-90"
      >
        {PATHS.map((d) => (
          <motion.path
            key={d}
            d={d}
            fill="none"
            stroke={LINE_COLOR}
            strokeWidth={1.2}
            vectorEffect="non-scaling-stroke"
            pathLength={scrollYProgress}
            style={{ filter: "drop-shadow(0 0 6px rgba(45,140,255,.8))" }}
          />
        ))}
      </svg>
      <div
        className="pointer-events-none fixed bottom-7 right-[6vw] z-[60] font-mono text-[11px] uppercase tracking-[.12em]"
        style={{ color: LINE_COLOR }}
      >
        {pct}%
      </div>
    </>
  );
}
