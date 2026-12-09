"use client";

import { motion, useScroll } from "framer-motion";

const PATHS = [
  "M120 40 L880 40 L880 960 L120 960 Z",
  "M500 40 L500 960",
  "M120 500 L880 500",
  "M120 40 L500 500 L880 960",
];

/* Garis blueprint biru yang tergambar mengikuti posisi scroll. */
export default function Blueprint() {
  const { scrollYProgress } = useScroll();

  return (
    <svg
      viewBox="0 0 1000 1000"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] h-full w-full opacity-40"
    >
      {PATHS.map((d) => (
        <motion.path
          key={d}
          d={d}
          fill="none"
          stroke="#168BFF"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
          pathLength={scrollYProgress}
          style={{ filter: "drop-shadow(0 0 4px rgba(22,139,255,.7))" }}
        />
      ))}
    </svg>
  );
}
