import { sdk } from "@/lib/medusa";
import { PRODUCTS, type ProductItem } from "@/data/products";
import {
  getPdpDetails,
  type PdpDetails,
  type PdpStoryData,
} from "@/data/pdp-details";
import { mergeCoffeeStory, type CoffeeStoryData } from "@/data/coffee-story";

interface MedusaCategoryLike {
  handle?: string;
  name?: string;
}

interface MedusaTagLike {
  value?: string;
}

interface MedusaImageLike {
  url?: string;
}

interface MedusaPriceLike {
  currency_code?: string;
  amount?: number;
}

interface MedusaVariantLike {
  id?: string;
  title?: string;
  thumbnail?: string | null;
  metadata?: Record<string, unknown> | null;
  calculated_price?: {
    calculated_amount?: number;
  } | null;
  prices?: MedusaPriceLike[];
}

export interface MedusaProductLike {
  id: string;
  handle?: string;
  title?: string;
  subtitle?: string | null;
  description?: string | null;
  thumbnail?: string | null;
  images?: MedusaImageLike[];
  categories?: MedusaCategoryLike[];
  tags?: MedusaTagLike[];
  variants?: MedusaVariantLike[];
  metadata?: Record<string, unknown> | null;
}

let cachedRegionId: string | null | undefined;

async function getDefaultRegionId(): Promise<string | undefined> {
  if (cachedRegionId !== undefined) return cachedRegionId || undefined;
  try {
    const { regions } = (await sdk.store.region.list()) as {
      regions?: { id: string; currency_code?: string }[];
    };
    if (regions && regions.length > 0) {
      const preferred =
        regions.find((r) => r.currency_code === "usd") || regions[0];
      cachedRegionId = preferred.id;
      return preferred.id;
    }
    cachedRegionId = null;
  } catch {
    cachedRegionId = null;
  }
  return undefined;
}

function parseJsonOrValue<T>(val: unknown): T | undefined {
  if (val === undefined || val === null) return undefined;
  if (typeof val === "string") {
    try {
      return JSON.parse(val) as T;
    } catch {
      return undefined;
    }
  }
  return val as T;
}

function inferCategory(
  mp: MedusaProductLike,
  fallback?: ProductItem
): ProductItem["cat"] {
  const metaCat = String(mp.metadata?.category || "").toLowerCase();
  if (metaCat === "coffee" || metaCat === "superfood" || metaCat === "merch") {
    return metaCat;
  }

  const cats = mp.categories || [];
  for (const c of cats) {
    const token = `${c.handle || ""} ${c.name || ""}`.toLowerCase();
    if (token.includes("superfood")) return "superfood";
    if (token.includes("coffee")) return "coffee";
    if (
      token.includes("merch") ||
      token.includes("gear") ||
      token.includes("apparel")
    ) {
      return "merch";
    }
  }

  const tags = mp.tags || [];
  for (const t of tags) {
    const token = String(t.value || "").toLowerCase();
    if (token.includes("superfood")) return "superfood";
    if (token.includes("coffee")) return "coffee";
    if (token.includes("merch")) return "merch";
  }

  return fallback?.cat || "superfood";
}

export function mapMedusaProductToItem(mp: MedusaProductLike): ProductItem {
  const handle = mp.handle || mp.id;
  const localMatch =
    PRODUCTS.find((p) => p.id === handle || p.id === mp.id) ||
    PRODUCTS.find((p) => handle.startsWith(p.id));

  const variants: string[] = [];
  const variantIds: Record<string, string> = {};
  const variantThumbnails: Record<string, string> = {};
  const variantPrices: Record<string, number> = {};
  let firstPrice: number | undefined;

  for (const v of mp.variants || []) {
    const title = v.title || "Standard";
    variants.push(title);
    if (v.id) variantIds[title] = v.id;
    const vThumb =
      (typeof v.metadata?.thumbnail === "string" && v.metadata.thumbnail) ||
      v.thumbnail ||
      undefined;
    if (vThumb) variantThumbnails[title] = vThumb;
    const usdPrice = v.prices?.find(
      (p) => p.currency_code?.toLowerCase() === "usd"
    )?.amount;
    const rawAmount =
      typeof v.calculated_price?.calculated_amount === "number"
        ? v.calculated_price.calculated_amount
        : typeof usdPrice === "number"
          ? usdPrice
          : v.prices?.[0]?.amount;

    if (typeof rawAmount === "number") {
      variantPrices[title] = rawAmount;
      if (firstPrice === undefined) {
        firstPrice = rawAmount;
      }
    }
  }

  const images = (mp.images || [])
    .map((img) => img.url)
    .filter((u): u is string => Boolean(u));

  const thumbnail = mp.thumbnail || images[0] || undefined;

  const categoryHandles = new Set<string>();
  for (const c of mp.categories || []) {
    const key = (c.handle || c.name || "").trim().toLowerCase();
    if (key) categoryHandles.add(key);
  }
  for (const t of mp.tags || []) {
    const key = (t.value || "").trim().toLowerCase();
    if (key) categoryHandles.add(key);
  }

  return {
    id: handle,
    cat: inferCategory(mp, localMatch),
    name: mp.title || localMatch?.name || "Ritulite Ritual",
    badge:
      (typeof mp.metadata?.badge === "string" && mp.metadata.badge) ||
      localMatch?.badge ||
      "Daily Ritual",
    desc: mp.description || localMatch?.desc || "",
    variants:
      variants.length > 0
        ? variants
        : localMatch?.variants || ["Original"],
    variantIds: Object.keys(variantIds).length > 0 ? variantIds : undefined,
    variantThumbnails:
      Object.keys(variantThumbnails).length > 0 ? variantThumbnails : undefined,
    variantPrices:
      Object.keys(variantPrices).length > 0 ? variantPrices : undefined,
    price: firstPrice ?? localMatch?.price ?? 42,
    accent:
      (typeof mp.metadata?.accent === "string" && mp.metadata.accent) ||
      localMatch?.accent,
    bg:
      (typeof mp.metadata?.bg === "string" && mp.metadata.bg) ||
      localMatch?.bg,
    thumbnail,
    images: images.length > 0 ? images : undefined,
    categoryHandles:
      categoryHandles.size > 0 ? Array.from(categoryHandles) : undefined,
  };
}

export function mergeMedusaPdpDetails(
  product: ProductItem,
  metadata?: Record<string, unknown> | null
): PdpDetails {
  const base = getPdpDetails(product);
  if (!metadata) return base;

  const pdpStoryOverride =
    parseJsonOrValue<Partial<PdpStoryData>>(metadata.pdp_story) || {};

  const ingredientsOverride =
    parseJsonOrValue<PdpStoryData["ingredients"]>(metadata.ingredients) ||
    pdpStoryOverride.ingredients;
  const marqueeOverride =
    parseJsonOrValue<string[]>(metadata.marquee_items) ||
    pdpStoryOverride.marqueeItems;
  const certOverride =
    parseJsonOrValue<PdpStoryData["certifications"]>(metadata.certifications) ||
    pdpStoryOverride.certifications;
  const testimonialsOverride =
    parseJsonOrValue<PdpStoryData["testimonials"]>(metadata.testimonials) ||
    pdpStoryOverride.testimonials;
  const timelineOverride =
    parseJsonOrValue<PdpStoryData["timelineCards"]>(metadata.timeline_cards) ||
    pdpStoryOverride.timelineCards;
  const compareRowsOverride =
    parseJsonOrValue<PdpStoryData["compareRows"]>(metadata.compare_rows) ||
    pdpStoryOverride.compareRows;
  const stepsOverride =
    parseJsonOrValue<PdpStoryData["steps"]>(metadata.steps) ||
    pdpStoryOverride.steps;
  const statsOverride =
    parseJsonOrValue<PdpStoryData["stats"]>(metadata.stats) ||
    pdpStoryOverride.stats;
  const faqsOverride =
    parseJsonOrValue<PdpStoryData["faqs"]>(metadata.faqs) ||
    pdpStoryOverride.faqs;
  const factsOverride =
    parseJsonOrValue<PdpDetails["facts"]>(metadata.facts);

  const compareRituliteImageOverride =
    (typeof metadata.compare_ritulite_image === "string" &&
      metadata.compare_ritulite_image) ||
    "";
  const compareOtherImageOverride =
    (typeof metadata.compare_other_image === "string" &&
      metadata.compare_other_image) ||
    "";

  const mergedStory: PdpStoryData = {
    ...base.story,
    ...pdpStoryOverride,
    ...(marqueeOverride ? { marqueeItems: marqueeOverride } : {}),
    ...(ingredientsOverride ? { ingredients: ingredientsOverride } : {}),
    ...(certOverride ? { certifications: certOverride } : {}),
    ...(testimonialsOverride ? { testimonials: testimonialsOverride } : {}),
    ...(timelineOverride ? { timelineCards: timelineOverride } : {}),
    ...(compareRowsOverride ? { compareRows: compareRowsOverride } : {}),
    ...(compareRituliteImageOverride
      ? { compareRituliteImage: compareRituliteImageOverride }
      : {}),
    ...(compareOtherImageOverride
      ? { compareOtherImage: compareOtherImageOverride }
      : {}),
    ...(stepsOverride ? { steps: stepsOverride } : {}),
    ...(statsOverride ? { stats: statsOverride } : {}),
    ...(faqsOverride ? { faqs: faqsOverride } : {}),
  };

  const coffeeStoryOverride = parseJsonOrValue<Partial<CoffeeStoryData>>(
    metadata.coffee_story
  );
  const flatlayOverride =
    (typeof metadata.coffee_flatlay_image === "string" &&
      metadata.coffee_flatlay_image) ||
    (typeof metadata.flatlay_image === "string" && metadata.flatlay_image) ||
    "";
  const coffeeBeanOverride =
    (typeof metadata.coffee_bean_image === "string" &&
      metadata.coffee_bean_image) ||
    "";
  const whyImageOverride =
    (typeof metadata.coffee_why_image === "string" &&
      metadata.coffee_why_image) ||
    (typeof metadata.why_image === "string" && metadata.why_image) ||
    "";
  const compareLeftImageOverride =
    (typeof metadata.coffee_compare_left_image === "string" &&
      metadata.coffee_compare_left_image) ||
    "";
  const compareRightImageOverride =
    (typeof metadata.coffee_compare_right_image === "string" &&
      metadata.coffee_compare_right_image) ||
    "";

  const hasCoffeeStoryOverrides =
    Boolean(coffeeStoryOverride) ||
    Boolean(flatlayOverride) ||
    Boolean(coffeeBeanOverride) ||
    Boolean(whyImageOverride) ||
    Boolean(compareLeftImageOverride) ||
    Boolean(compareRightImageOverride);

  const mergedCoffeeStory = hasCoffeeStoryOverrides
    ? mergeCoffeeStory(
        {
          ...(coffeeStoryOverride || {}),
          ...(coffeeBeanOverride ? { bean_image: coffeeBeanOverride } : {}),
          ...(flatlayOverride
            ? {
                whats_inside: {
                  ...(coffeeStoryOverride?.whats_inside || {}),
                  flatlay_image: flatlayOverride,
                } as CoffeeStoryData["whats_inside"],
              }
            : {}),
          ...(whyImageOverride
            ? {
                why_works: {
                  ...(coffeeStoryOverride?.why_works || {}),
                  image: whyImageOverride,
                } as CoffeeStoryData["why_works"],
              }
            : {}),
          ...(compareLeftImageOverride || compareRightImageOverride
            ? {
                comparison: {
                  ...(coffeeStoryOverride?.comparison || {}),
                  ...(compareLeftImageOverride
                    ? { left_image: compareLeftImageOverride }
                    : {}),
                  ...(compareRightImageOverride
                    ? { right_image: compareRightImageOverride }
                    : {}),
                } as CoffeeStoryData["comparison"],
              }
            : {}),
        },
        product.id
      )
    : undefined;

  return {
    ...base,
    subtitle:
      (typeof metadata.subtitle === "string" && metadata.subtitle) ||
      base.subtitle,
    lead:
      (typeof metadata.lead === "string" && metadata.lead) || base.lead,
    stageBadge:
      (typeof metadata.stage_badge === "string" && metadata.stage_badge) ||
      base.stageBadge,
    kcalTag:
      (typeof metadata.kcal_tag === "string" && metadata.kcal_tag) ||
      base.kcalTag,
    prep:
      (typeof metadata.prep === "string" && metadata.prep) || base.prep,
    ingredients:
      (typeof metadata.ingredients_summary === "string" &&
        metadata.ingredients_summary) ||
      base.ingredients,
    facts: factsOverride || base.facts,
    story: mergedStory,
    ...(mergedCoffeeStory ? { coffeeStory: mergedCoffeeStory } : {}),
  };
}

export interface ShopCategoryTab {
  key: string;
  label: string;
}

export async function fetchMedusaCatalog(): Promise<{
  products: ProductItem[];
  categories: ShopCategoryTab[];
}> {
  try {
    const regionId = await getDefaultRegionId();
    const res = (await sdk.store.product.list({
      limit: 50,
      ...(regionId ? { region_id: regionId } : {}),
      fields: "*categories,*tags,*images,*variants.calculated_price,*variants.prices,+metadata,+variants.metadata",
    })) as { products?: MedusaProductLike[] };

    const rawProducts = (res?.products || []).filter((mp) => {
      const hiddenMeta =
        mp.metadata?.hide_in_shop === true ||
        mp.metadata?.hide_in_shop === "true";
      const hiddenTag = (mp.tags || []).some(
        (t) => (t.value || "").trim().toLowerCase() === "hide-in-shop"
      );
      return !hiddenMeta && !hiddenTag;
    });
    const products = rawProducts.map(mapMedusaProductToItem);

    const catMap = new Map<string, string>();
    for (const mp of rawProducts) {
      for (const c of mp.categories || []) {
        const key = (c.handle || c.name || "").trim().toLowerCase();
        const label = (c.name || c.handle || "").trim().toUpperCase();
        if (key && label && !catMap.has(key)) {
          catMap.set(key, label);
        }
      }
      for (const t of mp.tags || []) {
        const key = (t.value || "").trim().toLowerCase();
        const label = (t.value || "").trim().toUpperCase();
        if (key && label && !catMap.has(key)) {
          catMap.set(key, label);
        }
      }
    }

    const categories: ShopCategoryTab[] = [
      { key: "all", label: "ALL" },
      ...Array.from(catMap.entries()).map(([key, label]) => ({ key, label })),
    ];

    return { products, categories };
  } catch {
    return { products: [], categories: [{ key: "all", label: "ALL" }] };
  }
}

export async function fetchMedusaProducts(): Promise<ProductItem[] | null> {
  try {
    const regionId = await getDefaultRegionId();
    const res = (await sdk.store.product.list({
      limit: 50,
      ...(regionId ? { region_id: regionId } : {}),
      fields: "*categories,*tags,*images,*variants.calculated_price,*variants.prices,+metadata,+variants.metadata",
    })) as { products?: MedusaProductLike[] };

    if (!res?.products || res.products.length === 0) return null;
    return res.products.map(mapMedusaProductToItem);
  } catch {
    return null;
  }
}

export async function fetchMedusaProductByHandle(
  handleOrId: string
): Promise<{
  product: ProductItem;
  details: PdpDetails;
} | null> {
  try {
    const regionId = await getDefaultRegionId();
    const res = (await sdk.store.product.list({
      handle: handleOrId,
      limit: 1,
      ...(regionId ? { region_id: regionId } : {}),
      fields: "*categories,*tags,*images,*variants.calculated_price,*variants.prices,+metadata,+variants.metadata",
    })) as { products?: MedusaProductLike[] };

    let mp = res?.products?.[0];
    if (!mp) {
      const byId = (await sdk.store.product.retrieve(handleOrId, {
        ...(regionId ? { region_id: regionId } : {}),
        fields: "*categories,*tags,*images,*variants.calculated_price,*variants.prices,+metadata,+variants.metadata",
      })) as { product?: MedusaProductLike };
      mp = byId?.product;
    }

    if (!mp) return null;
    const product = mapMedusaProductToItem(mp);
    const details = mergeMedusaPdpDetails(product, mp.metadata);
    return { product, details };
  } catch {
    return null;
  }
}
