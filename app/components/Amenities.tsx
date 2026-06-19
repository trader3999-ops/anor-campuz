import Image from "next/image";
import FadeIn from "./FadeIn";

const items = [
  {
    icon: "https://minio.oromgohlar.uz/campuz-s3-prod/media/amenities/playground.png",
    title: "Ўйин майдончалари",
    desc: "Болалар учун хавфсиз ва замонавий ўйин зоналари",
  },
  {
    icon: "https://minio.oromgohlar.uz/campuz-s3-prod/media/amenities/friendship.png",
    title: "Интерактив тўгараклар",
    desc: "Робототехника, мусиқа, рассомлик ва хореография",
  },
  {
    icon: "https://minio.oromgohlar.uz/campuz-s3-prod/media/amenities/climbing.png",
    title: "Экскурсияларни ташкил этиш",
    desc: "Тоғлар ва табиат қўйнида қизиқарли саёҳатлар",
  },
  {
    icon: "https://minio.oromgohlar.uz/campuz-s3-prod/media/amenities/cctv.png",
    title: "Видеокузатув",
    desc: "Ҳудуд бўйлаб 24/7 онлайн кузатув тизими",
  },
  {
    icon: "https://minio.oromgohlar.uz/campuz-s3-prod/media/amenities/shield.png",
    title: "Кучайтирилган хавфсизлик",
    desc: "ИИВ, Миллий гвардия ва ФВВ ходимлари",
  },
  {
    icon: "https://minio.oromgohlar.uz/campuz-s3-prod/media/amenities/meal.png",
    title: "Кунига 6 маҳал овқат",
    desc: "Тўлиқ, турли ва фойдали таомлар дастури",
  },
];

export default function Amenities() {
  return (
    <section className="py-20 bg-green-50">
      <div className="max-w-6xl mx-auto px-4">
        <FadeIn direction="up">
          <div className="text-center mb-14">
            <span className="text-orange-500 font-bold text-sm uppercase tracking-widest">
              Хизматлар
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-800 mt-2">
              Қулайликлар ва имкониятлар
            </h2>
            <div className="w-16 h-1 bg-orange-400 mx-auto mt-4 rounded-full" />
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <FadeIn key={item.title} delay={i * 80} direction="up">
              <div className="bg-white rounded-3xl p-7 shadow-sm border border-green-100 hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group flex gap-5 items-start h-full">
                <div className="relative w-14 h-14 shrink-0 group-hover:scale-125 group-hover:rotate-6 transition-transform duration-300">
                  <Image src={item.icon} alt={item.title} fill sizes="56px" className="object-contain" />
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
