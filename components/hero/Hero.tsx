"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Magnetic from "@/components/effects/Magnetic";

const LINES = ["VISUALS", "BEYOND", "LIMITS."];

function formatTimecode(): string {
  const f = Math.floor(performance.now() / (1000 / 24));
  const ff = f % 24;
  const totalSec = Math.floor(f / 24);
  const ss = totalSec % 60;
  const mm = Math.floor(totalSec / 60) % 60;
  const hh = Math.floor(totalSec / 3600) % 24;
  return [hh, mm, ss, ff].map((n) => String(n).padStart(2, "0")).join(":");
}

export default function Hero({ ready }: { ready: boolean }) {
  const [tc, setTc] = useState("00:00:00:00");

  useEffect(() => {
    const id = window.setInterval(() => setTc(formatTimecode()), 1000 / 24);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="hero" className="relative flex min-h-screen flex-col justify-center px-[6vw] pt-36">
      <div className="mono absolute left-[6vw] top-28 hidden md:block">
        REC ● FRAME_001<br />LAT −6.1783 / LON 106.6319
      </div>
      <div className="mono absolute right-[6vw] top-28 hidden text-right md:block">PINKPRINT v1.0</div>
      <div className="mono absolute bottom-8 right-[6vw]">
        TIMECODE<br />
        <span className="tabular-nums">{tc}</span>
      </div>

      <h1 className="display text-[clamp(84px,19vw,300px)]">
        {LINES.map((text, i) => (
          <span key={text} className="block overflow-hidden pb-[.04em]">
            <motion.span
              className={`inline-block ${
                i === 1 ? "pl-[18vw] text-transparent [-webkit-text-stroke:1px_#F5F5F5]" : ""
              } ${i === 2 ? "text-pink" : ""}`}
              initial={{ y: "110%" }}
              animate={ready ? { y: 0 } : { y: "110%" }}
              transition={{ duration: 1.1, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              {text}
            </motion.span>
          </span>
        ))}
      </h1>

      <div className="mt-12 flex flex-wrap items-end justify-between gap-8">
        <p className="max-w-sm text-[15px] leading-relaxed text-neutral-400">
          Personal visual studio. Eksperimen cinematic, grafis, dan dunia digital yang dibangun dari garis pink dan ruang gelap.
        </p>
        <Magnetic>
          <a href="#portfolio" className="btn">EXPLORE MY WORKS →</a>
        </Magnetic>
      </div>
    </section>
  );
}
