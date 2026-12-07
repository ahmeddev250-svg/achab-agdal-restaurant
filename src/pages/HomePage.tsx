import { FormEvent, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Flame,
  MapPin,
  UtensilsCrossed,
} from "lucide-react";
import { Language, MenuCategoryId, PageId } from "../types";
import { TRANSLATIONS } from "../data/translations";
import { MENU_CATEGORIES, RESTAURANT_INFO } from "../data/menuData";
import { HeroSlideshow } from "../components/HeroSlideshow";
import { ReelStrip } from "../components/ReelStrip";

interface HomePageProps {
  lang: Language;
  onNavigate: (page: PageId, category?: MenuCategoryId) => void;
}

export function HomePage({ lang, onNavigate }: HomePageProps) {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === "AR";
  const [showcaseStart, setShowcaseStart] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    contact: "",
    date: "",
    guests: "4",
    occasion: "",
  });

  const showcaseItems = t.showcase.items;
  const orderedShowcase = showcaseItems.map(
    (_, idx) => showcaseItems[(showcaseStart + idx) % showcaseItems.length]
  );

  const prevShowcase = () =>
    setShowcaseStart(
      (i) => (i - 1 + showcaseItems.length) % showcaseItems.length
    );
  const nextShowcase = () =>
    setShowcaseStart((i) => (i + 1) % showcaseItems.length);

  const handleInquiry = (e: FormEvent) => {
    e.preventDefault();
    setInquirySubmitted(true);
  };

  const quickIcons = [UtensilsCrossed, Flame, MapPin];

  return (
    <div>
      {/* 1. Opening Photograph & Slideshow */}
      <HeroSlideshow lang={lang} onNavigate={(p) => onNavigate(p)} />

      {/* 2. Quick-Link Row */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10 pt-10 pb-[48px] md:pb-[75px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[18px]">
          {t.quickLinks.map((item, idx) => {
            const Icon = quickIcons[idx] || Compass;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => onNavigate(item.page)}
                className="group text-start border border-[var(--border-pale)] hover:border-brand-red rounded-[6px] px-6 py-5 bg-white transition-all duration-200 hover:-translate-y-0.5 flex items-start justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-[6px] border border-brand-red/30 text-brand-red flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-lg font-semibold uppercase text-ink-main group-hover:text-brand-red transition-colors">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-[13px] text-ink-muted leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-brand-red shrink-0 mt-1 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Category Exploration Grid */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10 pb-[48px] md:pb-[75px]">
        <div className="mb-8">
          <span className="block font-display text-[11px] font-semibold uppercase tracking-[2px] text-brand-red">
            {t.categoriesSection.eyebrow}
          </span>
          <h2 className="mt-1 font-display text-[33px] md:text-[40px] font-semibold uppercase text-ink-main leading-tight">
            {t.categoriesSection.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onNavigate("menu", cat.id)}
              className="group text-start border border-[var(--border-pale)] hover:border-brand-red rounded-[6px] overflow-hidden bg-white transition-all duration-200 hover:-translate-y-0.5 flex flex-col"
            >
              <div className="h-40 w-full overflow-hidden bg-surface-subtle">
                <img
                  src={cat.image}
                  alt={cat.label[lang]}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-lg font-semibold uppercase text-ink-main group-hover:text-brand-red transition-colors">
                    {cat.label[lang]}
                  </h3>
                  <p className="mt-1 text-[13px] text-ink-muted line-clamp-2">
                    {cat.subtitle[lang]}
                  </p>
                </div>
              </div>
            </button>
          ))}

          {/* Dark Charcoal FULL MENU Card */}
          <button
            type="button"
            onClick={() => onNavigate("menu", "all")}
            className="group text-start rounded-[6px] bg-surface-dark text-white p-6 flex flex-col justify-between min-h-[240px] border border-surface-dark hover:border-brand-yellow transition-all duration-200 hover:-translate-y-0.5"
          >
            <span className="font-display text-[11px] uppercase tracking-[2px] text-brand-yellow">
              ACHAB AGDAL
            </span>
            <div className="flex items-end justify-between gap-2">
              <span className="font-display text-2xl font-semibold uppercase leading-tight">
                {t.categoriesSection.fullMenu}
              </span>
              <ArrowUpRight className="w-6 h-6 text-brand-yellow shrink-0" />
            </div>
          </button>
        </div>
      </section>

      {/* 4. Numbered Dark Showcase Carousel */}
      <section className="w-full bg-surface-dark text-white py-[48px] md:py-[75px]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="block font-display text-[11px] font-semibold uppercase tracking-[2px] text-brand-yellow">
                {t.showcase.eyebrow}
              </span>
              <h2 className="mt-1 font-display text-[33px] md:text-[40px] font-semibold uppercase text-white leading-tight">
                {t.showcase.title}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevShowcase}
                aria-label="Previous dish"
                className="w-10 h-10 rounded-full bg-brand-red hover:bg-brand-red-hover text-white flex items-center justify-center transition-colors"
              >
                {isRtl ? (
                  <ChevronRight className="w-5 h-5" />
                ) : (
                  <ChevronLeft className="w-5 h-5" />
                )}
              </button>
              <button
                type="button"
                onClick={nextShowcase}
                aria-label="Next dish"
                className="w-10 h-10 rounded-full bg-brand-red hover:bg-brand-red-hover text-white flex items-center justify-center transition-colors"
              >
                {isRtl ? (
                  <ChevronLeft className="w-5 h-5" />
                ) : (
                  <ChevronRight className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {orderedShowcase.map((item) => (
              <div
                key={item.num}
                className="group bg-[#24211f] border border-white/10 hover:border-brand-red rounded-[6px] overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="relative h-52 w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 font-display text-4xl font-bold text-white/90 drop-shadow">
                    {item.num}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-[21px] font-semibold uppercase text-white leading-snug">
                        {item.title}
                      </h3>
                      <span className="font-display text-sm font-semibold text-brand-yellow shrink-0">
                        {item.price}
                      </span>
                    </div>
                    <p className="mt-2 text-[13px] text-white/75 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate("menu", item.category as MenuCategoryId)
                    }
                    className="mt-4 inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-wider text-brand-yellow hover:underline"
                  >
                    <span>{t.showcase.cta}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Key Highlights Row */}
      <section className="w-full bg-[var(--bg-subtle)] border-y border-[var(--border-pale)] py-12">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {t.pillars.map((p, idx) => (
            <div key={idx} className="px-2">
              <div className="font-display text-3xl md:text-4xl font-bold uppercase text-brand-red">
                {p.value}
              </div>
              <div className="mt-1 text-[13px] font-medium text-ink-muted">
                {p.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Groups & Gatherings Inquiry Block */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10 py-[48px] md:py-[75px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start border border-[var(--border-pale)] rounded-[8px] p-6 md:p-10 bg-white">
          <div className="lg:col-span-5">
            <span className="block font-display text-[11px] font-semibold uppercase tracking-[2px] text-brand-red">
              {t.groupInquiry.eyebrow}
            </span>
            <h2 className="mt-1 font-display text-[30px] md:text-[36px] font-semibold uppercase text-ink-main leading-tight">
              {t.groupInquiry.title}
            </h2>
            <p className="mt-3 text-[14px] md:text-[15px] text-ink-muted leading-[1.8]">
              {t.groupInquiry.desc}
            </p>
            <div className="mt-5 p-4 rounded-[6px] bg-[var(--bg-subtle)] border border-[var(--border-pale)] text-[13px] text-ink-muted">
              <p>{t.groupInquiry.note}</p>
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="mt-2 inline-block font-display text-sm font-semibold text-brand-red hover:underline"
              >
                {RESTAURANT_INFO.phone}
              </a>
            </div>
          </div>

          <form
            onSubmit={handleInquiry}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div>
              <label className="block text-xs font-display uppercase tracking-wider text-ink-main mb-1.5">
                {t.groupInquiry.nameLabel}
              </label>
              <input
                type="text"
                required
                value={formState.name}
                onChange={(e) =>
                  setFormState({ ...formState, name: e.target.value })
                }
                className="w-full h-11 px-3.5 rounded-[6px] border border-[var(--border-pale)] text-sm focus:outline-none focus:border-brand-red"
              />
            </div>

            <div>
              <label className="block text-xs font-display uppercase tracking-wider text-ink-main mb-1.5">
                {t.groupInquiry.contactLabel}
              </label>
              <input
                type="text"
                required
                value={formState.contact}
                onChange={(e) =>
                  setFormState({ ...formState, contact: e.target.value })
                }
                className="w-full h-11 px-3.5 rounded-[6px] border border-[var(--border-pale)] text-sm focus:outline-none focus:border-brand-red"
              />
            </div>

            <div>
              <label className="block text-xs font-display uppercase tracking-wider text-ink-main mb-1.5">
                {t.groupInquiry.dateLabel}
              </label>
              <input
                type="date"
                value={formState.date}
                onChange={(e) =>
                  setFormState({ ...formState, date: e.target.value })
                }
                className="w-full h-11 px-3.5 rounded-[6px] border border-[var(--border-pale)] text-sm focus:outline-none focus:border-brand-red"
              />
            </div>

            <div>
              <label className="block text-xs font-display uppercase tracking-wider text-ink-main mb-1.5">
                {t.groupInquiry.guestsLabel}
              </label>
              <input
                type="number"
                min={2}
                max={60}
                value={formState.guests}
                onChange={(e) =>
                  setFormState({ ...formState, guests: e.target.value })
                }
                className="w-full h-11 px-3.5 rounded-[6px] border border-[var(--border-pale)] text-sm focus:outline-none focus:border-brand-red"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-display uppercase tracking-wider text-ink-main mb-1.5">
                {t.groupInquiry.occasionLabel}
              </label>
              <input
                type="text"
                value={formState.occasion}
                onChange={(e) =>
                  setFormState({ ...formState, occasion: e.target.value })
                }
                className="w-full h-11 px-3.5 rounded-[6px] border border-[var(--border-pale)] text-sm focus:outline-none focus:border-brand-red"
              />
            </div>

            <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="h-[46px] px-6 bg-brand-red hover:bg-brand-red-hover text-white font-display text-[13px] font-semibold uppercase rounded-[6px] transition-colors"
              >
                {t.groupInquiry.submitBtn}
              </button>

              {inquirySubmitted && (
                <div className="text-sm text-brand-red font-medium">
                  <strong>{t.groupInquiry.successTitle}</strong>{" "}
                  {t.groupInquiry.successBody}
                </div>
              )}
            </div>
          </form>
        </div>
      </section>

      {/* 7. Continuous Horizontal Video Reel Strip */}
      <ReelStrip lang={lang} />

      {/* 8. Left-Aligned FAQ Accordion */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10 pb-[48px] md:pb-[75px]">
        <div className="mb-8">
          <span className="block font-display text-[11px] font-semibold uppercase tracking-[2px] text-brand-red">
            {t.faq.eyebrow}
          </span>
          <h2 className="mt-1 font-display text-[33px] md:text-[40px] font-semibold uppercase text-ink-main leading-tight">
            {t.faq.title}
          </h2>
        </div>

        <div className="divide-y divide-[var(--border-pale)] border-y border-[var(--border-pale)]">
          {t.faq.items.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-5 flex items-center gap-4 text-start hover:text-brand-red transition-colors"
                >
                  <ChevronDown
                    className={`w-5 h-5 text-brand-red shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                  <span className="font-display text-base md:text-lg font-semibold uppercase text-ink-main">
                    {item.q}
                  </span>
                </button>
                {isOpen && (
                  <div className="pb-5 ps-9 text-[14px] md:text-[15px] text-ink-muted leading-[1.8] max-w-3xl">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
