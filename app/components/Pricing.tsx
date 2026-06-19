"use client";
import FadeIn from "./FadeIn";
import Campfire from "./Campfire";

export default function Pricing() {
  const scrollToForm = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <FadeIn direction="up">
          <div className="text-center mb-14">
            <span className="text-orange-500 font-bold text-sm uppercase tracking-widest">
              Нархлар
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-800 mt-2">
              Йўлланма нархи
            </h2>
            <div className="w-16 h-1 bg-orange-400 mx-auto mt-4 rounded-full" />
          </div>
        </FadeIn>

        <div className="max-w-2xl mx-auto">
          <FadeIn direction="up" delay={100}>
            <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-3xl p-8 md:p-10 text-white shadow-2xl relative overflow-hidden">
              {/* Decorative circles */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-36 h-36 bg-orange-400/20 rounded-full translate-y-1/2 -translate-x-1/2" />

              {/* Campfire decoration */}
              <div className="absolute top-4 right-6 scale-75 opacity-80">
                <Campfire />
              </div>

              <div className="relative z-10">
                <span className="inline-block bg-orange-400 text-white text-xs font-bold px-3 py-1 rounded-full mb-6">
                  📅 5 июн — 27 август 2026
                </span>

                <div className="grid sm:grid-cols-3 gap-5 mb-8">
                  {[
                    { label: "Йўлланма нархи", amount: "4 000 000", color: "bg-white/10" },
                    { label: "Чегирма билан",  amount: "2 000 000", color: "bg-orange-400/30 border border-orange-300/40" },
                    { label: "Компенсация",    amount: "2 000 000", color: "bg-white/10" },
                  ].map((p, i) => (
                    <div key={i} className={`${p.color} backdrop-blur rounded-2xl p-5 text-center hover:scale-105 transition-transform duration-300`}>
                      <p className="text-green-200 text-xs mb-1">{p.label}</p>
                      <p className="text-2xl font-black">{p.amount}</p>
                      <p className="text-green-300 text-sm">сўм</p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-3 bg-white/10 rounded-2xl p-4 mb-8">
                  <span className="text-2xl">🌙</span>
                  <div>
                    <p className="font-bold">12 кунлик дастур</p>
                    <p className="text-green-200 text-sm">Тўлиқ яшаш, овқатланиш ва тадбирлар дастури</p>
                  </div>
                </div>

                <button
                  onClick={scrollToForm}
                  className="w-full bg-orange-500 hover:bg-orange-400 text-white font-bold text-lg py-4 rounded-2xl transition-all duration-300 hover:scale-105 shadow-lg relative overflow-hidden group"
                >
                  <span className="relative z-10">Ариза қолдириш 🎯</span>
                  <span className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12" />
                </button>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
