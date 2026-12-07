import { Language, MenuCategoryId } from "../types";
import { MENU_CATEGORIES, MENU_ITEMS } from "../data/menuData";
import { TRANSLATIONS } from "../data/translations";
import { WaveBanner } from "../components/WaveBanner";

interface MenuPageProps {
  lang: Language;
  selectedCategory: MenuCategoryId;
  setSelectedCategory: (cat: MenuCategoryId) => void;
}

export function MenuPage({
  lang,
  selectedCategory,
  setSelectedCategory,
}: MenuPageProps) {
  const t = TRANSLATIONS[lang].menuPage;

  const visibleCategories =
    selectedCategory === "all"
      ? MENU_CATEGORIES
      : MENU_CATEGORIES.filter((c) => c.id === selectedCategory);

  return (
    <div>
      <WaveBanner title={t.bannerTitle} subtitle={t.bannerSub} />

      <section className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10 py-10 md:py-14">
        {/* Category Pill Filters & Currency Note */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[var(--border-pale)]">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`px-4 py-2 rounded-full font-display text-xs font-semibold uppercase tracking-wider transition-colors ${
                selectedCategory === "all"
                  ? "bg-brand-red text-white"
                  : "bg-white border border-[var(--border-pale)] text-ink-main hover:border-brand-red"
              }`}
            >
              {t.allFilter}
            </button>
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full font-display text-xs font-semibold uppercase tracking-wider transition-colors ${
                  selectedCategory === cat.id
                    ? "bg-brand-red text-white"
                    : "bg-white border border-[var(--border-pale)] text-ink-main hover:border-brand-red"
                }`}
              >
                {cat.label[lang]}
              </button>
            ))}
          </div>

          <span className="text-xs font-medium text-ink-muted">
            {t.currencyNote}
          </span>
        </div>

        {/* Dish Sections */}
        <div className="mt-10 space-y-14">
          {visibleCategories.map((cat) => {
            const items = MENU_ITEMS.filter((m) => m.category === cat.id);
            return (
              <div key={cat.id}>
                <div className="mb-6">
                  <h2 className="font-display text-[28px] md:text-[34px] font-semibold uppercase text-brand-red leading-tight">
                    {cat.label[lang]}
                  </h2>
                  <p className="mt-1 text-sm text-ink-muted">
                    {cat.subtitle[lang]}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((dish) => (
                    <article
                      key={dish.id}
                      className="border border-[var(--border-pale)] rounded-[6px] overflow-hidden bg-white flex flex-col hover:border-brand-red transition-colors duration-200"
                    >
                      <div className="relative h-[220px] w-full bg-surface-subtle overflow-hidden">
                        <img
                          src={dish.image}
                          alt={dish.name[lang]}
                          className="w-full h-full object-cover"
                        />
                        {dish.badge && (
                          <span className="absolute top-3 left-3 bg-brand-yellow text-[#1a1817] font-display text-[11px] font-semibold uppercase px-2.5 py-1 rounded-[4px]">
                            {dish.badge[lang]}
                          </span>
                        )}
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-baseline justify-between gap-3">
                            <h3 className="font-display text-[23px] font-semibold uppercase text-ink-main leading-snug">
                              {dish.name[lang]}
                            </h3>
                            <span className="font-display text-lg font-bold text-brand-red shrink-0">
                              {dish.price} DH
                            </span>
                          </div>
                          <p className="mt-2 text-[13px] text-ink-muted leading-relaxed">
                            {dish.description[lang]}
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
