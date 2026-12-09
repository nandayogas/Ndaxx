"use client";

import { useCallback, useState } from "react";
import SmoothScroll from "@/components/effects/SmoothScroll";
import Blueprint from "@/components/effects/Blueprint";
import Preloader from "@/components/preloader/Preloader";
import Nav from "@/components/navigation/Nav";
import Hero from "@/components/hero/Hero";
import Portfolio from "@/components/portfolio/Portfolio";
import About from "@/components/about/About";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  const [ready, setReady] = useState(false);
  const onDone = useCallback(() => setReady(true), []);

  return (
    <SmoothScroll>
      <div className="grid-bg pointer-events-none fixed inset-0 -z-[1] opacity-60" aria-hidden="true" />
      <Preloader onDone={onDone} />
      <Blueprint />
      <Nav />
      <main>
        <Hero ready={ready} />
        <Portfolio />
        <About />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
