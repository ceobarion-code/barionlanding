import { Newspaper } from "lucide-react";

const articles = [
  {
    outlet: "centras group",
    title: "После K-PRO у нас стали появляться крупные проекты",
    date: "15 апреля 2024",
    url: "https://centras.kz/posle-k-pro-u-nas-stali-poyavlyatsya-krupnye-kontrakty/",
  },
  {
    outlet: "er10.kz",
    title: "Стратегия, инвестиции, рост",
    date: "06 февраля 2024",
    url: "https://er10.kz/read/analitika/startapy/strategija-investicii-rost-artur-krivcov-o-vedenii-startap-studii/",
  },
  {
    outlet: "Телеканал 24.kz",
    title: "Что умеет интерактивный виртуальный собеседник | Цифровой Казахстан",
    date: "2 апреля 2021",
    url: "https://www.youtube.com/watch?v=dOyNN36qzCA",
  },
];

export function MediaSection() {
  return (
    <section className="relative py-32 overflow-hidden bg-white">
      {/* Background Gradient */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-fuchsia-100/50 rounded-full blur-[128px]" />
      
      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 backdrop-blur-sm mb-6">
            <Newspaper className="w-4 h-4 text-blue-600" />
            <span className="text-sm text-blue-700">Пресса</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              СМИ о нас
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ведущие издания пишут о наших проектах и достижениях
          </p>
        </div>

        {/* Featured Articles */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {articles.map((article, index) => (
              <a
                key={index}
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-6 rounded-xl bg-white border border-gray-200 hover:border-violet-300 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="text-sm font-medium text-violet-600 mb-2">
                      {article.outlet}
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-violet-600 transition-colors">
                      {article.title}
                    </h4>
                    <div className="text-sm text-gray-500">{article.date}</div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-violet-50 flex items-center justify-center text-violet-600 group-hover:bg-violet-100 transition-colors flex-shrink-0">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
