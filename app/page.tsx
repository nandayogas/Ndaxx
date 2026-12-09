"use client";

import { useCallback, useState } from "react";
import SmoothScroll from "@/components/effects/SmoothScroll";
import Cursor from "@/components/effects/Cursor";
import Trail from "@/components/effects/Trail";
import Pinkprint from "@/components/effects/Pinkprint";
import BackgroundLoader from "@/components/three/BackgroundLoader";
import Preloader from "@/components/preloader/Preloader";
import Nav from "@/components/navigation/Nav";
import Hero from "@/components/hero/Hero";
import Portfolio from "@/components/portfolio/Portfolio";
import About from "@/components/about/About";
import Archive from "@/components/archive/Archive";
import Lab from "@/components/lab/Lab";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  const [ready, setReady] = useState(false);
  const onDone = useCallback(() => setReady(true), []);

  return (
    <SmoothScroll>
      <div className="grid-bg pointer-events-none fixed inset-0 -z-[1]" aria-hidden="true" />
      <div className="pointer-events-none fixed left-1/2 top-[40%] -z-[1] h-[60vmax] w-[60vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,22,140,.18),transparent_60%)] blur-2xl" aria-hidden="true" />
      <BackgroundLoader />
      <Preloader onDone={onDone} />
      <Pinkprint />
      <Trail />
      <Cursor />
      <Nav />
      <main>
        <Hero ready={ready} />
        <Portfolio />
        <About />
        <Archive />
        <Lab />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
