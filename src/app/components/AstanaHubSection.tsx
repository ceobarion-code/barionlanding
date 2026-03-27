import { Building2, CheckCircle2, ExternalLink } from "lucide-react";
import astanaHubLogo from "../../../content/astana-hub.png";

const benefits = [
  "Налоговые льготы до 10 лет",
  "Упрощенная регистрация бизнеса",
  "Доступ к инвестициям и грантам",
  "Нетворкинг с международными компаниями",
  "Менторская поддержка экспертов",
  "Современная инфраструктура и офисы",
];

export function AstanaHubSection() {
  return (
    <section className="relative py-32 overflow-hidden bg-gradient-to-b from-white via-green-50/20 to-white">
      {/* Background Elements */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-green-200/30 rounded-full blur-[128px] -translate-y-1/2" />
      
      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-green-200 backdrop-blur-sm mb-6 shadow-sm">
              <Building2 className="w-4 h-4 text-green-600" />
              <span className="text-sm text-green-700">Astana Hub</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                Мы участники Astana Hub
              </span>
            </h2>
            
            <p className="text-lg text-gray-600 mb-6">
              Astana Hub — крупнейший технопарк Центральной Азии, объединяющий более 1000 IT-компаний и стартапов.
            </p>

            <p className="text-gray-600 mb-8">
              Мы помогаем стартапам и IT-компаниям стать резидентами Astana Hub <strong>под ключ</strong>: от подготовки документов до получения всех льгот и преимуществ.
            </p>

            {/* Benefits List */}
            <div className="space-y-3 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="http://barion.ai/ah"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-green-500 text-white font-medium hover:shadow-2xl hover:shadow-green-500/30 transition-all"
              >
                Узнать больше
                <ExternalLink className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/77776676777"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-xl bg-white border border-gray-200 text-gray-900 font-medium hover:bg-gray-50 shadow-sm transition-all inline-flex items-center justify-center"
              >
                Стать участником
              </a>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative">
            {/* Main Card */}
            <div className="p-8 rounded-3xl bg-white border border-gray-200 shadow-xl relative overflow-hidden">
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-50/50 via-transparent to-blue-50/50" />
              
              <div className="relative">
                {/* Logo Placeholder */}
                <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center mb-6 p-3">
                  <img
                    src={astanaHubLogo}
                    alt="Astana Hub"
                    className="w-full h-full scale-110 object-contain"
                  />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Astana Hub
                </h3>
                <p className="text-gray-600 mb-6">
                  Международный технопарк IT-стартапов в столице Казахстана
                </p>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
                    <div className="text-2xl font-bold text-gray-900 mb-1">1000+</div>
                    <div className="text-sm text-gray-600">Резидентов</div>
                  </div>
                  <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
                    <div className="text-2xl font-bold text-gray-900 mb-1">50+</div>
                    <div className="text-sm text-gray-600">Стран</div>
                  </div>
                  <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
                    <div className="text-2xl font-bold text-gray-900 mb-1">$50M+</div>
                    <div className="text-sm text-gray-600">Инвестиций</div>
                  </div>
                  <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
                    <div className="text-2xl font-bold text-gray-900 mb-1">10 лет</div>
                    <div className="text-sm text-gray-600">Льготы</div>
                  </div>
                </div>

                {/* Feature Pills */}
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1.5 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                    0% налог на прибыль
                  </span>
                  <span className="px-3 py-1.5 rounded-full bg-blue-100 text-blue-700 text-xs font-medium">
                    Visa support
                  </span>
                  <span className="px-3 py-1.5 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                    Гранты до $50k
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -top-4 -right-4 px-6 py-3 rounded-xl bg-gradient-to-r from-green-500 to-blue-500 text-white font-semibold shadow-lg">
              Официальный партнер
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
