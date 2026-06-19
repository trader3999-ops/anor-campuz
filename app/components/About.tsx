import Image from "next/image";
import AnimatedCounter from "./AnimatedCounter";
import FadeIn from "./FadeIn";

const stats = [
  { value: "10", unit: "га",    label: "Ҳудуд майдони" },
  { value: "60", unit: "км",    label: "Тошкентдан масофа" },
  { value: "6",  unit: "марта", label: "Кунлик овқатланиш" },
  { value: "230",unit: "",      label: "Болалар (смена)" },
];

const campPhotos = [
  { src: "https://minio.oromgohlar.uz/campuz-s3-prod/media/camp_images/photo_2025-04-24_18-13-02.jpg",  alt: "ANOR оромгоҳи" },
  { src: "https://minio.oromgohlar.uz/campuz-s3-prod/media/camp_images/photo_2024-08-20_02-15-39.jpg",  alt: "Болалар оромгоҳда" },
  { src: "https://minio.oromgohlar.uz/campuz-s3-prod/media/camp_images/photo_2025-04-24_18-12-41.jpg",  alt: "Оромгоҳ ҳудуди" },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white to-green-50">
      <div className="max-w-6xl mx-auto px-4">
        <FadeIn direction="up">
          <div className="text-center mb-14">
            <span className="text-orange-500 font-bold text-sm uppercase tracking-widest">
              Биз ҳақимизда
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-800 mt-2">
              "ANOR" оромгоҳи
            </h2>
            <div className="w-16 h-1 bg-orange-400 mx-auto mt-4 rounded-full" />
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-14">
          <FadeIn direction="left">
            <div className="space-y-5 text-gray-700 leading-relaxed text-base">
              <p>
                <strong className="text-green-700">"ANOR" оромгоҳи</strong> — 7 ёшдан 14 ёшгача бўлган болалар
                учун мўлжалланган ёзги соғломлаштириш оромгоҳи бўлиб, Тошкентдан 60 км масофада,
                тоғ этакларида жойлашган экологик тоза ҳудудда жойлашган. Оромгоҳ ҳудуди 10 гектарни
                ташкил этади ва дарахтлар соясида жойлашиб, дам олиш ва соғломлашиш учун қулай ва
                тинч муҳит яратади.
              </p>
              <p>
                Болалар барча қулайликларга эга бўлган шинам ва жиҳозланган биноларда, 8–12 кишига
                мўлжалланган хоналарда жойлаштирилади. Ошхонада кунига олти маҳал тўлиқ, турли ва
                фойдали таомлар билан овқатланиш ташкил этилган.
              </p>
              <p>
                Болалар хавфсизлиги — бизнинг устувор вазифамиз. Оромгоҳ ҳудуди видеокузатув тизими
                билан жиҳозланган ҳамда Ички ишлар вазирлиги, Миллий гвардия ва Фавқулодда вазиятлар
                вазирлиги ходимлари томонидан сутка давомида қўриқланади.
              </p>
              <p>
                Ҳар бир кун қизиқарли тадбирларга бой: актёрлик маҳорати, мусиқа, хореография,
                робототехника, ҳунармандчилик бўйича машғулотлар. Теннис, волейбол, баскетбол ва
                футбол майдончалари мавжуд.
              </p>
            </div>
          </FadeIn>

          {/* Animated counters */}
          <FadeIn direction="right">
            <div className="grid grid-cols-2 gap-5">
              {stats.map((s, i) => (
                <FadeIn key={s.label} delay={i * 100} direction="up">
                  <AnimatedCounter value={s.value} unit={s.unit} label={s.label} />
                </FadeIn>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* Photo strip */}
        <div className="grid grid-cols-3 gap-4">
          {campPhotos.map((img, i) => (
            <FadeIn key={img.src} delay={i * 150} direction="up">
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-md group">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width:768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-green-900/0 group-hover:bg-green-900/20 transition-colors duration-300" />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
