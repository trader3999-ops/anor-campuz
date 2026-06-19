"use client";
import Image from "next/image";
import Fireflies from "./Fireflies";
import Campfire from "./Campfire";

export default function Hero() {
  const scrollToForm = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background photo */}
      <Image
        src="https://minio.oromgohlar.uz/campuz-s3-prod/media/camp_images/photo_2025-06-24_17-56-50.jpg"
        alt="ANOR оромгоҳи манзараси"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-green-900/65 via-green-800/50 to-green-900/80" />

      {/* Fireflies ✨ */}
      <Fireflies count={28} />

      {/* Decorative blurs */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-orange-400 rounded-full opacity-10 blur-3xl animate-pulse" />
      <div className="absolute bottom-32 left-10 w-72 h-72 bg-green-300 rounded-full opacity-10 blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-block bg-orange-400 text-white text-sm font-bold px-4 py-1.5 rounded-full mb-6 shadow-lg animate-bounce-slow">
          🌿 2026 — Ёзги мавсум
        </div>

        {/* Title with shimmer */}
        <h1 className="text-6xl md:text-8xl font-black text-white mb-4 leading-tight drop-shadow-2xl tracking-tight">
          <span className="inline-block hover:scale-110 transition-transform duration-300 cursor-default">A</span>
          <span className="inline-block hover:scale-110 transition-transform duration-300 cursor-default" style={{ transitionDelay: "50ms" }}>N</span>
          <span className="inline-block hover:scale-110 transition-transform duration-300 cursor-default" style={{ transitionDelay: "100ms" }}>O</span>
          <span className="inline-block hover:scale-110 transition-transform duration-300 cursor-default" style={{ transitionDelay: "150ms" }}>R</span>
        </h1>
        <p className="text-xl md:text-3xl font-semibold text-orange-200 mb-6 leading-snug drop-shadow">
          Интеллект ва ижод масканидаги мукаммал ёз!
        </p>
        <p className="text-base md:text-lg text-green-100 mb-10 max-w-2xl mx-auto leading-relaxed">
          Тошкентдан 60 км узоқликда, тоғлар бағридаги экологик тоза ва сўлим
          ҳудудда жойлашган "ANOR" болалар оромгоҳи
        </p>

        {/* CTA */}
        <button
          onClick={scrollToForm}
          className="relative bg-orange-500 hover:bg-orange-400 text-white font-bold text-lg px-10 py-4 rounded-2xl shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 overflow-hidden group"
        >
          <span className="relative z-10">Ариза қолдириш 🎯</span>
          {/* ripple shine */}
          <span className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12" />
        </button>

        {/* Scroll hint */}
        <div className="mt-14 text-white/50 flex flex-col items-center gap-2">
          <span className="text-xs tracking-widest uppercase">Пастга сктоллинг</span>
          <div className="w-5 h-8 border-2 border-white/30 rounded-full flex items-start justify-center p-1">
            <div className="w-1 h-2 bg-white/60 rounded-full animate-scroll-dot" />
          </div>
        </div>
      </div>

      {/* Campfire bottom-left */}
      <div className="absolute bottom-10 left-8 z-20 hidden md:block">
        <Campfire />
        <p className="text-orange-300/70 text-xs text-center mt-1 font-medium">Оромгоҳ олови</p>
      </div>

      {/* Campfire bottom-right (mirrored) */}
      <div className="absolute bottom-10 right-8 z-20 hidden md:block scale-x-[-1]">
        <Campfire />
      </div>

      <style>{`
        @keyframes scroll-dot {
          0%,100% { transform: translateY(0); opacity:1; }
          80%      { transform: translateY(10px); opacity:0; }
        }
        .animate-scroll-dot { animation: scroll-dot 1.6s ease-in-out infinite; }
        @keyframes bounce-slow {
          0%,100% { transform: translateY(0); }
          50%      { transform: translateY(-6px); }
        }
        .animate-bounce-slow { animation: bounce-slow 2.5s ease-in-out infinite; }
      `}</style>
    </section>
  );
}
