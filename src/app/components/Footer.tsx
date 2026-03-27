import logo from "../../../content/logo1.png";

const footerLinks = {
  Услуги: ["Веб-разработка", "Мобильные приложения", "Облачные решения", "MVP", "Аутсорсинг"],
  Компания: ["О нас", "Команда", "Карьера", "Блог", "Партнеры"],
  Ресурсы: ["Кейсы", "Технологии", "FAQ", "Контакты", "Поддержка"],
  Правовое: ["Политика конфиденциальности", "Условия использования", "Договор", "Реквизиты"],
};

export function Footer() {
  return (
    <footer className="relative border-t border-gray-200 mt-32 bg-white">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-50/50" />
      
      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12 py-16">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <img
              src={logo}
              alt="Barion"
              className="mb-4 h-10 w-auto object-contain"
            />
            <p className="text-gray-600 mb-6 max-w-sm">
              IT-агентство полного цикла. Создаем цифровые продукты, которые работают на результат.
            </p>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-gray-900 font-semibold mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href={category === "Услуги" ? "/#cases" : "https://studio.barion.ai/nehabar"}
                      className="text-gray-600 hover:text-gray-900 transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-600">
            © 2026 Barion. Все права защищены.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-600">
            <a href="https://studio.barion.ai/nehabar" className="hover:text-gray-900 transition-colors">
              Политика конфиденциальности
            </a>
            <a href="https://studio.barion.ai/nehabar" className="hover:text-gray-900 transition-colors">
              Условия использования
            </a>
            <a href="https://studio.barion.ai/nehabar" className="hover:text-gray-900 transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
