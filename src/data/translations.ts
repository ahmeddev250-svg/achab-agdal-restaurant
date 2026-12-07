import { Language } from "../types";

export const TRANSLATIONS: Record<
  Language,
  {
    ticker: string[];
    nav: {
      home: string;
      menu: string;
      story: string;
      visit: string;
      cta: string;
    };
    hero: {
      slides: {
        tab: string;
        line1: string;
        line2: string;
        line3: string;
        line4: string;
        sub: string;
        image: string;
      }[];
      btnMenu: string;
      btnVisit: string;
    };
    quickLinks: {
      title: string;
      desc: string;
      page: "menu" | "story" | "visit";
    }[];
    categoriesSection: {
      eyebrow: string;
      title: string;
      fullMenu: string;
    };
    showcase: {
      eyebrow: string;
      title: string;
      cta: string;
      items: {
        num: string;
        title: string;
        price: string;
        desc: string;
        image: string;
        category: string;
      }[];
    };
    pillars: {
      value: string;
      label: string;
    }[];
    groupInquiry: {
      eyebrow: string;
      title: string;
      desc: string;
      note: string;
      nameLabel: string;
      contactLabel: string;
      dateLabel: string;
      guestsLabel: string;
      occasionLabel: string;
      submitBtn: string;
      successTitle: string;
      successBody: string;
    };
    reels: {
      eyebrow: string;
      title: string;
      items: {
        video: string;
        poster: string;
        caption: string;
      }[];
    };
    faq: {
      eyebrow: string;
      title: string;
      items: {
        q: string;
        a: string;
      }[];
    };
    menuPage: {
      bannerTitle: string;
      bannerSub: string;
      allFilter: string;
      currencyNote: string;
    };
    storyPage: {
      bannerTitle: string;
      bannerSub: string;
      blocks: {
        eyebrow: string;
        title: string;
        body: string;
        image: string;
        tilt: string;
      }[];
    };
    visitPage: {
      bannerTitle: string;
      bannerSub: string;
      addressLabel: string;
      phoneLabel: string;
      hoursLabel: string;
      hoursValue: string;
      socialLabel: string;
      mapsBtn: string;
      callBtn: string;
      note: string;
    };
    footer: {
      eyebrow: string;
      headline: string;
      btnMenu: string;
      btnVisit: string;
      newsletterLabel: string;
      newsletterPlaceholder: string;
      newsletterBtn: string;
      newsletterSuccess: string;
      col1Title: string;
      col2Title: string;
      col3Title: string;
      col4Title: string;
      tagline: string;
      copyright: string;
    };
  }
> = {
  FR: {
    ticker: [
      "SPÉCIALITÉ POISSON SUR CHARBON",
      "AGDAL · RABAT · EN FACE D'ARRIBAT CENTER",
      "FORMULE MENU ACHAB 200 DH",
      "POISSON FRAIS & HERBES AROMATIQUES",
      "TÉL : 0604-342631",
    ],
    nav: {
      home: "Accueil",
      menu: "Menu",
      story: "Notre Restaurant",
      visit: "Nous Trouver",
      cta: "Voir le Menu",
    },
    hero: {
      slides: [
        {
          tab: "01 · Menu Achab 200 DH",
          line1: "ACHAB AGDAL.",
          line2: "SPÉCIALITÉ POISSON",
          line3: "SUR CHARBON & HERBES.",
          line4: "À RABAT AGDAL.",
          sub: "Une cuisine marine saine et authentique : soupe à l'orge, tajine calamars & épinards, poisson grillé sur braise et jus signature.",
          image: "/images/grilled_fish_hero.jpg",
        },
        {
          tab: "02 · Tajines & Paellas",
          line1: "TAJINES CHAUDS.",
          line2: "VRAIS CALAMARS",
          line3: "CRÉVETTES & PAELLA.",
          line4: "CUISINE DU JOUR.",
          sub: "Préparés à la commande avec du vrai calamar, des crevettes fraîches, épinards hachés et épices maison.",
          image: "/images/tajine_paella.jpg",
        },
        {
          tab: "03 · Salle Marocaine",
          line1: "ZELLIGE & BRAISE.",
          line2: "EN FACE D'ARRIBAT",
          line3: "CENTER À AGDAL.",
          line4: "ACCUEIL CHALEUREUX.",
          sub: "Un cadre traditionnel marocain convivial pour vos déjeuners, dîners et tables en famille ou entre amis.",
          image: "/images/interior_zellige.jpg",
        },
      ],
      btnMenu: "Découvrir la Carte",
      btnVisit: "Nous Trouver",
    },
    quickLinks: [
      {
        title: "La Carte Complète",
        desc: "Menu Achab 200 DH, grillades au charbon, tajines et plancha.",
        page: "menu",
      },
      {
        title: "Notre Savoir-Faire",
        desc: "Poissons marinés aux herbes et cuisson traditionnelle sur braise.",
        page: "story",
      },
      {
        title: "Planifier Votre Visite",
        desc: "Agdal, Rabat — juste en face d'Arribat Center. Tél : 0604-342631.",
        page: "visit",
      },
    ],
    categoriesSection: {
      eyebrow: "EXPLORER LA CARTE",
      title: "NOS SPÉCIALITÉS DE LA MER",
      fullMenu: "MENU COMPLET",
    },
    showcase: {
      eyebrow: "SÉLECTION DU CHEF",
      title: "LES INCONTOURNABLES D'ACHAB AGDAL",
      cta: "Voir au Menu",
      items: [
        {
          num: "01",
          title: "Menu Achab Complet",
          price: "200 DH",
          desc: "Soupe à l'orge, tajine épinards calamars & crevettes, poisson grillé, brochette, orge au miel, 2 jus Achab & fruits.",
          image: "/images/menu-achab-spread.jpg",
          category: "menu-achab",
        },
        {
          num: "02",
          title: "Tajine Épinards, Calamars & Crevettes",
          price: "80 DH",
          desc: "Mijoté en terre cuite avec calamars, crevettes, espadon, épinards hachés et sauce Harhoura.",
          image: "/images/tajine_calamars.jpg",
          category: "tajines",
        },
        {
          num: "03",
          title: "Mix Poissons à la Plancha",
          price: "110 DH",
          desc: "Assortiment généreux de poissons et fruits de mer saisis à la plancha avec citron et herbes.",
          image: "/images/plancha_mix.jpg",
          category: "plats",
        },
        {
          num: "04",
          title: "Paella Fruits de Mer",
          price: "105 DH",
          desc: "Riz safrané doré garni de gambas, calamars, moules et poivrons pour une personne.",
          image: "/images/paella_close.jpg",
          category: "plats",
        },
      ],
    },
    pillars: [
      { value: "100%", label: "Cuisson sur Charbon & Herbes" },
      { value: "200 DH", label: "Formule Complète Menu Achab" },
      { value: "AGDAL", label: "En Face d'Arribat Center" },
      { value: "FRAIS", label: "Calamars, Crevettes & Poissons" },
    ],
    groupInquiry: {
      eyebrow: "TABLES DE GROUPE & FAMILLES",
      title: "ORGANISEZ VOTRE REPAS À AGDAL",
      desc: "Déjeuner d'équipe, dîner en famille ou réception ? Préparez votre demande ci-dessous ou appelez directement le restaurant au 0604-342631.",
      note: "Formulaire de pré-demande locale (aperçu sans réservation automatique en ligne).",
      nameLabel: "Votre nom",
      contactLabel: "Téléphone ou email",
      dateLabel: "Date souhaitée",
      guestsLabel: "Nombre de personnes",
      occasionLabel: "Notes / Formule souhaitée",
      submitBtn: "Préparer la demande",
      successTitle: "Demande prête !",
      successBody:
        "Votre récapitulatif est prêt. Pour confirmer votre table immédiatement, appelez Achab Agdal au 0604-342631.",
    },
    reels: {
      eyebrow: "EN DIRECT DE LA CUISINE",
      title: "AMBIANCE & VIDÉOS RÉELLES",
      items: [
        {
          video: "/videos/reel-5.mp4",
          poster: "/images/grilled_fish_hero.jpg",
          caption: "Dégustation Menu Achab · Rabat",
        },
        {
          video: "/videos/reel-1.mp4",
          poster: "/images/tajine_calamars.jpg",
          caption: "Tajines & Grillades sur Braise",
        },
        {
          video: "/videos/reel-2.mp4",
          poster: "/images/menu-achab-spread.jpg",
          caption: "Table Complète à l'Marocaine",
        },
        {
          video: "/videos/reel-3.mp4",
          poster: "/images/plancha_mix.jpg",
          caption: "Poissons Frais & Plancha",
        },
        {
          video: "/videos/reel-4.mp4",
          poster: "/images/interior_zellige.jpg",
          caption: "Soirée à Achab Agdal",
        },
      ],
    },
    faq: {
      eyebrow: "QUESTIONS FRÉQUENTES",
      title: "TOUT SAVOIR AVANT VOTRE VISITE",
      items: [
        {
          q: "QUE CONTIENT LE MENU ACHAB À 200 DH ?",
          a: "La formule complète pour 1 personne inclut : soupe à l'orge aux fruits de mer, tajine épinards crevettes & calamars, poisson grillé aux épices, brochette de poisson, orge aux fruits secs et miel, 2 Jus Achab (raisins secs, figues sèches & caroube), fruits de saison et secs, pain maison, sauce Harhoura et olives variées.",
        },
        {
          q: "OÙ SE TROUVE EXACTEMENT ACHAB AGDAL À RABAT ?",
          a: "Le restaurant est situé au cœur d'Agdal à Rabat, juste en face d'Arribat Center (dans la rangée de Dar Naji). Vous pouvez ouvrir l'itinéraire Google Maps directement depuis la page Nous Trouver.",
        },
        {
          q: "QU'EST-CE QUE LE JUS ACHAB SIGNATURE ?",
          a: "C'est une boisson traditionnelle préparée maison à base de raisins secs, de figues sèches et de caroube (20 DH à la carte, ou 2 verres inclus dans le Menu Achab).",
        },
        {
          q: "COMMENT CONFIRMER LES HORAIRES OU RÉSERVER UNE TABLE ?",
          a: "Les horaires précis peuvent varier selon la saison ; appelez directement le restaurant au 0604-342631 pour confirmer votre venue ou réserver pour un groupe.",
        },
      ],
    },
    menuPage: {
      bannerTitle: "NOTRE CARTE OFFICIELLE",
      bannerSub: "Poisson sur charbon, tajines, plancha, paellas et jus maison",
      allFilter: "Tous les plats",
      currencyNote: "Tarifs officiels en Dirhams (DH)",
    },
    storyPage: {
      bannerTitle: "NOTRE RESTAURANT",
      bannerSub: "L'art du poisson grillé aux herbes au cœur d'Agdal",
      blocks: [
        {
          eyebrow: "CUISSON SUR CHARBON",
          title: "UNE CUISINE MARINE SAINE ET PARFUMÉE",
          body: "Chez Achab Agdal, chaque poisson est mariné aux herbes aromatiques et saisi sur charbon de bois. Dorade, sole, Saint-Pierre, loup bar ou turbot : la cuisson préserve toute la tendreté de la chair sans excès de matière grasse.",
          image: "/images/charcoal_grill.jpg",
          tilt: "-rotate-[1.5deg]",
        },
        {
          eyebrow: "L'EXPÉRIENCE MENU ACHAB",
          title: "BIEN PLUS QU'UN SIMPLE REPAS DE POISSON",
          body: "Notre formule signature à 200 DH réunit toute la générosité de la table marocaine : soupe chaude à l'orge et fruits de mer, tajine fondant aux épinards et calamars, grillades sur braise, fruits secs, orge au miel et notre élixir maison aux figues, raisins secs et caroube.",
          image: "/images/menu-achab-spread.jpg",
          tilt: "rotate-[1.5deg]",
        },
        {
          eyebrow: "CADRE TRADITIONNEL À RABAT",
          title: "ZELLIGE, LUMINOSITÉ ET CONVIVIALITÉ",
          body: "Installé en face d'Arribat Center à Agdal, le restaurant vous accueille dans une salle ornée de zellige marocain et de lanternes chaleureuses, idéale pour partager un moment authentique en famille ou entre collègues.",
          image: "/images/interior_zellige.jpg",
          tilt: "-rotate-[1.5deg]",
        },
      ],
    },
    visitPage: {
      bannerTitle: "NOUS TROUVER",
      bannerSub: "Agdal, Rabat — En face d'Arribat Center",
      addressLabel: "Adresse",
      phoneLabel: "Téléphone",
      hoursLabel: "Horaires d'ouverture",
      hoursValue: "À confirmer auprès du restaurant (appelez le 0604-342631)",
      socialLabel: "Réseaux Officiels",
      mapsBtn: "Ouvrir dans Google Maps",
      callBtn: "Appeler 0604-342631",
      note: "Situé juste en face d'Arribat Center à Agdal, Rabat.",
    },
    footer: {
      eyebrow: "ACHAB AGDAL · RABAT",
      headline: "ENVIE D'UN POISSON GRILLÉ SUR CHARBON CE SOIR ?",
      btnMenu: "Explorer le Menu",
      btnVisit: "Nous Trouver",
      newsletterLabel: "RECEVEZ NOS NOUVEAUTÉS",
      newsletterPlaceholder: "votre@email.com",
      newsletterBtn: "S'inscrire",
      newsletterSuccess: "Merci ! Inscription enregistrée en aperçu local.",
      col1Title: "RESTAURANT",
      col2Title: "CUISINE",
      col3Title: "INFORMATIONS",
      col4Title: "NOUS VISITER",
      tagline: "مطعم عشاب أكدال — إختصاصي في السمك على الفحم",
      copyright: "© 2026 Achab Agdal Restaurant · Agdal, Rabat",
    },
  },

  AR: {
    ticker: [
      "إختصاصي في السمك على الفحم",
      "أكدال · الرباط · مقابل الرباط سنتر",
      "قائمة عشاب الكاملة 200 درهم",
      "سمك طازج بالأعشاب الطبيعية",
      "الهاتف : 0604-342631",
    ],
    nav: {
      home: "الرئيسية",
      menu: "القائمة",
      story: "مطعمنا",
      visit: "موقعنا",
      cta: "تصفح القائمة",
    },
    hero: {
      slides: [
        {
          tab: "01 · قائمة عشاب 200 درهم",
          line1: "مطعم عشاب أكدال.",
          line2: "إختصاصي في السمك",
          line3: "المشوي على الفحم.",
          line4: "بالأعشاب في الرباط.",
          sub: "مطبخ بحري صحي وأصيل: شربة الشعير، طاجين السبانخ والكلامار، سمك مشوي على الجمر وعصير عشاب الخاص.",
          image: "/images/grilled_fish_hero.jpg",
        },
        {
          tab: "02 · طواجن وبايلا",
          line1: "طواجن ساخنة.",
          line2: "كلامار حقيقي",
          line3: "كروفيت وبايلا.",
          line4: "تحضير يومي طازج.",
          sub: "أطباق تطهى عند الطلب بالكلامار الطازج والكروفيت والسبانخ والتوابل المنزلية.",
          image: "/images/tajine_paella.jpg",
        },
        {
          tab: "03 · أجواء مغربية",
          line1: "زليج وجمر.",
          line2: "مقابل الرباط سنتر",
          line3: "بقلب حي أكدال.",
          line4: "ضيافة دافئة.",
          sub: "فضاء مغربي تقليدي مريح لغداء العمل، العشاء العائلي ولقاءات الأصدقاء.",
          image: "/images/interior_zellige.jpg",
        },
      ],
      btnMenu: "اكتشف القائمة",
      btnVisit: "موقع المطعم",
    },
    quickLinks: [
      {
        title: "القائمة الكاملة",
        desc: "قائمة عشاب 200 درهم، مشويات الفحم، طواجن وبلانشا.",
        page: "menu",
      },
      {
        title: "قصتنا وحرفتنا",
        desc: "تتبيلة الأعشاب والطهي التقليدي على جمر الفحم.",
        page: "story",
      },
      {
        title: "خطط لزيارتك",
        desc: "أكدال، الرباط — مقابل الرباط سنتر. الهاتف: 0604-342631.",
        page: "visit",
      },
    ],
    categoriesSection: {
      eyebrow: "تصفح الأطباق",
      title: "تخصصاتنا البحرية",
      fullMenu: "القائمة الكاملة",
    },
    showcase: {
      eyebrow: "اختيارات الشيف",
      title: "أشهر أطباق عشاب أكدال",
      cta: "شاهد في القائمة",
      items: [
        {
          num: "01",
          title: "قائمة عشاب الكاملة",
          price: "200 درهم",
          desc: "شربة الشعير، طاجين السبانخ والكلامار، سمك مشوي، قطيب سمك، شعير بالعسل، 2 عصير عشاب وفواكه.",
          image: "/images/menu-achab-spread.jpg",
          category: "menu-achab",
        },
        {
          num: "02",
          title: "طاجين السبانخ والكلامار والكروفيت",
          price: "80 درهم",
          desc: "مطهو في الطاجين مع الكلامار والكروفيت والإسبادون والسبانخ وصلصة الهرهورة.",
          image: "/images/tajine_calamars.jpg",
          category: "tajines",
        },
        {
          num: "03",
          title: "طبق أسماك مشكلة على البلانشا",
          price: "110 درهم",
          desc: "تشكيلة سخية من الأسماك وفواكه البحر على البلانشا مع الليمون والأعشاب.",
          image: "/images/plancha_mix.jpg",
          category: "plats",
        },
        {
          num: "04",
          title: "بايلا فواكه البحر",
          price: "105 درهم",
          desc: "أرز بالزعفران مزين بالقمرون والكلامار وبلح البحر لشخص واحد.",
          image: "/images/paella_close.jpg",
          category: "plats",
        },
      ],
    },
    pillars: [
      { value: "100%", label: "شواء على الفحم والأعشاب" },
      { value: "200 درهم", label: "وجبة عشاب المتكاملة" },
      { value: "أكدال", label: "مقابل الرباط سنتر" },
      { value: "طازج", label: "كلامار، كروفيت وأسماك يومية" },
    ],
    groupInquiry: {
      eyebrow: "موائد العائلات والمجموعات",
      title: "نظّم غداءك أو عشاءك في أكدال",
      desc: "تخطط لوجبة عائلية أو غداء عمل؟ جهّز طلبك هنا أو اتصل مباشرة بالمطعم على الرقم 0604-342631.",
      note: "نموذج معاينة محلي (بدون حجز تلقائي عبر الإنترنت).",
      nameLabel: "الاسم الكامل",
      contactLabel: "الهاتف أو البريد الإلكتروني",
      dateLabel: "التاريخ المطلوب",
      guestsLabel: "عدد الأشخاص",
      occasionLabel: "ملاحظات / القائمة المطلوبة",
      submitBtn: "تجهيز الطلب",
      successTitle: "تم تجهيز الطلب!",
      successBody:
        "ملخص طلبك جاهز. لتأكيد الطاولة فوراً، اتصل بمطعم عشاب أكدال على 0604-342631.",
    },
    reels: {
      eyebrow: "مباشرة من المطبخ",
      title: "أجواء وفيديوهات حقيقية",
      items: [
        {
          video: "/videos/reel-5.mp4",
          poster: "/images/grilled_fish_hero.jpg",
          caption: "تجربة قائمة عشاب · الرباط",
        },
        {
          video: "/videos/reel-1.mp4",
          poster: "/images/tajine_calamars.jpg",
          caption: "طواجن ومشويات على الفحم",
        },
        {
          video: "/videos/reel-2.mp4",
          poster: "/images/menu-achab-spread.jpg",
          caption: "مائدة مغربية متكاملة",
        },
        {
          video: "/videos/reel-3.mp4",
          poster: "/images/plancha_mix.jpg",
          caption: "أسماك طازجة على البلانشا",
        },
        {
          video: "/videos/reel-4.mp4",
          poster: "/images/interior_zellige.jpg",
          caption: "أجواء عشاب أكدال",
        },
      ],
    },
    faq: {
      eyebrow: "أسئلة شائعة",
      title: "كل ما تحتاج معرفته قبل الزيارة",
      items: [
        {
          q: "ماذا تتضمن قائمة عشاب بـ 200 درهم؟",
          a: "تتضمن لشخص واحد: شربة الشعير بفواكه البحر، طاجين السبانخ بالكروفيت والكلامار، سمك مشوي بالأعشاب، قطيب سمك، شعير بالعسل والفواكه الجافة، 2 عصير عشاب (زبيب وتين مجفف وخروب)، فواكه موسمية وجافة، خبز الدار، صلصة الهرهورة وزيتون متنوع.",
        },
        {
          q: "أين يقع مطعم عشاب أكدال بالضبط؟",
          a: "يقع المطعم في قلب حي أكدال بالرباط، مباشرة مقابل الرباط سنتر (في صف دار الناجي). يمكنك فتح المسار عبر خرائط جوجل من صفحة موقعنا.",
        },
        {
          q: "ما هو عصير عشاب المميز؟",
          a: "هو مشروب تقليدي منزلي محضر من الزبيب والتين المجفف والخروب (20 درهم، أو كأسين ضمن قائمة عشاب).",
        },
        {
          q: "كيف أؤكد أوقات العمل أو أحجز طاولة؟",
          a: "يرجى الاتصال مباشرة على الرقم 0604-342631 لتأكيد أوقات الفتح أو حجز طاولة للمجموعات.",
        },
      ],
    },
    menuPage: {
      bannerTitle: "القائمة الرسمية",
      bannerSub: "سمك على الفحم، طواجن، بلانشا، بايلا وعصائر طبيعية",
      allFilter: "كل الأطباق",
      currencyNote: "الأسعار الرسمية بالدرهم المغربي (DH)",
    },
    storyPage: {
      bannerTitle: "مطعمنا",
      bannerSub: "فن شواء السمك بالأعشاب في قلب أكدال",
      blocks: [
        {
          eyebrow: "شواء على الفحم",
          title: "مطبخ بحري صحي وغني بالنكهات",
          body: "في عشاب أكدال، يُتبل كل سمك بالأعشاب الطبيعية ويُشوى على جمر الفحم. الدوراد، الصول، سان بيير، الدرعي أو التيربو: طريقة تحضير تحافظ على طراوة اللحم وطعمه الأصيل.",
          image: "/images/charcoal_grill.jpg",
          tilt: "-rotate-[1.5deg]",
        },
        {
          eyebrow: "تجربة قائمة عشاب",
          title: "أكثر من مجرد وجبة سمك",
          body: "تجمع وجبتنا المميزة بـ 200 درهم بين كرم المائدة المغربية: شربة ساخنة بالشعير وفواكه البحر، طاجين السبانخ والكلامار، مشويات الفحم، الفواكه الجافة والشعير بالعسل مع عصير الخروب والتين.",
          image: "/images/menu-achab-spread.jpg",
          tilt: "rotate-[1.5deg]",
        },
        {
          eyebrow: "فضاء تقليدي بالرباط",
          title: "زليج مغربي وضيافة أصيلة",
          body: "يستقبلكم المطعم مقابل الرباط سنتر بأكدال في قاعة مزينة بالزليج المغربي والفوانيس الدافئة، مثالية للقاءات العائلية والمهنية.",
          image: "/images/interior_zellige.jpg",
          tilt: "-rotate-[1.5deg]",
        },
      ],
    },
    visitPage: {
      bannerTitle: "موقعنا",
      bannerSub: "أكدال، الرباط — مقابل الرباط سنتر",
      addressLabel: "العنوان",
      phoneLabel: "الهاتف",
      hoursLabel: "ساعات العمل",
      hoursValue: "يُؤكد مباشرة مع المطعم (اتصل على 0604-342631)",
      socialLabel: "الحسابات الرسمية",
      mapsBtn: "فتح في خرائط جوجل",
      callBtn: "اتصل بـ 0604-342631",
      note: "يقع مباشرة مقابل الرباط سنتر في حي أكدال، الرباط.",
    },
    footer: {
      eyebrow: "عشاب أكدال · الرباط",
      headline: "هل تشتهي سمكاً مشوياً على الفحم اليوم؟",
      btnMenu: "تصفح القائمة",
      btnVisit: "موقعنا",
      newsletterLabel: "اشترك في المستجدات",
      newsletterPlaceholder: "email@example.com",
      newsletterBtn: "اشتراك",
      newsletterSuccess: "شكراً لك! تم تسجيل اشتراكك في المعاينة المحلية.",
      col1Title: "المطعم",
      col2Title: "المطبخ",
      col3Title: "معلومات",
      col4Title: "زيارتنا",
      tagline: "مطعم عشاب أكدال — إختصاصي في السمك على الفحم",
      copyright: "© 2026 مطعم عشاب أكدال · أكدال، الرباط",
    },
  },

  ENG: {
    ticker: [
      "CHARCOAL-GRILLED FISH SPECIALIST",
      "AGDAL · RABAT · OPPOSITE ARRIBAT CENTER",
      "COMPLETE ACHAB MENU 200 DH",
      "FRESH SEAFOOD & AROMATIC HERBS",
      "PHONE: 0604-342631",
    ],
    nav: {
      home: "Home",
      menu: "Menu",
      story: "Our Restaurant",
      visit: "Find Us",
      cta: "View Menu",
    },
    hero: {
      slides: [
        {
          tab: "01 · Achab Menu 200 DH",
          line1: "ACHAB AGDAL.",
          line2: "CHARCOAL-GRILLED",
          line3: "FISH & HERBS.",
          line4: "IN RABAT AGDAL.",
          sub: "Healthy, authentic Moroccan seafood: barley soup, spinach calamari tagine, herb-charred fish and house carob elixir.",
          image: "/images/grilled_fish_hero.jpg",
        },
        {
          tab: "02 · Tagines & Paella",
          line1: "HOT TAGINES.",
          line2: "REAL CALAMARI",
          line3: "SHRIMP & PAELLA.",
          line4: "COOKED FRESH.",
          sub: "Prepared to order with real calamari, fresh shrimp, chopped spinach and traditional house spices.",
          image: "/images/tajine_paella.jpg",
        },
        {
          tab: "03 · Moroccan Dining",
          line1: "ZELLIGE & EMBERS.",
          line2: "OPPOSITE ARRIBAT",
          line3: "CENTER IN AGDAL.",
          line4: "WARM HOSPITALITY.",
          sub: "A welcoming traditional Moroccan dining room for family dinners, business lunches and group gatherings.",
          image: "/images/interior_zellige.jpg",
        },
      ],
      btnMenu: "Explore the Menu",
      btnVisit: "Find Us",
    },
    quickLinks: [
      {
        title: "Full Official Menu",
        desc: "200 DH Achab Menu, charcoal grills, tagines & plancha platters.",
        page: "menu",
      },
      {
        title: "Our Culinary Craft",
        desc: "Fresh fish marinated in herbs and grilled over wood charcoal.",
        page: "story",
      },
      {
        title: "Plan Your Visit",
        desc: "Agdal, Rabat — opposite Arribat Center. Phone: 0604-342631.",
        page: "visit",
      },
    ],
    categoriesSection: {
      eyebrow: "EXPLORE THE MENU",
      title: "OUR SEAFOOD SPECIALTIES",
      fullMenu: "FULL MENU",
    },
    showcase: {
      eyebrow: "CHEF'S SELECTION",
      title: "ACHAB AGDAL SIGNATURES",
      cta: "View on Menu",
      items: [
        {
          num: "01",
          title: "Complete Achab Menu",
          price: "200 DH",
          desc: "Barley seafood soup, spinach shrimp & calamari tagine, herb-grilled fish, fish skewer, honey barley, 2 Achab juices & fruit.",
          image: "/images/menu-achab-spread.jpg",
          category: "menu-achab",
        },
        {
          num: "02",
          title: "Spinach, Calamari & Shrimp Tagine",
          price: "80 DH",
          desc: "Simmered in clay with real calamari, shrimp, swordfish, chopped spinach and house Harhoura sauce.",
          image: "/images/tajine_calamars.jpg",
          category: "tajines",
        },
        {
          num: "03",
          title: "Mixed Fish Plancha Platter",
          price: "110 DH",
          desc: "Generous assortment of fresh fish and seafood seared on the plancha with lemon and herbs.",
          image: "/images/plancha_mix.jpg",
          category: "plats",
        },
        {
          num: "04",
          title: "Seafood Paella",
          price: "105 DH",
          desc: "Saffron rice topped with prawns, calamari, mussels and roasted peppers for one.",
          image: "/images/paella_close.jpg",
          category: "plats",
        },
      ],
    },
    pillars: [
      { value: "100%", label: "Wood Charcoal & Herbs" },
      { value: "200 DH", label: "Complete Achab Feast" },
      { value: "AGDAL", label: "Opposite Arribat Center" },
      { value: "FRESH", label: "Daily Catch & Seafood" },
    ],
    groupInquiry: {
      eyebrow: "GROUPS & FAMILY TABLES",
      title: "PLAN YOUR GATHERING IN AGDAL",
      desc: "Planning a family dinner or team lunch? Prepare your inquiry below or call the restaurant directly on 0604-342631.",
      note: "Local preview inquiry form (no automatic online booking connected).",
      nameLabel: "Your name",
      contactLabel: "Phone or email",
      dateLabel: "Preferred date",
      guestsLabel: "Guest count",
      occasionLabel: "Notes / Preferred menu",
      submitBtn: "Prepare Inquiry",
      successTitle: "Inquiry Ready!",
      successBody:
        "Your summary is ready. To confirm your table immediately, call Achab Agdal at 0604-342631.",
    },
    reels: {
      eyebrow: "LIVE FROM THE KITCHEN",
      title: "REAL VIDEOS & ATMOSPHERE",
      items: [
        {
          video: "/videos/reel-5.mp4",
          poster: "/images/grilled_fish_hero.jpg",
          caption: "Achab Menu Tasting · Rabat",
        },
        {
          video: "/videos/reel-1.mp4",
          poster: "/images/tajine_calamars.jpg",
          caption: "Tagines & Charcoal Grill",
        },
        {
          video: "/videos/reel-2.mp4",
          poster: "/images/menu-achab-spread.jpg",
          caption: "Full Moroccan Table",
        },
        {
          video: "/videos/reel-3.mp4",
          poster: "/images/plancha_mix.jpg",
          caption: "Fresh Fish & Plancha",
        },
        {
          video: "/videos/reel-4.mp4",
          poster: "/images/interior_zellige.jpg",
          caption: "Evening at Achab Agdal",
        },
      ],
    },
    faq: {
      eyebrow: "FREQUENTLY ASKED QUESTIONS",
      title: "EVERYTHING BEFORE YOU VISIT",
      items: [
        {
          q: "WHAT IS INCLUDED IN THE 200 DH ACHAB MENU?",
          a: "The complete 1-person feast includes: barley seafood soup, spinach shrimp & calamari tagine, herb-grilled fish, fish skewer, barley with honey & dried fruit, 2 Achab juices (raisins, dried figs & carob), seasonal & dried fruit, homemade bread, Harhoura sauce & olives.",
        },
        {
          q: "WHERE IS ACHAB AGDAL LOCATED IN RABAT?",
          a: "We are located in Agdal, Rabat, directly opposite Arribat Center (in the Dar Naji row). You can open Google Maps directions from our Find Us page.",
        },
        {
          q: "WHAT IS THE SIGNATURE ACHAB JUICE?",
          a: "It is a house-crafted traditional blend of raisins, dried figs, and carob (20 DH a la carte, or 2 glasses included with the Achab Menu).",
        },
        {
          q: "HOW DO I CONFIRM OPENING HOURS OR BOOK A TABLE?",
          a: "Opening hours may vary seasonally; call the restaurant directly at 0604-342631 to confirm hours or reserve a group table.",
        },
      ],
    },
    menuPage: {
      bannerTitle: "OFFICIAL MENU",
      bannerSub: "Charcoal-grilled fish, tagines, plancha, paella & house juices",
      allFilter: "All Dishes",
      currencyNote: "Official prices in Moroccan Dirhams (DH)",
    },
    storyPage: {
      bannerTitle: "OUR RESTAURANT",
      bannerSub: "The craft of herb-grilled fish over charcoal in Agdal",
      blocks: [
        {
          eyebrow: "CHARCOAL CRAFT",
          title: "HEALTHY, HERB-INFUSED SEAFOOD",
          body: "At Achab Agdal, every fish is marinated in aromatic herbs and grilled over wood charcoal. Sea bream, sole, John Dory, sea bass or turbot—each cut stays tender and flavorful without heavy frying.",
          image: "/images/charcoal_grill.jpg",
          tilt: "-rotate-[1.5deg]",
        },
        {
          eyebrow: "THE ACHAB MENU EXPERIENCE",
          title: "MORE THAN A FISH DINNER",
          body: "Our signature 200 DH formula brings together the generosity of Moroccan hospitality: steaming barley seafood soup, spinach and calamari tagine, charcoal grills, honey barley and our house carob-fig elixir.",
          image: "/images/menu-achab-spread.jpg",
          tilt: "rotate-[1.5deg]",
        },
        {
          eyebrow: "TRADITIONAL SETTING IN RABAT",
          title: "ZELLIGE TILEWORK & WARMTH",
          body: "Located opposite Arribat Center in Agdal, our dining room blends Moroccan zellige tilework and warm lanterns—ideal for relaxed family meals and friendly gatherings.",
          image: "/images/interior_zellige.jpg",
          tilt: "-rotate-[1.5deg]",
        },
      ],
    },
    visitPage: {
      bannerTitle: "FIND US",
      bannerSub: "Agdal, Rabat — Opposite Arribat Center",
      addressLabel: "Address",
      phoneLabel: "Phone",
      hoursLabel: "Opening Hours",
      hoursValue: "To be confirmed with the restaurant (call 0604-342631)",
      socialLabel: "Official Channels",
      mapsBtn: "Open in Google Maps",
      callBtn: "Call 0604-342631",
      note: "Located directly opposite Arribat Center in Agdal, Rabat.",
    },
    footer: {
      eyebrow: "ACHAB AGDAL · RABAT",
      headline: "CRAVING CHARCOAL-GRILLED FISH TONIGHT?",
      btnMenu: "Explore Menu",
      btnVisit: "Find Us",
      newsletterLabel: "STAY UPDATED",
      newsletterPlaceholder: "your@email.com",
      newsletterBtn: "Subscribe",
      newsletterSuccess: "Thank you! Saved in local preview.",
      col1Title: "RESTAURANT",
      col2Title: "CUISINE",
      col3Title: "INFORMATION",
      col4Title: "VISIT US",
      tagline: "مطعم عشاب أكدال — إختصاصي في السمك على الفحم",
      copyright: "© 2026 Achab Agdal Restaurant · Agdal, Rabat",
    },
  },
};
