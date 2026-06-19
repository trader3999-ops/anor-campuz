const badges = [
  { icon: "📍", label: "Жойлашуви", value: "Бўстонлиқ тумани, Думалоқ ҚФЙ" },
  { icon: "🗣️", label: "Мулоқот тили", value: "Рус / Ўзбек" },
  { icon: "🎂", label: "Ёш", value: "7–14 ёш" },
  { icon: "👦", label: "Сменадаги болалар", value: "230 нафар" },
  { icon: "✈️", label: "Telegram", value: "@anor5smena", isLink: true, href: "https://t.me/anor5smena" },
];

export default function InfoBadges() {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-4">
          {badges.map((b) => (
            <div
              key={b.label}
              className="flex items-center gap-3 bg-green-50 border border-green-100 rounded-2xl px-5 py-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="text-2xl">{b.icon}</span>
              <div>
                <p className="text-xs text-gray-500 font-medium">{b.label}</p>
                {b.isLink ? (
                  <a
                    href={b.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-orange-500 hover:underline"
                  >
                    {b.value}
                  </a>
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
