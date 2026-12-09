"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SKILLS } from "@/data/content";

export default function About() {
  return (
    <section id="about" className="border-t border-white/10 px-[6vw] py-28">
      <div className="mono mb-14">02 / ABOUT</div>
      <div className="grid items-center gap-16 md:grid-cols-[1.1fr_.9fr]">
        <div>
          <h2 className="display text-[clamp(60px,9vw,150px)]">ABOUT<br />ME.</h2>
          <p className="mt-8 max-w-xl leading-relaxed text-neutral-300">
            Ganti teks ini dengan cerita singkat Anda. Bagian ini sengaja tidak berisi pengalaman kerja, klien, atau penghargaan karena belum diverifikasi.
          </p>
          <div className="mt-10 grid gap-5">
            {SKILLS.map((s) => (
              <div key={s.name}>
                <div className="mono flex justify-between">
                  <span>{s.name}</span>
                  <span>{s.level}</span>
                </div>
                <div className="mt-2 h-1 bg-white/10">
                  <motion.div
                    className="h-full bg-pink"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, ease: [0.2, 0.7, 0.2, 1] }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mono mt-10">LOCATION — [KOTA] · AVAILABLE — [STATUS]</div>
        </div>

        <div className="relative aspect-[4/5] border border-pink/50">
          <Image src="/profile.png" alt="Foto profil" fill sizes="(max-width: 768px) 90vw, 40vw" className="object-cover" />
          <div className="pointer-events-none absolute inset-[14px] border border-dashed border-pink/50" />
          <div className="mono absolute bottom-[14px] left-[14px] bg-black px-2.5 py-1.5">PROFILE_01 · [NAMA]</div>
        </div>
      </div>
    </section>
  );
}
