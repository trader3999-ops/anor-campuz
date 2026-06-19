"use client";
import { useState, useEffect } from "react";

const links = [
  { href: "#about", label: "Биз ҳақимизда" },
  { href: "#contact", label: "Хизматлар" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur shadow-md py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
        <a href="#" className={`font-black text-2xl transition-colors ${scrolled ? "text-green-700" : "text-white"}`}>
          🍎 ANOR
        </a>
        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-semibold transition-colors ${scrolled ? "text-gray-700 hover:text-green-700" : "text-white/90 hover:text-white"}`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-orange-500 hover:bg-orange-400 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-all hover:scale-105"
          >
            Ариза қолдириш
          </a>
        </div>
      </div>
    </nav>
  );
}
