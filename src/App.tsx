import { useEffect, useState } from "react";
import { Language, MenuCategoryId, PageId } from "./types";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { MenuPage } from "./pages/MenuPage";
import { StoryPage } from "./pages/StoryPage";
import { VisitPage } from "./pages/VisitPage";

export default function App() {
  const [lang, setLang] = useState<Language>("FR");
  const [page, setPage] = useState<PageId>("home");
  const [selectedCategory, setSelectedCategory] =
    useState<MenuCategoryId>("all");

  useEffect(() => {
    document.documentElement.dir = lang === "AR" ? "rtl" : "ltr";
    document.documentElement.lang =
      lang === "AR" ? "ar" : lang === "ENG" ? "en" : "fr";
  }, [lang]);

  const handleNavigate = (
    nextPage: PageId,
    category?: MenuCategoryId
  ) => {
    setPage(nextPage);
    if (category) {
      setSelectedCategory(category);
    } else if (nextPage === "menu" && page !== "menu") {
      setSelectedCategory("all");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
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
            setSelectedCategory={setSelectedCategory}
          />
        )}
        {page === "story" && <StoryPage lang={lang} />}
        {page === "visit" && <VisitPage lang={lang} />}
      </main>

      <Footer lang={lang} onNavigate={handleNavigate} />
    </div>
  );
}
