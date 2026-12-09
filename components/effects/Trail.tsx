"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/animations/gsap-config";
import { isTouchDevice } from "@/lib/performance";

interface Point { x: number; y: number; life: number; }

export default function Trail() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || isTouchDevice()) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pts: Point[] = [];
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const onMove = (e: PointerEvent) => {
      pts.push({ x: e.clientX, y: e.clientY, life: 1 });
      if (pts.length > 60) pts.shift();
    };
    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = pts.length - 1; i >= 0; i--) {
        const p = pts[i];
        p.life -= 0.025;
        if (p.life <= 0) { pts.splice(i, 1); continue; }
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,22,140,${p.life * 0.6})`;
        ctx.arc(p.x, p.y, 3 * p.life + 1, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", resize);
    gsap.ticker.add(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
      gsap.ticker.remove(tick);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[40] h-full w-full" />;
}
