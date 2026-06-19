"use client";
import { useLang } from "../context/LanguageContext";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="bg-green-900 text-white py-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <div className="text-3xl font-black text-orange-400 mb-1">🍎 ANOR</div>
            <p className="text-green-300 text-xs max-w-xs">{t.footer.copyright}</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="flex gap-4">
              <a href="https://t.me/anor5smena" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 hover:bg-blue-500 rounded-full flex items-center justify-center text-lg transition-colors" title="Telegram">✈️</a>
              <a href="tel:+998774430300" className="w-10 h-10 bg-white/10 hover:bg-green-500 rounded-full flex items-center justify-center text-lg transition-colors" title="Phone">📞</a>
            </div>
            <p className="text-green-400 text-xs">+998 77 443 03 00</p>
          </div>
        </div>
        <div className="border-t border-green-700 mt-8 pt-6 text-center text-green-500 text-xs">{t.footer.rights}</div>
      </div>
    </footer>
  );
}
