"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { asset } from "@/lib/asset";

export default function Footer() {
  return (
    <footer className="border-t border-steel px-[6vw] pb-10 pt-12">
      <div className="relative mb-10 h-px overflow-hidden bg-steel">
        <motion.div
          className="absolute inset-y-0 left-0 w-1/3 bg-blue"
          animate={{ x: ["-100%", "300%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="flex flex-wrap items-start justify-between gap-10">
        <Image src={asset("/brand/footer_logo.png")} alt="FRAME/RAW" width={200} height={50} className="h-10 w-auto" />

        <div>
          <div className="flex flex-wrap gap-8 font-display text-xl uppercase text-silver/60">
            <span>NETFLIX</span>
            <span>MARVEL</span>
            <span>RAIN</span>
          </div>
          <div className="mono mt-2 text-steel">[PLACEHOLDER KLIEN — HAPUS JIKA BELUM BEKERJA SAMA]</div>
        </div>

        <div className="mono flex flex-wrap gap-6">
          <a href="https://instagram.com/username" target="_blank" rel="noopener noreferrer" className="hover:text-blue">INSTAGRAM</a>
          <a href="mailto:email@example.com" className="hover:text-blue">EMAIL</a>
          <a href="https://wa.me/620000000000" target="_blank" rel="noopener noreferrer" className="hover:text-blue">WHATSAPP</a>
        </div>
      </div>

      <div className="mono mt-12 flex justify-between">
        <span className="flex items-center gap-2">SCROLL TO EXPLORE <ArrowDown size={12} /></span>
        <span>© {new Date().getFullYear()} FRAME//RAW</span>
      </div>
    </footer>
  );
}
