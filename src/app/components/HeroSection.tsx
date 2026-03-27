import { ArrowRight, Sparkles } from "lucide-react";
import type { CSSProperties } from "react";
import { useEffect, useState } from "react";
import rocket from "../../../content/rocket.png";
import unicorn from "../../../content/unicorn.png";
import target from "../../../content/target.png";
import laptop from "../../../content/laptop.png";
import phone from "../../../content/smartphone.png";
import gear from "../../../content/gear.png";
import coins from "../../../content/coins.png";

const floatingElements = [
  {
    name: "unicorn",
    image: unicorn,
    alt: "",
    className: "left-[-1.5rem] top-28 hidden xl:block",
    imageClassName:
      "w-72 opacity-80 drop-shadow-[0_22px_44px_rgba(145,185,80,0.18)]",
    duration: "9s",
    delay: "0.2s",
    y: "-14px",
  },
  {
    name: "rocket",
    image: rocket,
    alt: "",
    className: "left-[18%] top-14 hidden lg:block",
    imageClassName:
      "w-80 xl:w-[22rem] opacity-95 drop-shadow-[0_26px_68px_rgba(122,170,52,0.2)]",
    duration: "10s",
    delay: "0.4s",
    y: "-16px",
  },
  {
    name: "target",
    image: target,
    alt: "",
    className: "right-[2%] top-24 hidden lg:block",
    imageClassName:
      "w-36 xl:w-40 opacity-72 drop-shadow-[0_20px_44px_rgba(145,185,80,0.16)]",
    duration: "8.5s",
    delay: "0.1s",
    y: "-10px",
  },
  {
    name: "laptop",
    image: laptop,
    alt: "",
    className: "right-[-5rem] top-[18rem] hidden xl:block",
    imageClassName:
      "w-[21rem] opacity-65 drop-shadow-[0_22px_52px_rgba(40,56,23,0.16)]",
    duration: "11s",
    delay: "0.6s",
    y: "-10px",
  },
  {
    name: "gear",
    image: gear,
    alt: "",
    className: "left-[0%] bottom-40 hidden lg:block",
    imageClassName:
      "w-36 xl:w-40 opacity-55 drop-shadow-[0_18px_36px_rgba(67,89,26,0.12)]",
    duration: "10.5s",
    delay: "0.3s",
    y: "-8px",
  },
  {
    name: "phone",
    image: phone,
    alt: "",
    className: "left-[8%] bottom-10 hidden md:block",
    imageClassName:
      "w-36 lg:w-40 opacity-76 drop-shadow-[0_20px_48px_rgba(77,110,28,0.16)]",
    duration: "9.5s",
    delay: "0.8s",
    y: "-12px",
  },
  {
    name: "coins",
    image: coins,
    alt: "",
    className: "right-[-1%] bottom-20 hidden lg:block",
    imageClassName:
      "w-[10.5rem] xl:w-48 opacity-72 drop-shadow-[0_20px_44px_rgba(145,185,80,0.14)]",
    duration: "10.5s",
    delay: "0.9s",
    y: "-10px",
  },
];

const typingWords = [
  "Строим.",
  "Экспериментируем.",
  "Инновации.",
  "Мечты.",
  "Будущее.",
];

export function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);
  const [letterIndex, setLetterIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = typingWords[wordIndex];
    let timeoutId: number;

    if (!isDeleting && letterIndex < currentWord.length) {
      timeoutId = window.setTimeout(() => {
        setLetterIndex((current) => current + 1);
      }, 95);
    } else if (!isDeleting && letterIndex === currentWord.length) {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(true);
      }, 1300);
    } else if (isDeleting && letterIndex > 0) {
      timeoutId = window.setTimeout(() => {
        setLetterIndex((current) => current - 1);
      }, 55);
    } else {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(false);
        setWordIndex((current) => (current + 1) % typingWords.length);
      }, 260);
    }

    return () => window.clearTimeout(timeoutId);
  }, [isDeleting, letterIndex, wordIndex]);

  const typedWord = typingWords[wordIndex].slice(0, letterIndex);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-white via-blue-50/30 to-white">
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-200/40 rounded-full blur-[128px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-green-200/40 rounded-full blur-[128px]" />

      <div className="pointer-events-none absolute inset-0">
        {floatingElements.map((element) => (
          <div key={element.name} className={`absolute ${element.className}`}>
            <img
              src={element.image}
              alt={element.alt}
              aria-hidden="true"
              className={`barion-floating-element ${element.imageClassName}`}
              style={
                {
                  "--barion-float-duration": element.duration,
                  "--barion-float-delay": element.delay,
                  "--barion-float-y": element.y,
                } as CSSProperties
              }
            />
          </div>
        ))}
      </div>
      
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12 py-32 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-blue-200 backdrop-blur-sm mb-8 shadow-sm">
          <Sparkles className="w-4 h-4 text-blue-600" />
          <span className="text-sm text-gray-700">Стартап студия • От идеи до результата</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 max-w-5xl mx-auto">
          <span className="bg-gradient-to-r from-blue-600 via-green-500 to-blue-600 bg-clip-text text-transparent">
            barion.ai
          </span>
          <br />
          <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
            Стартап студия
          </span>
        </h1>

        <div className="mb-8 flex h-10 items-center justify-center md:h-12">
          <div className="inline-flex items-center text-xl font-medium text-gray-700 md:text-2xl">
            <span>{typedWord}</span>
            <span className="ml-1 inline-block h-7 w-px animate-pulse bg-blue-500 md:h-8" />
          </div>
        </div>

        {/* Subheading */}
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-12">
          Полный цикл разработки: от MVP до масштабирования и выхода на международные рынки.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://wa.me/77477444744"
            target="_blank"
            rel="noopener noreferrer"
            className="group px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-green-500 text-white font-medium hover:shadow-2xl hover:shadow-green-500/30 transition-all flex items-center gap-2"
          >
            Обсудить проект
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#cases"
            className="px-8 py-4 rounded-xl bg-white border border-gray-200 text-gray-900 font-medium hover:bg-gray-50 shadow-sm transition-all"
          >
            Смотреть кейсы
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 max-w-4xl mx-auto">
          {[
            { label: "стеков технологий", value: "10+" },
            { label: "Лет опыта команды", value: "15+" },
            { label: "стран присутствия", value: "7" },
            { label: "довольных клиентов", value: "75" },
          ].map((stat) => (
            <div key={stat.label} className="p-6 rounded-2xl bg-white/80 border border-gray-200 backdrop-blur-sm shadow-sm">
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
