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
  return (
    <main>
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
  );
}
