import type { CSSProperties } from "react";

export interface SuperfoodTheme {
  base: string;
  deep: string;
  deepest: string;
  soft: string;
  band: string;
  border: string;
  btnText: string;
}

const SUPERFOOD_THEMES: Record<string, SuperfoodTheme> = {
  "forest-guard": {
    base: "#B3BFA9",
    deep: "#4E6143",
    deepest: "#3B4B32",
    soft: "#EEF2EA",
    band: "#E3E9DE",
    border: "rgba(78, 97, 67, 0.28)",
    btnText: "#1E2822",
  },
  "deep-rest": {
    base: "#A3B6C1",
    deep: "#3B5666",
    deepest: "#2B404D",
    soft: "#ECF1F4",
    band: "#DFEAEE",
    border: "rgba(59, 86, 102, 0.28)",
    btnText: "#1E2822",
  },
  "feminine-glow": {
    base: "#DDA0A1",
    deep: "#8E4448",
    deepest: "#6F3236",
    soft: "#F9ECEC",
    band: "#F3DFE0",
    border: "rgba(142, 68, 72, 0.28)",
    btnText: "#1E2822",
  },
  "energy-pulse": {
    base: "#F5B87B",
    deep: "#9A571A",
    deepest: "#7A4311",
    soft: "#FEF3E7",
    band: "#FCE8D2",
    border: "rgba(154, 87, 26, 0.28)",
    btnText: "#1E2822",
  },
  "cleanse-core": {
    base: "#CF9574",
    deep: "#80492B",
    deepest: "#64371E",
    soft: "#F8EEE8",
    band: "#F1E0D6",
    border: "rgba(128, 73, 43, 0.28)",
    btnText: "#1E2822",
  },
  "calm-rose": {
    base: "#F0C3C5",
    deep: "#944A50",
    deepest: "#75373C",
    soft: "#FCF1F2",
    band: "#F7E3E5",
    border: "rgba(148, 74, 80, 0.28)",
    btnText: "#1E2822",
  },
  "golden-shield": {
    base: "#F7E29C",
    deep: "#7A5E14",
    deepest: "#5E470D",
    soft: "#FEF9E8",
    band: "#FBF2D0",
    border: "rgba(122, 94, 20, 0.28)",
    btnText: "#1E2822",
  },
};

export function getSuperfoodThemeVars(
  productId: string
): CSSProperties | undefined {
  const matchedKey = Object.keys(SUPERFOOD_THEMES).find(
    (key) => productId === key || productId.startsWith(key)
  );
  if (!matchedKey) return undefined;

  const t = SUPERFOOD_THEMES[matchedKey];
  return {
    "--forest": t.deep,
    "--forest-deep": t.deepest,
    "--forest-soft": t.soft,
    "--terracotta": t.deep,
    "--sand": t.band,
    "--sage": t.base,
    "--border": t.border,
    "--pdp-btn-bg": t.base,
    "--pdp-btn-hover": t.deep,
    "--pdp-btn-ink": t.btnText,
    "--pdp-marquee-bg": t.base,
    "--pdp-marquee-ink": t.btnText,
    "--pdp-ring-stroke": t.base,
    "--pdp-ring-track": t.band,
  } as CSSProperties;
}

const COFFEE_THEMES: Record<string, SuperfoodTheme> = {
  "maca-power": {
    base: "#F2E3D5",
    deep: "#3B2418",
    deepest: "#28170E",
    soft: "#F7EFE7",
    band: "#F2E3D5",
    border: "rgba(59, 36, 24, 0.22)",
    btnText: "#3B2418",
  },
  "forge-perf": {
    base: "#1A0F0E",
    deep: "#1A0F0E",
    deepest: "#0E0707",
    soft: "#EDE8E6",
    band: "#EAE2DA",
    border: "rgba(26, 15, 14, 0.24)",
    btnText: "#F5EDE4",
  },
  "reishi-calm": {
    base: "#2E1815",
    deep: "#2E1815",
    deepest: "#1E0E0C",
    soft: "#F2EAE7",
    band: "#EDE2DC",
    border: "rgba(46, 24, 21, 0.24)",
    btnText: "#F5EDE4",
  },
  "daily-edge": {
    base: "#4A231B",
    deep: "#4A231B",
    deepest: "#321510",
    soft: "#F5EBE8",
    band: "#EFE2DD",
    border: "rgba(74, 35, 27, 0.24)",
    btnText: "#F5EDE4",
  },
};

export function getCoffeeThemeVars(
  productId: string
): CSSProperties | undefined {
  const matchedKey = Object.keys(COFFEE_THEMES).find(
    (key) => productId === key || productId.startsWith(key)
  );
  if (!matchedKey) return undefined;

  const t = COFFEE_THEMES[matchedKey];
  const isLightPouch = matchedKey === "maca-power";

  return {
    "--forest": t.deep,
    "--forest-deep": t.deepest,
    "--forest-soft": t.soft,
    "--terracotta": t.deep,
    "--sand": t.band,
    "--sage": isLightPouch ? "#C4A387" : t.deep,
    "--border": t.border,
    "--pdp-btn-bg": t.base,
    "--pdp-btn-hover": t.deepest,
    "--pdp-btn-ink": t.btnText,
    "--coffee-band": t.band,
    "--coffee-accent": t.deep,
    "--coffee-accent-deep": t.deepest,
    "--coffee-soft": t.soft,
    "--coffee-ink": isLightPouch ? "#F5EDE4" : t.btnText,
  } as CSSProperties;
}
