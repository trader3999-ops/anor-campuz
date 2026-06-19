"use client";
import { useState } from "react";
import { useLang } from "../context/LanguageContext";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const { t } = useLang();

  return (
    <section className="py-20 bg-green-50">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-14">
          <span className="text-orange-500 font-bold text-sm uppercase tracking-widest">{t.faq.tag}</span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-800 mt-2">{t.faq.title}</h2>
          <div className="w-16 h-1 bg-orange-400 mx-auto mt-4 rounded-full" />
        </div>
        <div className="space-y-3">
          {t.faq.items.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-sm border border-green-100 overflow-hidden">
              <button className="w-full flex items-center justify-between p-5 text-left hover:bg-green-50 transition-colors" onClick={() => setOpen(open === i ? null : i)}>
                <span className="font-semibold text-gray-800 pr-4">{faq.q}</span>
                <span className={`text-green-600 text-xl font-bold shrink-0 transition-transform duration-300 ${open === i ? "rotate-45" : ""}`}>+</span>
              </button>
              {open === i && (
                <div className="px-5 pb-5 text-gray-600 leading-relaxed text-sm border-t border-green-100 pt-4">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
