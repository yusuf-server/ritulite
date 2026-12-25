export type QuizQuestionType = "single" | "multiple" | "ranking";

export interface QuizOption {
  id: string;
  label: string;
}

export interface QuizQuestion {
  id: "q1" | "q2" | "q3" | "q4" | "q5" | "q6" | "q7" | "q8";
  type: QuizQuestionType;
  maxSelections?: number;
  question: string;
  options: QuizOption[];
}

export interface QuizAnswers {
  q1?: string;
  q2?: string;
  q3?: string;
  q4: string[];
  q5?: string;
  q6?: string;
  q7?: string;
  q8: string[];
}

export interface QuizProductRule {
  id: string;
  productKey: string;
  name: string;
  tagline: string;
  path: {
    q1: string[];
    q2: string[];
    q3: string[];
    q4: (string | string[])[];
    q5: string[];
    q6: string[];
    q7: string[];
    q8: string[];
  };
}

export const RITULITE_QUIZ_TITLE = "Ritulite 1-Minute Ritual Quiz";
export const RITULITE_QUIZ_DESC =
  "Answer 8 quick questions and we’ll match you with the perfect daily ritual.";

export const RITULITE_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    type: "single",
    question: "What do you most want to improve with your daily ritual?",
    options: [
      { id: "A", label: "Energy & focus (work / study / performance)" },
      { id: "B", label: "Sleep quality & nighttime wind-down" },
      { id: "C", label: "Mood stability & stress resilience" },
      { id: "D", label: "Digestion & gut comfort" },
      { id: "E", label: "Immune support & overall defense" },
      { id: "F", label: "Women’s cycle / hormonal support" },
    ],
  },
  {
    id: "q2",
    type: "single",
    question: "What is your current main energy source?",
    options: [
      { id: "A", label: "Regular coffee (I often experience a crash)" },
      { id: "B", label: "I already drink functional / mushroom coffee" },
      { id: "C", label: "I rarely drink coffee — I prefer plant-based superfood powders" },
      { id: "D", label: "I’m open to both coffee and superfood powders" },
    ],
  },
  {
    id: "q3",
    type: "single",
    question: "What is your taste preference?",
    options: [
      { id: "A", label: "Real fruit flavors (apple, mango, berry, etc.)" },
      { id: "B", label: "Clean, unflavored botanical taste" },
      { id: "C", label: "Classic coffee roast flavor (medium or dark)" },
      { id: "D", label: "I’m flexible — benefits matter more than taste" },
    ],
  },
  {
    id: "q4",
    type: "multiple",
    maxSelections: 2,
    question: "Which body signals bother you most right now? (Select up to 2)",
    options: [
      { id: "A", label: "Afternoon energy crash or brain fog" },
      { id: "B", label: "Trouble falling or staying asleep" },
      { id: "C", label: "Feeling anxious or mentally restless" },
      { id: "D", label: "Slow digestion, bloating, or wanting a lighter feeling" },
      { id: "E", label: "Getting sick easily or low seasonal resilience" },
      { id: "F", label: "Cycle-related discomfort or wanting more radiance" },
      { id: "G", label: "Slow recovery after workouts or wanting better performance" },
    ],
  },
  {
    id: "q5",
    type: "single",
    question: "Which best describes your daily rhythm?",
    options: [
      { id: "A", label: "High-intensity work or study — I need sustained mental clarity" },
      { id: "B", label: "Active lifestyle — I care about performance and recovery" },
      { id: "C", label: "Fast-paced but I want to feel calmer and more grounded" },
      { id: "D", label: "Focused on long-term inner balance and daily nourishment" },
    ],
  },
  {
    id: "q6",
    type: "single",
    question: "Is there anything you especially care about?",
    options: [
      { id: "A", label: "Reducing caffeine jitters and the afternoon crash" },
      { id: "B", label: "Formulas with zero added sugar and no stevia aftertaste" },
      { id: "C", label: "Support for men’s vitality and performance" },
      { id: "D", label: "Support for women’s cycle, iron, and folate needs" },
      { id: "E", label: "None of the above are especially important to me" },
    ],
  },
  {
    id: "q7",
    type: "single",
    question: "When do you mainly want to use this product?",
    options: [
      { id: "A", label: "First thing in the morning (as my coffee upgrade or replacement)" },
      { id: "B", label: "Anytime during the day as a superfood powder" },
      { id: "C", label: "Evening wind-down ritual" },
      { id: "D", label: "Around workouts" },
    ],
  },
  {
    id: "q8",
    type: "ranking",
    maxSelections: 2,
    question: "Rank your top 2 priorities",
    options: [
      { id: "focus", label: "Sharp mental focus" },
      { id: "energy", label: "Steady energy without a crash" },
      { id: "sleep", label: "Deep, restorative sleep" },
      { id: "calm", label: "Calm mood & stress relief" },
      { id: "digestion", label: "Light, comfortable digestion" },
      { id: "immune", label: "Immune defense" },
      { id: "women", label: "Women’s support" },
      { id: "performance", label: "Athletic performance" },
    ],
  },
];

export const QUIZ_PRODUCT_RULES: QuizProductRule[] = [
  {
    id: "forest-guard",
    productKey: "forest-guard",
    name: "Forest Guard / Green Clarity",
    tagline: "Daily organic greens + mushroom clarity with crisp green apple or pure original botanicals.",
    path: {
      q1: ["A", "E"],
      q2: ["C", "D"],
      q3: ["A", "B"],
      q4: [["A", "E"], ["A", "D"]],
      q5: ["A", "D"],
      q6: ["B"],
      q7: ["B"],
      q8: ["focus", "immune", "digestion"],
    },
  },
  {
    id: "golden-shield",
    productKey: "golden-shield",
    name: "Golden Shield",
    tagline: "Turmeric, ginger, and turkey tail mushroom for year-round immune resilience.",
    path: {
      q1: ["E"],
      q2: ["C", "D"],
      q3: ["A", "D"],
      q4: ["E"],
      q5: ["D"],
      q6: ["B"],
      q7: ["B"],
      q8: ["immune"],
    },
  },
  {
    id: "deep-rest",
    productKey: "deep-rest",
    name: "Deep Rest / Night Bloom",
    tagline: "Magnesium glycinate, reishi, and L-theanine for deep, restorative evening sleep.",
    path: {
      q1: ["B"],
      q2: ["A", "B", "C", "D"],
      q3: ["A", "B", "D"],
      q4: ["B"],
      q5: ["C", "D"],
      q6: ["A", "B", "C", "D", "E"],
      q7: ["C"],
      q8: ["sleep"],
    },
  },
  {
    id: "calm-rose",
    productKey: "calm-rose",
    name: "Calm Rose / Soft Focus",
    tagline: "Ashwagandha, rosehips, and lemon balm for calm mood stability and stress relief.",
    path: {
      q1: ["C"],
      q2: ["C", "D"],
      q3: ["A", "B"],
      q4: ["C"],
      q5: ["C", "D"],
      q6: ["A", "B", "C", "D", "E"],
      q7: ["B", "C"],
      q8: ["calm"],
    },
  },
  {
    id: "energy-pulse",
    productKey: "energy-pulse",
    name: "Energy Pulse / Vital Fire",
    tagline: "Beetroot, matcha, cordyceps, and B-vitamins for clean cellular energy and endurance.",
    path: {
      q1: ["A"],
      q2: ["C", "D"],
      q3: ["A", "D"],
      q4: ["A", "G"],
      q5: ["A", "B"],
      q6: ["A", "B", "C", "D", "E"],
      q7: ["B", "D"],
      q8: ["focus", "energy", "performance"],
    },
  },
  {
    id: "feminine-glow",
    productKey: "feminine-glow",
    name: "Feminine Glow / Cycle Harmony",
    tagline: "Tremella mushroom, hibiscus, iron, and folate support for cycle comfort and skin radiance.",
    path: {
      q1: ["F"],
      q2: ["C", "D"],
      q3: ["A", "D"],
      q4: ["F"],
      q5: ["A", "B", "C", "D"],
      q6: ["D"],
      q7: ["B"],
      q8: ["women"],
    },
  },
  {
    id: "cleanse-core",
    productKey: "cleanse-core",
    name: "Cleanse Core / Gut Reset",
    tagline: "Psyllium husk, probiotics, and digestive enzymes for light, comfortable daily digestion.",
    path: {
      q1: ["D"],
      q2: ["C", "D"],
      q3: ["A", "B"],
      q4: ["D"],
      q5: ["D"],
      q6: ["B"],
      q7: ["B"],
      q8: ["digestion"],
    },
  },
  {
    id: "reishi-calm-coffee",
    productKey: "reishi-calm",
    name: "Reishi Calm Coffee",
    tagline: "Half-caff organic Arabica with reishi, ashwagandha, and L-theanine for calm alertness.",
    path: {
      q1: ["A", "C"],
      q2: ["A", "B"],
      q3: ["C"],
      q4: ["A", "C"],
      q5: ["C"],
      q6: ["A"],
      q7: ["A"],
      q8: ["energy", "calm"],
    },
  },
  {
    id: "maca-power-coffee",
    productKey: "maca-power",
    name: "Maca Power Coffee",
    tagline: "Spiced organic Arabica with gelatinized maca, cordyceps, and cacao for sustained vitality.",
    path: {
      q1: ["A"],
      q2: ["A", "B"],
      q3: ["C"],
      q4: ["A", "G"],
      q5: ["A", "B"],
      q6: ["A", "B", "E"],
      q7: ["A"],
      q8: ["energy", "performance", "focus"],
    },
  },
  {
    id: "forge-performance-coffee",
    productKey: "forge-perf",
    name: "Forge Performance Coffee",
    tagline: "Organic Arabica with cordyceps, Panax ginseng, and maca for drive and workout output.",
    path: {
      q1: ["A"],
      q2: ["A", "B"],
      q3: ["C"],
      q4: ["A", "G"],
      q5: ["B"],
      q6: ["C"],
      q7: ["A", "D"],
      q8: ["performance", "focus"],
    },
  },
  {
    id: "daily-edge-coffee",
    productKey: "daily-edge",
    name: "Daily Edge / Focus Boost Coffee",
    tagline: "Organic Arabica with Lion's Mane, Rhodiola, and MCT for sharp morning mental clarity.",
    path: {
      q1: ["A"],
      q2: ["A", "B"],
      q3: ["C"],
      q4: ["A"],
      q5: ["A"],
      q6: ["A", "B", "C", "D", "E"],
      q7: ["A"],
      q8: ["focus", "energy"],
    },
  },
];

export function matchQuizProduct(answers: QuizAnswers): QuizProductRule {
  let bestRule = QUIZ_PRODUCT_RULES[QUIZ_PRODUCT_RULES.length - 1];
  let bestScore = -1;

  for (const rule of QUIZ_PRODUCT_RULES) {
    let score = 0;

    if (answers.q1 && rule.path.q1.includes(answers.q1)) score += 3.5;
    if (answers.q2 && rule.path.q2.includes(answers.q2)) score += 2.0;
    if (answers.q3 && rule.path.q3.includes(answers.q3)) score += 2.5;

    // q4 supports single IDs or pair arrays like ["A", "E"]
    if (answers.q4.length > 0) {
      let q4Hit = 0;
      for (const cond of rule.path.q4) {
        if (Array.isArray(cond)) {
          const matchesAll = cond.every((c) => answers.q4.includes(c));
          const matchesAny = cond.some((c) => answers.q4.includes(c));
          if (matchesAll) q4Hit = Math.max(q4Hit, 3.0);
          else if (matchesAny) q4Hit = Math.max(q4Hit, 1.5);
        } else if (answers.q4.includes(cond)) {
          q4Hit = Math.max(q4Hit, 2.5);
        }
      }
      score += q4Hit;
    }

    if (answers.q5 && rule.path.q5.includes(answers.q5)) score += 1.5;
    if (answers.q6 && rule.path.q6.includes(answers.q6)) score += 2.2;
    if (answers.q7 && rule.path.q7.includes(answers.q7)) score += 2.2;

    if (answers.q8.length > 0) {
      if (answers.q8[0] && rule.path.q8.includes(answers.q8[0])) score += 3.5;
      if (answers.q8[1] && rule.path.q8.includes(answers.q8[1])) score += 2.0;
    }

    if (score > bestScore) {
      bestScore = score;
      bestRule = rule;
    }
  }

  return bestRule;
}
