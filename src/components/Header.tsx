import { useState } from "react";
import { ArrowUpRight, Globe, Menu, X } from "lucide-react";
import { Language, PageId } from "../types";
import { TRANSLATIONS } from "../data/translations";

interface HeaderProps {
  lang: Language;
  setLang: (lang: Language) => void;
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Header({ lang, setLang, currentPage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[lang];

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  const tickerItems = [...t.ticker, ...t.ticker, ...t.ticker, ...t.ticker];

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* 31px Announcement Ticker */}
      <div className="h-[31px] w-full overflow-hidden bg-brand-red text-white flex items-center">
        <div className="animate-ticker whitespace-nowrap text-[11px] font-display font-semibold tracking-[2px] uppercase">
          {tickerItems.map((item, idx) => (
            <span key={idx} className="inline-flex items-center mx-6">
              <span>{item}</span>
              <span className="mx-6 opacity-60">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* Main Sticky Header */}
      <div className="h-[82px] md:h-[94px] bg-surface-main/95 backdrop-blur-sm border-b border-[var(--border-pale)]">
        <div className="max-w-[1200px] mx-auto h-full px-5 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          {/* Logo & Wordmark */}
          <button
            type="button"
            onClick={() => handleNav("home")}
            className="flex items-center gap-3 text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red rounded"
          >
            <img
              src="/images/logo.jpg"
              alt="Achab Agdal Restaurant"
              className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover border-2 border-brand-red shrink-0"
            />
            <div className="flex flex-col leading-none">
              <span className="font-display text-xl md:text-2xl font-bold uppercase text-ink-main tracking-tight">
                {lang === "AR" ? "عشاب أكدال" : "ACHAB AGDAL"}
              </span>
              <span className="text-[10px] md:text-[11px] font-display uppercase tracking-[2px] text-ink-muted mt-1">
                {lang === "AR" ? "مطعم · الرباط" : "RESTAURANT · RABAT"}
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {(
              [
                ["menu", t.nav.menu],
                ["story", t.nav.story],
                ["visit", t.nav.visit],
              ] as [PageId, string][]
            ).map(([page, label]) => (
              <button
                key={page}
                type="button"
                onClick={() => handleNav(page)}
                className={`font-display text-[13px] font-semibold uppercase tracking-[1px] transition-colors duration-200 hover:text-brand-red ${
                  currentPage === page ? "text-brand-red" : "text-ink-main"
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5">
            {/* Language Switcher */}
            <div
              className="inline-flex items-center border border-[var(--border-pale)] rounded-[6px] bg-white px-2 py-1.5 gap-1"
              role="group"
              aria-label="Language switcher"
            >
              <Globe className="w-3.5 h-3.5 text-brand-red shrink-0" />
              {(["FR", "AR", "ENG"] as Language[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`px-1.5 py-0.5 text-[11px] font-display font-semibold rounded-[4px] transition-colors duration-200 ${
                    lang === code
                      ? "bg-brand-red text-white"
                      : "text-ink-main hover:text-brand-red"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            {/* Desktop Primary CTA */}
            <button
              type="button"
              onClick={() => handleNav("menu")}
              className="hidden sm:inline-flex items-center gap-1.5 bg-brand-red hover:bg-brand-red-hover text-white font-display text-[13px] font-semibold uppercase px-4 py-2.5 rounded-[6px] transition-colors duration-200"
            >
              <span>{t.nav.cta}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden p-2 rounded-[6px] border border-[var(--border-pale)] text-ink-main hover:border-brand-red hover:text-brand-red transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="lg:hidden bg-surface-main border-b border-[var(--border-pale)] px-5 py-4 space-y-2 shadow-sm">
          {(
            [
              ["home", t.nav.home],
              ["menu", t.nav.menu],
              ["story", t.nav.story],
              ["visit", t.nav.visit],
            ] as [PageId, string][]
          ).map(([page, label]) => (
            <button
              key={page}
              type="button"
              onClick={() => handleNav(page)}
              className={`block w-full text-start font-display text-base font-semibold uppercase py-2 px-3 rounded-[6px] transition-colors ${
                currentPage === page
                  ? "bg-brand-red text-white"
                  : "text-ink-main hover:bg-[var(--bg-subtle)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
