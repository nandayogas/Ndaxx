"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { animate, motion, useMotionValue } from "framer-motion";
import Magnetic from "@/components/effects/Magnetic";

const BLOCKS = [
  { label: "BLOCK_A", left: "8%", top: "12%", size: 120 },
  { label: "BLOCK_B", left: "34%", top: "20%", size: 90 },
  { label: "BLOCK_C", left: "62%", top: "10%", size: 150 },
];

interface DragBlockProps {
  label: string;
  left: string;
  top: string;
  size: number;
  shuffleKey: number;
  stageRef: RefObject<HTMLDivElement>;
}

function DragBlock({ label, left, top, size, shuffleKey, stageRef }: DragBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mounted = useRef(false);

  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return; }
    const stage = stageRef.current;
    const el = ref.current;
    if (!stage || !el) return;
    const tx = Math.random() * (stage.clientWidth - size) - el.offsetLeft;
    const ty = Math.random() * (stage.clientHeight - size) - el.offsetTop;
    const c1 = animate(x, tx, { duration: 0.9, ease: [0.16, 1, 0.3, 1] });
    const c2 = animate(y, ty, { duration: 0.9, ease: [0.16, 1, 0.3, 1] });
    return () => { c1.stop(); c2.stop(); };
  }, [shuffleKey, size, stageRef, x, y]);

  return (
    <motion.div
      ref={ref}
      drag
      dragConstraints={stageRef}
      dragElastic={0.1}
      whileDrag={{ scale: 1.05 }}
      style={{ x, y, left, top, width: size, height: size }}
      className="absolute grid touch-none cursor-grab select-none place-items-center border border-pink bg-ink font-mono text-[11px] text-pink active:bg-pink active:text-black"
    >
      {label}
    </motion.div>
  );
}

export default function Lab() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [shuffleKey, setShuffleKey] = useState(0);
  const [alt, setAlt] = useState(false);

  return (
    <section id="lab" className="relative min-h-screen border-t border-white/10 px-[6vw] py-28">
      <div className="mono">04 / PLAYGROUND</div>
      <h2 className="display mb-12 mt-4 text-[clamp(56px,10vw,160px)]">THE<br />LAB</h2>

      <div ref={stageRef} className="relative h-[70vh] min-h-[460px] overflow-hidden border border-dashed border-pink/35 bg-black/60">
        <div className="pointer-events-none absolute bottom-[5%] left-[5vw] font-display text-[clamp(50px,10vw,160px)] uppercase leading-[.9] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,.4)]">
          {alt ? "BREAK THE GRID" : "DRAG ME"}
        </div>
        {BLOCKS.map((b) => (
          <DragBlock key={b.label} {...b} shuffleKey={shuffleKey} stageRef={stageRef} />
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-4">
        <Magnetic>
          <button type="button" className="btn" onClick={() => setShuffleKey((k) => k + 1)}>SHUFFLE</button>
        </Magnetic>
        <Magnetic>
          <button type="button" className="btn" onClick={() => setAlt((a) => !a)}>TOGGLE TEXT</button>
        </Magnetic>
      </div>
      <p className="mono mt-6 text-neutral-500">Drag kotak. Tombol magnetik mengikuti kursor. Jejak pink mengikuti mouse di seluruh halaman.</p>
    </section>
  );
}
