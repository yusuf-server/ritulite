import { sdk } from "@/lib/medusa";
import { DEFAULT_HOME_CONFIG, type HomeConfig } from "@/data/home-default";

function mergeHomeConfig(remote: Partial<HomeConfig> | null | undefined): HomeConfig {
  if (!remote || typeof remote !== "object") return DEFAULT_HOME_CONFIG;

  return {
    hero: {
      ...DEFAULT_HOME_CONFIG.hero,
      ...(remote.hero || {}),
      primary_cta: {
        ...DEFAULT_HOME_CONFIG.hero.primary_cta,
        ...(remote.hero?.primary_cta || {}),
      },
      secondary_cta: {
        ...DEFAULT_HOME_CONFIG.hero.secondary_cta,
        ...(remote.hero?.secondary_cta || {}),
      },
      benefits:
        Array.isArray(remote.hero?.benefits) && remote.hero.benefits.length > 0
          ? remote.hero.benefits
          : DEFAULT_HOME_CONFIG.hero.benefits,
      guarantees:
        Array.isArray(remote.hero?.guarantees) && remote.hero.guarantees.length > 0
          ? remote.hero.guarantees
          : DEFAULT_HOME_CONFIG.hero.guarantees,
    },
    marquee_items:
      Array.isArray(remote.marquee_items) && remote.marquee_items.length > 0
        ? remote.marquee_items
        : DEFAULT_HOME_CONFIG.marquee_items,
    taste_section: {
      ...DEFAULT_HOME_CONFIG.taste_section,
      ...(remote.taste_section || {}),
      fruit_track: {
        ...DEFAULT_HOME_CONFIG.taste_section.fruit_track,
        ...(remote.taste_section?.fruit_track || {}),
        fruits:
          Array.isArray(remote.taste_section?.fruit_track?.fruits) &&
          remote.taste_section.fruit_track.fruits.length > 0
            ? remote.taste_section.fruit_track.fruits
            : DEFAULT_HOME_CONFIG.taste_section.fruit_track.fruits,
      },
      pure_track: {
        ...DEFAULT_HOME_CONFIG.taste_section.pure_track,
        ...(remote.taste_section?.pure_track || {}),
      },
      roast_track: {
        ...DEFAULT_HOME_CONFIG.taste_section.roast_track,
        ...(remote.taste_section?.roast_track || {}),
      },
    },
    quiz_section: {
      ...DEFAULT_HOME_CONFIG.quiz_section,
      ...(remote.quiz_section || {}),
      bullets:
        Array.isArray(remote.quiz_section?.bullets) &&
        remote.quiz_section.bullets.length > 0
          ? remote.quiz_section.bullets
          : DEFAULT_HOME_CONFIG.quiz_section.bullets,
      questions:
        Array.isArray(remote.quiz_section?.questions) &&
        remote.quiz_section.questions.length > 0
          ? remote.quiz_section.questions
          : DEFAULT_HOME_CONFIG.quiz_section.questions,
      outcome: {
        ...DEFAULT_HOME_CONFIG.quiz_section.outcome,
        ...(remote.quiz_section?.outcome || {}),
      },
    },
    bundles_section: {
      ...DEFAULT_HOME_CONFIG.bundles_section,
      ...(remote.bundles_section || {}),
      cards:
        Array.isArray(remote.bundles_section?.cards) &&
        remote.bundles_section.cards.length > 0
          ? remote.bundles_section.cards
          : DEFAULT_HOME_CONFIG.bundles_section.cards,
    },
    ugc_section: {
      ...DEFAULT_HOME_CONFIG.ugc_section,
      ...(remote.ugc_section || {}),
      videos:
        Array.isArray(remote.ugc_section?.videos) &&
        remote.ugc_section.videos.length > 0
          ? remote.ugc_section.videos
          : DEFAULT_HOME_CONFIG.ugc_section.videos,
      reviews:
        Array.isArray(remote.ugc_section?.reviews) &&
        remote.ugc_section.reviews.length > 0
          ? remote.ugc_section.reviews
          : DEFAULT_HOME_CONFIG.ugc_section.reviews,
    },
    comparison_matrix: {
      ...DEFAULT_HOME_CONFIG.comparison_matrix,
      ...(remote.comparison_matrix || {}),
      headers:
        Array.isArray(remote.comparison_matrix?.headers) &&
        remote.comparison_matrix.headers.length > 0
          ? remote.comparison_matrix.headers
          : DEFAULT_HOME_CONFIG.comparison_matrix.headers,
      rows:
        Array.isArray(remote.comparison_matrix?.rows) &&
        remote.comparison_matrix.rows.length > 0
          ? remote.comparison_matrix.rows
          : DEFAULT_HOME_CONFIG.comparison_matrix.rows,
    },
    editorial_section: {
      ...DEFAULT_HOME_CONFIG.editorial_section,
      ...(remote.editorial_section || {}),
      bundles_card: {
        ...DEFAULT_HOME_CONFIG.editorial_section.bundles_card,
        ...(remote.editorial_section?.bundles_card || {}),
        items:
          Array.isArray(remote.editorial_section?.bundles_card?.items) &&
          remote.editorial_section.bundles_card.items.length > 0
            ? remote.editorial_section.bundles_card.items
            : DEFAULT_HOME_CONFIG.editorial_section.bundles_card.items,
      },
      journal_card: {
        ...DEFAULT_HOME_CONFIG.editorial_section.journal_card,
        ...(remote.editorial_section?.journal_card || {}),
        items:
          Array.isArray(remote.editorial_section?.journal_card?.items) &&
          remote.editorial_section.journal_card.items.length > 0
            ? remote.editorial_section.journal_card.items
            : DEFAULT_HOME_CONFIG.editorial_section.journal_card.items,
      },
    },
  };
}

export async function fetchMedusaHomepage(): Promise<HomeConfig> {
  try {
    const res = (await sdk.client.fetch("/store/homepage", {
      method: "GET",
      cache: "no-store",
    })) as
      | { homepage?: Partial<HomeConfig>; data?: Partial<HomeConfig> }
      | Partial<HomeConfig>;

    const payload =
      res && typeof res === "object" && "homepage" in res
        ? res.homepage
        : res && typeof res === "object" && "data" in res
          ? res.data
          : (res as Partial<HomeConfig>);

    return mergeHomeConfig(payload);
  } catch {
    return DEFAULT_HOME_CONFIG;
  }
}
