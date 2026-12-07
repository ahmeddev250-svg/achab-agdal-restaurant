export type Language = "FR" | "AR" | "ENG";

export type PageId = "home" | "menu" | "story" | "visit";

export type MenuCategoryId =
  | "all"
  | "menu-achab"
  | "grillades"
  | "tajines"
  | "plats"
  | "pates"
  | "entrees"
  | "jus";

export interface LocalizedText {
  FR: string;
  AR: string;
  ENG: string;
}

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategoryId, "all">;
  name: LocalizedText;
  description: LocalizedText;
  price: number;
  image: string;
  badge?: LocalizedText;
}

export interface CategoryMeta {
  id: Exclude<MenuCategoryId, "all">;
  label: LocalizedText;
  subtitle: LocalizedText;
  image: string;
}
