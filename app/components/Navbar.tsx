"use client";
import { useState, useEffect } from "react";
import { useLang } from "../context/LanguageContext";
import { Lang } from "../i18n/translations";

const LANGS: { code: Lang; label: string }[] = [
  { code: "uz", label: "UZ" },
  { code: "ru", label: "РУС" },
  { code: "en", label: "EN" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang, t } = useLang();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur shadow-md py-3" : "bg-transparent py-5"}`}>
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
        <a href="#" className={`font-black text-2xl transition-colors ${scrolled ? "text-green-700" : "text-white"}`}>
          🍎 ANOR
        </a>

        <div className="flex items-center gap-3 md:gap-6">
          {/* Nav links */}
          <div className="hidden md:flex items-center gap-5">
            <a href="#about" className={`text-sm font-semibold transition-colors ${scrolled ? "text-gray-700 hover:text-green-700" : "text-white/90 hover:text-white"}`}>
              {t.nav.about}
            </a>
            <a href="#contact" className={`text-sm font-semibold transition-colors ${scrolled ? "text-gray-700 hover:text-green-700" : "text-white/90 hover:text-white"}`}>
              {t.nav.services}
            </a>
            <a href="#contact" className="bg-orange-500 hover:bg-orange-400 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-all hover:scale-105">
              {t.nav.apply}
            </a>
          </div>

          {/* Language switcher */}
          <div className={`flex items-center rounded-xl overflow-hidden border ${scrolled ? "border-gray-200" : "border-white/30"}`}>
            {LANGS.map((l, i) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                className={`px-2.5 py-1.5 text-xs font-bold transition-all duration-200
                  ${i > 0 ? (scrolled ? "border-l border-gray-200" : "border-l border-white/30") : ""}
                  ${lang === l.code
                    ? "bg-orange-500 text-white"
                    : scrolled
                      ? "text-gray-600 hover:bg-gray-100"
                      : "text-white/80 hover:bg-white/10"
                  }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
