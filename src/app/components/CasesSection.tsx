import { ArrowRight, ExternalLink } from "lucide-react";
import tulparScreen from "../../../content/screen_tulpar.png";
import cityGlowScreen from "../../../content/srceen_cityglow.png";
import nqzScreen from "../../../content/screen_nqz.png";
import idashScreen from "../../../content/screen_idash.png";

const cases = [
  {
    title: "Автомаркетплейс Q4Tulpar.kz",
    category: "Marketplace",
    description:
      "Платформа для покупки и подбора автомобилей с каталогом, фильтрацией и витриной актуальных предложений.",
    image: tulparScreen,
    href: "https://q4tulpar.kz/#/",
  },
  {
    title: "CityGlow",
    category: "AdTech",
    description:
      "Сервис для бронирования наружной рекламы с цифровым каталогом экранов и удобным выбором рекламных площадок.",
    image: cityGlowScreen,
    href: "https://cityglow.kz",
  },
  {
    title: "NQZ Secure",
    category: "Cybersecurity",
    description:
      "Антивирус для Windows с интерфейсом для сканирования, защиты устройства и управления безопасностью системы.",
    image: nqzScreen,
    href: "https://nqzsecure.kz",
  },
  {
    title: "iDash Super App",
    category: "HealthTech",
    description:
      "Цифровое приложение для женщин и семей, которое помогает хранить и удобно управлять медицинскими документами, включая карту беременности и паспорт вакцинации.",
    image: idashScreen,
    href: "https://idash.kz",
  },
];

export function CasesSection() {
  return (
    <section id="cases" className="relative py-32 overflow-hidden bg-gray-50">
      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-violet-200 backdrop-blur-sm mb-6 shadow-sm">
            <span className="text-sm text-violet-700">Портфолио</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Наши кейсы
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Проекты, которые помогли нашим клиентам достичь бизнес-целей
          </p>
        </div>

        {/* Cases Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
          {cases.map((caseItem, index) => (
            <a
              key={index}
              href={caseItem.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl bg-white border border-gray-200 overflow-hidden hover:shadow-2xl hover:shadow-violet-100/50 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden bg-gray-100">
                <img
                  src={caseItem.image}
                  alt={caseItem.title}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 px-3 py-1.5 rounded-lg bg-white/90 backdrop-blur-sm text-xs font-medium text-gray-700">
                  {caseItem.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {caseItem.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {caseItem.description}
                </p>
                {/* Link */}
                <div className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium text-sm group-hover:gap-3 transition-all">
                  Подробнее
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <a
            href="https://wa.me/77477444744"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white font-medium hover:shadow-xl hover:shadow-violet-500/30 transition-all inline-flex items-center gap-2"
          >
            Хочу также
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
