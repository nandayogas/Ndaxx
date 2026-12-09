"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/animations/gsap-config";

export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    el.style.display = "flex";
    document.documentElement.classList.add("has-cursor");

    let tx = window.innerWidth / 2, ty = window.innerHeight / 2;
    let x = tx, y = ty;

    const onMove = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; };
    const onOver = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      const mode = t.closest('[data-cursor="play"]')
        ? "play"
        : t.closest('[data-cursor="pink"]')
          ? "pink"
          : t.closest("a,button")
            ? "grow"
            : "";
      el.dataset.mode = mode;
      el.textContent = mode === "play" ? "PLAY" : "";
    };
    const tick = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    gsap.ticker.add(tick);
    return () => {
      el.style.display = "";
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      gsap.ticker.remove(tick);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden h-7 w-7 items-center justify-center rounded-full border border-pink font-mono text-[10px] text-pink mix-blend-difference transition-[width,height,background-color] duration-300 data-[mode=grow]:h-[72px] data-[mode=grow]:w-[72px] data-[mode=grow]:bg-pink data-[mode=grow]:text-black data-[mode=play]:h-[84px] data-[mode=play]:w-[84px] data-[mode=play]:bg-pink data-[mode=play]:text-black data-[mode=pink]:border-white data-[mode=pink]:bg-white"
    />
  );
}
