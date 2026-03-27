import { Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "../../../content/logo1.png";

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-gray-200/80">
      <div className="absolute inset-0 bg-white/80 backdrop-blur-xl" />
      
      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img
              src={logo}
              alt="Barion"
              className="h-8 md:h-9 w-auto object-contain"
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
              Услуги
            </a>
            <a href="#startups" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
              Стартапы
            </a>
            <a href="#cases" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
              Кейсы
            </a>
            <a href="#clients" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
              Клиенты
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center">
            <a
              href="https://wa.me/77477444744"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 text-sm rounded-lg bg-gradient-to-r from-blue-500 to-green-400 text-white hover:shadow-lg hover:shadow-green-500/30 transition-all"
            >
              Обсудить проект
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-900"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl border-b border-gray-200">
            <div className="flex flex-col gap-4 p-6">
              <a href="#services" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Услуги
              </a>
              <a href="#startups" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Стартапы
              </a>
              <a href="#cases" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Кейсы
              </a>
              <a href="#clients" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Клиенты
              </a>
              <div className="pt-4 border-t border-gray-200 flex flex-col gap-3">
                <a
                  href="https://wa.me/77477444744"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2 text-sm rounded-lg bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white text-center"
                >
                  Обсудить проект
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
