"use client";
import Image from "next/image";
import AnimatedCounter from "./AnimatedCounter";
import FadeIn from "./FadeIn";
import { useLang } from "../context/LanguageContext";

const statValues = [
  { value: "10",  unit: "га" },
  { value: "60",  unit: "км" },
  { value: "6",   unit: "" },
  { value: "230", unit: "" },
];

const campPhotos = [
  { src: "https://minio.oromgohlar.uz/campuz-s3-prod/media/camp_images/photo_2025-04-24_18-13-02.jpg", alt: "ANOR camp" },
  { src: "https://minio.oromgohlar.uz/campuz-s3-prod/media/camp_images/photo_2024-08-20_02-15-39.jpg", alt: "Camp life" },
  { src: "https://minio.oromgohlar.uz/campuz-s3-prod/media/camp_images/photo_2025-04-24_18-12-41.jpg", alt: "Camp territory" },
];

export default function About() {
  const { t } = useLang();

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white to-green-50">
      <div className="max-w-6xl mx-auto px-4">
        <FadeIn direction="up">
          <div className="text-center mb-14">
            <span className="text-orange-500 font-bold text-sm uppercase tracking-widest">{t.about.tag}</span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-800 mt-2">{t.about.title}</h2>
            <div className="w-16 h-1 bg-orange-400 mx-auto mt-4 rounded-full" />
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-14">
          <FadeIn direction="left">
            <div className="space-y-5 text-gray-700 leading-relaxed text-base">
              <p><strong className="text-green-700">{t.about.title}</strong> — {t.about.p1}</p>
              <p>{t.about.p2}</p>
              <p>{t.about.p3}</p>
              <p>{t.about.p4}</p>
            </div>
          </FadeIn>
          <FadeIn direction="right">
            <div className="grid grid-cols-2 gap-5">
              {statValues.map((s, i) => (
                <FadeIn key={i} delay={i * 100} direction="up">
                  <AnimatedCounter value={s.value} unit={s.unit} label={t.about.stats[i]} />
                </FadeIn>
              ))}
            </div>
          </FadeIn>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {campPhotos.map((img, i) => (
            <FadeIn key={img.src} delay={i * 150} direction="up">
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-md group">
                <Image src={img.src} alt={img.alt} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-green-900/0 group-hover:bg-green-900/20 transition-colors duration-300" />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
