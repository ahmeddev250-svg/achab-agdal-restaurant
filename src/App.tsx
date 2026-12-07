import { useEffect, useState } from "react";
import { Language, MenuCategoryId, PageId } from "./types";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { MenuPage } from "./pages/MenuPage";
import { StoryPage } from "./pages/StoryPage";
import { VisitPage } from "./pages/VisitPage";

const PAGE_PATHS: Record<PageId, string> = {
  home: "/",
  menu: "/menu",
  story: "/notre-restaurant",
  visit: "/nous-trouver",
};

const VALID_CATS = new Set<MenuCategoryId>([
  "all",
  "menu-achab",
  "grillades",
  "tajines",
  "plats",
  "pates",
  "entrees",
  "jus",
]);

function parseLocation(): { page: PageId; cat: MenuCategoryId } {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const params = new URLSearchParams(window.location.search);
  const rawCat = params.get("cat") as MenuCategoryId | null;
  const cat: MenuCategoryId =
    rawCat && VALID_CATS.has(rawCat) ? rawCat : "all";

  if (path === "/menu") return { page: "menu", cat };
  if (path === "/notre-restaurant" || path === "/story")
    return { page: "story", cat: "all" };
  if (path === "/nous-trouver" || path === "/visit")
    return { page: "visit", cat: "all" };
  return { page: "home", cat: "all" };
}

export default function App() {
  const initial = parseLocation();
  const [lang, setLang] = useState<Language>("FR");
  const [page, setPage] = useState<PageId>(initial.page);
  const [selectedCategory, setSelectedCategory] = useState<MenuCategoryId>(
    initial.cat
  );

  useEffect(() => {
    document.documentElement.dir = lang === "AR" ? "rtl" : "ltr";
    document.documentElement.lang =
      lang === "AR" ? "ar" : lang === "ENG" ? "en" : "fr";
  }, [lang]);

  useEffect(() => {
    const onPopState = () => {
      const next = parseLocation();
      setPage(next.page);
      setSelectedCategory(next.cat);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const syncUrl = (nextPage: PageId, cat: MenuCategoryId) => {
    let url = PAGE_PATHS[nextPage];
    if (nextPage === "menu" && cat !== "all") {
      url += `?cat=${encodeURIComponent(cat)}`;
    }
    if (window.location.pathname + window.location.search !== url) {
      window.history.pushState({ page: nextPage, cat }, "", url);
    }
  };

  const handleNavigate = (
    nextPage: PageId,
    category?: MenuCategoryId
  ) => {
    const nextCat: MenuCategoryId =
      category ?? (nextPage === "menu" && page !== "menu" ? "all" : selectedCategory);
    setPage(nextPage);
    if (nextPage === "menu") {
      setSelectedCategory(nextCat);
    }
    syncUrl(nextPage, nextCat);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCategoryChange = (cat: MenuCategoryId) => {
    setSelectedCategory(cat);
    syncUrl("menu", cat);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-main text-ink-main">
      <Header
        lang={lang}
        setLang={setLang}
        currentPage={page}
        onNavigate={(p) => handleNavigate(p)}
      />

      <main className="flex-1">
        {page === "home" && (
          <HomePage lang={lang} onNavigate={handleNavigate} />
        )}
        {page === "menu" && (
          <MenuPage
            lang={lang}
            selectedCategory={selectedCategory}
            setSelectedCategory={handleCategoryChange}
          />
        )}
        {page === "story" && <StoryPage lang={lang} />}
        {page === "visit" && <VisitPage lang={lang} />}
      </main>

      <Footer lang={lang} onNavigate={handleNavigate} />
    </div>
  );
}
