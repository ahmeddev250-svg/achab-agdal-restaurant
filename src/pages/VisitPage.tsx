import { ArrowUpRight, Clock, Facebook, Instagram, MapPin, Phone } from "lucide-react";
import { Language } from "../types";
import { RESTAURANT_INFO } from "../data/menuData";
import { TRANSLATIONS } from "../data/translations";
import { WaveBanner } from "../components/WaveBanner";

interface VisitPageProps {
  lang: Language;
}

export function VisitPage({ lang }: VisitPageProps) {
  const t = TRANSLATIONS[lang].visitPage;

  return (
    <div>
      <WaveBanner title={t.bannerTitle} subtitle={t.bannerSub} />

      <section className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Practical Details Card */}
          <div className="lg:col-span-7 border border-[var(--border-pale)] rounded-[8px] bg-white p-6 md:p-8 space-y-6">
            <div>
              <h2 className="font-display text-[28px] md:text-[34px] font-semibold uppercase text-ink-main">
                {lang === "AR" ? RESTAURANT_INFO.arabicName : RESTAURANT_INFO.name}
              </h2>
              <p className="mt-1 text-sm text-ink-muted">{t.note}</p>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                <div>
                  <div className="font-display text-xs uppercase tracking-wider text-ink-muted">
                    {t.addressLabel}
                  </div>
                  <div className="font-medium text-ink-main mt-0.5">
                    {RESTAURANT_INFO.address[lang]}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                <div>
                  <div className="font-display text-xs uppercase tracking-wider text-ink-muted">
                    {t.phoneLabel}
                  </div>
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="font-semibold text-brand-red hover:underline mt-0.5 inline-block"
                  >
                    {RESTAURANT_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                <div>
                  <div className="font-display text-xs uppercase tracking-wider text-ink-muted">
                    {t.hoursLabel}
                  </div>
                  <div className="text-ink-main mt-0.5">{t.hoursValue}</div>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={RESTAURANT_INFO.googleMaps}
                target="_blank"
                rel="noreferrer"
                className="h-[46px] px-6 bg-brand-red hover:bg-brand-red-hover text-white font-display text-[13px] font-semibold uppercase rounded-[6px] inline-flex items-center gap-2 transition-colors"
              >
                <MapPin className="w-4 h-4" />
                <span>{t.mapsBtn}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={RESTAURANT_INFO.phoneHref}
                className="h-[46px] px-6 bg-brand-yellow hover:brightness-95 text-[#1a1817] font-display text-[13px] font-semibold uppercase rounded-[6px] inline-flex items-center gap-2 transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>{t.callBtn}</span>
              </a>
            </div>

            <div className="pt-4 border-t border-[var(--border-pale)]">
              <div className="font-display text-xs uppercase tracking-wider text-ink-muted mb-3">
                {t.socialLabel}
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={RESTAURANT_INFO.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 border border-[var(--border-pale)] rounded-[6px] text-sm hover:border-brand-red hover:text-brand-red transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  <span>@achabagdal</span>
                </a>
                <a
                  href={RESTAURANT_INFO.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 border border-[var(--border-pale)] rounded-[6px] text-sm hover:border-brand-red hover:text-brand-red transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                  <span>Facebook</span>
                </a>
              </div>
            </div>
          </div>

          {/* Storefront Real Photo */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-[8px] overflow-hidden border border-[var(--border-pale)] bg-white">
              <img
                src="/images/storefront.jpg"
                alt="Façade Achab Agdal Restaurant"
                className="w-full h-[380px] object-cover"
              />
            </div>
            <div className="rounded-[8px] overflow-hidden border border-[var(--border-pale)] bg-white">
              <img
                src="/images/facade_sign.jpg"
                alt="Enseigne Achab Agdal Agdal Rabat"
                className="w-full h-[220px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
