"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ARCHIVE } from "@/data/content";
import type { ArchiveItem } from "@/types";

type Filter = "all" | ArchiveItem["type"];
const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "ALL" },
  { id: "photo", label: "PHOTOGRAPHY" },
  { id: "exp", label: "EXPERIMENTS" },
  { id: "video", label: "VIDEOS" },
];

export default function Archive() {
  const [filter, setFilter] = useState<Filter>("all");
  const [openId, setOpenId] = useState<number | null>(null);
  const touchX = useRef(0);

  const items = ARCHIVE.filter((a) => filter === "all" || a.type === filter);
  const current = ARCHIVE.find((a) => a.id === openId) ?? null;

  const step = (d: number) => {
    const pos = items.findIndex((a) => a.id === openId);
    if (pos < 0) return;
    setOpenId(items[(pos + d + items.length) % items.length].id);
  };

  useEffect(() => {
    if (openId === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenId(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <section id="archive" className="border-t border-white/10 px-[6vw] py-28">
      <div className="mono">03 / DIGITAL ARCHIVE</div>
      <h2 className="display mb-12 mt-4 text-[clamp(56px,10vw,160px)]">ARCHIVE</h2>

      <div role="group" aria-label="Filter arsip" className="mb-10 flex flex-wrap gap-2.5">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={`border px-4 py-3 font-mono text-xs tracking-[.12em] transition-colors ${
              filter === f.id ? "border-pink bg-pink text-black" : "border-white/20 hover:border-pink"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <motion.div layout className="columns-2 gap-4 md:columns-3">
        <AnimatePresence mode="popLayout">
          {items.map((a) => (
            <motion.figure
              key={a.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              tabIndex={0}
              role="button"
              aria-label={a.caption}
              onClick={() => setOpenId(a.id)}
              onKeyDown={(e) => { if (e.key === "Enter") setOpenId(a.id); }}
              className="group relative mb-4 inline-block w-full cursor-zoom-in break-inside-avoid overflow-hidden border border-white/10 bg-[#0c0c0c] focus-visible:border-pink"
            >
              <div
                className="flex w-full items-end bg-[repeating-linear-gradient(45deg,#101010_0_10px,#0a0a0a_10px_20px)] p-3.5 transition-transform duration-700 group-hover:scale-105"
                style={{ height: a.height }}
              />
              <span className="mono absolute left-3 top-3">{a.caption}</span>
            </motion.figure>
          ))}
        </AnimatePresence>
      </motion.div>

      <p className="mono mt-10 text-neutral-500">Gunakan ← → untuk navigasi, Esc untuk menutup. Di mobile, geser kiri/kanan.</p>

      <AnimatePresence>
        {current && (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenId(null)}
            className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-black/95 p-[6vw] text-center"
          >
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); setOpenId(null); }}
              className="mono absolute right-6 top-6 border border-white px-4 py-3 text-white"
            >
              ESC ✕
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); step(-1); }}
              className="mono absolute left-4 top-1/2 border border-white px-4 py-3 text-white"
            >
              ←
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); step(1); }}
              className="mono absolute right-4 top-1/2 border border-white px-4 py-3 text-white"
            >
              →
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
              onTouchEnd={(e) => {
                const dx = e.changedTouches[0].clientX - touchX.current;
                if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
              }}
              className="aspect-[4/3] w-[min(80vw,640px)] border border-pink bg-[repeating-linear-gradient(45deg,#101010_0_12px,#0a0a0a_12px_24px)]"
            />
            <div className="mono mt-5">{current.caption} — GANTI DENGAN KARYA NYATA</div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
