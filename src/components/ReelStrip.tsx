import { Language } from "../types";
import { TRANSLATIONS } from "../data/translations";

interface ReelStripProps {
  lang: Language;
}

export function ReelStrip({ lang }: ReelStripProps) {
  const t = TRANSLATIONS[lang].reels;
  const items = [...t.items, ...t.items];

  return (
    <section className="w-full py-[48px] md:py-[75px] overflow-hidden bg-surface-main">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10 mb-8">
        <span className="block font-display text-[11px] font-semibold uppercase tracking-[2px] text-brand-red">
          {t.eyebrow}
        </span>
        <h2 className="mt-1 font-display text-[33px] md:text-[40px] font-semibold uppercase text-ink-main leading-tight">
          {t.title}
        </h2>
      </div>

      {/* Edge-to-Edge Continuous Marquee */}
      <div className="w-full overflow-hidden">
        <div className="animate-reel flex gap-4">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="relative shrink-0 w-[210px] h-[370px] md:w-[240px] md:h-[420px] rounded-[8px] overflow-hidden bg-surface-dark border border-[var(--border-pale)]"
            >
              <video
                src={item.video}
                poster={item.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-3.5">
                <p className="font-display text-xs md:text-sm font-semibold uppercase text-white tracking-wide">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
