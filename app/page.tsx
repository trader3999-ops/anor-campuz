"use client";
import { useState } from "react";
import Intro from "./components/Intro";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import InfoBadges from "./components/InfoBadges";
import About from "./components/About";
import Amenities from "./components/Amenities";
import Pricing from "./components/Pricing";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WaveDivider from "./components/WaveDivider";

export default function Home() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <>
      {/* Intro overlay — sits on top until fire is lit */}
      {!introDone && <Intro onDone={() => setIntroDone(true)} />}

      {/* Main site — rendered beneath intro, fades in */}
      <main
        className="transition-opacity duration-1000"
        style={{ opacity: introDone ? 1 : 0, pointerEvents: introDone ? "auto" : "none" }}
      >
        <Navbar />
        <Hero />
        <WaveDivider fromColor="#14532d" toColor="#ffffff" />
        <InfoBadges />
        <WaveDivider fromColor="#ffffff" toColor="#f0fdf4" />
        <About />
        <WaveDivider fromColor="#f0fdf4" toColor="#f0fdf4" />
        <Amenities />
        <WaveDivider fromColor="#f0fdf4" toColor="#ffffff" />
        <Pricing />
        <WaveDivider fromColor="#ffffff" toColor="#f0fdf4" />
        <Gallery />
        <WaveDivider fromColor="#f0fdf4" toColor="#ffffff" />
        <Reviews />
        <WaveDivider fromColor="#ffffff" toColor="#f0fdf4" />
        <FAQ />
        <WaveDivider fromColor="#f0fdf4" toColor="#ffffff" />
        <Contact />
        <WaveDivider fromColor="#ffffff" toColor="#14532d" />
        <Footer />
      </main>
    </>
  );
}
