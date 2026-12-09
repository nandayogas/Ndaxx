"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const AboutGlobe = dynamic(() => import("@/components/three/AboutGlobe"), { ssr: false, loading: () => null });

const CARDS = [
  { label: "LOCATION", value: "BASED IN INDONESIA" },
  { label: "EXPERIENCE", value: "+10 YEARS" },
  { label: "SPECIALIZATION", value: "VFX · COLOR · MOTION" },
];

export default function About() {
  return (
    <section id="about" className="border-t border-steel px-[6vw] py-28">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <div>
          <div className="mono">02 / ABOUT</div>
          <h2 className="display mt-4 text-[clamp(60px,9vw,150px)]">ABOUT ME</h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-silver/80">
            A creative mind exploring the intersection of technology, visuals, and imagination.
          </p>
        </div>

        <div>
          <div className="relative h-[380px] border border-steel">
            <AboutGlobe />
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {CARDS.map((c, i) => (
              <motion.div
                key={c.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="glass p-5"
              >
                <div className="mono">{c.label}</div>
                <div className="mt-3 font-display text-2xl uppercase leading-tight">{c.value}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
