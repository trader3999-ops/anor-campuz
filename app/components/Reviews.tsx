"use client";
import { useState } from "react";
import Image from "next/image";

const reviews = [
  {
    name: "Азимова Муҳлиса",
    role: "Она, 2 нафар фарзанд",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    text: "Қизим Анор оромгоҳида аввалги йили дам олган. Тоза ҳаво, бассейн ва ижодий мастер-класслар жуда ёқди. Иккинчи йил ҳам юбормоқчимиз!",
    rating: 5,
  },
  {
    name: "Каримов Жасур",
    role: "Ота, Тошкент шаҳри",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    text: "Хавфсизлик даражаси юқори. Ҳар куни болам билан видеоалоқа қилдим. Овқат сифати ҳам яхши — бола тўйиб, соғлом ўсиб қайтди.",
    rating: 5,
  },
  {
    name: "Рашидова Нилуфар",
    role: "Она, Чирчиқ шаҳри",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    text: "Болам биринчи марта лагерга борди. Уйга қайтганида жуда кўп нарса ўрганганини айтди — робот йиғди, театрда ўйнади. Раҳмат!",
    rating: 5,
  },
  {
    name: "Хасанов Тимур",
    role: "Ота, Самарқанд вилояти",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
    text: "Нарх сифатга тўла мос. Компенсация механизми жуда қулай. Тавсия қиламан!",
    rating: 4,
  },
];

export default function Reviews() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? reviews.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === reviews.length - 1 ? 0 : c + 1));

  const r = reviews[current];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-14">
          <span className="text-orange-500 font-bold text-sm uppercase tracking-widest">
            Фикр-мулоҳазалар
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-800 mt-2">
            Ота-оналар фикри
          </h2>
          <div className="w-16 h-1 bg-orange-400 mx-auto mt-4 rounded-full" />
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-green-50 rounded-3xl p-8 md:p-12 shadow-sm border border-green-100 min-h-[240px] transition-all">
            {/* Stars */}
            <div className="flex gap-1 mb-5">
              {Array.from({ length: r.rating }).map((_, i) => (
                <span key={i} className="text-orange-400 text-xl">★</span>
              ))}
              {Array.from({ length: 5 - r.rating }).map((_, i) => (
                <span key={i} className="text-gray-300 text-xl">★</span>
              ))}
            </div>
            {/* Quote */}
            <p className="text-gray-700 text-lg leading-relaxed mb-8 italic">
              «{r.text}»
            </p>
            {/* Author */}
            <div className="flex items-center gap-4">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-orange-300 shrink-0">
                <Image src={r.avatar} alt={r.name} fill sizes="48px" className="object-cover" />
              </div>
              <div>
                <p className="font-bold text-gray-800">{r.name}</p>
                <p className="text-sm text-gray-500">{r.role}</p>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border-2 border-green-300 text-green-600 hover:bg-green-100 transition-colors flex items-center justify-center font-bold"
            >
              ←
            </button>
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${i === current ? "bg-orange-500 w-6" : "bg-gray-300 w-2.5"}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border-2 border-green-300 text-green-600 hover:bg-green-100 transition-colors flex items-center justify-center font-bold"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
