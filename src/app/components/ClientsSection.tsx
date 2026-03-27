import { Building2 } from "lucide-react";
import ashleyLogo from "../../../content/ashley-logo.png";
import idashLogo from "../../../content/idash-logo.png";
import q4TulparLogo from "../../../content/q4tulpar-logo.png";
import autoYouLogo from "../../../content/autoyou-logo.png";
import ikigaiLogo from "../../../content/ikigai-logo.png";
import sdekLogo from "../../../content/sdek-logo.png";

const clientLogos = [
  {
    name: "Ashley Homestore",
    image: ashleyLogo,
    wrapperClassName: "xl:col-start-1 xl:row-start-1",
    panelClassName: "bg-white/95",
    cardClassName: "h-36 md:h-40",
    imageClassName: "max-h-22 md:max-h-24 w-auto",
  },
  {
    name: "iDash",
    image: idashLogo,
    wrapperClassName: "xl:col-start-2 xl:row-start-1",
    panelClassName: "bg-[#0b1220]",
    cardClassName: "h-40 md:h-44",
    imageClassName: "max-h-26 md:max-h-28 w-auto rounded-lg",
  },
  {
    name: "Q4 Tulpar Auto",
    image: q4TulparLogo,
    wrapperClassName: "xl:col-start-3 xl:row-start-1",
    panelClassName: "bg-white/95",
    cardClassName: "h-36 md:h-40",
    imageClassName: "max-h-22 md:max-h-24 w-auto",
  },
  {
    name: "AutoYou",
    image: autoYouLogo,
    wrapperClassName: "xl:col-start-1 xl:row-start-2",
    panelClassName: "bg-white/95",
    cardClassName: "h-36 md:h-40",
    imageClassName: "max-h-18 md:max-h-20 w-auto",
  },
  {
    name: "SDEK",
    image: sdekLogo,
    wrapperClassName: "xl:col-start-2 xl:row-start-2",
    panelClassName: "bg-white/95",
    cardClassName: "h-40 md:h-44",
    imageClassName: "max-h-16 md:max-h-18 w-auto",
  },
  {
    name: "Ikigai",
    image: ikigaiLogo,
    wrapperClassName: "xl:col-start-3 xl:row-start-2",
    panelClassName: "bg-white/95",
    cardClassName: "h-36 md:h-40",
    imageClassName: "max-h-18 md:max-h-20 w-auto",
  },
];

export function ClientsSection() {
  return (
    <section id="clients" className="relative py-32 overflow-hidden bg-[#09111f]">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:56px_56px] opacity-20" />
      <div className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/20 blur-[120px]" />
      
      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm mb-6 shadow-sm">
            <Building2 className="w-4 h-4 text-blue-200" />
            <span className="text-sm text-blue-100">Партнеры</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              Наши клиенты
            </span>
          </h2>
          <p className="text-lg text-blue-50/85 max-w-3xl mx-auto">
            Нам доверили свою цифровизацию такие компании как:
          </p>
        </div>

        <div className="mx-auto max-w-6xl rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-[0_24px_80px_rgba(20,95,255,0.18)] backdrop-blur-sm md:p-10">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:grid-rows-2 xl:items-stretch">
            {clientLogos.map((logo) => (
              <div
                key={logo.name}
                className={`rounded-[1.5rem] border border-white/10 bg-gradient-to-b from-white/10 to-white/[0.04] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] ${logo.wrapperClassName ?? ""}`}
              >
                <div
                  className={`flex items-center justify-center rounded-[1.15rem] border border-black/5 px-6 ${logo.cardClassName} ${logo.panelClassName}`}
                >
                  <img
                    src={logo.image}
                    alt={logo.name}
                    className={`${logo.imageClassName} object-contain`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
