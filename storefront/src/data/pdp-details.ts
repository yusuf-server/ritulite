import type { ProductItem } from "./products";
import type { CoffeeStoryData } from "./coffee-story";

export interface PdpFactRow {
  label: string;
  value: string;
}

export interface PdpIngredientCard {
  name: string;
  badge: string;
  desc: string;
  image?: string;
}

export interface PdpTestimonialCard {
  name: string;
  initials: string;
  headline: string;
  quote: string;
  meta: string;
  image?: string;
  video?: string;
  poster?: string;
}

export interface PdpTimelineCard {
  period: string;
  title: string;
  points: string[];
}

export interface PdpCompareRow {
  ingredient: string;
  comparePrice: string;
}

export interface PdpStepCard {
  step: string;
  title: string;
  desc: string;
}

export interface PdpStatRing {
  percent: number;
  label: string;
}

export interface PdpFaqItem {
  q: string;
  a: string;
}

export interface PdpCertificationItem {
  label: string;
  image?: string;
}

export interface PdpStoryData {
  marqueeItems: string[];
  ingredientsEyebrow: string;
  ingredientsTitle: string;
  ingredients: PdpIngredientCard[];
  certifications: (PdpCertificationItem | string)[];
  reviewsEyebrow: string;
  reviewsTitle: string;
  reviewsSubtitle: string;
  testimonials: PdpTestimonialCard[];
  timelineTitle: string;
  timelineCards: PdpTimelineCard[];
  splitTitle: string;
  splitSubtitle: string;
  splitPill: string;
  splitFeatures: { title: string; desc: string }[];
  splitCallouts: string[];
  showComparison: boolean;
  compareTitle: string;
  compareRituliteImage?: string;
  compareOtherImage?: string;
  compareRows: PdpCompareRow[];
  compareTotal: string;
  stepsTitle: string;
  steps: PdpStepCard[];
  showStats: boolean;
  statsTitle: string;
  statsFootnote: string;
  stats: PdpStatRing[];
  faqs: PdpFaqItem[];
}

export interface PdpDetails {
  subtitle: string;
  lead: string;
  stageBadge: string;
  kcalTag: string;
  axisLabel: string;
  variantNotes: Record<string, string>;
  ingredients: string;
  facts: PdpFactRow[];
  prep: string;
  story: PdpStoryData;
  coffeeStory?: CoffeeStoryData;
}

const COFFEE_STORY: PdpStoryData = {
  marqueeItems: [
    "100% Fruiting-Body Mushrooms",
    "Half the Caffeine, Zero Crash",
    "Low-Acid Organic Arabica",
    "L-Theanine Calm Focus",
    "No Mycelium on Grain",
    "3rd-Party Lab Tested",
  ],
  ingredientsEyebrow: "6 POWERFUL INGREDIENTS IN EVERY CUP",
  ingredientsTitle:
    "Coffee That Energizes Without Wrecking Your Gut or Your Sleep",
  ingredients: [
    {
      name: "Organic Arabica Coffee",
      badge: "Clean Energy",
      desc: "Micro-ground single-origin Arabica beans with ~65mg caffeine for smooth morning lift without acidity.",
    },
    {
      name: "Lion's Mane (10:1)",
      badge: "Brain Boost",
      desc: "Dual-extracted fruiting-body mushroom supporting crisp memory, mental clarity, and creative flow.",
    },
    {
      name: "Cordyceps Militaris",
      badge: "Stamina & Drive",
      desc: "Natural cellular ATP support for steady physical endurance and afternoon momentum.",
    },
    {
      name: "Chaga & Reishi",
      badge: "Antioxidant Shield",
      desc: "Adaptogenic fruiting bodies that buffer cortisol spikes and keep nervous energy grounded.",
    },
    {
      name: "L-Theanine",
      badge: "Calm Focus",
      desc: "Amino acid synergy that smooths out caffeine jitters into locked-in alpha-wave focus.",
    },
    {
      name: "Rhodiola & MCT",
      badge: "Metabolic Fuel",
      desc: "Clean botanical adaptogens and creamy organic MCTs for sustained energy between meals.",
    },
  ],
  certifications: [
    "0g Added Sugar",
    "Dairy Free",
    "Gluten Free",
    "Non-GMO",
    "100% Fruiting Body",
    "3rd-Party Tested",
    "USDA Organic",
    "Zero Stevia",
  ],
  reviewsEyebrow: "1,850+ Reviews • Rated 4.9/5",
  reviewsTitle: "100K+ Cups & Counting",
  reviewsSubtitle: "Real talk from daily Ritulite coffee drinkers",
  testimonials: [
    {
      name: "Carlos M.",
      initials: "CM",
      headline: "NO 2 PM CRASH ANYMORE",
      quote:
        "Swapped my second espresso for Daily Edge Medium Roast. Smooth, nutty taste and my focus stays locked in all afternoon.",
      meta: "Denver, CO • Verified Buyer",
    },
    {
      name: "Maya C.",
      initials: "MC",
      headline: "GENTLE ON MY STOMACH",
      quote:
        "Regular drip coffee used to give me acid reflux by 10 AM. This is rich, low-acid, and mixes effortlessly over ice.",
      meta: "Austin, TX • Verified Subscriber",
    },
    {
      name: "Jordan T.",
      initials: "JT",
      headline: "ACTUALLY TASTES LIKE REAL COFFEE",
      quote:
        "Zero earthy mushroom funk. Just clean roasted Arabica with steady energy before my morning workouts.",
      meta: "Seattle, WA • Verified Buyer",
    },
    {
      name: "Elena R.",
      initials: "ER",
      headline: "CALM, STEADY PRODUCTIVITY",
      quote:
        "Having L-Theanine and Lion's Mane built right into my morning mug replaced two separate supplements for me.",
      meta: "Chicago, IL • Verified Subscriber",
    },
  ],
  timelineTitle: "Effects Over Time",
  timelineCards: [
    {
      period: "Day 1–30",
      title: "The Shift Begins",
      points: [
        "Noticeably smoother morning lift without racing heart",
        "Less mid-afternoon brain fog and fewer espresso cravings",
        "Gentler digestion with zero harsh coffee acidity",
        "Clean, sustained focus through back-to-back calls",
      ],
    },
    {
      period: "Day 31–60",
      title: "Building Momentum",
      points: [
        "More consistent daytime energy and calmer stress response",
        "Easier evening wind-down without residual caffeine jitters",
        "Sharper cognitive endurance during deep work blocks",
        "Daily ritual becomes effortless in 15 seconds",
      ],
    },
    {
      period: "Day 61–90+",
      title: "Long-Term Wins",
      points: [
        "Balanced cortisol rhythm and resilient immune support",
        "Sustained mental clarity without escalating caffeine doses",
        "Simplified pantry replacing multiple pricey nootropics",
        "Consistent, grounded morning routine you look forward to",
      ],
    },
  ],
  splitTitle: "More Energy. Sharper Focus. Zero Jitters.",
  splitSubtitle:
    "Say goodbye to jittery high-acid coffee and hello to dual-extracted fruiting-body mushrooms and organic Arabica.",
  splitPill: "~65mg Clean Caffeine",
  splitFeatures: [
    {
      title: "Taste",
      desc: "Smooth roasted Arabica with subtle cocoa & hazelnut notes—zero mushroom bitterness.",
    },
    {
      title: "Fruiting Body Only",
      desc: "100% mushroom fruiting bodies standardized for active beta-glucans—never grain-grown mycelium.",
    },
    {
      title: "Dual Extracted",
      desc: "Hot-water and alcohol dual extraction unlocks full adaptogenic potency in every scoop.",
    },
    {
      title: "Ethically Sourced",
      desc: "Direct-trade organic coffee beans and 3rd-party lab-verified purity in every batch.",
    },
  ],
  splitCallouts: ["Rich, Low-Acid Mouthfeel", "1,500mg Mushroom Extracts"],
  showComparison: true,
  compareTitle: "The Most Complete Daily Coffee Upgrade",
  compareRows: [
    { ingredient: "Organic Low-Acid Arabica", comparePrice: "$24" },
    { ingredient: "Lion's Mane + Cordyceps (10:1)", comparePrice: "$48" },
    { ingredient: "L-Theanine + Rhodiola", comparePrice: "$28" },
    { ingredient: "Organic MCT Oil Powder", comparePrice: "$22" },
    { ingredient: "Vitamin B12 + Chaga", comparePrice: "$24" },
  ],
  compareTotal: "$146",
  stepsTitle: "How to Make the Perfect Cup",
  steps: [
    {
      step: "01",
      title: "Scoop",
      desc: "Add 1 level 25ml scoop (10g) into your favorite mug or iced glass.",
    },
    {
      step: "02",
      title: "Stir or Froth",
      desc: "Pour in 8 oz hot water (185°F) or 2 oz warm water + ice, then froth for 10 seconds.",
    },
    {
      step: "03",
      title: "Customize",
      desc: "Enjoy black or top with oat milk, almond milk, or a dash of cinnamon.",
    },
  ],
  showStats: true,
  statsTitle: "Benefits You Can Feel",
  statsFootnote: "*Based on internal survey feedback from 1,200+ Ritulite coffee subscribers.",
  stats: [
    { percent: 91, label: "Reported smoother focus with zero afternoon crash" },
    { percent: 87, label: "Felt gentler digestion compared to regular drip coffee" },
    { percent: 89, label: "Noticed calmer stress response during busy mornings" },
  ],
  faqs: [
    {
      q: "How much caffeine is in Ritulite Mushroom Coffee?",
      a: "Each serving contains roughly 65–75mg of natural caffeine from 100% Organic Arabica coffee—about half the caffeine of a standard 8 oz drip coffee—paired with L-Theanine for calm, jitter-free focus.",
    },
    {
      q: "Do you use mushroom fruiting bodies or mycelium on grain?",
      a: "We exclusively use 100% dual-extracted fruiting bodies (never mycelium grown on oats or rice starch), ensuring high active beta-glucan potency with zero filler.",
    },
    {
      q: "Does it taste like mushrooms?",
      a: "Not at all. It tastes like a smooth, balanced Medium or Dark Roast coffee with subtle cocoa and nutty undertones.",
    },
    {
      q: "Can I drink it iced or with milk?",
      a: "Yes! Dissolve 1 scoop in 2 oz of warm water, then pour over ice and top with oat, almond, or dairy milk.",
    },
    {
      q: "Will this make me feel wired or disrupt my sleep?",
      a: "Because of the lower caffeine level and calming L-Theanine + adaptogens, most members experience clean daytime clarity without afternoon crash or evening restlessness.",
    },
    {
      q: "Do I have to subscribe?",
      a: "No—you can purchase one-time anytime. Subscribing simply saves 20% on every pouch, includes a free 25ml Walnut Scoop on your first order, and lets you skip or cancel anytime.",
    },
  ],
};

const SUPERFOOD_STORY: PdpStoryData = {
  marqueeItems: [
    "Real Freeze-Dried Organic Fruit",
    "0g Added Sugar",
    "Zero Stevia Aftertaste",
    "Prebiotics & Bioavailable Botanicals",
    "Cold-Water Soluble in 15s",
    "3rd-Party Lab Tested",
  ],
  ingredientsEyebrow: "6 CLEAN ACTIVE ELEMENTS IN EVERY SCOOP",
  ingredientsTitle:
    "Targeted Daily Nutrition Without Grassy Taste or Fake Sweeteners",
  ingredients: [
    {
      name: "Freeze-Dried Organic Fruit",
      badge: "Real Fruit Flavor",
      desc: "Whole organic fruit freeze-dried at peak ripeness—crisp, bright taste with 0g added sugar.",
    },
    {
      name: "Organic Supergreens & Roots",
      badge: "Daily Micronutrients",
      desc: "Cold-processed botanicals and chlorophyll-rich greens for effortless daily vitality.",
    },
    {
      name: "Prebiotic Agave Inulin",
      badge: "Gut & Microbiome",
      desc: "Gentle plant fiber that nourishes beneficial gut flora and reduces afternoon bloating.",
    },
    {
      name: "Fruiting-Body Adaptogens",
      badge: "Stress & Balance",
      desc: "Standardized Reishi, Tremella, or Ashwagandha extracts to support resilience and calm.",
    },
    {
      name: "Digestive Ginger & Enzymes",
      badge: "Light Digestion",
      desc: "Soothing botanical roots and piperine for rapid absorption and zero heavy stomach feel.",
    },
    {
      name: "Acerola Natural Vitamin C",
      badge: "Antioxidant Boost",
      desc: "Whole-food antioxidant protection supporting cellular immunity and natural radiance.",
    },
  ],
  certifications: [
    "0g Added Sugar",
    "Zero Stevia",
    "Dairy Free",
    "Gluten Free",
    "Non-GMO",
    "100% Vegan",
    "USDA Organic",
    "Lab Tested",
  ],
  reviewsEyebrow: "1,850+ Reviews • Rated 4.9/5",
  reviewsTitle: "Loved by Daily Ritualists",
  reviewsSubtitle: "Real feedback from Ritulite superfood members",
  testimonials: [
    {
      name: "Hannah W.",
      initials: "HW",
      headline: "FINALLY ZERO GRASSY AFTERTASTE",
      quote:
        "I threw out three other greens powders because of the chalky stevia taste. Forest Guard Green Apple tastes crisp and refreshing in cold water.",
      meta: "Austin, TX • Verified Buyer",
    },
    {
      name: "Priya N.",
      initials: "PN",
      headline: "WAY LESS BLOATING AFTER LUNCH",
      quote:
        "Cleanse Core Mango mixes completely smooth and tastes like real fruit. Digestion feels noticeably lighter within the first two weeks.",
      meta: "Chicago, IL • Verified Subscriber",
    },
    {
      name: "Rachel K.",
      initials: "RK",
      headline: "CALM SLEEP WITHOUT GROGGINESS",
      quote:
        "Deep Rest Blueberry helps me wind down after late nights without feeling knocked out the next morning.",
      meta: "Seattle, WA • Verified Buyer",
    },
    {
      name: "Sofia P.",
      initials: "SP",
      headline: "MY SMOOTHIE BOWL STAPLE",
      quote:
        "Feminine Glow Raspberry adds real tart berry flavor and mixes into coconut yogurt or cold water without any clumps.",
      meta: "Los Angeles, CA • Verified Subscriber",
    },
  ],
  timelineTitle: "Effects Over Time",
  timelineCards: [
    {
      period: "Day 1–30",
      title: "Lighter Daily Rhythm",
      points: [
        "Refreshing cold-water ritual you actually look forward to",
        "Noticeably lighter post-meal digestion and less bloating",
        "Steady natural hydration without sugar crashes",
        "Zero stevia or synthetic sweetener aftertaste",
      ],
    },
    {
      period: "Day 31–60",
      title: "Visible & Felt Momentum",
      points: [
        "More consistent afternoon energy and clearer focus",
        "Supported gut regularity and nutrient absorption",
        "Brighter skin hydration and calmer evening wind-down",
        "Easy 15-second habit that sticks every day",
      ],
    },
    {
      period: "Day 61–90+",
      title: "Long-Term Resilience",
      points: [
        "Stronger daily immunity and antioxidant defense",
        "Balanced microbiome and sustained digestive comfort",
        "Replaces multiple bulky capsules and sugary drink mixes",
        "Consistent whole-food nutrition year-round",
      ],
    },
  ],
  splitTitle: "Crisp Real Fruit. Zero Stevia. Built for Daily Consistency.",
  splitSubtitle:
    "Most superfood powders fail because they taste like chalk. We pair targeted functional botanicals with real freeze-dried organic fruit.",
  splitPill: "0g Added Sugar • Zero Stevia",
  splitFeatures: [
    {
      title: "Taste",
      desc: "Bright orchard apple, mango, blood orange, or blueberry—never masked with artificial sweeteners.",
    },
    {
      title: "Freeze-Dried Freshness",
      desc: "Freeze-drying locks in delicate phytonutrients, enzymes, and natural fruit aroma.",
    },
    {
      title: "Cold-Water Soluble",
      desc: "Micro-milled powder dissolves smoothly in 15 seconds in iced water or coconut milk.",
    },
    {
      title: "Pure Original Track",
      desc: "Prefer unflavored? Every superfood also comes in a pure Original track for smoothies.",
    },
  ],
  splitCallouts: ["Crisp Cold-Water Mix", "Real Freeze-Dried Fruit"],
  showComparison: true,
  compareTitle: "Why One Scoop Replaces 5 Separate Supplements",
  compareRows: [
    { ingredient: "Organic Superfoods & Greens", comparePrice: "$38" },
    { ingredient: "Prebiotic Fiber & Enzymes", comparePrice: "$26" },
    { ingredient: "Fruiting-Body Adaptogens", comparePrice: "$44" },
    { ingredient: "Freeze-Dried Organic Fruit", comparePrice: "$22" },
    { ingredient: "Natural Vitamin C & Minerals", comparePrice: "$20" },
  ],
  compareTotal: "$150",
  stepsTitle: "How to Make Your Daily Ritual",
  steps: [
    {
      step: "01",
      title: "Scoop",
      desc: "Add 1 level 25ml scoop (11.3g) into a tall glass or shaker bottle.",
    },
    {
      step: "02",
      title: "Pour & Shake",
      desc: "Mix with 8–10 oz of cold water, sparkling water, or coconut water for 15 seconds.",
    },
    {
      step: "03",
      title: "Sip or Bowl",
      desc: "Enjoy over ice as a crisp refresher or swirl into yogurt and smoothie bowls.",
    },
  ],
  showStats: true,
  statsTitle: "Benefits You Can Feel",
  statsFootnote: "*Based on internal survey feedback from 1,400+ Ritulite superfood customers.",
  stats: [
    { percent: 93, label: "Preferred the real fruit taste over stevia-sweetened greens" },
    { percent: 88, label: "Reported lighter digestion & less bloating within 30 days" },
    { percent: 90, label: "Stuck with their daily ritual consistently past 60 days" },
  ],
  faqs: [
    {
      q: "Why do Ritulite superfoods taste clean instead of grassy or bitter?",
      a: "We use real organic freeze-dried fruit—like Green Apple, Mango, Blood Orange, Raspberry, and Blueberry—instead of masking bitter powders with stevia or artificial sweeteners.",
    },
    {
      q: "Is there any added sugar or stevia?",
      a: "Zero added sugar, zero stevia, and zero synthetic gums. Every Fruit Track gets its bright flavor strictly from freeze-dried organic fruit.",
    },
    {
      q: "What is the difference between the Fruit Track and Original?",
      a: "The Fruit Track includes real freeze-dried organic fruit for delicious mixing in plain cold water. Original is pure unflavored botanicals ideal for custom smoothies.",
    },
    {
      q: "Do your superfood powders contain caffeine?",
      a: "Forest Guard, Cleanse Core, Feminine Glow, Golden Shield, Calm Rose, and Deep Rest are caffeine-free (or ultra-low natural trace). Energy Pulse provides a gentle lift from organic matcha.",
    },
    {
      q: "Can I stack multiple superfoods in the same day?",
      a: "Yes! Many members take Forest Guard or Cleanse Core in the morning/afternoon and Deep Rest in the evening.",
    },
    {
      q: "How does Subscribe & Save 20% work?",
      a: "You save 20% on every recurring pouch, receive a free 25ml Walnut & Steel Scoop on your first subscription shipment, and can swap flavors, skip, or cancel anytime.",
    },
  ],
};

const MERCH_STORY: PdpStoryData = {
  marqueeItems: [
    "Precision Ritual Hardware",
    "Natural & Food-Safe Materials",
    "Built for Daily Use",
    "Free US Shipping $50+",
    "30-Day Quality Guarantee",
    "Minimalist Studio Design",
  ],
  ingredientsEyebrow: "DESIGNED FOR THE RITULITE TABLE",
  ingredientsTitle: "Thoughtful Tools That Elevate Every Daily Pour",
  ingredients: [
    {
      name: "Food-Grade Materials",
      badge: "Clean Craft",
      desc: "Made with 304 stainless steel, organic cotton canvas, natural walnut, or reclaimed coconut shell.",
    },
    {
      name: "Exact Daily Dosing",
      badge: "Zero Guesswork",
      desc: "Calibrated proportions engineered to match Ritulite's recommended 10g–11.3g serving size.",
    },
    {
      name: "Tactile Studio Finish",
      badge: "Built to Last",
      desc: "Weighted, balanced, and finished by hand so your morning ritual feels calm and intentional.",
    },
    {
      name: "Easy Care & Rinse",
      badge: "Daily Friendly",
      desc: "Quick rinse after use with warm water keeps natural wood, steel, and textiles looking fresh.",
    },
    {
      name: "Travel & Desk Ready",
      badge: "Anywhere Ritual",
      desc: "Designed to go seamlessly from your kitchen counter to the gym, studio, or office.",
    },
    {
      name: "Pairs With Any Pouch",
      badge: "Universal Fit",
      desc: "Sized to fit cleanly inside all Ritulite coffee and superfood pouches.",
    },
  ],
  certifications: [
    "BPA Free",
    "Food-Grade Safe",
    "Sustainably Sourced",
    "Reusable Daily",
    "Studio Designed",
    "30-Day Guarantee",
  ],
  reviewsEyebrow: "4.9/5 Average Hardware Rating",
  reviewsTitle: "Crafted for Everyday Rituals",
  reviewsSubtitle: "What members love about Ritulite gear",
  testimonials: [
    {
      name: "Devon B.",
      initials: "DB",
      headline: "EXACT SERVING EVERY MORNING",
      quote:
        "The walnut scoop feels solid in the hand and hits the exact serving size every single time without messy spills.",
      meta: "Portland, OR • Verified Buyer",
    },
    {
      name: "Sofia P.",
      initials: "SP",
      headline: "CAFE AESTHETIC AT HOME",
      quote:
        "Using the coconut bowl set for my smoothie bowls makes a 2-minute breakfast feel like a weekend cafe treat.",
      meta: "Los Angeles, CA • Verified Buyer",
    },
    {
      name: "Marcus L.",
      initials: "ML",
      headline: "KEEPS ICED COFFEE COLD ALL DAY",
      quote:
        "My 40oz tumbler still has ice in it after a full workday and fits right in my car cupholder.",
      meta: "Austin, TX • Verified Buyer",
    },
  ],
  timelineTitle: "Built for Every Part of Your Day",
  timelineCards: [
    {
      period: "Morning",
      title: "Precision Prep",
      points: [
        "Consistent, clutter-free dosing right from the pouch",
        "Clean countertop aesthetic that replaces plastic scoops",
        "Ready in seconds before your workday starts",
      ],
    },
    {
      period: "Midday",
      title: "On-the-Go Carry",
      points: [
        "Durable everyday materials built for commuting & gym bags",
        "Keeps iced rituals chilled for hours without condensation",
        "Zero single-use cups or disposable stirrers",
      ],
    },
    {
      period: "Evening",
      title: "Simple Care",
      points: [
        "Quick warm-water rinse and air dry",
        "Designed to age gracefully with daily use",
        "Backed by our 30-day quality guarantee",
      ],
    },
  ],
  splitTitle: "Functional Craftsmanship, Zero Plastic Clutter.",
  splitSubtitle:
    "We believe the tools you touch every morning should feel as clean and intentional as the ingredients inside your cup.",
  splitPill: "Ritulite Signature Hardware",
  splitFeatures: [
    {
      title: "Tactile Materials",
      desc: "Natural walnut, heavyweight organic cotton, and 304 brushed stainless steel.",
    },
    {
      title: "Exact Sizing",
      desc: "Engineered specifically around Ritulite's 25ml serving standard and pouch openings.",
    },
    {
      title: "Zero Single-Use Waste",
      desc: "Durable reusable essentials made to replace disposable scoops and takeaway cups.",
    },
    {
      title: "Free Shipping $50+",
      desc: "Add any merch piece alongside your coffee or superfood pouch to unlock free US shipping.",
    },
  ],
  splitCallouts: ["Precision Studio Craft", "Built for Daily Rituals"],
  showComparison: false,
  compareTitle: "",
  compareRows: [],
  compareTotal: "",
  stepsTitle: "Care & Daily Use",
  steps: [
    {
      step: "01",
      title: "Unbox & Rinse",
      desc: "Give your new Ritulite tool a quick warm-water rinse before first use.",
    },
    {
      step: "02",
      title: "Pair With Any Ritual",
      desc: "Use daily with your AM mushroom coffee, iced superfoods, or smoothie bowls.",
    },
    {
      step: "03",
      title: "Hand Wash & Dry",
      desc: "Hand wash gently with mild soap and air dry to preserve natural finishes.",
    },
  ],
  showStats: false,
  statsTitle: "",
  statsFootnote: "",
  stats: [],
  faqs: [
    {
      q: "How should I clean and care for my Ritulite gear?",
      a: "We recommend gentle hand washing with warm water and mild soap, then air drying—especially for natural walnut wood and coconut shell finishes.",
    },
    {
      q: "Can I get the 25ml Walnut & Steel Scoop for free?",
      a: "Yes! Every first Subscribe & Save 20% coffee or superfood order automatically includes a complimentary 25ml Walnut & Steel Scoop.",
    },
    {
      q: "Does merch qualify for Free US Shipping?",
      a: "Yes—any combination of rituals and merch totaling $50+ ships free across the US.",
    },
    {
      q: "What is your return policy on hardware & apparel?",
      a: "All Ritulite gear is covered by our 30-day satisfaction guarantee if it arrives damaged or doesn't fit your routine.",
    },
  ],
};

const PDP_DETAILS_MAP: Record<string, Partial<PdpDetails>> = {
  "forest-guard": {
    subtitle: "Daily Greens & Antioxidant Defense • 340g / 30 Scoops (11.3g/scoop)",
    lead: "Unlike bitter, lawn-clipping greens powders loaded with artificial stevia, Forest Guard pairs 10 organic supergreens and adaptogens with crisp freeze-dried green apple—or pure unflavored botanicals.",
    stageBadge: "USDA Organic • 30 Scoops",
    kcalTag: "36 kcal • 0g Added Sugar",
    axisLabel: "1. Choose Flavor Track",
    variantNotes: {
      "Green Apple": "Crisp orchard apple • 36 kcal • 0g added sugar",
      Original: "Pure unflavored botanicals • 33 kcal • Smoothie ready",
    },
    ingredients:
      "Organic Spirulina, Organic Chlorella (Cracked Cell Wall), Organic Wheatgrass, Organic Moringa Leaf, Ceremonial Matcha, Organic Turmeric Root, Ginger Root, Black Pepper Extract (Piperine), Organic Agave Inulin (Prebiotic), Acerola Cherry Extract (Natural Vitamin C), Organic Freeze-Dried Green Apple Powder (in Fruit variant).",
    facts: [
      { label: "Serving Size", value: "1 Scoop (11.3g)" },
      { label: "Calories", value: "36 kcal (Fruit) / 33 kcal (Original)" },
      { label: "Added Sugars", value: "0g (Zero Stevia / Zero Gums)" },
      { label: "Organic Greens & Alkalizing Blend", value: "5,200 mg" },
      { label: "Prebiotic Inulin & Digestive Roots", value: "3,100 mg" },
      { label: "Acerola Natural Vitamin C", value: "90 mg (100% DV)" },
    ],
    prep: "Add 1 level 25ml scoop (11.3g) into 8–10 oz of cold water, coconut water, or your morning smoothie. Shake or froth for 15 seconds until smooth.",
  },
  "daily-edge": {
    subtitle: "Energy • Focus • Performance • 300g / 30 Cups (~65–75mg caffeine)",
    lead: "100% Organic Arabica coffee micro-ground with dual-extracted fruiting-body Lion's Mane, Cordyceps, Rhodiola Rosea, and L-Theanine for crisp morning momentum without jitters or afternoon crash.",
    stageBadge: "100% Fruiting Body • 30 Cups",
    kcalTag: "~70mg Caffeine • Smooth",
    axisLabel: "1. Choose Roast Profile",
    variantNotes: {
      "Medium Roast": "Smooth, balanced hazelnut & cocoa notes",
      "Dark Roast": "Bold, low-acid rich cacao finish for lattes",
    },
    ingredients:
      "100% Organic Arabica Coffee, Organic Lion's Mane Fruiting Body Extract (10:1), Organic Cordyceps Militaris Extract, Rhodiola Rosea Root, L-Theanine, Organic MCT Oil Powder, Methylcobalamin (Vitamin B12).",
    facts: [
      { label: "Serving Size", value: "1 Scoop (10g)" },
      { label: "Natural Caffeine", value: "~65–75 mg per cup" },
      { label: "Lion's Mane + Cordyceps (Fruiting Body)", value: "1,500 mg" },
      { label: "L-Theanine + Rhodiola Rosea", value: "350 mg" },
      { label: "Added Sugars / Fillers", value: "0g (No Mycelium Grain)" },
    ],
    prep: "Stir 1 scoop into 8 oz of hot water (185°F) or dissolve in 2 oz warm water first and pour over ice with oat or almond milk.",
  },
  "deep-rest": {
    subtitle: "Evening Wind-Down & Restorative Sleep • 340g / 30 Scoops",
    lead: "A non-habit-forming evening ritual combining chelated Magnesium Glycinate, fruiting-body Reishi, Ashwagandha, and L-Theanine with real organic freeze-dried blueberry.",
    stageBadge: "Melatonin-Free Calm • 30 Scoops",
    kcalTag: "35 kcal • Melatonin-Free",
    axisLabel: "1. Choose Flavor Track",
    variantNotes: {
      Blueberry: "Soothing wild blueberry • 35 kcal • 0g added sugar",
      Original: "Pure earthy botanicals • 31 kcal • Unflavored",
    },
    ingredients:
      "Magnesium Glycinate Chelate, Organic Ashwagandha Root, Organic Reishi Fruiting Body Extract, L-Theanine, Passionflower Extract, Chamomile Flower, Valerian Root, Organic Inulin, Organic Freeze-Dried Blueberry Powder.",
    facts: [
      { label: "Serving Size", value: "1 Scoop (11.3g)" },
      { label: "Calories", value: "35 kcal (Blueberry) / 31 kcal (Original)" },
      { label: "Magnesium Glycinate (Elemental)", value: "220 mg" },
      { label: "Reishi + Ashwagandha + L-Theanine", value: "1,400 mg" },
      { label: "Melatonin / Added Sugars", value: "0mg / 0g" },
    ],
    prep: "Mix 1 scoop into 8 oz of warm water or warm milk 45–60 minutes before bed. Froth gently for a calming evening latte.",
  },
};

export function getPdpDetails(product: ProductItem): PdpDetails {
  const custom = PDP_DETAILS_MAP[product.id];
  const isCoffee = product.cat === "coffee";
  const isMerch = product.cat === "merch";

  const baseStory = isCoffee
    ? COFFEE_STORY
    : isMerch
      ? MERCH_STORY
      : SUPERFOOD_STORY;

  const defaultNotes: Record<string, string> = {};
  product.variants.forEach((v) => {
    if (isCoffee) {
      defaultNotes[v] = v.includes("Dark")
        ? "Bold, low-acid rich cacao finish"
        : "Smooth, balanced roasted Arabica notes";
    } else if (isMerch) {
      defaultNotes[v] = "Crafted for daily Ritulite rituals";
    } else {
      defaultNotes[v] =
        v === "Original"
          ? "Pure unflavored botanicals • 0g sugar"
          : `Real freeze-dried ${v.toLowerCase()} • 0g added sugar`;
    }
  });

  return {
    subtitle:
      custom?.subtitle ||
      (isCoffee
        ? `${product.badge} • 300g / 30 Cups (~55–70mg caffeine)`
        : isMerch
          ? `${product.badge} • Ritulite Signature Hardware`
          : `${product.badge} • 340g / 30 Scoops (0g Added Sugar)`),
    lead:
      custom?.lead ||
      `${product.desc}. Formulated with clean, third-party lab tested ingredients and zero artificial sweeteners or fillers.`,
    stageBadge:
      custom?.stageBadge ||
      (isCoffee
        ? "100% Fruiting Body • 30 Cups"
        : isMerch
          ? `${product.badge} • Ritulite Gear`
          : "USDA Organic • 30 Scoops"),
    kcalTag:
      custom?.kcalTag ||
      (isCoffee
        ? "~65mg Caffeine • Zero Crash"
        : isMerch
          ? "Built for Daily Use"
          : "0g Added Sugar • Zero Stevia"),
    axisLabel:
      custom?.axisLabel ||
      (isCoffee
        ? "1. Choose Roast Profile"
        : isMerch
          ? "1. Choose Option"
          : "1. Choose Flavor Track"),
    variantNotes: custom?.variantNotes || defaultNotes,
    ingredients:
      custom?.ingredients ||
      (isMerch
        ? `${product.desc}. Responsibly sourced materials designed to pair seamlessly with your daily Ritulite coffee and superfood blends.`
        : `${product.desc}. Zero mycelium on grain, zero artificial flavors, zero stevia aftertaste, and third-party tested for heavy metals & purity.`),
    facts:
      custom?.facts ||
      (isMerch
        ? [
            { label: "Category", value: product.badge },
            { label: "Care", value: "Hand wash recommended" },
            { label: "Shipping", value: "Free US shipping on orders $50+" },
          ]
        : [
            {
              label: "Serving Size",
              value: isCoffee ? "1 Scoop (10g)" : "1 Scoop (11.3g)",
            },
            { label: "Servings Per Pouch", value: "30 Daily Rituals" },
            { label: "Added Sugars", value: "0g (Zero Stevia)" },
            {
              label: "Lab Verification",
              value: "3rd-Party Purity & Potency Tested",
            },
          ]),
    prep:
      custom?.prep ||
      (isCoffee
        ? "Stir 1 scoop into 8 oz of hot water (185°F) or dissolve in warm water and pour over ice with your favorite milk."
        : isMerch
          ? "Designed to elevate your morning coffee or afternoon smoothie bowl routine."
          : "Add 1 level 25ml scoop into 8–10 oz of cold water, coconut water, or a smoothie. Shake or froth for 15 seconds."),
    story: baseStory,
  };
}
