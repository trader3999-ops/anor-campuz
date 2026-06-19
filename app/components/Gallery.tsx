import Image from "next/image";
import FadeIn from "./FadeIn";

const photos = [
  {
    src: "https://minio.oromgohlar.uz/campuz-s3-prod/media/camp/story/images/07613031-19d3-465f-8e03-0e808082a505.jpg",
    alt: "Оромгоҳ тўгараклари",
    label: "Тўгараклар",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "https://minio.oromgohlar.uz/campuz-s3-prod/media/camp/story/images/d4173aa4-d480-4c3b-8012-7104c25eb411.jpg",
    alt: "Спорт машғулотлари",
    label: "Спорт",
    span: "",
  },
  {
    src: "https://minio.oromgohlar.uz/campuz-s3-prod/media/camp/story/images/18407a21-de8f-45fb-b3db-88b56749a676.jpg",
    alt: "Тадбирлар",
    label: "Тадбирлар",
    span: "",
  },
  {
    src: "https://minio.oromgohlar.uz/campuz-s3-prod/media/camp/story/images/e3bae521-8b77-414e-87f2-30bd764a706b.jpg",
    alt: "Смена очилиши",
    label: "Смена очилиши",
    span: "",
  },
  {
    src: "https://minio.oromgohlar.uz/campuz-s3-prod/media/camp_images/photo_2024-10-03_22-34-08.jpg",
    alt: "Оромгоҳ биноси",
    label: "Инфратузилма",
    span: "",
  },
  {
    src: "https://minio.oromgohlar.uz/campuz-s3-prod/media/camp/story/images/4f6a234b-8f41-4b9d-a075-f6203b36d59e.jpg",
    alt: "Болалар фаолияти",
    label: "Дам олиш",
    span: "",
  },
];

export default function Gallery() {
  return (
    <section className="py-20 bg-green-50">
      <div className="max-w-6xl mx-auto px-4">
        <FadeIn direction="up">
          <div className="text-center mb-14">
            <span className="text-orange-500 font-bold text-sm uppercase tracking-widest">
              Фотогалерея
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-800 mt-2">
              Оромгоҳ ҳаёти
            </h2>
            <div className="w-16 h-1 bg-orange-400 mx-auto mt-4 rounded-full" />
          </div>
        </FadeIn>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[200px]">
          {photos.map((photo, i) => (
            <FadeIn key={photo.label} delay={i * 80} direction="up">
              <div
                className={`relative rounded-3xl overflow-hidden shadow-md hover:shadow-2xl hover:scale-[1.03] transition-all duration-400 cursor-pointer group h-full ${photo.span}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width:768px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-white font-bold text-sm md:text-base drop-shadow">
                    {photo.label}
                  </span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
