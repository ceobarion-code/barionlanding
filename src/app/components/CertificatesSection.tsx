import { Award, ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import draperCertificate from "../../../content/draper.png";
import huaweiCertificate from "../../../content/huawei.png";
import hubCertificate from "../../../content/hub.png";

const certificates = [
  {
    title: "Draper University Hero Training Program",
    organization: "Партнерский сертификат",
    image: draperCertificate,
  },
  {
    title: "Seeds for The Future Program",
    organization: "Технологический партнер",
    image: huaweiCertificate,
  },
  {
    title: "Сертификат участника",
    organization: "Astana Hub Tech Park",
    image: hubCertificate,
  },
];

export function CertificatesSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "center",
      skipSnaps: false,
    }
  );
  
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="relative py-32 overflow-hidden bg-white">
      {/* Background Gradient */}
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-100/40 rounded-full blur-[128px] -translate-x-1/2 -translate-y-1/2" />
      
      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-blue-200 backdrop-blur-sm mb-6 shadow-sm">
            <Award className="w-4 h-4 text-blue-600" />
            <span className="text-sm text-blue-700">Сертификаты</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Наши сертификаты
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Официальные партнерства и признание от ведущих мировых компаний и организаций
          </p>
        </div>

        {/* Slider */}
        <div className="relative max-w-4xl mx-auto">
          {/* Navigation Buttons */}
          <button
            onClick={scrollPrev}
            aria-label="Предыдущий сертификат"
            className="absolute left-2 md:-left-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/95 border border-gray-200 shadow-lg flex items-center justify-center hover:bg-gray-50 transition-all"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>
          
          <button
            onClick={scrollNext}
            aria-label="Следующий сертификат"
            className="absolute right-2 md:-right-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/95 border border-gray-200 shadow-lg flex items-center justify-center hover:bg-gray-50 transition-all"
          >
            <ChevronRight className="w-6 h-6 text-gray-700" />
          </button>

          {/* Embla Carousel */}
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {certificates.map((certificate, index) => (
                <div
                  key={index}
                  className="flex-[0_0_100%] min-w-0 px-4"
                >
                  <div className="rounded-[2rem] bg-white/90 border border-gray-200 overflow-hidden shadow-xl shadow-blue-100/40 mx-auto max-w-3xl">
                    {/* Certificate Image */}
                    <div className="aspect-[16/10] overflow-hidden bg-gradient-to-br from-gray-50 via-white to-blue-50 p-6 md:p-10">
                      <img
                        src={certificate.image}
                        alt={certificate.title}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    {/* Certificate Info */}
                    <div className="px-6 pb-6 md:px-8 md:pb-8">
                      <div className="flex flex-col gap-2 text-center">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {certificate.title}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {certificate.organization}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {certificates.map((_, index) => (
              <button
                key={index}
                onClick={() => emblaApi?.scrollTo(index)}
                aria-label={`Перейти к сертификату ${index + 1}`}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  index === selectedIndex
                    ? "bg-blue-600 w-8"
                    : "bg-blue-600/30 hover:bg-blue-600/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
