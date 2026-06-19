"use client";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    parentName: "",
    phone: "",
    childName: "",
    childAge: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-14">
          <span className="text-orange-500 font-bold text-sm uppercase tracking-widest">
            Алоқа
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-800 mt-2">
            Ариза қолдиринг
          </h2>
          <div className="w-16 h-1 bg-orange-400 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact info */}
          <div className="space-y-6">
            <div className="bg-green-50 rounded-3xl p-6 border border-green-100">
              <h3 className="font-bold text-gray-800 text-lg mb-4">Боғланиш маълумотлари</h3>
              <div className="space-y-4">
                <a
                  href="tel:+998774430300"
                  className="flex items-center gap-3 text-gray-700 hover:text-green-700 transition-colors group"
                >
                  <span className="w-10 h-10 bg-green-100 group-hover:bg-green-200 rounded-full flex items-center justify-center text-lg transition-colors">📞</span>
                  <div>
                    <p className="text-xs text-gray-400">Телефон (йўлланмалар бўйича)</p>
                    <p className="font-bold">+998 77 443 03 00</p>
                  </div>
                </a>
                <a
                  href="https://t.me/anor5smena"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-700 hover:text-blue-600 transition-colors group"
                >
                  <span className="w-10 h-10 bg-blue-100 group-hover:bg-blue-200 rounded-full flex items-center justify-center text-lg transition-colors">✈️</span>
                  <div>
                    <p className="text-xs text-gray-400">Telegram</p>
                    <p className="font-bold">@anor5smena</p>
                  </div>
                </a>
                <div className="flex items-center gap-3 text-gray-700">
                  <span className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-lg">📍</span>
                  <div>
                    <p className="text-xs text-gray-400">Манзил</p>
                    <p className="font-bold">Бўстонлиқ тумани, Думалоқ ҚФЙ</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="rounded-3xl overflow-hidden border border-green-100 shadow-sm">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2996.0!2d69.807777!3d41.489944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDI5JzIzLjgiTiA2OcKwNDgnMjguMCJF!5e0!3m2!1suz!2suz!4v1234567890"
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="ANOR лагери харитаси"
              />
            </div>
          </div>

          {/* Form */}
          <div className="bg-green-50 rounded-3xl p-8 border border-green-100">
            {submitted ? (
              <div className="text-center py-10">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Раҳмат!</h3>
                <p className="text-gray-600">Аризангиз қабул қилинди. Тез орада сиз билан боғланамиз.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Ота-она исми *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Исм Фамилия"
                    value={form.parentName}
                    onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                    className="w-full border border-green-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-400 bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Телефон рақам *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+998 __ ___ __ __"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full border border-green-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-400 bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Бола исми *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Болангизнинг исми"
                    value={form.childName}
                    onChange={(e) => setForm({ ...form, childName: e.target.value })}
                    className="w-full border border-green-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-400 bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Бола ёши *
                  </label>
                  <select
                    required
                    value={form.childAge}
                    onChange={(e) => setForm({ ...form, childAge: e.target.value })}
                    className="w-full border border-green-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-400 bg-white"
                  >
                    <option value="">Ёшни танланг</option>
                    {[7, 8, 9, 10, 11, 12, 13, 14].map((age) => (
                      <option key={age} value={age}>{age} ёш</option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-400 text-white font-bold py-4 rounded-2xl transition-all duration-300 hover:scale-105 shadow-lg mt-2"
                >
                  Ариза юбориш 🚀
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
