"use client";
import { useLang } from "../context/LanguageContext";

const icons = ["📍", "🗣️", "🎂", "👦", "✈️"];

export default function InfoBadges() {
  const { t } = useLang();
  const badges: { label: string; value: string; icon: string; isLink?: boolean; href?: string }[] = [
    { ...t.badges.location, icon: icons[0] },
    { ...t.badges.language, icon: icons[1] },
    { ...t.badges.age, icon: icons[2] },
    { ...t.badges.children, icon: icons[3] },
    { ...t.badges.telegram, icon: icons[4], isLink: true, href: "https://t.me/anor5smena" },
  ];

  return (
    <section className="py-10 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-4">
          {badges.map((b) => (
            <div key={b.label} className="flex items-center gap-3 bg-green-50 border border-green-100 rounded-2xl px-5 py-4 shadow-sm hover:shadow-md transition-shadow">
              <span className="text-2xl">{b.icon}</span>
              <div>
                <p className="text-xs text-gray-500 font-medium">{b.label}</p>
                {b.isLink ? (
                  <a href={b.href} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-orange-500 hover:underline">{b.value}</a>
                ) : (
                  <p className="text-sm font-bold text-gray-800">{b.value}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
