"use client";

import { motion, useScroll, useTransform } from "framer-motion";

const PATHS = [
  "M120 40 L880 40 L880 960 L120 960 Z",
  "M500 40 L500 960",
  "M120 500 L880 500",
  "M120 40 L500 500 L880 960",
];

export default function Pinkprint() {
  const { scrollYProgress } = useScroll();
  const pct = useTransform(scrollYProgress, (v) => Math.round(v * 100));

  return (
    <>
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none fixed inset-0 z-[5] h-full w-full opacity-90">
        {PATHS.map((d) => (
          <motion.path
            key={d}
            d={d}
            fill="none"
            stroke="#FF168C"
            strokeWidth={1.2}
            vectorEffect="non-scaling-stroke"
            pathLength={scrollYProgress}
            style={{ filter: "drop-shadow(0 0 6px rgba(255,22,140,.8))" }}
          />
        ))}
      </svg>
      <motion.div className="mono pointer-events-none fixed bottom-7 right-[6vw] z-[60]">{pct}%</motion.div>
    </>
  );
}
