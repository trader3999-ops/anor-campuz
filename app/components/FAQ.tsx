"use client";
import { useState } from "react";

const faqs = [
  {
    q: "Оромгоҳда дам олиш давомийлиги неча кун?",
    a: "Ҳар бир смена 12 кун давом этади. Барча сменалар 5 июндан 27 августгача бўлган муддат ичида ўтказилади.",
  },
  {
    q: "Гуруҳлар таркибидаги болалар сони қанча?",
    a: "Ҳар бир смена 230 нафар болани қамраб олади. Болалар 8–12 кишилик хоналарда жойлаштирилади, ҳар бир гуруҳда тажрибали тарбиячи ишлайди.",
  },
  {
    q: "Овқатланиш тартиби қандай?",
    a: "Болалар кунига 6 марта овқатланади: нонушта, иккинчи нонушта, тушлик, тушдан кейинги чой, кечки овқат ва тунги овқат. Барча таомлар сифатли ва фойдали маҳсулотлардан тайёрланади.",
  },
  {
    q: "Қандай ҳужжатлар керак?",
    a: "Болалар учун: туғилганлик гувоҳномаси нусхаси, тиббий маълумотнома (026-У шакли), вакцинация картаси. Ота-оналар учун: паспорт нусхаси ва йўлланма шартномаси.",
  },
  {
    q: "Тиббий хизмат қандай?",
    a: "Оромгоҳда доимий малакали тиббий ходим мавжуд. Тиббий хона замонавий жиҳозлар ва дори-дармонлар билан таъминланган. Шошилинч ёрдам кўрсатиш учун мутасадди идоралар билан алоқа ўрнатилган.",
  },
  {
    q: "Хавфсизлик чоралари қандай?",
    a: "Оромгоҳ ҳудуди видеокузатув тизими билан тўлиқ қамраб олинган. Ички ишлар вазирлиги, Миллий гвардия ва Фавқулодда вазиятлар вазирлиги ходимлари сутка давомида навбатда туради. Ҳудудга кириш-чиқиш тартиби қатъий назорат қилинади.",
  },
  {
    q: "Спорт инфратузилмалари қандай?",
    a: "Оромгоҳда теннис корти, волейбол майдончаси, баскетбол майдончаси, футбол майдони ва сузиш ҳавзаси мавжуд. Барча майдончаларда малакали мураббийлар ишлайди.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-20 bg-green-50">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-14">
          <span className="text-orange-500 font-bold text-sm uppercase tracking-widest">
            Саволлар
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-800 mt-2">
            Кўп бериладиган саволлар
          </h2>
          <div className="w-16 h-1 bg-orange-400 mx-auto mt-4 rounded-full" />
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-sm border border-green-100 overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between p-5 text-left hover:bg-green-50 transition-colors"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-semibold text-gray-800 pr-4">{faq.q}</span>
                <span className={`text-green-600 text-xl font-bold shrink-0 transition-transform duration-300 ${open === i ? "rotate-45" : ""}`}>
                  +
                </span>
              </button>
              {open === i && (
                <div className="px-5 pb-5 text-gray-600 leading-relaxed text-sm border-t border-green-100 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
