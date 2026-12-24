export interface CoffeeHotspotIngredient {
  id: string;
  num: string;
  name: string;
  tag: string;
  desc: string;
  top: string;
  left: string;
}

export interface CoffeeWhyBenefit {
  id: string;
  icon: "shield" | "focus" | "energy" | "gut" | "stress" | "ritual" | "spark" | string;
  title: string;
  desc: string;
}

export interface CoffeeStoryData {
  bean_image: string;
  whats_inside: {
    eyebrow: string;
    title: string;
    title_italic: string;
    subtitle: string;
    flatlay_image: string;
    ingredients: CoffeeHotspotIngredient[];
  };
  why_works: {
    eyebrow: string;
    title: string;
    title_italic: string;
    image: string;
    steam_top?: string;
    steam_left?: string;
    benefits: CoffeeWhyBenefit[];
  };
  comparison: {
    eyebrow: string;
    title: string;
    title_italic: string;
    subtitle: string;
    left_label: string;
    left_title: string;
    left_image?: string;
    left_points: string[];
    right_label: string;
    right_title: string;
    right_image?: string;
    right_points: string[];
  };
}

const SHARED_COMPARISON: CoffeeStoryData["comparison"] = {
  eyebrow: "Feel the Difference",
  title: "Ordinary vs.",
  title_italic: "Ritual",
  subtitle:
    "Drag left or right to compare the typical coffee spike with smooth mushroom-powered energy.",
  left_label: "Regular Cup",
  left_title: "Ordinary\nCoffee",
  left_points: [
    "Fast spike, hard crash",
    "Restless jitters",
    "Harsh on empty stomach",
    "Afternoon fatigue",
  ],
  right_label: "Ritulite Blend",
  right_title: "Mushroom\nCoffee",
  right_points: [
    "Steady, calm energy",
    "Clear focus without jitters",
    "Smooth & gut-friendly",
    "Balanced daily rhythm",
  ],
};

const COFFEE_STORIES_BY_KEY: Record<string, CoffeeStoryData> = {
  "daily-edge": {
    bean_image: "/images/coffee-bean.png",
    whats_inside: {
      eyebrow: "Pure Functional Blend",
      title: "What's Inside",
      title_italic: "Every Scoop",
      subtitle:
        "Tap any hotspot to explore the organic Arabica, Lion's Mane, Cordyceps, and Rhodiola behind Daily Edge.",
      flatlay_image: "",
      ingredients: [
        {
          id: "rhodiola",
          num: "01",
          name: "Rhodiola Rosea",
          tag: "Mental Endurance",
          desc: "A classic arctic adaptogen root that helps combat mental fatigue and sustain calm focus through demanding mornings.",
          top: "20%",
          left: "61%",
        },
        {
          id: "arabica",
          num: "02",
          name: "Organic Arabica Coffee",
          tag: "Smooth Base",
          desc: "Low-acid, micro-ground organic Arabica delivering rich roasted aroma with half the caffeine jitters.",
          top: "34%",
          left: "84%",
        },
        {
          id: "lions-mane",
          num: "03",
          name: "Lion's Mane Mushroom",
          tag: "Cognitive Clarity",
          desc: "100% fruiting-body Lion's Mane extract standardized for beta-glucans to support sharp memory and deep focus.",
          top: "63%",
          left: "24%",
        },
        {
          id: "cordyceps",
          num: "04",
          name: "Cordyceps Extract",
          tag: "Clean Energy",
          desc: "Supports cellular ATP production for smooth, steady daytime stamina without the 2 PM crash.",
          top: "78%",
          left: "46%",
        },
      ],
    },
    why_works: {
      eyebrow: "Thoughtful Formulation",
      title: "Why This Focus Mushroom Coffee",
      title_italic: "Is a Smart Choice for Your Day",
      image: "",
      benefits: [
        {
          id: "focus",
          icon: "focus",
          title: "Boosts Focus & Mental Clarity",
          desc: "Lion's mane extract supports everyday cognitive function",
        },
        {
          id: "fatigue",
          icon: "shield",
          title: "Resilience Against Fatigue",
          desc: "Rhodiola rosea and cordyceps support busy routines",
        },
        {
          id: "metabolism",
          icon: "energy",
          title: "Energy Metabolism Support",
          desc: "Added B-vitamin premix helps convert food to energy",
        },
        {
          id: "lift",
          icon: "stress",
          title: "Balanced Coffee Lift",
          desc: "L-theanine helps smooth out the caffeine edge",
        },
        {
          id: "mct",
          icon: "ritual",
          title: "Clean Fuel With MCT",
          desc: "MCT oil powder adds smooth body at just 37 kcal",
        },
      ],
    },
    comparison: SHARED_COMPARISON,
  },
  "reishi-calm": {
    bean_image: "/images/coffee-bean.png",
    whats_inside: {
      eyebrow: "Half-Caff Calm Blend",
      title: "What's Inside",
      title_italic: "Every Scoop",
      subtitle:
        "Tap any hotspot to explore the Reishi mushroom, Lion's Mane, Ashwagandha, and warm Ceylon cinnamon.",
      flatlay_image: "",
      ingredients: [
        {
          id: "reishi",
          num: "01",
          name: "Reishi Mushroom",
          tag: "Calm Adaptogen",
          desc: "Known as the 'Mushroom of Calm,' fruiting-body Reishi supports stress resilience and balanced mood.",
          top: "21%",
          left: "72%",
        },
        {
          id: "arabica",
          num: "02",
          name: "Organic Arabica Coffee",
          tag: "Half-Caff Base",
          desc: "Smooth, low-acid roasted Arabica crafted for gentle lift without overstimulating your nervous system.",
          top: "33%",
          left: "86%",
        },
        {
          id: "lions-mane",
          num: "03",
          name: "Lion's Mane Mushroom",
          tag: "Clear Focus",
          desc: "Supports calm mental clarity and steady concentration during busy workdays.",
          top: "54%",
          left: "24%",
        },
        {
          id: "ashwagandha",
          num: "04",
          name: "Ashwagandha Root",
          tag: "Stress Balance",
          desc: "Traditional adaptogenic root that helps keep cortisol balanced and mornings grounded.",
          top: "74%",
          left: "29%",
        },
        {
          id: "cinnamon",
          num: "05",
          name: "Ceylon Cinnamon",
          tag: "Warming Spice",
          desc: "Adds natural subtle sweetness and cozy warmth that rounds out the dark chocolatey roast.",
          top: "81%",
          left: "45%",
        },
      ],
    },
    why_works: {
      eyebrow: "Thoughtful Formulation",
      title: "Why This Calm Mushroom Coffee",
      title_italic: "Is a Smart Choice for Your Day",
      image: "",
      benefits: [
        {
          id: "stress",
          icon: "stress",
          title: "Daily Stress Support",
          desc: "Ashwagandha and reishi help manage everyday stress",
        },
        {
          id: "alertness",
          icon: "spark",
          title: "Smooth, Calm Alertness",
          desc: "L-theanine pairs with coffee for a steadier feel",
        },
        {
          id: "focus",
          icon: "focus",
          title: "Supports Focus & Clarity",
          desc: "Lion's mane extract supports cognitive function",
        },
        {
          id: "immune",
          icon: "shield",
          title: "Supports Immune Health",
          desc: "Reishi mushroom extract provides natural antioxidants",
        },
        {
          id: "light",
          icon: "ritual",
          title: "Light, Clean Cup",
          desc: "Only 32 kcal per serving with warm cinnamon notes",
        },
      ],
    },
    comparison: SHARED_COMPARISON,
  },
  "forge-perf": {
    bean_image: "/images/coffee-bean.png",
    whats_inside: {
      eyebrow: "Pre-Workout & Endurance",
      title: "What's Inside",
      title_italic: "Every Scoop",
      subtitle:
        "Tap any hotspot to explore the Cordyceps, Ginseng, Astragalus, and organic Arabica fueling Forge Performance.",
      flatlay_image: "",
      ingredients: [
        {
          id: "maca-slices",
          num: "01",
          name: "Gelatinized Maca",
          tag: "Stamina Root",
          desc: "Concentrated Andean maca root supporting physical endurance, drive, and workout recovery.",
          top: "23%",
          left: "49%",
        },
        {
          id: "astragalus",
          num: "02",
          name: "Astragalus Root",
          tag: "Vitality Shield",
          desc: "Traditional tonic root that supports immune resilience and sustained physical performance.",
          top: "17%",
          left: "75%",
        },
        {
          id: "arabica",
          num: "03",
          name: "Organic Arabica Coffee",
          tag: "Clean Fuel",
          desc: "Bold dark-roast Arabica providing clean pre-workout alertness without artificial pre-workout tingles.",
          top: "33%",
          left: "85%",
        },
        {
          id: "cordyceps",
          num: "04",
          name: "Cordyceps Militaris",
          tag: "Oxygen & ATP",
          desc: "Supports oxygen utilization and natural cellular energy for runs, lifts, and active days.",
          top: "55%",
          left: "27%",
        },
        {
          id: "ginseng",
          num: "05",
          name: "Panax Ginseng",
          tag: "Peak Output",
          desc: "Time-tested adaptogen root for clean stamina, mental sharpness, and reduced exercise fatigue.",
          top: "79%",
          left: "36%",
        },
      ],
    },
    why_works: {
      eyebrow: "Thoughtful Formulation",
      title: "Why This Vitality Coffee",
      title_italic: "Is a Smart Choice for Your Day",
      image: "",
      benefits: [
        {
          id: "stamina",
          icon: "energy",
          title: "Supports Drive & Stamina",
          desc: "Maca powder and tongkat ali extract power active days",
        },
        {
          id: "lift",
          icon: "spark",
          title: "Invigorating Botanical Lift",
          desc: "Panax ginseng and cordyceps pair with organic coffee",
        },
        {
          id: "zinc",
          icon: "shield",
          title: "Essential Zinc Support",
          desc: "Provides 2.2 mg of zinc (20% DV) per serving",
        },
        {
          id: "digestive",
          icon: "gut",
          title: "Warming Digestive Blend",
          desc: "Ginger and black pepper support everyday comfort",
        },
        {
          id: "clean",
          icon: "ritual",
          title: "Clean, Plant-Based Formula",
          desc: "100% vegan, gluten-free, and zero added sugar",
        },
      ],
    },
    comparison: SHARED_COMPARISON,
  },
  "maca-power": {
    bean_image: "/images/coffee-bean.png",
    whats_inside: {
      eyebrow: "Vitality & Cacao Blend",
      title: "What's Inside",
      title_italic: "Every Scoop",
      subtitle:
        "Tap any hotspot to explore the Gelatinized Maca, Raw Cacao, Ceylon Cinnamon, and Cordyceps in Maca Power.",
      flatlay_image: "",
      ingredients: [
        {
          id: "maca",
          num: "01",
          name: "Gelatinized Maca",
          tag: "Adaptogen Root",
          desc: "Easy to digest and naturally earthy, supporting steady drive and daily stamina without the afternoon dip.",
          top: "22%",
          left: "62%",
        },
        {
          id: "coffee",
          num: "02",
          name: "Organic Arabica Coffee",
          tag: "Smooth Base",
          desc: "Rich instant Arabica crafted for effortless pouring—bold aroma with less bitterness and zero brewing hassle.",
          top: "28%",
          left: "84%",
        },
        {
          id: "cacao",
          num: "03",
          name: "Raw Cacao & Cocoa",
          tag: "Antioxidant Lift",
          desc: "Velvety roasted cacao depth that pairs naturally with maca and keeps every cup feeling indulgent.",
          top: "58%",
          left: "28%",
        },
        {
          id: "cinnamon",
          num: "04",
          name: "Ceylon Cinnamon",
          tag: "Warming Spice",
          desc: "Adds gentle natural sweetness and smooth warmth that balances the roasted cacao and coffee notes.",
          top: "70%",
          left: "17%",
        },
        {
          id: "cordyceps",
          num: "05",
          name: "Cordyceps & Ginger",
          tag: "Clean Stamina",
          desc: "Cordyceps supports natural energy output while warming ginger keeps every sip smooth and gut-friendly.",
          top: "74%",
          left: "69%",
        },
      ],
    },
    why_works: {
      eyebrow: "Thoughtful Formulation",
      title: "Why This Spiced Maca Coffee",
      title_italic: "Is a Smart Choice for Your Day",
      image: "",
      benefits: [
        {
          id: "vitality",
          icon: "shield",
          title: "Supports Natural Vitality",
          desc: "Gelatinized maca powder helps sustain daily stamina",
        },
        {
          id: "energy",
          icon: "energy",
          title: "Steady Everyday Energy",
          desc: "Cordyceps extract pairs with organic Arabica coffee",
        },
        {
          id: "flavor",
          icon: "ritual",
          title: "Rich Mocha-Spice Flavor",
          desc: "Real cocoa and cinnamon with zero added sugar",
        },
        {
          id: "digestive",
          icon: "gut",
          title: "Gentle Digestive Support",
          desc: "Ginger powder and 1.2 g dietary fiber per serving",
        },
        {
          id: "spice",
          icon: "spark",
          title: "Enhanced Spice Blend",
          desc: "Black pepper powder complements the warm botanical mix",
        },
      ],
    },
    comparison: SHARED_COMPARISON,
  },
};

export const DEFAULT_COFFEE_STORY: CoffeeStoryData =
  COFFEE_STORIES_BY_KEY["daily-edge"];

export function getCoffeeStoryByProductId(productId: string): CoffeeStoryData {
  const matchedKey = Object.keys(COFFEE_STORIES_BY_KEY).find(
    (key) => productId === key || productId.startsWith(key)
  );
  return matchedKey
    ? COFFEE_STORIES_BY_KEY[matchedKey]
    : DEFAULT_COFFEE_STORY;
}

export function mergeCoffeeStory(
  raw?: Partial<CoffeeStoryData> | null,
  productId?: string
): CoffeeStoryData {
  const fallback = productId
    ? getCoffeeStoryByProductId(productId)
    : DEFAULT_COFFEE_STORY;

  if (!raw || typeof raw !== "object") return fallback;

  return {
    bean_image: raw.bean_image || fallback.bean_image,
    whats_inside: {
      ...fallback.whats_inside,
      ...(raw.whats_inside || {}),
      ingredients:
        Array.isArray(raw.whats_inside?.ingredients) &&
        raw.whats_inside.ingredients.length > 0
          ? raw.whats_inside.ingredients
          : fallback.whats_inside.ingredients,
    },
    why_works: {
      ...fallback.why_works,
      ...(raw.why_works || {}),
      benefits:
        Array.isArray(raw.why_works?.benefits) &&
        raw.why_works.benefits.length > 0
          ? raw.why_works.benefits
          : fallback.why_works.benefits,
    },
    comparison: {
      ...fallback.comparison,
      ...(raw.comparison || {}),
      left_points:
        Array.isArray(raw.comparison?.left_points) &&
        raw.comparison.left_points.length > 0
          ? raw.comparison.left_points
          : fallback.comparison.left_points,
      right_points:
        Array.isArray(raw.comparison?.right_points) &&
        raw.comparison.right_points.length > 0
          ? raw.comparison.right_points
          : fallback.comparison.right_points,
    },
  };
}
