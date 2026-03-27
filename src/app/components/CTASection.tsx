import { ArrowRight, Mail } from "lucide-react";

export function CTASection() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-green-50/30 to-gray-50" />
      <div className="absolute left-1/4 top-1/2 w-96 h-96 bg-blue-200/40 rounded-full blur-[128px] -translate-y-1/2" />
      <div className="absolute right-1/4 top-1/2 w-96 h-96 bg-green-200/40 rounded-full blur-[128px] -translate-y-1/2" />
      
      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          {/* Main CTA Card */}
          <div className="p-12 md:p-16 rounded-3xl bg-white/80 border border-gray-200 backdrop-blur-xl text-center relative overflow-hidden shadow-2xl">
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-transparent to-green-50/50" />
            
            <div className="relative">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-green-200 backdrop-blur-sm mb-6 shadow-sm">
                <Mail className="w-4 h-4 text-green-600" />
                <span className="text-sm text-gray-700">Бесплатная консультация</span>
              </div>

              {/* Heading */}
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                  Готовы обсудить проект?
                </span>
              </h2>

              {/* Description */}
              <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
                Оставьте заявку и получите бесплатную консультацию с нашим экспертом. 
                Обсудим ваши задачи и предложим оптимальное решение.
              </p>

              {/* CTA Buttons */}
              <div className="flex items-center justify-center">
                <a
                  href="https://wa.me/77477444744"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-green-500 text-white font-medium hover:shadow-2xl hover:shadow-green-500/30 transition-all flex items-center gap-2"
                >
                  Обсудить проект
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
