import { Check } from "lucide-react";

const benefits = [
  "Прозрачное ценообразование без скрытых платежей",
  "Гибкая методология разработки (Agile/Scrum)",
  "Еженедельные отчеты о прогрессе проекта",
  "Техподдержка после запуска продукта",
  "Гарантия качества и соблюдения сроков",
  "Конфиденциальность и NDA",
];

export function BenefitsSection() {
  return (
    <section className="relative py-32 overflow-hidden bg-white">
      {/* Background Elements */}
      <div className="absolute right-0 top-1/2 w-96 h-96 bg-fuchsia-100/50 rounded-full blur-[128px]" />
      
      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 border border-green-200 backdrop-blur-sm mb-6">
              <span className="text-sm text-green-700">Преимущества</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                Почему выбирают нас
              </span>
            </h2>
            
            <p className="text-lg text-gray-600 mb-8">
              Мы не просто пишем код — мы создаем решения, которые помогают бизнесу расти. 
              Наш подход сочетает технологическую экспертизу и понимание бизнес-процессов.
            </p>

            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-green-100 to-green-50 border border-green-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-gray-700">{benefit}</span>
                </li>
              ))}
            </ul>

            <a
              href="https://wa.me/77477444744"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-green-500 text-white font-medium hover:shadow-2xl hover:shadow-green-500/30 transition-all"
            >
              Узнать больше
            </a>
          </div>

          {/* Right Visual */}
          <div className="relative">
            <div className="p-8 rounded-3xl bg-white border border-gray-200 shadow-xl">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-gradient-to-br from-violet-50 to-transparent border border-violet-200">
                  <div className="text-4xl font-bold text-gray-900 mb-2">3x</div>
                  <div className="text-sm text-gray-600">Быстрее запуск</div>
                </div>
                <div className="p-6 rounded-2xl bg-gradient-to-br from-fuchsia-50 to-transparent border border-fuchsia-200">
                  <div className="text-4xl font-bold text-gray-900 mb-2">40%</div>
                  <div className="text-sm text-gray-600">Экономия бюджета</div>
                </div>
                <div className="p-6 rounded-2xl bg-gradient-to-br from-violet-50 to-transparent border border-violet-200">
                  <div className="text-4xl font-bold text-gray-900 mb-2">24/7</div>
                  <div className="text-sm text-gray-600">Поддержка</div>
                </div>
                <div className="p-6 rounded-2xl bg-gradient-to-br from-fuchsia-50 to-transparent border border-fuchsia-200">
                  <div className="text-4xl font-bold text-gray-900 mb-2">100%</div>
                  <div className="text-sm text-gray-600">Качество кода</div>
                </div>
              </div>

              {/* Testimonial */}
              <div className="mt-8 p-6 rounded-2xl bg-gray-50 border border-gray-200">
                <p className="text-gray-700 italic leading-relaxed mb-4">
                  "Наша компания работает с barion.ai почти год. За период работы мы убедились в исключительной компетентности и экспертности сотрудников данной компании. Так же хотелось бы отметить высокий уровень вовлеченности в процессы и самоотдачу сотрудников и руководства компании во всех кейсах."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500" />
                  <div>
                    <div className="text-sm font-medium text-gray-900">Арман Утегенов</div>
                    <div className="text-xs text-gray-600">TOO Ordes</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Element */}
            <div className="absolute -top-6 -right-6 w-24 h-24 rounded-2xl bg-gradient-to-br from-violet-300 to-fuchsia-300 opacity-20 blur-xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
