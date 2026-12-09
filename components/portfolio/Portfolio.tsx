"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECTS } from "@/data/content";
import type { Category, Project } from "@/types";

const CATEGORIES: Category[] = ["ALL", "VFX", "COLOR", "COMMERCIAL", "SHORT FILM"];

export default function Portfolio() {
  const [cat, setCat] = useState<Category>("ALL");
  const items = cat === "ALL" ? PROJECTS : PROJECTS.filter((p) => p.category === cat);

  return (
    <section id="portfolio" className="relative border-t border-white/10 px-[6vw] py-28">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-8">
        <div>
          <div className="mono">01 / WORKS</div>
          <h2 className="display mt-4 text-[clamp(56px,10vw,160px)]">SELECTED<br />WORKS</h2>
        </div>
        <div role="group" aria-label="Filter kategori" className="flex flex-wrap gap-2.5">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={`border px-4 py-3 font-mono text-xs tracking-[.12em] transition-colors ${
                cat === c ? "border-pink bg-pink text-black" : "border-white/20 hover:border-pink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-12">
        <AnimatePresence mode="popLayout">
          {items.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </AnimatePresence>
      </motion.div>

      <p className="mono mt-10 text-neutral-500">* Judul, tahun, dan video adalah placeholder. Ganti di data/content.ts.</p>
    </section>
  );
}

function ProjectCard({ project: p, index }: { project: Project; index: number }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) v.pause();
    }, { threshold: 0.1 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const span = index % 3 === 0 ? "md:col-span-7" : index % 3 === 1 ? "md:col-span-5 md:mt-24" : "md:col-span-6";
  const onEnter = () => { if (p.video) videoRef.current?.play().catch(() => {}); };
  const onLeave = () => videoRef.current?.pause();

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
      data-cursor="play"
      tabIndex={0}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
      className={`group relative aspect-video cursor-pointer overflow-hidden border border-white/10 bg-muted transition-colors hover:border-pink focus-visible:border-pink ${span}`}
    >
      {p.video ? (
        <video
          ref={videoRef}
          src={p.video}
          poster={p.poster}
          muted
          playsInline
          loop
          preload="none"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,#0c0c0c_0_14px,#111_14px_28px)] transition-transform duration-700 group-hover:scale-105" />
      )}
      <div className="mono absolute right-5 top-5 grid h-16 w-16 place-items-center rounded-full border border-pink">PLAY</div>
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/90 to-transparent p-5">
        <h3 className="display text-[clamp(28px,3.4vw,52px)]">{p.title}</h3>
        <span className="mono whitespace-nowrap">{p.category} · {p.year}</span>
      </div>
    </motion.article>
  );
}
