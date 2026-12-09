"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { prefersReducedMotion } from "@/lib/performance";

export default function Preloader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setShow(false);
      onDone();
      return;
    }
    const start = performance.now();
    const DURATION = 1800;
    let raf = 0;
    let timer = 0;
    const step = (now: number) => {
      const p = Math.min((now - start) / DURATION, 1);
      setPct(Math.round(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(step);
      } else {
        timer = window.setTimeout(() => { setShow(false); onDone(); }, 350);
      }
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [onDone]);

  const skip = () => { setShow(false); onDone(); };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-ink px-[6vw] py-[6vh]"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            className="absolute inset-x-0 h-[2px] bg-pink shadow-[0_0_18px_#FF168C]"
            initial={{ top: 0 }}
            animate={{ top: "100%" }}
            transition={{ duration: 1.4, ease: "linear", repeat: Infinity }}
          />
          <button type="button" onClick={skip} className="mono absolute right-[6vw] top-[6vh] opacity-60 hover:opacity-100">
            SKIP ▸
          </button>
          <div className="display text-[clamp(40px,8vw,120px)]">
            FRAME<span className="text-pink">//</span>RAW
          </div>
          <div>
            <div className="display text-right text-[clamp(90px,22vw,320px)] tabular-nums">{String(pct).padStart(2, "0")}</div>
            <div className="h-[2px] overflow-hidden bg-white/10">
              <div className="h-full origin-left bg-pink" style={{ transform: `scaleX(${pct / 100})` }} />
            </div>
            <div className="mono mt-4">LOADING ASSETS — PINKPRINT EDITION</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
