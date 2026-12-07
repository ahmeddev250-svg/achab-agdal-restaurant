import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { Language, PageId } from "../types";
import { TRANSLATIONS } from "../data/translations";

interface HeroSlideshowProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
}

export function HeroSlideshow({ lang, onNavigate }: HeroSlideshowProps) {
  const [active, setActive] = useState(0);
  const t = TRANSLATIONS[lang].hero;
  const slides = t.slides;
  const current = slides[active];
  const isRtl = lang === "AR";

  const prev = () => setActive((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setActive((i) => (i + 1) % slides.length);

  return (
    <section className="w-full relative overflow-hidden">
      {/* Main Food Photography Frame */}
      <div className="relative h-[540px] md:h-[580px] w-full bg-surface-dark">
        {slides.map((slide, idx) => (
          <img
            key={slide.image + idx}
            src={slide.image}
            alt={slide.line1}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
              idx === active ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          />
        ))}

        {/* Directional Dark Gradient Overlay for Readability */}
        <div
          className={`absolute inset-0 ${
            isRtl
              ? "bg-gradient-to-l from-black/85 via-black/55 to-black/20"
              : "bg-gradient-to-r from-black/85 via-black/55 to-black/20"
          }`}
        />

        {/* Stacked Headline & CTAs */}
        <div className="relative z-10 max-w-[1200px] mx-auto h-full px-5 sm:px-6 lg:px-10 flex flex-col justify-center">
          <div key={`${lang}-${active}`} className="max-w-2xl animate-slide-up">
            <h1 className="font-display font-semibold uppercase leading-[1.05] text-[46px] sm:text-[53px] md:text-[64px] lg:text-[76px] 2xl:text-[86px]">
              <span className="block text-white">{current.line1}</span>
              <span className="block text-white">{current.line2}</span>
              <span className="block text-brand-yellow">{current.line3}</span>
              {current.line4 && <span className="block text-brand-yellow">{current.line4}</span>}
            </h1>

            <p className="mt-4 text-white/90 text-[14px] md:text-[15px] leading-[1.8] max-w-xl">
              {current.sub}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate("menu")}
                className="h-[46px] px-6 bg-brand-yellow hover:brightness-95 text-[#1a1817] font-display text-[14px] font-semibold uppercase rounded-[6px] inline-flex items-center gap-2 transition-all duration-200"
              >
                <span>{t.btnMenu}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate("visit")}
                className="h-[46px] px-6 border border-white/60 hover:border-white bg-black/25 hover:bg-black/45 text-white font-display text-[14px] font-semibold uppercase rounded-[6px] inline-flex items-center gap-2 transition-colors duration-200"
              >
                <MapPin className="w-4 h-4 text-brand-yellow" />
                <span>{t.btnVisit}</span>
              </button>
            </div>
          </div>

          {/* Bottom Counter & Circular Arrows */}
          <div className="absolute bottom-5 inset-x-5 sm:inset-x-6 lg:inset-x-10 flex items-center justify-between">
            <span className="font-display text-xs tracking-[2px] text-white/85">
              {`0${active + 1} / 0${slides.length}`}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous slide"
                className="w-10 h-10 rounded-full bg-black/50 hover:bg-brand-red border border-white/30 text-white flex items-center justify-center transition-colors duration-200"
              >
                {isRtl ? (
                  <ChevronRight className="w-5 h-5" />
                ) : (
                  <ChevronLeft className="w-5 h-5" />
                )}
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next slide"
                className="w-10 h-10 rounded-full bg-black/50 hover:bg-brand-red border border-white/30 text-white flex items-center justify-center transition-colors duration-200"
              >
                {isRtl ? (
                  <ChevronLeft className="w-5 h-5" />
                ) : (
                  <ChevronRight className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Charcoal 3-Tab Strip */}
      <div className="w-full bg-surface-dark">
        <div className="max-w-[1200px] mx-auto grid grid-cols-3">
          {slides.map((slide, idx) => {
            const isSelected = idx === active;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setActive(idx)}
                className={`h-[52px] md:h-[57px] px-2 sm:px-4 font-display text-[11px] sm:text-[13px] font-semibold uppercase tracking-[1px] border-t-[3px] transition-colors duration-200 truncate ${
                  isSelected
                    ? "border-brand-yellow text-brand-yellow bg-black/25"
                    : "border-transparent text-white/75 hover:text-white"
                }`}
              >
                {slide.tab}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
