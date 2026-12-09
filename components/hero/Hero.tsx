"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Magnetic from "@/components/effects/Magnetic";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false, loading: () => null });

const LINES = [
  { text: "VISUALS", cls: "text-silver" },
  { text: "BEYOND", cls: "text-silver" },
  { text: "LIMITS.", cls: "text-blue" },
];

const SLICES = [18, 42, 67];

export default function Hero({ ready }: { ready: boolean }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, -120]);

  return (
    <section id="home" className="relative grid min-h-screen items-center gap-10 overflow-hidden px-[6vw] pb-16 pt-36 lg:grid-cols-[1.05fr_1fr]">
      <div className="relative z-10">
        <div className="mono flex items-center gap-3">
          <span className="h-px w-10 bg-blue" />
          DIGITAL CREATIVE PORTFOLIO
        </div>
        <h1 className="display mt-6 text-[clamp(70px,13vw,210px)]">
          {LINES.map((l, i) => (
            <span key={l.text} className="block overflow-hidden pb-[.04em]">
              <motion.span
                className={`inline-block ${l.cls}`}
                initial={{ y: "110%" }}
                animate={ready ? { y: 0 } : { y: "110%" }}
                transition={{ duration: 1.1, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              >
                {l.text}
              </motion.span>
            </span>
          ))}
        </h1>
        <div className="mt-12">
          <Magnetic>
            <a href="#archive" className="btn">
              EXPLORE MY DIGITAL ARCHIVE <ArrowRight size={16} />
            </a>
          </Magnetic>
        </div>
      </div>

      <motion.div style={{ y }} className="relative h-[55vh] lg:h-[78vh]">
        <HeroScene />

        {SLICES.map((top, i) => (
          <div
            key={top}
            className="glitch-bar pointer-events-none absolute inset-x-0 h-[6px] bg-blue/40"
            style={{ top: `${top}%`, animationDelay: `${i * 0.7}s` }}
            aria-hidden="true"
          />
        ))}

        <div className="mono absolute left-0 top-0">EST. 2026<br />INDEPENDENT<br />CREATIVE</div>
        <div className="mono absolute right-0 top-1/3 text-right">VFX<br />COLOR<br />MOTION<br />DESIGN</div>
        <div className="mono absolute bottom-0 left-0 right-0 flex justify-between">
          <span>X 0.00 · Y 0.00</span>
          <span>SCALE 1:1</span>
        </div>

        <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-ice" />
        <span className="absolute right-0 top-0 h-4 w-4 border-r border-t border-ice" />
        <span className="absolute bottom-6 left-0 h-4 w-4 border-b border-l border-ice" />
        <span className="absolute bottom-6 right-0 h-4 w-4 border-b border-r border-ice" />
      </motion.div>
    </section>
  );
}
