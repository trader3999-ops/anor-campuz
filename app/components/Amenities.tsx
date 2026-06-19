"use client";
import Image from "next/image";
import FadeIn from "./FadeIn";
import { useLang } from "../context/LanguageContext";

const icons = [
  "https://minio.oromgohlar.uz/campuz-s3-prod/media/amenities/playground.png",
  "https://minio.oromgohlar.uz/campuz-s3-prod/media/amenities/friendship.png",
  "https://minio.oromgohlar.uz/campuz-s3-prod/media/amenities/climbing.png",
  "https://minio.oromgohlar.uz/campuz-s3-prod/media/amenities/cctv.png",
  "https://minio.oromgohlar.uz/campuz-s3-prod/media/amenities/shield.png",
  "https://minio.oromgohlar.uz/campuz-s3-prod/media/amenities/meal.png",
];

export default function Amenities() {
  const { t } = useLang();

  return (
    <section className="py-20 bg-green-50">
      <div className="max-w-6xl mx-auto px-4">
        <FadeIn direction="up">
          <div className="text-center mb-14">
            <span className="text-orange-500 font-bold text-sm uppercase tracking-widest">{t.amenities.tag}</span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-800 mt-2">{t.amenities.title}</h2>
            <div className="w-16 h-1 bg-orange-400 mx-auto mt-4 rounded-full" />
          </div>
        </FadeIn>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.amenities.items.map((item, i) => (
            <FadeIn key={i} delay={i * 80} direction="up">
              <div className="bg-white rounded-3xl p-7 shadow-sm border border-green-100 hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group flex gap-5 items-start h-full">
                <div className="relative w-14 h-14 shrink-0 group-hover:scale-125 group-hover:rotate-6 transition-transform duration-300">
                  <Image src={icons[i]} alt={item.title} fill sizes="56px" className="object-contain" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-800 mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
