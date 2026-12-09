"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Image from "next/image";
import { asset } from "@/lib/asset";
import { prefersReducedMotion } from "@/lib/performance";

export default function Preloader({ onDone }: { onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(0);
  const [gone, setGone] = useState(false);

  /* Transisi keluar memakai GSAP, lalu memberi tahu halaman bahwa hero boleh muncul. */
  const finish = useCallback(() => {
    const el = ref.current;
    if (!el) {
      setGone(true);
      onDone();
      return;
    }
    gsap.to(el, {
      yPercent: -100,
      duration: 0.9,
      ease: "expo.inOut",
      onComplete: () => {
        setGone(true);
        onDone();
      },
    });
  }, [onDone]);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setGone(true);
      onDone();
      return;
    }
    const start = performance.now();
    let raf = 0;
    let timer = 0;
    const step = (now: number) => {
      const p = Math.min((now - start) / 1800, 1);
      setPct(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(step);
      else timer = window.setTimeout(finish, 300);
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [finish, onDone]);

  if (gone) return null;

  return (
    <div
      ref={ref}
      role="status"
      aria-live="polite"
      className="grid-bg fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-ink px-[6vw] py-[6vh]"
    >
      <div
        className="pointer-events-none absolute inset-x-0 h-px bg-blue shadow-[0_0_14px_#168BFF]"
        style={{ animation: "scan 2.2s linear infinite" }}
      />
      <button type="button" onClick={finish} className="mono absolute right-[6vw] top-[6vh] opacity-60 hover:opacity-100">
        SKIP ▸
      </button>

      <Image
        src={asset("/brand/loading_screen_logo.png")}
        alt="FRAME/RAW"
        width={1600}
        height={800}
        priority
        className="glitch h-auto w-[min(70vw,420px)]"
      />

      <div>
        <div className="display text-right text-[clamp(90px,20vw,300px)] tabular-nums text-blue">
          {String(pct).padStart(2, "0")}%
        </div>
        <div className="mt-4 h-px w-full bg-steel">
          <div className="h-px origin-left bg-blue" style={{ transform: `scaleX(${pct / 100})` }} />
        </div>
        <div className="mono mt-4">LOADING ARCHIVE — BLUEPRINT EDITION</div>
      </div>
    </div>
  );
}
