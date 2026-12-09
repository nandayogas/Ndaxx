"use client";

import { useState } from "react";

const LINKS: [string, string][] = [
  ["#portfolio", "Works"],
  ["#about", "About"],
  ["#archive", "Archive"],
  ["#lab", "Lab"],
  ["#contact", "Contact"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-[60] flex items-center justify-between px-[6vw] py-5 mix-blend-difference">
      <a href="#hero" className="font-display text-[22px] uppercase tracking-wide">FRAME//RAW</a>
      <nav aria-label="Utama">
        <ul
          className={
            open
              ? "fixed inset-y-0 right-0 flex w-[70vw] flex-col gap-8 bg-ink p-10 pt-28"
              : "hidden md:flex md:gap-7"
          }
        >
          {LINKS.map(([href, label]) => (
            <li key={href}>
              <a href={href} onClick={() => setOpen(false)} className="mono text-white hover:text-pink">{label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="mono border border-white px-3 py-2 text-white md:hidden"
      >
        {open ? "CLOSE" : "MENU"}
      </button>
    </header>
  );
}
