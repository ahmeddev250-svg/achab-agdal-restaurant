import { FormEvent, useState } from "react";
import { ArrowUpRight, Instagram, Facebook, MapPin, Phone } from "lucide-react";
import { Language, MenuCategoryId, PageId } from "../types";
import { TRANSLATIONS } from "../data/translations";
import { RESTAURANT_INFO } from "../data/menuData";

interface FooterProps {
  lang: Language;
  onNavigate: (page: PageId, category?: MenuCategoryId) => void;
}

export function Footer({ lang, onNavigate }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const t = TRANSLATIONS[lang].footer;
  const nav = TRANSLATIONS[lang].nav;

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="relative w-full bg-brand-burgundy text-white overflow-hidden pt-16 pb-12">
      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
        {/* Top Row: CTAs + Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-white/15 items-center">
          <div className="lg:col-span-7">
            <span className="block font-display text-[11px] font-semibold uppercase tracking-[2px] text-brand-yellow">
              {t.eyebrow}
            </span>
            <h2 className="mt-2 font-display text-[32px] md:text-[40px] font-semibold uppercase leading-tight text-white">
              {t.headline}
            </h2>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate("menu")}
                className="h-[46px] px-6 bg-brand-red hover:bg-brand-red-hover text-white font-display text-[13px] font-semibold uppercase rounded-[6px] inline-flex items-center gap-2 transition-colors"
              >
                <span>{t.btnMenu}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate("visit")}
                className="h-[46px] px-6 bg-brand-yellow hover:brightness-95 text-[#1a1817] font-display text-[13px] font-semibold uppercase rounded-[6px] inline-flex items-center gap-2 transition-all"
              >
                <MapPin className="w-4 h-4" />
                <span>{t.btnVisit}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-brand-burgundy-dark p-6 rounded-[8px] border border-white/10">
            <form onSubmit={handleSubscribe} className="space-y-3">
              <label
                htmlFor="footer-newsletter"
                className="block font-display text-[11px] font-semibold uppercase tracking-[2px] text-brand-yellow"
              >
                {t.newsletterLabel}
              </label>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  id="footer-newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.newsletterPlaceholder}
                  className="flex-1 h-11 px-3.5 rounded-[6px] bg-white text-ink-main text-sm focus:outline-none focus:ring-2 focus:ring-brand-yellow"
                />
                <button
                  type="submit"
                  className="h-11 px-5 rounded-[6px] bg-brand-yellow hover:brightness-95 text-[#1a1817] font-display text-[13px] font-semibold uppercase transition-all shrink-0"
                >
                  {t.newsletterBtn}
                </button>
              </div>
              {subscribed && (
                <p className="text-xs text-brand-yellow">{t.newsletterSuccess}</p>
              )}
            </form>
          </div>
        </div>

        {/* Middle 4-Column Link Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-b border-white/15 text-sm">
          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-[2px] text-brand-yellow mb-4">
              {t.col1Title}
            </h3>
            <ul className="space-y-2.5 text-white/85">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("home")}
                  className="hover:text-brand-yellow transition-colors"
                >
                  {nav.home}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("story")}
                  className="hover:text-brand-yellow transition-colors"
                >
                  {nav.story}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("visit")}
                  className="hover:text-brand-yellow transition-colors"
                >
                  {nav.visit}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-[2px] text-brand-yellow mb-4">
              {t.col2Title}
            </h3>
            <ul className="space-y-2.5 text-white/85">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("menu", "menu-achab")}
                  className="hover:text-brand-yellow transition-colors"
                >
                  Menu Achab 200 DH
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("menu", "grillades")}
                  className="hover:text-brand-yellow transition-colors"
                >
                  Grillades
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("menu", "tajines")}
                  className="hover:text-brand-yellow transition-colors"
                >
                  Tajines & Soupes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("menu", "plats")}
                  className="hover:text-brand-yellow transition-colors"
                >
                  Plancha & Paellas
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-[2px] text-brand-yellow mb-4">
              {t.col3Title}
            </h3>
            <ul className="space-y-2.5 text-white/85">
              <li>
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="hover:text-brand-yellow transition-colors"
                >
                  {RESTAURANT_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={RESTAURANT_INFO.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-brand-yellow transition-colors"
                >
                  Instagram @achabagdal
                </a>
              </li>
              <li>
                <a
                  href={RESTAURANT_INFO.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-brand-yellow transition-colors"
                >
                  Facebook Officiel
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-[2px] text-brand-yellow mb-4">
              {t.col4Title}
            </h3>
            <p className="text-white/85 leading-relaxed">
              {RESTAURANT_INFO.address[lang]}
            </p>
            <a
              href={RESTAURANT_INFO.googleMaps}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-brand-yellow hover:underline font-display text-xs uppercase tracking-wider"
            >
              <span>Google Maps</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="pt-8 flex flex-col items-center text-center gap-4">
          <p className="font-display text-sm md:text-base text-white/95">
            {t.tagline}
          </p>

          <div className="flex items-center gap-3">
            <a
              href={RESTAURANT_INFO.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram Achab Agdal"
              className="w-10 h-10 rounded-full bg-white text-brand-burgundy flex items-center justify-center hover:bg-brand-yellow transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={RESTAURANT_INFO.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook Achab Agdal"
              className="w-10 h-10 rounded-full bg-white text-brand-burgundy flex items-center justify-center hover:bg-brand-yellow transition-colors"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href={RESTAURANT_INFO.phoneHref}
              aria-label="Téléphone Achab Agdal"
              className="w-10 h-10 rounded-full bg-white text-brand-burgundy flex items-center justify-center hover:bg-brand-yellow transition-colors"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a
              href={RESTAURANT_INFO.googleMaps}
              target="_blank"
              rel="noreferrer"
              aria-label="Google Maps Achab Agdal"
              className="w-10 h-10 rounded-full bg-white text-brand-burgundy flex items-center justify-center hover:bg-brand-yellow transition-colors"
            >
              <MapPin className="w-4 h-4" />
            </a>
          </div>

          <p className="text-xs text-white/70">{t.copyright}</p>
        </div>
      </div>

      {/* Subtle Large Background Wordmark Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none font-display font-bold uppercase text-[90px] md:text-[180px] leading-none text-white/[0.04] text-center tracking-tight -mb-10"
      >
        ACHAB AGDAL
      </div>
    </footer>
  );
}
