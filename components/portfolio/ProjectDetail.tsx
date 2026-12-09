"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { Project } from "@/types";

interface Props {
  project: Project;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function ProjectDetail({ project: p, onClose, onPrev, onNext }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onPrev, onNext]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      data-lenis-prevent
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] overflow-y-auto bg-ink/95 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.97, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.97, y: 30 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto min-h-screen max-w-6xl px-[6vw] py-24"
      >
        <div className="flex items-center justify-between">
          <span className="mono">PROJECT DETAIL — {p.category}</span>
          <button type="button" onClick={onClose} className="btn !px-4 !py-3">
            <X size={16} /> CLOSE
          </button>
        </div>

        <div className="grid-bg relative mt-10 aspect-video overflow-hidden border border-steel bg-[#0a0e14]">
          {p.video && <video src={p.video} controls playsInline className="absolute inset-0 h-full w-full object-cover" />}
          <span className="absolute left-0 top-0 h-5 w-5 border-l border-t border-ice" />
          <span className="absolute right-0 top-0 h-5 w-5 border-r border-t border-ice" />
          <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-ice" />
          <span className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-ice" />
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="display text-[clamp(48px,8vw,120px)]">{p.title}</h2>
            <p className="mt-6 max-w-2xl leading-relaxed text-silver/80">{p.description}</p>
          </div>
          <dl className="glass divide-y divide-steel text-sm">
            <div className="flex justify-between p-4">
              <dt className="mono">ROLE</dt>
              <dd>{p.role}</dd>
            </div>
            <div className="flex justify-between p-4">
              <dt className="mono">SOFTWARE</dt>
              <dd>{p.software}</dd>
            </div>
            <div className="flex justify-between p-4">
              <dt className="mono">YEAR</dt>
              <dd>{p.year}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-16 flex justify-between border-t border-steel pt-8">
          <button type="button" onClick={onPrev} className="btn">
            <ArrowLeft size={16} /> PREVIOUS
          </button>
          <button type="button" onClick={onNext} className="btn">
            NEXT <ArrowRight size={16} />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
