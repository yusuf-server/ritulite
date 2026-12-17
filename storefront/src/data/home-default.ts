export interface HomeHeroBenefit {
  icon: "focus" | "energy" | "gut" | "calm" | string;
  label: string;
}

export interface HomeBundleCard {
  id: string;
  variant_id?: string;
  title: string;
  subtitle?: string;
  old_price: number;
  price: number;
  off: string;
  image?: string;
  perks: string[];
  bg: string;
  accent: string;
}

export interface HomeUgcVideo {
  id: string;
  product_tag: string;
  type_tag: string;
  duration_tag: string;
  quote: string;
  creator: string;
  handle: string;
  channel: string;
  frame_bg: string;
  video_url: string;
  poster_url?: string;
}

export interface HomeVerifiedReview {
  badge: string;
  title: string;
  body: string;
  author: string;
  product: string;
}

export interface HomeQuizQuestion {
  meta: string;
  q: string;
  opts: string[];
}

export interface HomeComparisonRow {
  criteria: string;
  ritulite: string;
  regular_coffee: string;
  standard_greens: string;
}

export interface HomeConfig {
  hero: {
    rating_text: string;
    title: string;
    title_italic: string;
    subtitle: string;
    hero_image: string;
    benefits: HomeHeroBenefit[];
    perk_title: string;
    perk_subtitle: string;
    primary_cta: { label: string; href: string };
    secondary_cta: { label: string; href: string };
    guarantees: string[];
  };
  marquee_items: string[];
  taste_section: {
    kicker: string;
    title: string;
    subtitle: string;
    fruit_track: {
      kicker: string;
      title: string;
      description: string;
      fruits: string[];
      cta_label: string;
    };
    pure_track: {
      kicker: string;
      title: string;
      description: string;
      cta_label: string;
    };
    roast_track: {
      kicker: string;
      title: string;
      description: string;
      cta_label: string;
    };
  };
  quiz_section: {
    kicker: string;
    title: string;
    description: string;
    bullets: string[];
    questions: HomeQuizQuestion[];
    outcome: {
      eyebrow: string;
      title: string;
      description: string;
      recommended_text: string;
      promo_code: string;
      promo_label: string;
    };
  };
  bundles_section: {
    kicker: string;
    title: string;
    subtitle: string;
    cards: HomeBundleCard[];
  };
  ugc_section: {
    kicker: string;
    title: string;
    subtitle: string;
    rating_text: string;
    videos: HomeUgcVideo[];
    reviews_title: string;
    reviews_subtitle: string;
    reviews: HomeVerifiedReview[];
  };
  comparison_matrix: {
    headers: string[];
    rows: HomeComparisonRow[];
  };
  editorial_section: {
    kicker: string;
    title: string;
    bundles_card: {
      badge: string;
      title: string;
      items: { strong: string; text: string }[];
    };
    journal_card: {
      badge: string;
      title: string;
      items: { title: string; keywords: string }[];
    };
    fda_disclaimer: string;
  };
}

export const DEFAULT_HOME_CONFIG: HomeConfig = {
  hero: {
    rating_text: "4.9/5 • 1,850+ Five-Star US Reviews",
    title: "Daily Rituals,",
    title_italic: "Made Lighter.",
    subtitle:
      "Powered by 100% Organic Arabica mushroom coffee and real freeze-dried fruit superfoods for lasting energy, sharper focus, and effortless gut support.",
    hero_image: "/images/hero-ritulite.png",
    benefits: [
      { icon: "focus", label: "Sharp Focus" },
      { icon: "energy", label: "Clean Energy" },
      { icon: "gut", label: "Gut Support" },
      { icon: "calm", label: "Deep Calm" },
    ],
    perk_title: "Free 25ml Walnut Scoop + 20% Off",
    perk_subtitle: "Included with your first monthly subscription",
    primary_cta: { label: "Shop All Rituals", href: "/shop" },
    secondary_cta: { label: "Take 1-Min Quiz", href: "#quiz" },
    guarantees: [
      "Free US shipping on orders $50+",
      "30-Day Empty-Bag Guarantee",
    ],
  },
  marquee_items: [
    "100% Fruiting Body Mushrooms",
    "0g Added Sugar",
    "Organic Freeze-Dried Fruit Infusions",
    "Zero Stevia Aftertaste",
    "30-Day Empty-Bag Guarantee",
    "Free US Shipping $50+",
  ],
  taste_section: {
    kicker: "The Superfood Taste Problem — Solved",
    title: "Great Formulas Shouldn't Taste Like Lawn Clippings.",
    subtitle:
      "Across the greens and superfood category, the #1 reason customers quit is chalky bitterness or fake stevia sweeteners. Ritulite gives you two intentional tracks—real freeze-dried fruit or pure unflavored botanicals.",
    fruit_track: {
      kicker: "Beginner & Taste-First Track",
      title: "Organic Freeze-Dried Fruit Infusions",
      description:
        "Crafted with real organic freeze-dried fruit powders—0g added sugar, zero stevia aftertaste, and only ~2–5 kcal difference per scoop.",
      fruits: [
        "Green Apple",
        "Mango",
        "Blood Orange",
        "Raspberry",
        "Pineapple",
        "Strawberry",
        "Blueberry",
      ],
      cta_label: "Shop Fruit Superfoods",
    },
    pure_track: {
      kicker: "Purist Botanical Track",
      title: "Original Unflavored Blends",
      description:
        "Pure roots, fruiting-body mushrooms, prebiotic fibers, and plant extracts without fruit flavorings—ideal for green smoothies, overnight oats, or purists who prefer clean, unaltered botanicals.",
      cta_label: "Explore Original Blends",
    },
    roast_track: {
      kicker: "Coffee Roast Precision",
      title: "Medium Roast & Dark Roast Selection on Every Coffee",
      description:
        "Pick smooth hazelnut-cocoa Medium Roast or bold, low-acid Dark Roast for hot brews or iced lattes.",
      cta_label: "Shop Mushroom Coffee",
    },
  },
  quiz_section: {
    kicker: "1-Minute Ritual Finder",
    title: "Not Sure Where to Start? Take the 5-Step Quiz.",
    description:
      "Answer 5 quick questions across your daily routine, digestion, workouts, sleep, and taste preference to unlock a tailored product match plus an instant bundle discount code.",
    bullets: [
      "Personalized AM/PM stack recommendation",
      "Matched to your exact roast or freeze-dried fruit preference",
      "Unlocks up to 18% Bundle Savings + Extra 10–15% Code",
    ],
    questions: [
      {
        meta: "Step 1 of 5 • Morning Energy",
        q: "How do you want your mornings to feel?",
        opts: [
          "Sharp mental focus without caffeine jitters",
          "Clean gut & greens hydration first thing",
          "Calm, grounded energy with half the caffeine",
        ],
      },
      {
        meta: "Step 2 of 5 • Taste Preference",
        q: "Which flavor profile excites you most?",
        opts: [
          "Smooth Medium Roast or bold Dark Roast coffee",
          "Crisp real freeze-dried fruit (0g added sugar)",
          "Pure unflavored botanicals for smoothies",
        ],
      },
      {
        meta: "Step 3 of 5 • Digestion & Bloating",
        q: "How is your daily digestion?",
        opts: [
          "Smooth most days, just need steady energy",
          "Often bloated—need gentle fiber & probiotics",
          "Sensitive to acidic regular coffee",
        ],
      },
      {
        meta: "Step 4 of 5 • Movement",
        q: "What does your workout routine look like?",
        opts: [
          "Morning lift / run—need clean pre-workout endurance",
          "Pilates, yoga, or daily 10k walks",
          "Evening recovery & stretching",
        ],
      },
      {
        meta: "Step 5 of 5 • Evening Wind-Down",
        q: "How easily do you unwind at night?",
        opts: [
          "Mind races at 10 PM—need deep sleep support",
          "Sleep well, mostly optimizing daytime focus",
          "Looking for a caffeine-free evening ritual",
        ],
      },
    ],
    outcome: {
      eyebrow: "Your Matched Ritual",
      title: "AM Focus + PM Deep Rest Stack",
      description:
        "Crafted for smooth daytime focus without jitters and caffeine-free evening recovery.",
      recommended_text: "Recommended: Daily Edge Coffee + Deep Rest (Blueberry)",
      promo_code: "QUIZ15",
      promo_label: "Code QUIZ15 Applied (15% OFF)",
    },
  },
  bundles_section: {
    kicker: "Curated Ritual Bundles • Up To 20% Off",
    title: "Shop Our Best-Selling Bundles",
    subtitle: "Complete morning-to-evening stacks • Free US shipping on orders $50+",
    cards: [
      {
        id: "am-pm-bundle",
        variant_id: "",
        title: "AM / PM Complete Ritual Bundle",
        subtitle:
          "Start your morning with sharp mushroom coffee focus and wind down at night with calming blueberry superfoods.",
        old_price: 83,
        price: 68,
        off: "18% OFF",
        image: "",
        perks: [
          "Daily Edge Mushroom Coffee (30 Cups)",
          "Deep Rest Blueberry Superfood",
          "Free 25ml Walnut & Steel Scoop",
        ],
        bg: "linear-gradient(180deg, #F5EAD8 0%, #EFE1C8 100%)",
        accent: "#3A5A40",
      },
      {
        id: "fruit-trio-bundle",
        variant_id: "",
        title: "Beginner's Fruit Superfood Trio",
        subtitle:
          "Three real freeze-dried fruit superfood blends for daily immunity, gut health, and clean afternoon energy.",
        old_price: 124,
        price: 99,
        off: "20% OFF",
        image: "",
        perks: [
          "Forest Guard (Green Apple) + Cleanse Core (Mango)",
          "Energy Pulse (Blood Orange) — 0g Added Sugar",
          "Free 40oz Insulated Ritual Tumbler",
        ],
        bg: "linear-gradient(180deg, #E8F2E8 0%, #D5E8D6 100%)",
        accent: "#588157",
      },
    ],
  },
  ugc_section: {
    kicker: "User Generated Content • TikTok & Instagram",
    title: "Real Morning Rituals From Creators & Everyday Buyers",
    subtitle:
      "Curated clips from TikTok & Instagram showing how people mix Ritulite coffee and fruit superfoods into real routines—followed by verified 5-star customer reviews.",
    rating_text: "4.9 / 5 Average • 1,850+ Verified 5-Star Ratings",
    videos: [
      {
        id: "ugc-1",
        product_tag: "Daily Edge Coffee",
        type_tag: "POV Routine",
        duration_tag: "Medium Roast • 0:24",
        quote:
          '"Swapped my 2nd espresso for Daily Edge—smooth focus all morning with zero afternoon crash."',
        creator: "Maya Chen",
        handle: "@mayachen.wellness",
        channel: "TikTok",
        frame_bg: "linear-gradient(160deg, #3D2B1F 0%, #1E1610 100%)",
        video_url: "",
        poster_url: "",
      },
      {
        id: "ugc-2",
        product_tag: "Forest Guard Apple",
        type_tag: "Taste Test",
        duration_tag: "Freeze-Dried Apple • 0:31",
        quote:
          '"Zero grassiness! Tasted like crisp green apple in cold water—finally a greens powder I don\'t dread."',
        creator: "Jordan Taylor",
        handle: "@jordantaylorfit",
        channel: "IG Reels",
        frame_bg: "linear-gradient(160deg, #1E4430 0%, #10241A 100%)",
        video_url: "",
        poster_url: "",
      },
      {
        id: "ugc-3",
        product_tag: "Cleanse Core Mango",
        type_tag: "Gut Reset",
        duration_tag: "Freeze-Dried Mango • 0:19",
        quote:
          '"Real freeze-dried mango flavor with prebiotics & fiber—super easy to keep up with every morning."',
        creator: "Lauren Reed",
        handle: "@laurenreed.daily",
        channel: "TikTok",
        frame_bg: "linear-gradient(160deg, #7A4B23 0%, #3E2511 100%)",
        video_url: "",
        poster_url: "",
      },
      {
        id: "ugc-4",
        product_tag: "Coconut Bowl + Glow",
        type_tag: "Aesthetic Bowl",
        duration_tag: "Raspberry + Coconut Bowl • 0:27",
        quote:
          '"Scooping Raspberry Feminine Glow into the coconut bowl set feels like a cafe breakfast at home."',
        creator: "Sofia Patel",
        handle: "@sofiapatel.eats",
        channel: "IG Reels",
        frame_bg: "linear-gradient(160deg, #5A283A 0%, #2C121B 100%)",
        video_url: "",
        poster_url: "",
      },
      {
        id: "ugc-5",
        product_tag: "40oz Tumbler + Scoop",
        type_tag: "Daily Carry",
        duration_tag: "25ml Scoop + 40oz Cup • 0:22",
        quote:
          '"The 25ml walnut scoop hits the exact serving every time, and my iced drink stays cold all day."',
        creator: "Devon Brooks",
        handle: "@devonbrooks.active",
        channel: "TikTok",
        frame_bg: "linear-gradient(160deg, #1E3E46 0%, #0F2126 100%)",
        video_url: "",
        poster_url: "",
      },
    ],
    reviews_title: "Verified 5-Star Customer Reviews",
    reviews_subtitle:
      "Real feedback on taste, clean energy, sleep, and daily consistency",
    reviews: [
      {
        badge: "✓ Verified Buyer",
        title: '"Finally a greens powder that doesn\'t taste like yard clippings"',
        body: '"I\'ve tried four greens powders and threw half of them out because of the chalky/stevia taste. Forest Guard with Freeze-Dried Green Apple is super refreshing and has zero fake sweetener aftertaste."',
        author: "Hannah W. • Austin, TX",
        product: "Forest Guard (Green Apple)",
      },
      {
        badge: "✓ Verified Subscriber",
        title: '"Steady morning focus without the 2 PM slump"',
        body: '"Picked Medium Roast for Daily Edge Coffee and switched to the monthly subscription after week one. Smooth, balanced flavor and my focus stays calm and locked in through back-to-back calls."',
        author: "Carlos M. • Denver, CO",
        product: "Daily Edge (Medium Roast)",
      },
      {
        badge: "✓ Verified Buyer",
        title: '"Gentle evening wind-down with zero morning grogginess"',
        body: '"Deep Rest in Blueberry helps me switch off after late work nights without feeling knocked out or groggy the next morning. Paired it with Reishi Calm Coffee in the AM/PM bundle."',
        author: "Rachel K. • Seattle, WA",
        product: "Deep Rest (Blueberry)",
      },
      {
        badge: "✓ Verified Buyer",
        title: '"Love the mango flavor + actual prebiotic fiber I can feel"',
        body: '"Cleanse Core with Organic Mango mixes easily and tastes like real fruit rather than candy syrup. Noticeably lighter digestion and way less bloating after lunch."',
        author: "Priya N. • Chicago, IL",
        product: "Cleanse Core (Mango)",
      },
    ],
  },
  comparison_matrix: {
    headers: [
      "Key Criteria",
      "Ritulite (Coffee & Superfoods)",
      "Regular Coffee",
      "Standard Greens Powders",
    ],
    rows: [
      {
        criteria: "Taste & Daily Adherence",
        ritulite: "✓ Organic freeze-dried fruit (0g added sugar) OR pure Original",
        regular_coffee: "✓ Familiar roast flavor",
        standard_greens: "✕ Often grassy/chalky or heavy stevia aftertaste",
      },
      {
        criteria: "Energy & Focus Profile",
        ritulite: "✓ Smooth focus with L-Theanine, adaptogens & mushrooms",
        regular_coffee: "✕ Sharp caffeine spike & afternoon crash",
        standard_greens: "✕ No coffee/adaptogen energy synergy",
      },
      {
        criteria: "Customization & Savings",
        ritulite:
          "✓ Roast & flavor choices + 20% monthly Save & Bundle deals",
        regular_coffee: "✕ Limited functional blends",
        standard_greens: "✕ Single flavor rigidity",
      },
    ],
  },
  editorial_section: {
    kicker: "Bundle Savings & Ingredient Science",
    title: "Curated Bundles & Wellness Journal",
    bundles_card: {
      badge: "Save 15% – 20%",
      title: "High-Converting Ritual Bundles",
      items: [
        {
          strong: "AM / PM Complete Ritual Bundle (18% OFF):",
          text: "Daily Edge Coffee + Deep Rest (Blueberry) + Free 25ml Walnut Scoop.",
        },
        {
          strong: "Beginner's Fruit Superfood Trio (20% OFF):",
          text: "Forest Guard (Green Apple) + Cleanse Core (Mango) + Energy Pulse (Blood Orange) + 40oz Tumbler.",
        },
        {
          strong: "Smoothie Bowl Aesthetic Kit (15% OFF):",
          text: "Feminine Glow (Raspberry) + Calm Rose (Strawberry) + Organic Coconut Bowl Set.",
        },
        {
          strong: "Active Outdoor Kit (20% OFF):",
          text: "Forge Performance Coffee + Energy Pulse + Washed Dad Cap + Canvas Tote.",
        },
      ],
    },
    journal_card: {
      badge: "SEO & Education",
      title: "Wellness & Ingredient Journal",
      items: [
        {
          title:
            '"Why Do Greens Powders Taste Like Grass? How Freeze-Dried Fruit Fixes Adherence"',
          keywords:
            "Keywords: best tasting superfood powder, greens without stevia",
        },
        {
          title:
            '"Fruiting Body vs. Mycelium: Choosing Real Mushroom Coffee"',
          keywords:
            "Keywords: fruiting body mushroom coffee, coffee without jitters",
        },
        {
          title:
            '"Magnesium Glycinate, Reishi & L-Theanine for Calm Sleep"',
          keywords:
            "Keywords: calm sleep supplement powder, stress relief adaptogens",
        },
        {
          title: '"Psyllium Husk, Probiotics & Gentle Gut Health"',
          keywords:
            "Keywords: daily fiber probiotic powder, gut cleanse superfood",
        },
      ],
    },
    fda_disclaimer:
      "*FDA Disclaimer & Storage Compliance: These statements have not been evaluated by the Food and Drug Administration. These products are not intended to diagnose, treat, cure, or prevent any disease. Store in a cool, dry place away from direct sunlight; keep pouches tightly sealed and best used within 60 days of opening.",
  },
};
