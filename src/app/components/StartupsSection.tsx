import { Rocket, TrendingUp, Users, Zap, Globe } from "lucide-react";

const startups = [
  {
    icon: TrendingUp,
    name: "Simple",
    category: "AR/VR",
    description: "AR/VR виджеты для мебельных и строительных компаний",
    status: "Активный продукт",
    metrics: ["AR/VR", "B2B"],
    gradient: "from-blue-500 to-cyan-500",
    href: "https://ikigai.kz/armchair",
    external: true,
  },
  {
    icon: Users,
    name: "sabaqtar",
    category: "EdTech",
    description: "EdTech платформа со встроенными ИИ-инструментами",
    status: "Активный продукт",
    metrics: ["EdTech", "AI tools"],
    gradient: "from-green-500 to-emerald-500",
    href: "https://app.barion.ai/#/home",
    external: true,
  },
  {
    icon: Zap,
    name: "Bonsai",
    category: "HealthTech",
    description: "Цифровой мониторинг здоровья и эффективности персонала",
    status: "Активный продукт",
    metrics: ["HealthTech", "HR"],
    gradient: "from-orange-500 to-amber-500",
    href: "https://bonsai.barion.ai",
    external: true,
  },
  {
    icon: Globe,
    name: "nehabar",
    category: "Voice AI",
    description: "Голосовой AI-консультант со встроенной телефонией",
    status: "Активный продукт",
    metrics: ["Voice AI", "Telephony"],
    gradient: "from-purple-500 to-pink-500",
    href: "https://studio.barion.ai/nehabar",
    external: false,
  },
];

export function StartupsSection() {
  return (
    <section id="startups" className="relative py-32 overflow-hidden bg-gray-50">
      {/* Background Gradient */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-blue-100/40 rounded-full blur-[128px]" />
      <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-green-100/40 rounded-full blur-[128px]" />
      
      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-blue-200 backdrop-blur-sm mb-6 shadow-sm">
            <Rocket className="w-4 h-4 text-blue-600" />
            <span className="text-sm text-blue-700">Наши разработки</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Наши стартапы
            </span>
          </h2>
        </div>

        {/* Startups Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {startups.map((startup, index) => (
            <a
              key={index}
              href={startup.href}
              target={startup.external ? "_blank" : undefined}
              rel={startup.external ? "noopener noreferrer" : undefined}
              className="group block rounded-2xl bg-white border border-gray-200 overflow-hidden hover:shadow-2xl hover:shadow-blue-100/50 transition-all duration-300"
            >
              {/* Header with Icon */}
              <div className="p-6 pb-4">
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${startup.gradient} mb-4 group-hover:scale-110 transition-transform`}>
                  <startup.icon className="w-7 h-7 text-white" />
                </div>

                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {startup.name}
                  </h3>
                  <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-medium">
                    {startup.category}
                  </span>
                </div>

                <p className="text-gray-600 leading-relaxed mb-4">
                  {startup.description}
                </p>

                {/* Status Badge */}
                <div className="inline-flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-sm text-gray-700 font-medium">{startup.status}</span>
                </div>

                {/* Metrics */}
                <div className="flex flex-wrap gap-2">
                  {startup.metrics.map((metric, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-lg bg-gray-50 text-xs font-medium text-gray-700 border border-gray-200"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                <div className="w-full text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors">
                  Узнать подробнее →
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-block p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-green-50 border border-blue-200">
            <h3 className="text-2xl font-semibold text-gray-900 mb-3">
              Есть идея для стартапа?
            </h3>
            <p className="text-gray-600 mb-6 max-w-xl">
              Мы поможем превратить вашу идею в успешный продукт. Полный цикл: от MVP до масштабирования.
            </p>
            <a
              href="https://wa.me/77477444744"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-green-500 text-white font-medium hover:shadow-2xl hover:shadow-green-500/30 transition-all inline-flex items-center justify-center"
            >
              Обсудить идею
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
