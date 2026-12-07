import { Language } from "../types";
import { TRANSLATIONS } from "../data/translations";
import { WaveBanner } from "../components/WaveBanner";

interface StoryPageProps {
  lang: Language;
}

export function StoryPage({ lang }: StoryPageProps) {
  const t = TRANSLATIONS[lang].storyPage;

  return (
    <div>
      <WaveBanner title={t.bannerTitle} subtitle={t.bannerSub} />

      <section className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10 py-12 md:py-16 space-y-16 md:space-y-24">
        {t.blocks.map((block, idx) => {
          const reverse = idx % 2 === 1;
          return (
            <div
              key={idx}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
            >
              <div
                className={`lg:col-span-6 ${reverse ? "lg:order-2" : ""}`}
              >
                <span className="block font-display text-[11px] font-semibold uppercase tracking-[2px] text-brand-red">
                  {block.eyebrow}
                </span>
                <h2 className="mt-2 font-display text-[32px] md:text-[38px] font-semibold uppercase text-ink-main leading-tight">
                  {block.title}
                </h2>
                <p className="mt-4 text-[14px] md:text-[15px] text-ink-muted leading-[1.85]">
                  {block.body}
                </p>
              </div>

              <div
                className={`lg:col-span-6 ${reverse ? "lg:order-1" : ""}`}
              >
                <div
                  className={`rounded-[8px] overflow-hidden border-4 border-white shadow-md bg-white ${block.tilt}`}
                >
                  <img
                    src={block.image}
                    alt={block.title}
                    className="w-full h-[320px] md:h-[380px] object-cover"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
