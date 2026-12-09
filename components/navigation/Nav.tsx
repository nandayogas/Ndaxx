"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { asset } from "@/lib/asset";
import { motion, useScroll } from "framer-motion";
import { Maximize, Minimize, Menu, Volume2, VolumeX, X } from "lucide-react";
import { formatTimecode } from "@/lib/timecode";

/* LAB belum punya section sendiri, sementara diarahkan ke About. */
const LINKS: [string, string][] = [
  ["#home", "HOME"],
  ["#archive", "ARCHIVE"],
  ["#about", "LAB"],
  ["#about", "ABOUT"],
  ["#contact", "CONTACT"],
];

export default function Nav() {
  const [tc, setTc] = useState("00:00:00:00");
  const [full, setFull] = useState(false);
  const [sound, setSound] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const id = window.setInterval(() => setTc(formatTimecode()), 1000 / 24);
    const onFs = () => setFull(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFs);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("fullscreenchange", onFs);
    };
  }, []);

  const toggleFull = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else document.documentElement.requestFullscreen().catch(() => {});
  };

  return (
    <header className="fixed inset-x-0 top-0 z-[60] border-b border-steel bg-ink/60 backdrop-blur-md">
      <div className="flex items-center justify-between gap-6 px-[6vw] py-4">
        <a href="#home" aria-label="FRAME/RAW — beranda">
          <Image src={asset("/brand/navigation_logo.png")} alt="FRAME/RAW" width={240} height={60} priority className="h-7 w-auto" />
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Utama">
          {LINKS.map(([href, label]) => (
            <a key={label} href={href} className="mono text-silver transition-colors hover:text-blue">
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <span className="mono hidden tabular-nums lg:inline">{tc}</span>
          <button type="button" aria-label="Layar penuh" onClick={toggleFull} className="text-silver hover:text-blue">
            {full ? <Minimize size={18} /> : <Maximize size={18} />}
          </button>
          <button
            type="button"
            aria-label={sound ? "Matikan suara" : "Nyalakan suara"}
            onClick={() => setSound((s) => !s)}
            className="text-silver hover:text-blue"
          >
            {sound ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="text-silver md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-5 border-t border-steel bg-ink px-[6vw] py-6 md:hidden">
          {LINKS.map(([href, label]) => (
            <a key={label} href={href} onClick={() => setOpen(false)} className="mono text-silver hover:text-blue">
              {label}
            </a>
          ))}
        </nav>
      )}

      <motion.div className="h-px origin-left bg-blue" style={{ scaleX: scrollYProgress }} />
    </header>
  );
}
