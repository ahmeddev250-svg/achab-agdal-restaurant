import { CategoryMeta, MenuItem } from "../types";

export const RESTAURANT_INFO = {
  name: "Achab Agdal",
  arabicName: "عشاب أكدال",
  city: "Rabat",
  address: {
    FR: "Agdal, Rabat (en face d'Arribat Center)",
    AR: "أكدال، الرباط (مقابل الرباط سنتر)",
    ENG: "Agdal, Rabat (opposite Arribat Center)",
  },
  phone: "0604-342631",
  phoneHref: "tel:+212604342631",
  instagram: "https://www.instagram.com/achabagdal/?hl=en",
  facebook:
    "https://web.facebook.com/profile.php?id=61566621342127&ref=NONE_xav_ig_profile_page_web#",
  googleMaps:
    "https://www.google.com/maps/place/Achab+Agdal+Restaurant/data=!4m2!3m1!1s0xda76d001de78b6d:0xa9bf5b407316e4ad?sa=X&ved=1t:242&ictx=111",
};

export const MENU_CATEGORIES: CategoryMeta[] = [
  {
    id: "menu-achab",
    label: {
      FR: "Menu Achab 200 DH",
      AR: "قائمة عشاب 200 درهم",
      ENG: "Achab Menu 200 DH",
    },
    subtitle: {
      FR: "Formule complète signature : soupe, tajine, poisson grillé, orge & jus",
      AR: "الوجبة الكاملة المميزة: شربة، طاجين، سمك مشوي، شعير وعصير",
      ENG: "Signature complete feast: soup, tagine, grilled fish, barley & juice",
    },
    image: "/images/menu-achab-spread.jpg",
  },
  {
    id: "grillades",
    label: {
      FR: "Grillades sur Charbon",
      AR: "مشويات على الفحم",
      ENG: "Charcoal Grill",
    },
    subtitle: {
      FR: "Poissons entiers et brochettes grillés au feu de bois et herbes",
      AR: "أسماك كاملة وقطبان مشوية على الفحم بالأعشاب",
      ENG: "Whole fresh fish and skewers grilled over charcoal with herbs",
    },
    image: "/images/grilled_fish_hero.jpg",
  },
  {
    id: "tajines",
    label: {
      FR: "Tajines & Soupes",
      AR: "طواجن وشربات",
      ENG: "Tagines & Soups",
    },
    subtitle: {
      FR: "Tajines mijotés aux fruits de mer, épinards et épices maison",
      AR: "طواجن فواكه البحر بالسبانخ والتوابل المنزلية",
      ENG: "Simmered seafood tagines, spinach & house herbal soups",
    },
    image: "/images/tajine_calamars.jpg",
  },
  {
    id: "plats",
    label: {
      FR: "Plats, Plancha & Paellas",
      AR: "أطباق، بلانشا وبايلا",
      ENG: "Plates, Plancha & Paella",
    },
    subtitle: {
      FR: "Filets nobles, assiettes à la plancha et paella aux fruits de mer",
      AR: "فيليه السلمون، أطباق البلانشا وبايلا فواكه البحر",
      ENG: "Noble fish fillets, plancha platters & seafood paella",
    },
    image: "/images/plancha_mix.jpg",
  },
  {
    id: "pates",
    label: {
      FR: "Nos Pâtes",
      AR: "المعكرونة",
      ENG: "Pasta",
    },
    subtitle: {
      FR: "Spaghetti et tagliatelles aux fruits de mer ou bolognaise",
      AR: "سباغيتي وطاكلياتيل بفواكه البحر أو البولونيز",
      ENG: "Spaghetti and tagliatelle with seafood or bolognese",
    },
    image: "/images/paella_close.jpg",
  },
  {
    id: "entrees",
    label: {
      FR: "Entrées Froides",
      AR: "المقبلات الباردة",
      ENG: "Cold Starters",
    },
    subtitle: {
      FR: "Salades fraîches, avocat crevettes, zaalouk et accompagnements",
      AR: "سلطات طازجة، أفوكادو بالكروفيت، زعلوك ومرافقات",
      ENG: "Fresh salads, avocado shrimp, zaalouk & sides",
    },
    image: "/images/salade_avocat.jpg",
  },
  {
    id: "jus",
    label: {
      FR: "Jus, Boissons & Dessert",
      AR: "عصائر، مشروبات وتحلية",
      ENG: "Juices, Drinks & Dessert",
    },
    subtitle: {
      FR: "Jus Achab aux fruits secs et caroube, jus frais pressés et desserts",
      AR: "عصير عشاب بالفواكه الجافة والخروب، عصائر طازجة وتحلية",
      ENG: "Signature Achab carob & dried fruit drink, fresh juices & dessert",
    },
    image: "/images/jus_achab.jpg",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // MENU ACHAB
  {
    id: "menu-achab-200",
    category: "menu-achab",
    name: {
      FR: "Menu Achab Complet (1 Personne)",
      AR: "قائمة عشاب الكاملة (شخص واحد)",
      ENG: "Complete Achab Menu (1 Person)",
    },
    description: {
      FR: "Soupe à l'orge aux fruits de mer, tajine épinards crevettes & calamars, poisson grillé aux épices, brochette de poisson, orge aux fruits secs et miel, 2 Jus Achab, fruits de saison & secs, pain maison, sauce Harhoura et olives.",
      AR: "شربة الشعير بفواكه البحر، طاجين السبانخ بالكروفيت والكلامار، سمك مشوي بالأعشاب، قطيب سمك، شعير بالعسل والفواكه الجافة، 2 عصير عشاب، فواكه موسمية وجافة، خبز الدار، صلصة الهرهورة وزيتون.",
      ENG: "Barley seafood soup, spinach shrimp & calamari tagine, herb-grilled fish, fish skewer, barley with honey & dried fruit, 2 Achab juices, seasonal & dried fruit, homemade bread, Harhoura sauce & olives.",
    },
    price: 200,
    image: "/images/menu-achab-spread.jpg",
    badge: { FR: "Signature", AR: "الأكثر طلباً", ENG: "Signature" },
  },

  // GRILLADES
  {
    id: "brochettes-poissons",
    category: "grillades",
    name: {
      FR: "Brochettes de Poissons",
      AR: "قطبان السمك المشوي",
      ENG: "Fish Skewers",
    },
    description: {
      FR: "Brochettes marinées aux herbes et épices douces, saisies sur braise.",
      AR: "قطبان سمك متبلة بالأعشاب والتوابل مشوية على الفحم.",
      ENG: "Marinated fish skewers with aromatic herbs grilled over charcoal.",
    },
    price: 120,
    image: "/images/grilled_fish_hero.jpg",
  },
  {
    id: "sole-grillee",
    category: "grillades",
    name: { FR: "Sole Grillée", AR: "سمك الصول مشوي", ENG: "Grilled Sole" },
    description: {
      FR: "Sole fraîche grillée entière sur charbon de bois aux herbes.",
      AR: "سمك صول طازج مشوي على الفحم بالأعشاب.",
      ENG: "Fresh whole sole grilled over wood charcoal with herbs.",
    },
    price: 130,
    image: "/images/charcoal_grill.jpg",
  },
  {
    id: "saint-pierre-grille",
    category: "grillades",
    name: {
      FR: "Saint Pierre Grillé",
      AR: "سمك سان بيير مشوي",
      ENG: "Grilled John Dory",
    },
    description: {
      FR: "Saint Pierre entier rôti sur braise, chair tendre et parfumée.",
      AR: "سمك سان بيير مشوي على الجمر بتتبيلة الأعشاب.",
      ENG: "Whole John Dory roasted over embers, tender and fragrant.",
    },
    price: 130,
    image: "/images/grilled_fish_hero.jpg",
  },
  {
    id: "dorade-grillee",
    category: "grillades",
    name: {
      FR: "Dorade Grillée",
      AR: "سمك الدوراد مشوي",
      ENG: "Grilled Sea Bream",
    },
    description: {
      FR: "Dorade royale grillée au charbon, citron frais et herbes aromatiques.",
      AR: "دوراد ملكي مشوي على الفحم مع الليمون والأعشاب.",
      ENG: "Charcoal-grilled sea bream finished with fresh lemon and herbs.",
    },
    price: 135,
    image: "/images/menu_achab_table.jpg",
  },
  {
    id: "pageot-grille",
    category: "grillades",
    name: {
      FR: "Pageot Grillé",
      AR: "سمك الباجو مشوي",
      ENG: "Grilled Red Pandora",
    },
    description: {
      FR: "Pageot frais grillé sur braise avec marinade légère maison.",
      AR: "سمك باجو طازج مشوي على الفحم بتتبيلة خفيفة.",
      ENG: "Fresh sea bream grilled over charcoal with light house seasoning.",
    },
    price: 125,
    image: "/images/charcoal_grill.jpg",
  },
  {
    id: "loup-bar-grille",
    category: "grillades",
    name: {
      FR: "Loup Bar Grillé",
      AR: "سمك الدرعي مشوي",
      ENG: "Grilled Sea Bass",
    },
    description: {
      FR: "Bar de ligne grillé au feu de bois, peau croustillante et chair nacrée.",
      AR: "سمك الدرعي مشوي على نار الفحم بطعم أصيل.",
      ENG: "Wood-charcoal grilled sea bass with crisp skin and flaky flesh.",
    },
    price: 130,
    image: "/images/grilled_fish_hero.jpg",
  },
  {
    id: "turbot-grille",
    category: "grillades",
    name: { FR: "Turbot Grillé", AR: "سمك التيربو مشوي", ENG: "Grilled Turbot" },
    description: {
      FR: "Pièce noble de turbot grillée sur charbon de bois.",
      AR: "سمك التيربو الفاخر مشوي على الفحم.",
      ENG: "Prime turbot grilled over wood charcoal.",
    },
    price: 150,
    image: "/images/plancha_mix.jpg",
  },

  // TAJINES & SOUPES
  {
    id: "tajine-crevettes-pil-pil",
    category: "tajines",
    name: {
      FR: "Tajine Crevettes (Pil Pil)",
      AR: "طاجين كروفيت (بيل بيل)",
      ENG: "Shrimp Tagine (Pil Pil)",
    },
    description: {
      FR: "Avec sauce tomate maison ou à la provençale, ail et persil.",
      AR: "بصلصة الطماطم المنزلية أو البروفونسال مع الثوم والربيع.",
      ENG: "With homemade tomato sauce or Provencal garlic-herb style.",
    },
    price: 85,
    image: "/images/tajine_paella.jpg",
  },
  {
    id: "tajine-calamars",
    category: "tajines",
    name: {
      FR: "Tajine Calamars",
      AR: "طاجين الكلامار",
      ENG: "Calamari Tagine",
    },
    description: {
      FR: "Véritables anneaux de calamars mijotés en tajine traditionnel.",
      AR: "حلقات الكلامار الحقيقي مطهوة في الطاجين التقليدي.",
      ENG: "Real tender calamari rings simmered in a traditional clay tagine.",
    },
    price: 90,
    image: "/images/tajine_calamars.jpg",
  },
  {
    id: "tajine-crevettes-calamars",
    category: "tajines",
    name: {
      FR: "Tajine Crevettes Calamars",
      AR: "طاجين كروفيت وكلامار",
      ENG: "Shrimp & Calamari Tagine",
    },
    description: {
      FR: "Duo généreux de crevettes et calamars frais relevé d'épices douces.",
      AR: "ثنائي الكروفيت والكلامار الطازج بالتوابل المغربية.",
      ENG: "Generous duo of fresh shrimp and calamari with warm spices.",
    },
    price: 85,
    image: "/images/tajine_paella.jpg",
    badge: { FR: "Populaire", AR: "مشهور", ENG: "Popular" },
  },
  {
    id: "tajine-epinards-haches",
    category: "tajines",
    name: {
      FR: "Tajine d'Épinards Hachés",
      AR: "طاجين السبانخ بالكلامار والكروفيت",
      ENG: "Chopped Spinach Seafood Tagine",
    },
    description: {
      FR: "Aux calamars, crevettes et espadon — la signature chaude d'Achab Agdal.",
      AR: "بالكلامار والكروفيت وسمك الإسبادون — وصفة عشاب أكدال المميزة.",
      ENG: "With calamari, shrimp, and swordfish — Achab Agdal's warm signature.",
    },
    price: 80,
    image: "/images/menu-achab-spread.jpg",
    badge: { FR: "Maison", AR: "وصفة الدار", ENG: "House Special" },
  },
  {
    id: "soupe-achab-agdal",
    category: "tajines",
    name: {
      FR: "Soupe Achab Agdal",
      AR: "شربة عشاب أكدال",
      ENG: "Achab Agdal Herbal Soup",
    },
    description: {
      FR: "Soupe traditionnelle à l'orge, herbes aromatiques et fruits de mer.",
      AR: "شربة تقليدية بالشعير والأعشاب العطرية وفواكه البحر.",
      ENG: "Traditional barley soup infused with aromatic herbs and seafood.",
    },
    price: 40,
    image: "/images/soupe_achab.jpg",
  },
  {
    id: "soupe-fruits-de-mer",
    category: "tajines",
    name: {
      FR: "Soupe Fruits de Mer",
      AR: "شربة فواكه البحر",
      ENG: "Seafood Soup",
    },
    description: {
      FR: "Velouté riche aux fruits de mer frais, servi bien chaud.",
      AR: "شربة غنية بفواكه البحر الطازجة تقدم ساخنة.",
      ENG: "Rich, steaming broth packed with fresh seafood.",
    },
    price: 40,
    image: "/images/soupe_achab.jpg",
  },

  // PLATS & PAELLAS
  {
    id: "paella-fruits-de-mer",
    category: "plats",
    name: {
      FR: "Paella Fruits de Mer",
      AR: "بايلا فواكه البحر",
      ENG: "Seafood Paella",
    },
    description: {
      FR: "Riz safrané garni de gambas, calamars, moules et poivrons grillés.",
      AR: "أرز بالزعفران مع القمرون والكلامار وبلح البحر.",
      ENG: "Saffron rice topped with prawns, calamari, mussels & roasted peppers.",
    },
    price: 105,
    image: "/images/paella_close.jpg",
    badge: { FR: "Chef", AR: "اختيار الشيف", ENG: "Chef Pick" },
  },
  {
    id: "plat-poissons-mixte-plancha",
    category: "plats",
    name: {
      FR: "Plat Poissons Mixte à la Plancha",
      AR: "طبق أسماك مشكلة على البلانشا",
      ENG: "Mixed Fish Plancha Platter",
    },
    description: {
      FR: "Assortiment complet de poissons et fruits de mer saisis à la plancha.",
      AR: "تشكيلة كاملة من الأسماك وفواكه البحر على البلانشا.",
      ENG: "Complete assortment of fresh fish and seafood seared on the plancha.",
    },
    price: 110,
    image: "/images/plancha_mix.jpg",
  },
  {
    id: "plat-crevettes-plancha",
    category: "plats",
    name: {
      FR: "Plat Crevettes à la Plancha",
      AR: "طبق كروفيت على البلانشا",
      ENG: "Plancha Shrimp Platter",
    },
    description: {
      FR: "Crevettes saisies à la plancha, riz safrané et légumes du jour.",
      AR: "قمرون مشوي على البلانشا مع أرز وخضر.",
      ENG: "Plancha-seared shrimp served with saffron rice and vegetables.",
    },
    price: 105,
    image: "/images/plancha_mix.jpg",
  },
  {
    id: "plat-calamar-sepia-plancha",
    category: "plats",
    name: {
      FR: "Plat Calamar ou Sépia à la Plancha",
      AR: "طبق كلامار أو سيبيا على البلانشا",
      ENG: "Plancha Calamari or Cuttlefish",
    },
    description: {
      FR: "Calamar ou sépia tendre grillé à la plancha avec citron et persil.",
      AR: "كلامار أو سيبيا طرية على البلانشا مع الليمون والربيع.",
      ENG: "Tender calamari or cuttlefish seared on the plancha with lemon & herbs.",
    },
    price: 115,
    image: "/images/plancha_mix.jpg",
  },
  {
    id: "plat-sole-plancha",
    category: "plats",
    name: {
      FR: "Plat Sole à la Plancha",
      AR: "طبق صول على البلانشا",
      ENG: "Plancha Sole Platter",
    },
    description: {
      FR: "Sole dorée à la plancha accompagnée de riz et légumes sautés.",
      AR: "سمك صول محمر على البلانشا مع الأرز والخضر.",
      ENG: "Golden plancha sole served with rice and sautéed vegetables.",
    },
    price: 105,
    image: "/images/charcoal_grill.jpg",
  },
  {
    id: "plat-merlan-plancha",
    category: "plats",
    name: {
      FR: "Plat Merlan à la Plancha",
      AR: "طبق ميرلان على البلانشا",
      ENG: "Plancha Whiting Platter",
    },
    description: {
      FR: "Merlan frais saisi à la plancha, léger et savoureux.",
      AR: "سمك ميرلان طازج على البلانشا خفيف ولذيذ.",
      ENG: "Fresh whiting seared on the plancha, light and flavorful.",
    },
    price: 90,
    image: "/images/charcoal_grill.jpg",
  },
  {
    id: "filet-saumon-grille",
    category: "plats",
    name: {
      FR: "Filet de Saumon Grillé",
      AR: "فيليه السلمون مشوي",
      ENG: "Grilled Salmon Fillet",
    },
    description: {
      FR: "Pavé de saumon grillé servi avec riz safrané et légumes grillés.",
      AR: "فيليه سلمون مشوي يقدم مع الأرز والخضر المشوية.",
      ENG: "Grilled salmon fillet served with saffron rice and roasted vegetables.",
    },
    price: 140,
    image: "/images/filet_crevettes.jpg",
  },
  {
    id: "filet-saumon-champignon",
    category: "plats",
    name: {
      FR: "Filet Saumon Sauce Champignon",
      AR: "فيليه سلمون بصلصة الفطر",
      ENG: "Salmon Fillet Mushroom Sauce",
    },
    description: {
      FR: "Saumon grillé nappé d'une sauce crémeuse aux champignons.",
      AR: "سلمون مشوي مع صلصة الفطر الكريمية.",
      ENG: "Grilled salmon topped with creamy mushroom sauce.",
    },
    price: 145,
    image: "/images/filet_crevettes.jpg",
  },
  {
    id: "filet-saumon-crevettes",
    category: "plats",
    name: {
      FR: "Filet Saumon Sauce Crevettes",
      AR: "فيليه سلمون بصلصة الكروفيت",
      ENG: "Salmon Fillet Shrimp Sauce",
    },
    description: {
      FR: "Saumon grillé accompagné d'une sauce onctueuse aux crevettes.",
      AR: "فيليه سلمون مع صلصة الكروفيت الغنية.",
      ENG: "Grilled salmon served with rich creamy shrimp sauce.",
    },
    price: 150,
    image: "/images/filet_crevettes.jpg",
  },
  {
    id: "filet-st-pierre-grille",
    category: "plats",
    name: {
      FR: "Filet St Pierre Grillé",
      AR: "فيليه سان بيير مشوي",
      ENG: "Grilled John Dory Fillet",
    },
    description: {
      FR: "Filet de Saint Pierre grillé, riz parfumé et garniture de saison.",
      AR: "فيليه سان بيير مشوي مع أرز وخضر موسمية.",
      ENG: "Grilled John Dory fillet with fragrant rice and seasonal vegetables.",
    },
    price: 130,
    image: "/images/filet_crevettes.jpg",
  },
  {
    id: "filet-espadon-grille",
    category: "plats",
    name: {
      FR: "Filet Espadon Grillé",
      AR: "فيليه الإسبادون مشوي",
      ENG: "Grilled Swordfish Fillet",
    },
    description: {
      FR: "Tranche d'espadon grillée aux herbes, accompagnement complet.",
      AR: "شريحة إسبادون مشوية بالأعشاب مع مرافقات.",
      ENG: "Herb-grilled swordfish steak with complete sides.",
    },
    price: 130,
    image: "/images/filet_crevettes.jpg",
  },
  {
    id: "filet-st-pierre-champignon",
    category: "plats",
    name: {
      FR: "Filet St Pierre Sauce Champignon",
      AR: "فيليه سان بيير بصلصة الفطر",
      ENG: "John Dory Mushroom Sauce",
    },
    description: {
      FR: "Filet de Saint Pierre tendre avec sauce crémeuse aux champignons.",
      AR: "فيليه سان بيير طري مع صلصة الفطر.",
      ENG: "Tender John Dory fillet with creamy mushroom sauce.",
    },
    price: 135,
    image: "/images/filet_crevettes.jpg",
  },
  {
    id: "filet-espadon-champignon",
    category: "plats",
    name: {
      FR: "Filet Espadon Sauce Champignon",
      AR: "فيليه إسبادون بصلصة الفطر",
      ENG: "Swordfish Mushroom Sauce",
    },
    description: {
      FR: "Filet d'espadon grillé servi avec sauce champignons.",
      AR: "فيليه إسبادون مشوي مع صلصة الفطر.",
      ENG: "Grilled swordfish fillet with mushroom sauce.",
    },
    price: 135,
    image: "/images/filet_crevettes.jpg",
  },
  {
    id: "filet-st-pierre-crevettes",
    category: "plats",
    name: {
      FR: "Filet St Pierre Sauce Crevettes",
      AR: "فيليه سان بيير بصلصة الكروفيت",
      ENG: "John Dory Shrimp Sauce",
    },
    description: {
      FR: "Filet de Saint Pierre nappé de sauce crémeuse aux crevettes.",
      AR: "فيليه سان بيير مع صلصة الكروفيت الكريمية.",
      ENG: "John Dory fillet topped with creamy shrimp sauce.",
    },
    price: 140,
    image: "/images/filet_crevettes.jpg",
  },
  {
    id: "filet-espadon-crevettes",
    category: "plats",
    name: {
      FR: "Filet Espadon Sauce Crevettes",
      AR: "فيليه إسبادون بصلصة الكروفيت",
      ENG: "Swordfish Shrimp Sauce",
    },
    description: {
      FR: "Filet d'espadon grillé accompagné de sauce crémeuse aux crevettes.",
      AR: "فيليه إسبادون مشوي بصلصة الكروفيت.",
      ENG: "Grilled swordfish fillet with creamy shrimp sauce.",
    },
    price: 140,
    image: "/images/filet_crevettes.jpg",
  },

  // PATES
  {
    id: "spaghetti-bolognaise",
    category: "pates",
    name: {
      FR: "Spaghetti Bolognaise",
      AR: "سباغيتي بولونيز",
      ENG: "Spaghetti Bolognese",
    },
    description: {
      FR: "Spaghetti al dente à la sauce bolognaise mijotée.",
      AR: "سباغيتي بصلصة البولونيز التقليدية.",
      ENG: "Al dente spaghetti with slow-simmered bolognese sauce.",
    },
    price: 70,
    image: "/images/paella_close.jpg",
  },
  {
    id: "tagliatelles-bolognaise",
    category: "pates",
    name: {
      FR: "Tagliatelles Bolognaise",
      AR: "طاكلياتيل بولونيز",
      ENG: "Tagliatelle Bolognese",
    },
    description: {
      FR: "Rubans de tagliatelles nappés de sauce bolognaise.",
      AR: "طاكلياتيل بصلصة البولونيز.",
      ENG: "Tagliatelle ribbons tossed in rich bolognese sauce.",
    },
    price: 70,
    image: "/images/paella_close.jpg",
  },
  {
    id: "spaghetti-fruits-de-mer",
    category: "pates",
    name: {
      FR: "Spaghetti Fruits de Mer",
      AR: "سباغيتي فواكه البحر",
      ENG: "Seafood Spaghetti",
    },
    description: {
      FR: "Spaghetti généreux aux crevettes, calamars et herbes fraîches.",
      AR: "سباغيتي غنية بالكروفيت والكلامار والأعشاب.",
      ENG: "Generous spaghetti with shrimp, calamari & fresh herbs.",
    },
    price: 90,
    image: "/images/tajine_paella.jpg",
  },
  {
    id: "tagliatelles-fruits-de-mer",
    category: "pates",
    name: {
      FR: "Tagliatelles Fruits de Mer",
      AR: "طاكلياتيل فواكه البحر",
      ENG: "Seafood Tagliatelle",
    },
    description: {
      FR: "Tagliatelles fraîches sautées aux fruits de mer.",
      AR: "طاكلياتيل بفواكه البحر الطازجة.",
      ENG: "Fresh tagliatelle sautéed with mixed seafood.",
    },
    price: 90,
    image: "/images/tajine_paella.jpg",
  },

  // ENTREES FROIDES
  {
    id: "salade-marocaine",
    category: "entrees",
    name: {
      FR: "Salade Marocaine",
      AR: "سلطة مغربية",
      ENG: "Moroccan Salad",
    },
    description: {
      FR: "Tomates, concombres, oignons doux et huile d'olive.",
      AR: "طماطم، خيار، بصل حلو وزيت الزيتون.",
      ENG: "Diced tomatoes, cucumber, sweet onion & olive oil.",
    },
    price: 30,
    image: "/images/salade_avocat.jpg",
  },
  {
    id: "salade-fruits-de-mer",
    category: "entrees",
    name: {
      FR: "Salade Fruits de Mer",
      AR: "سلطة فواكه البحر",
      ENG: "Seafood Salad",
    },
    description: {
      FR: "Salade fraîche garnie de crevettes, calamars et crudités.",
      AR: "سلطة طازجة بالكروفيت والكلامار والخضر.",
      ENG: "Fresh salad topped with shrimp, calamari & crisp vegetables.",
    },
    price: 80,
    image: "/images/salade_avocat.jpg",
  },
  {
    id: "salade-avocat-crevettes",
    category: "entrees",
    name: {
      FR: "Salade Avocat Crevettes",
      AR: "سلطة الأفوكادو والكروفيت",
      ENG: "Avocado & Shrimp Salad",
    },
    description: {
      FR: "Avocat crémeux, crevettes roses et sauce cocktail maison.",
      AR: "أفوكادو كريمي مع القمرون وصلصة الكوكتيل.",
      ENG: "Creamy avocado with pink shrimp and house cocktail dressing.",
    },
    price: 80,
    image: "/images/salade_avocat.jpg",
  },
  {
    id: "zaalouk",
    category: "entrees",
    name: { FR: "Zaalouk", AR: "زعلوك", ENG: "Zaalouk" },
    description: {
      FR: "Caviar d'aubergines marocain aux épices et huile d'olive.",
      AR: "زعلوك باذنجان مغربي بالتوابل وزيت الزيتون.",
      ENG: "Traditional Moroccan roasted eggplant & tomato dip.",
    },
    price: 18,
    image: "/images/menu-achab-spread.jpg",
  },
  {
    id: "portion-de-riz",
    category: "entrees",
    name: { FR: "Portion de Riz", AR: "طبق أرز", ENG: "Side of Rice" },
    description: {
      FR: "Riz safrané parfumé en accompagnement.",
      AR: "أرز بالزعفران كمرافق للأطباق.",
      ENG: "Fragrant saffron rice side portion.",
    },
    price: 18,
    image: "/images/filet_crevettes.jpg",
  },
  {
    id: "legumes-sautes",
    category: "entrees",
    name: {
      FR: "Légumes Sautés",
      AR: "خضر سوتي",
      ENG: "Sautéed Vegetables",
    },
    description: {
      FR: "Légumes de saison poêlés aux herbes.",
      AR: "خضر موسمية مطهوة بالأعشاب.",
      ENG: "Seasonal vegetables sautéed with herbs.",
    },
    price: 18,
    image: "/images/filet_crevettes.jpg",
  },

  // JUS, BOISSONS & DESSERT
  {
    id: "jus-achab",
    category: "jus",
    name: {
      FR: "Jus Achab (Signature)",
      AR: "عصير عشاب",
      ENG: "Achab Signature Juice",
    },
    description: {
      FR: "Élixir maison aux raisins secs, figues sèches et caroube.",
      AR: "مشروب عشاب الخاص بالزبيب والتين المجفف والخروب.",
      ENG: "House blend of raisins, dried figs, and carob.",
    },
    price: 20,
    image: "/images/jus_achab.jpg",
    badge: { FR: "Exclusif", AR: "حصري", ENG: "Exclusive" },
  },
  {
    id: "jus-orange",
    category: "jus",
    name: { FR: "Jus d'Orange", AR: "عصير البرتقال", ENG: "Fresh Orange Juice" },
    description: {
      FR: "Oranges pressées à la commande.",
      AR: "عصير برتقال طازج معصور عند الطلب.",
      ENG: "Freshly squeezed orange juice.",
    },
    price: 25,
    image: "/images/jus_achab.jpg",
  },
  {
    id: "jus-citron-gingembre",
    category: "jus",
    name: {
      FR: "Jus de Citron Gingembre",
      AR: "عصير الليمون والزنجبيل",
      ENG: "Lemon Ginger Juice",
    },
    description: {
      FR: "Citron frais pressé infusé au gingembre.",
      AR: "ليمون طازج مع الزنجبيل المنعش.",
      ENG: "Fresh pressed lemon infused with ginger.",
    },
    price: 25,
    image: "/images/jus_achab.jpg",
  },
  {
    id: "jus-citron",
    category: "jus",
    name: { FR: "Jus de Citron", AR: "عصير الحامض", ENG: "Fresh Lemon Juice" },
    description: {
      FR: "Citronnade fraîche maison.",
      AR: "عصير حامض طبيعي منعش.",
      ENG: "Refreshing homemade lemon juice.",
    },
    price: 22,
    image: "/images/jus_achab.jpg",
  },
  {
    id: "jus-carotte",
    category: "jus",
    name: { FR: "Jus de Carotte", AR: "عصير الجزر", ENG: "Carrot Juice" },
    description: {
      FR: "Carottes fraîches pressées.",
      AR: "عصير جزر طازج.",
      ENG: "Freshly pressed carrot juice.",
    },
    price: 25,
    image: "/images/jus_achab.jpg",
  },
  {
    id: "jus-banane",
    category: "jus",
    name: { FR: "Jus de Banane", AR: "عصير الموز", ENG: "Banana Smoothie" },
    description: {
      FR: "Jus onctueux à la banane fraîche.",
      AR: "عصير الموز الطازج.",
      ENG: "Smooth fresh banana blend.",
    },
    price: 25,
    image: "/images/jus_achab.jpg",
  },
  {
    id: "dessert-achab",
    category: "jus",
    name: {
      FR: "Dessert Achab",
      AR: "تحلية عشاب",
      ENG: "Achab Dessert",
    },
    description: {
      FR: "Fruits de saison, orge au miel et assortiment de fruits secs.",
      AR: "فواكه الموسم، شعير بالعسل وفواكه جافة.",
      ENG: "Seasonal fruits, barley with honey & dried fruits.",
    },
    price: 40,
    image: "/images/dessert_orge.jpg",
  },
  {
    id: "oulmes",
    category: "jus",
    name: { FR: "Oulmès", AR: "والماس", ENG: "Oulmès Sparkling Water" },
    description: {
      FR: "Eau minérale gazeuse naturelle.",
      AR: "مياه معدنية غازية طبيعية.",
      ENG: "Natural Moroccan sparkling mineral water.",
    },
    price: 15,
    image: "/images/jus_achab.jpg",
  },
  {
    id: "soda",
    category: "jus",
    name: { FR: "Soda", AR: "مشروب غازي", ENG: "Soft Drink" },
    description: {
      FR: "Boisson gazeuse bien fraîche.",
      AR: "مشروب غازي بارد.",
      ENG: "Chilled soft drink.",
    },
    price: 20,
    image: "/images/jus_achab.jpg",
  },
  {
    id: "eau-50",
    category: "jus",
    name: {
      FR: "Eau Minérale 50 cl",
      AR: "ماء معدني 50 سل",
      ENG: "Mineral Water 50 cl",
    },
    description: {
      FR: "Bouteille individuelle 50 cl.",
      AR: "قنينة ماء معدني 50 سل.",
      ENG: "Individual 50 cl bottle.",
    },
    price: 8,
    image: "/images/jus_achab.jpg",
  },
  {
    id: "eau-1l",
    category: "jus",
    name: {
      FR: "Eau Minérale 1L",
      AR: "ماء معدني 1 لتر",
      ENG: "Mineral Water 1L",
    },
    description: {
      FR: "Grande bouteille 1 litre pour la table.",
      AR: "قنينة ماء معدني 1 لتر.",
      ENG: "Large 1L table bottle.",
    },
    price: 15,
    image: "/images/jus_achab.jpg",
  },
];
