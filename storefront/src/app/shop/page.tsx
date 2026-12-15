"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import "../ritulite-home.css";
import "./ritulite-shop.css";
import { SiteHeader } from "@/components/global/SiteHeader";
import { SiteFooter } from "@/components/global/SiteFooter";
import type { ProductItem } from "@/data/products";
import {
  fetchMedusaCatalog,
  type ShopCategoryTab,
} from "@/lib/medusa-products";
import { useCart } from "@/context/CartContext";

const FAQ_ITEMS = [
  {
    q: "How is Ritulite Mushroom Coffee different from regular coffee?",
    a: "Each blend pairs 100% Organic Arabica coffee with dual-extracted fruiting-body mushrooms (Lion's Mane, Cordyceps, Reishi, Chaga) and L-Theanine. You get smooth, sustained focus without the jitters, acidity, or afternoon crash.",
  },
  {
    q: "Why do your fruit superfoods taste clean instead of grassy or chalky?",
    a: "Instead of masking greens with artificial sweeteners or heavy stevia, we use real organic freeze-dried fruit—like Green Apple, Mango, Blood Orange, Raspberry, and Blueberry—so every scoop mixes crisp and refreshing in cold water.",
  },
  {
    q: "Do your superfood powders contain added sugar or stevia?",
    a: "Zero added sugar and zero stevia aftertaste. Sweetness and bright flavor come strictly from real freeze-dried organic fruit and botanicals.",
  },
  {
    q: "How much caffeine is in the mushroom coffees and superfoods?",
    a: "Our mushroom coffees contain roughly half the caffeine of a standard drip coffee (about 45–55mg per serving; Reishi Calm is half-caff). All Fruit Superfood powders are naturally caffeine-free except Energy Pulse, which has a gentle natural lift from organic matcha.",
  },
  {
    q: "Can I mix Mushroom Coffee in the morning and Superfoods later in the day?",
    a: "Yes—our lineup is designed as a modular AM-to-PM system. Many members start with Daily Edge Coffee in the morning, take Forest Guard or Cleanse Core midday, and wind down with Deep Rest Blueberry at night.",
  },
  {
    q: "How does Subscribe & Save 20% work?",
    a: "Subscribing saves 20% on every recurring order, unlocks a complimentary 25ml Walnut & Steel Scoop with your first subscription shipment, and ships on your schedule (every 2, 4, 6, or 8 weeks). You can swap flavors, skip, or cancel anytime.",
  },
  {
    q: "What is your shipping and return policy?",
    a: "We offer free US shipping on all orders $50+. Every first order is backed by our 30-Day Empty-Bag Guarantee—if you don't love how your daily ritual feels, reach out within 30 days for a full refund.",
  },
  {
    q: "Are your mushrooms made from fruiting bodies or mycelium on grain?",
    a: "100% fruiting-body mushroom extracts—never grain-grown mycelium fillers—standardized for active beta-glucans.",
  },
];

function ShopSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading products">
      <div className="shop-filter-bar">
        <div className="shop-tabs">
          <div className="shop-skel shop-skel-tab" />
          <div className="shop-skel shop-skel-tab" />
          <div className="shop-skel shop-skel-tab" />
        </div>
        <div className="shop-skel shop-skel-count" />
      </div>

      <div className="shop-grid">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => (
          <div key={idx} className="shop-skel-card">
            <div className="shop-skel shop-skel-art" />
            <div className="shop-skel-body">
              <div className="shop-skel shop-skel-title" />
              <div className="shop-skel shop-skel-desc" />
              <div className="shop-skel-pills">
                <div className="shop-skel shop-skel-pill" />
                <div className="shop-skel shop-skel-pill" />
              </div>
              <div className="shop-skel shop-skel-btn" />
              <div className="shop-skel shop-skel-btn" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ShopContent() {
  const searchParams = useSearchParams();
  const { addItem, setIsCartOpen } = useCart();

  const initialCatParam = (searchParams.get("cat") || "all").toLowerCase();

  const [products, setProducts] = useState<ProductItem[]>([]);
  const [categories, setCategories] = useState<ShopCategoryTab[]>([
    { key: "all", label: "ALL" },
  ]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [catSelection, setCatSelection] = useState<{
    base: string;
    value: string;
  } | null>(null);
  const [selectedVariants, setSelectedVariants] = useState<
    Record<string, string>
  >({});
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    let cancelled = false;
    fetchMedusaCatalog()
      .then((res) => {
        if (!cancelled) {
          setProducts(res.products);
          setCategories(res.categories);
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const cat =
    catSelection && catSelection.base === initialCatParam
      ? catSelection.value
      : initialCatParam;
  const setCat = (next: string) =>
    setCatSelection({ base: initialCatParam, value: next });

  const filteredProducts =
    cat === "all"
      ? products
      : products.filter(
          (p) =>
            p.categoryHandles?.includes(cat) || p.cat === cat
        );

  const getVariant = (p: ProductItem) => selectedVariants[p.id] || p.variants[0];

  return (
    <>
      <SiteHeader />

      <main className="shop-main">
        <div className="shop-container">
          {/* 1. Collection Header */}
          <section className="shop-header">
            <div className="shop-eyebrow">SHOP ALL RITUALS</div>
            <h1 className="shop-h1">
              Daily rituals, <i>crafted lighter.</i>
            </h1>
            <p className="shop-subtitle">
              100% Organic Arabica mushroom coffee, real freeze-dried fruit
              superfoods, and precision ritual tools. Free US shipping on orders
              $50+ &mdash; or Subscribe &amp; Save 20% with a free 25ml walnut
              scoop.
            </p>
          </section>

          {isLoading ? (
            <ShopSkeleton />
          ) : (
            <div className="shop-fade-in">
              {/* 2. Dynamic Category Filter Bar from Medusa */}
              <div className="shop-filter-bar">
                <div
                  className="shop-tabs"
                  role="group"
                  aria-label="Filter rituals by category"
                >
                  {categories.map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      className="shop-tab"
                      aria-pressed={cat === tab.key}
                      onClick={() => setCat(tab.key)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                <div className="shop-count">
                  Showing {filteredProducts.length} of {products.length}{" "}
                  rituals
                </div>
              </div>

              {/* 3. 4-Column Product Grid */}
              {filteredProducts.length === 0 ? (
                <div
                  style={{
                    textAlign: "center",
                    padding: "56px 16px",
                    color: "var(--muted)",
                  }}
                >
                  No products found in this category yet.
                </div>
              ) : (
                <section className="shop-grid" aria-label="Product Catalog">
                  {filteredProducts.map((product) => {
                    const activeVariant = getVariant(product);
                    const explicitVariant = selectedVariants[product.id];
                    const activePrice =
                      product.variantPrices?.[activeVariant] ?? product.price;
                    const subPrice = (activePrice * 0.8).toFixed(2);
                    const isConsumable = product.cat !== "merch";
                    const thumbSrc =
                      (explicitVariant
                        ? product.variantThumbnails?.[explicitVariant]
                        : undefined) ||
                      product.thumbnail ||
                      "/images/placeholder-ingredient.svg";

                    return (
                      <article key={product.id} className="shop-card">
                        <Link
                          href={`/products/${product.id}`}
                          className="shop-card-art"
                        >
                          <img
                            src={thumbSrc}
                            alt={product.name}
                            className="shop-card-img"
                          />
                        </Link>

                        <div className="shop-card-body">
                          <div className="shop-card-title-row">
                            <h2 className="shop-card-title">
                              <Link href={`/products/${product.id}`}>
                                {product.name}
                              </Link>
                            </h2>
                            <span className="shop-card-price">
                              ${activePrice}
                            </span>
                          </div>

                          <p className="shop-card-desc">{product.desc}</p>

                          <div
                            className="shop-variant-row"
                            role="group"
                            aria-label={`${product.name} options`}
                          >
                            {product.variants.map((variant) => (
                              <button
                                key={variant}
                                type="button"
                                className="shop-variant-pill"
                                aria-pressed={activeVariant === variant}
                                onClick={() =>
                                  setSelectedVariants((prev) => ({
                                    ...prev,
                                    [product.id]: variant,
                                  }))
                                }
                              >
                                {variant.replace(/_/g, " ")}
                              </button>
                            ))}
                          </div>

                          <div className="shop-card-actions">
                            <button
                              type="button"
                              className="shop-atc-btn"
                              onClick={() =>
                                addItem({
                                  title: product.name,
                                  variantTitle: activeVariant.replace(/_/g, " "),
                                  price: activePrice,
                                  quantity: 1,
                                  variantId: product.variantIds?.[activeVariant],
                                  thumbnail:
                                    product.variantThumbnails?.[activeVariant] ||
                                    product.thumbnail,
                                })
                              }
                            >
                              <span className="shop-label-desktop">
                                ADD TO CART &middot; ${activePrice}
                              </span>
                              <span className="shop-label-mobile">
                                Add to Bag &middot; ${activePrice}
                              </span>
                            </button>

                            {isConsumable && (
                              <button
                                type="button"
                                className="shop-sub-btn"
                                onClick={() =>
                                  addItem({
                                    title: product.name,
                                    variantTitle: `${activeVariant.replace(/_/g, " ")} (Subscribe & Save 20%)`,
                                    price: Number(subPrice),
                                    quantity: 1,
                                    isSubscription: true,
                                    variantId:
                                      product.variantIds?.[activeVariant],
                                    thumbnail:
                                      product.variantThumbnails?.[
                                        activeVariant
                                      ] || product.thumbnail,
                                  })
                                }
                              >
                                <span className="shop-label-desktop">
                                  SUBSCRIBE &amp; SAVE 20% &middot; ${subPrice}
                                </span>
                                <span className="shop-label-mobile">
                                  Subscribe &middot; ${subPrice}
                                </span>
                              </button>
                            )}

                            <div className="shop-card-note">
                              {isConsumable
                                ? `$${subPrice} with Subscribe & Save · Free 25ml Scoop`
                                : "One-time purchase · Free US shipping $50+"}
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </section>
              )}
            </div>
          )}

          {/* 4. Subscribe & Save Section */}
          <section id="subscribe" className="shop-subscribe">
            <div className="shop-subscribe-head">
              <div className="shop-eyebrow">SUBSCRIBE AND SAVE</div>
              <h2 className="shop-h2">
                Never run out. <i>Fresh, on your schedule.</i>
              </h2>
              <p className="shop-subtitle">
                Save 20% on every recurring ritual, unlock a complimentary 25ml
                Walnut &amp; Steel Scoop on your first delivery, and get free US
                shipping on orders $50+.
              </p>
            </div>

            <div className="shop-subscribe-steps">
              <div className="shop-step-card">
                <div className="shop-step-num">1</div>
                <h3 className="shop-step-title">Pick any ritual</h3>
                <p className="shop-step-desc">
                  Choose your morning mushroom coffee, freeze-dried fruit
                  superfood, or combine both for an AM/PM routine.
                </p>
              </div>
              <div className="shop-step-card">
                <div className="shop-step-num">2</div>
                <h3 className="shop-step-title">Choose how often</h3>
                <p className="shop-step-desc">
                  Delivered every 2, 4, 6, or 8 weeks so your pantry stays
                  stocked without clutter.
                </p>
              </div>
              <div className="shop-step-card">
                <div className="shop-step-num">3</div>
                <h3 className="shop-step-title">Change it anytime</h3>
                <p className="shop-step-desc">
                  Swap flavors, skip a month, or cancel anytime with zero
                  lock-in—backed by our 30-Day Empty-Bag Guarantee.
                </p>
              </div>
            </div>

            <div className="shop-subscribe-cta-row">
              <Link href="/#quiz" className="btn btn-forest">
                Take 1-Min Ritual Quiz
              </Link>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setIsCartOpen(true)}
              >
                Review My Bag
              </button>
            </div>
          </section>

          {/* 5. FAQ Accordion Section */}
          <section id="faq" className="shop-faq">
            <div>
              <div className="shop-eyebrow">FAQ</div>
              <h2 className="shop-h2">Good questions.</h2>
              <p className="shop-subtitle">
                Everything you need to know about our fruiting-body mushrooms,
                freeze-dried fruit blends, and flexible subscriptions.
              </p>
            </div>

            <div className="shop-faq-list">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="shop-faq-item">
                    <button
                      type="button"
                      className="shop-faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                    >
                      <span>{item.q}</span>
                      <span className="shop-faq-icon" aria-hidden="true">
                        +
                      </span>
                    </button>
                    {isOpen && <p className="shop-faq-answer">{item.a}</p>}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={null}>
      <ShopContent />
    </Suspense>
  );
}
