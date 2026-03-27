import { Code2, Smartphone, Cloud, Headphones, Rocket, Lock } from "lucide-react";

const features = [
  {
    icon: Code2,
    title: "Веб-разработка",
    description: "Создание современных веб-приложений, корпоративных порталов и SaaS-платформ с использованием передовых технологий.",
  },
  {
    icon: Smartphone,
    title: "Мобильная разработка",
    description: "Нативные и кроссплатформенные мобильные приложения для iOS и Android с безупречным UX.",
  },
  {
    icon: Cloud,
    title: "Облачные решения",
    description: "Проектирование и внедрение масштабируемой облачной инфраструктуры для вашего бизнеса.",
  },
  {
    icon: Rocket,
    title: "MVP и стартапы",
    description: "Быстрая разработка минимально жизнеспособного продукта для проверки бизнес-гипотез.",
  },
  {
    icon: Lock,
    title: "Безопасность",
    description: "Комплексный аудит безопасности, защита от уязвимостей и соответствие стандартам.",
  },
  {
    icon: Headphones,
    title: "Поддержка 24/7",
    description: "Техническая поддержка и развитие проектов после запуска. Всегда на связи.",
  },
];

export function FeaturesSection() {
  return (
    <section id="services" className="relative py-32 overflow-hidden bg-white">
      {/* Background Gradient */}
      <div className="absolute top-0 left-1/2 w-96 h-96 bg-blue-100/50 rounded-full blur-[128px] -translate-x-1/2" />
      
      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 backdrop-blur-sm mb-6">
            <span className="text-sm text-blue-700">Услуги</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Что мы делаем
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Полный цикл разработки от идеи до запуска и масштабирования вашего продукта
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl bg-white border border-gray-200 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-100/50 transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-12 h-12 mb-6 text-blue-600 group-hover:text-blue-700 transition-colors">
                <feature.icon className="w-full h-full" strokeWidth={1.5} />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}