"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play } from "lucide-react";
import { CATEGORIES, PROJECTS } from "@/data/content";
import type { Category, Project } from "@/types";
import ProjectDetail from "@/components/portfolio/ProjectDetail";

export default function Portfolio() {
  const [cat, setCat] = useState<Category>("ALL");
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const items = cat === "ALL" ? PROJECTS : PROJECTS.filter((p) => p.category === cat);
  const open = openIdx !== null ? items[openIdx] : undefined;

  const changeCat = (c: Category) => {
    setCat(c);
    setOpenIdx(null);
  };
  const close = () => setOpenIdx(null);
  const prev = () => setOpenIdx((i) => (i === null ? null : (i + items.length - 1) % items.length));
  const next = () => setOpenIdx((i) => (i === null ? null : (i + 1) % items.length));

  return (
    <section id="archive" className="relative border-t border-steel px-[6vw] py-28">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-8">
        <div>
          <div className="mono">01 / DIGITAL ARCHIVE</div>
          <h2 className="display mt-4 text-[clamp(56px,9vw,150px)]">
            SELECTED<br />WORK
          </h2>
        </div>
        <div role="group" aria-label="Filter kategori" className="flex flex-wrap border border-steel">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => changeCat(c)}
              className={`px-4 py-3 font-mono text-xs tracking-[.12em] transition-colors ${
                cat === c ? "bg-blue text-ink" : "text-silver hover:text-blue"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {items.length === 0 ? (
        <div className="glass mono py-24 text-center">BELUM ADA PROJECT DI KATEGORI INI</div>
      ) : (
        <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {items.map((p, i) => (
              <ProjectCard key={p.id} project={p} onOpen={() => setOpenIdx(i)} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      <AnimatePresence>
        {open && <ProjectDetail key={open.id} project={open} onClose={close} onPrev={prev} onNext={next} />}
      </AnimatePresence>
    </section>
  );
}

function ProjectCard({ project: p, onOpen }: { project: Project; onOpen: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
      role="button"
      tabIndex={0}
      aria-label={p.title}
      onClick={onOpen}
      onKeyDown={(e) => { if (e.key === "Enter") onOpen(); }}
      onMouseEnter={() => videoRef.current?.play().catch(() => {})}
      onMouseLeave={() => videoRef.current?.pause()}
      className="group relative aspect-[4/5] cursor-pointer overflow-hidden border border-steel bg-[#0a0e14] focus-visible:border-blue"
    >
      <div className="grid-bg absolute inset-0 transition-transform duration-700 group-hover:scale-110" />
      {p.video && (
        <video ref={videoRef} src={p.video} muted playsInline loop preload="none" className="absolute inset-0 h-full w-full object-cover" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />

      {/* light sweep biru saat hover */}
      <div className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-blue/25 to-transparent opacity-0 transition-all duration-1000 group-hover:left-[120%] group-hover:opacity-100" />

      {/* corner brackets */}
      <span className="absolute left-3 top-3 h-5 w-5 border-l border-t border-ice transition-transform duration-500 group-hover:-translate-x-1 group-hover:-translate-y-1" />
      <span className="absolute right-3 top-3 h-5 w-5 border-r border-t border-ice transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
      <span className="absolute bottom-3 left-3 h-5 w-5 border-b border-l border-ice transition-transform duration-500 group-hover:-translate-x-1 group-hover:translate-y-1" />
      <span className="absolute bottom-3 right-3 h-5 w-5 border-b border-r border-ice transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1" />

      <div className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-blue/70 text-blue transition-transform duration-300 group-hover:scale-110">
        <Play size={18} fill="currentColor" />
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
        <div>
          <div className="mono">{p.category}</div>
          <h3 className="display mt-2 text-3xl">{p.title}</h3>
        </div>
        <span className="mono">{p.year}</span>
      </div>
    </motion.article>
  );
}
