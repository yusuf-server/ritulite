"use client";

import React, { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import "../../ritulite-home.css";
import "./ritulite-pdp.css";
import { SiteHeader } from "@/components/global/SiteHeader";
import { SiteFooter } from "@/components/global/SiteFooter";
import { ProductStorySections } from "@/components/pdp/ProductStorySections";
import { CoffeeStorySections } from "@/components/pdp/CoffeeStorySections";
import { getCoffeeStoryByProductId } from "@/data/coffee-story";
import { PRODUCTS, type ProductItem } from "@/data/products";
import { getPdpDetails, type PdpDetails } from "@/data/pdp-details";
import {
  getSuperfoodThemeVars,
  getCoffeeThemeVars,
} from "@/data/pdp-theme";
import { fetchMedusaProductByHandle } from "@/lib/medusa-products";
import { useCart } from "@/context/CartContext";

type GalleryView = "pouch" | "scoop" | "facts" | "ritual";

const GALLERY_THUMBS: { id: GalleryView; num: string; label: string }[] = [
  { id: "pouch", num: "01", label: "Front Pouch" },
  { id: "scoop", num: "02", label: "Texture & Scoop" },
  { id: "facts", num: "03", label: "Clean Label" },
  { id: "ritual", num: "04", label: "Daily Ritual" },
];

const CAT_INFO: Record<ProductItem["cat"], { label: string; href: string }> = {
  coffee: { label: "Mushroom Coffee", href: "/shop?cat=coffee" },
  superfood: { label: "Fruit Superfoods", href: "/shop?cat=superfood" },
  merch: { label: "Ritual Merch", href: "/shop?cat=merch" },
};

function StageVisual({
  product,
  details,
  view,
}: {
  product: ProductItem;
  details: PdpDetails;
  view: GalleryView;
}) {
  const accent = product.accent || "#3A5A40";

  if (view === "scoop") {
    return (
      <div className="pdp-stage-card">
        <div
          style={{
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--terracotta)",
            marginBottom: "8px",
          }}
        >
          Serving &amp; Texture
        </div>
        <h3
          className="serif"
          style={{ fontSize: "26px", fontWeight: 700, color: "var(--charcoal)", marginBottom: "8px" }}
        >
          Instant Cold &amp; Hot Solubility
        </h3>
        <p style={{ fontSize: "13px", color: "var(--muted)", lineHeight: 1.6 }}>
          Micro-milled for zero clumping. Pairs with our complimentary 25ml
          Walnut &amp; Steel Scoop on your first subscription box.
        </p>
      </div>
    );
  }

  if (view === "facts") {
    return (
      <div className="pdp-stage-card" style={{ textAlign: "left" }}>
        <div
          style={{
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--forest)",
            marginBottom: "10px",
          }}
        >
          Clean Label Highlights
        </div>
        {details.facts.slice(0, 4).map((f) => (
          <div key={f.label} className="pdp-fact-line">
            <span>{f.label}</span>
            <strong>{f.value}</strong>
          </div>
        ))}
      </div>
    );
  }

  if (view === "ritual") {
    return (
      <div className="pdp-stage-card">
        <div
          style={{
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--terracotta)",
            marginBottom: "8px",
          }}
        >
          How To Enjoy Daily
        </div>
        <h3
          className="serif"
          style={{ fontSize: "25px", fontWeight: 700, color: "var(--charcoal)", marginBottom: "8px" }}
        >
          15-Second Daily Ritual
        </h3>
        <p style={{ fontSize: "13px", color: "var(--muted)", lineHeight: 1.6 }}>
          {details.prep}
        </p>
      </div>
    );
  }

  return (
    <svg width="200" height="240" viewBox="0 0 114 138" fill="none" aria-label={product.name}>
      <rect
        x="12"
        y="8"
        width="90"
        height="122"
        rx="15"
        fill="#FFFFFF"
        fillOpacity="0.96"
        stroke={accent}
        strokeWidth="2.2"
      />
      <line
        x1="18"
        y1="22"
        x2="96"
        y2="22"
        stroke={accent}
        strokeOpacity="0.3"
        strokeDasharray="3 3"
      />
      <circle cx="57" cy="52" r="18" fill={accent} fillOpacity="0.14" />
      <text
        x="57"
        y="56"
        textAnchor="middle"
        fill={accent}
        fontFamily="Cormorant Garamond, serif"
        fontWeight="700"
        fontSize="14"
      >
        Ritulite
      </text>
      <text
        x="57"
        y="79"
        textAnchor="middle"
        fill="#1E2822"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="700"
        fontSize="7.2"
      >
        {product.name}
      </text>
      <rect x="34" y="92" width="46" height="4" rx="2" fill={accent} fillOpacity="0.35" />
      <rect x="40" y="108" width="34" height="10" rx="5" fill={accent} />
    </svg>
  );
}

function PdpSkeleton() {
  return (
    <div className="pdp-page" aria-busy="true" aria-label="Loading product">
      <div className="pdp-wrap">
        <div className="pdp-breadcrumb">
          <div className="pdp-skel pdp-skel-breadcrumb" />
        </div>

        <div className="pdp-grid">
          <div className="pdp-gallery">
            <div className="pdp-skel pdp-skel-stage" />
            <div className="pdp-thumbs-fade-wrap">
              <div className="pdp-thumbs-real">
                {[0, 1, 2, 3, 4, 5].map((n) => (
                  <div key={n} className="pdp-skel pdp-skel-thumb" />
                ))}
              </div>
            </div>
          </div>

          <div className="pdp-buybox">
            <div className="pdp-header-block">
              <div className="pdp-skel pdp-skel-rating" />
              <div className="pdp-skel pdp-skel-title" />
            </div>

            <div>
              <div className="pdp-skel-label-row">
                <div className="pdp-skel pdp-skel-label" />
                <div className="pdp-skel pdp-skel-label-sm" />
              </div>
              <div className="pdp-variant-grid">
                <div className="pdp-skel pdp-skel-variant" />
                <div className="pdp-skel pdp-skel-variant" />
              </div>
            </div>

            <div>
              <div className="pdp-skel-label-row">
                <div className="pdp-skel pdp-skel-label" />
                <div className="pdp-skel pdp-skel-label-sm" />
              </div>
              <div className="pdp-skel-plan-box">
                <div className="pdp-skel-plan-row">
                  <div className="pdp-skel" style={{ height: "42px", width: "62%" }} />
                  <div className="pdp-skel" style={{ height: "32px", width: "54px" }} />
                </div>
                <div className="pdp-skel-plan-row">
                  <div className="pdp-skel" style={{ height: "24px", width: "52%" }} />
                  <div className="pdp-skel" style={{ height: "24px", width: "48px" }} />
                </div>
              </div>
            </div>

            <div className="pdp-atc-row">
              <div className="pdp-skel pdp-skel-qty" />
              <div className="pdp-skel pdp-skel-atc" />
            </div>

            <div className="pdp-trust-grid">
              <div className="pdp-skel pdp-skel-trust" />
              <div className="pdp-skel pdp-skel-trust" />
              <div className="pdp-skel pdp-skel-trust" />
            </div>

            <div>
              <div className="pdp-skel pdp-skel-acc" />
              <div className="pdp-skel pdp-skel-acc" />
              <div className="pdp-skel pdp-skel-acc" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductDetailContent() {
  const params = useParams<{ id: string }>();
  const { addItem } = useCart();

  const routeId = params?.id || "forest-guard";
  const localProduct =
    PRODUCTS.find((p) => p.id === routeId) ||
    PRODUCTS.find((p) => p.id === "forest-guard") ||
    PRODUCTS[0];

  const [remoteData, setRemoteData] = useState<{
    routeId: string;
    product: ProductItem;
    details: PdpDetails;
  } | null>(null);
  const [loadedRouteId, setLoadedRouteId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchMedusaProductByHandle(routeId)
      .then((res) => {
        if (!cancelled && res) {
          setRemoteData({ routeId, ...res });
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoadedRouteId(routeId);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [routeId]);

  const isLoading = loadedRouteId !== routeId;

  const product =
    remoteData && remoteData.routeId === routeId
      ? remoteData.product
      : localProduct;
  const details =
    remoteData && remoteData.routeId === routeId
      ? remoteData.details
      : getPdpDetails(localProduct);
  const isConsumable = product.cat !== "merch";
  const themeVars =
    product.cat === "superfood"
      ? getSuperfoodThemeVars(product.id)
      : product.cat === "coffee"
        ? getCoffeeThemeVars(product.id)
        : undefined;

  const [selectedVariant, setSelectedVariant] = useState<string>(
    product.variants[0]
  );
  const [plan, setPlan] = useState<"sub" | "one">(
    isConsumable ? "sub" : "one"
  );
  const [qty, setQty] = useState<number>(1);
  const [view, setView] = useState<GalleryView>("pouch");
  const [activeImageIdx, setActiveImageIdx] = useState<number>(0);
  const [variantOverrideUrl, setVariantOverrideUrl] = useState<string | null>(null);
  const [isAutoPaused, setIsAutoPaused] = useState<boolean>(false);
  const [openAcc, setOpenAcc] = useState<number | null>(0);

  const trackRef = useRef<HTMLDivElement>(null);
  const thumbStripRef = useRef<HTMLDivElement>(null);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const productImages = product.images || (product.thumbnail ? [product.thumbnail] : []);
  const hasRealImages = productImages.length > 0;
  const safeImgIdx =
    activeImageIdx < productImages.length ? activeImageIdx : 0;

  const scrollToSlide = useCallback((idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({
      left: idx * el.clientWidth,
      behavior: "smooth",
    });
  }, []);

  const pauseAndScheduleResume = useCallback(() => {
    setIsAutoPaused(true);
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      setIsAutoPaused(false);
    }, 5000);
  }, []);

  const handleSelectImage = useCallback(
    (idx: number) => {
      pauseAndScheduleResume();
      setVariantOverrideUrl(null);
      setActiveImageIdx(idx);
      scrollToSlide(idx);
    },
    [pauseAndScheduleResume, scrollToSlide]
  );

  // Auto-slide when user is idle
  useEffect(() => {
    if (!hasRealImages || productImages.length <= 1 || isAutoPaused) return;
    const timer = setInterval(() => {
      setVariantOverrideUrl(null);
      setActiveImageIdx((prev) => {
        const next = (prev + 1) % productImages.length;
        scrollToSlide(next);
        return next;
      });
    }, 3500);
    return () => clearInterval(timer);
  }, [hasRealImages, productImages.length, isAutoPaused, scrollToSlide]);

  useEffect(() => {
    const strip = thumbStripRef.current;
    if (!strip) return;
    const activeBtn = strip.children[safeImgIdx] as HTMLElement | undefined;
    if (!activeBtn) return;
    const btnLeft = activeBtn.offsetLeft;
    const btnRight = btnLeft + activeBtn.offsetWidth;
    const viewLeft = strip.scrollLeft;
    const viewRight = viewLeft + strip.clientWidth;
    if (btnLeft < viewLeft || btnRight > viewRight) {
      strip.scrollTo({
        left: Math.max(
          0,
          btnLeft - (strip.clientWidth - activeBtn.offsetWidth) / 2
        ),
        behavior: "smooth",
      });
    }
  }, [safeImgIdx]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const handleTrackScroll = () => {
    const el = trackRef.current;
    if (!el || el.clientWidth === 0) return;
    const nextIdx = Math.round(el.scrollLeft / el.clientWidth);
    if (nextIdx !== safeImgIdx && nextIdx >= 0 && nextIdx < productImages.length) {
      setActiveImageIdx(nextIdx);
    }
  };

  const activeVariant = product.variants.includes(selectedVariant)
    ? selectedVariant
    : product.variants[0];

  const activeVariantPrice =
    product.variantPrices?.[activeVariant] ?? product.price;
  const subUnitPrice = Number((activeVariantPrice * 0.8).toFixed(2));
  const unitPrice =
    isConsumable && plan === "sub" ? subUnitPrice : activeVariantPrice;
  const totalPrice = (unitPrice * qty).toFixed(2);
  const catMeta = CAT_INFO[product.cat];

  const handleAddToBag = () => {
    const isSub = isConsumable && plan === "sub";
    addItem({
      title: product.name,
      variantTitle: isSub
        ? `${activeVariant.replace(/_/g, " ")} (Subscribe & Save 20%)`
        : activeVariant.replace(/_/g, " "),
      price: unitPrice,
      quantity: qty,
      isSubscription: isSub,
      variantId: product.variantIds?.[activeVariant],
      thumbnail:
        product.variantThumbnails?.[activeVariant] ||
        product.thumbnail ||
        productImages[0],
    });
  };

  if (isLoading) {
    return (
      <>
        <SiteHeader />
        <PdpSkeleton />
        <SiteFooter />
      </>
    );
  }

  return (
    <>
      <SiteHeader />

      <div style={themeVars}>
        <div className="pdp-page pdp-fade-in">
        <div className="pdp-wrap">
          {/* Breadcrumb Above Image (Adapted for Desktop & Mobile) */}
          <nav className="pdp-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="pdp-breadcrumb-sep" aria-hidden="true">
              /
            </span>
            <Link href="/shop">Shop All</Link>
            <span className="pdp-breadcrumb-sep" aria-hidden="true">
              /
            </span>
            <Link href={catMeta.href}>{catMeta.label}</Link>
            <span className="pdp-breadcrumb-sep" aria-hidden="true">
              /
            </span>
            <span className="pdp-breadcrumb-current">{product.name}</span>
          </nav>

          {/* Main 2-Column PDP Layout */}
          <main className="pdp-grid">
            {/* Left Sticky Visual Gallery + Thumbnails */}
            <div className="pdp-gallery">
              {hasRealImages ? (
                <>
                  <div
                    className="pdp-stage pdp-stage-full"
                    onMouseEnter={() => setIsAutoPaused(true)}
                    onMouseLeave={pauseAndScheduleResume}
                    onTouchStart={pauseAndScheduleResume}
                  >
                    <div
                      ref={trackRef}
                      className="pdp-carousel-track"
                      onScroll={handleTrackScroll}
                    >
                      {productImages.map((imgUrl, idx) => (
                        <div key={imgUrl} className="pdp-carousel-slide">
                          <img
                            src={idx === safeImgIdx && variantOverrideUrl ? variantOverrideUrl : imgUrl}
                            alt={`${product.name} view ${idx + 1}`}
                            className="pdp-stage-img"
                          />
                        </div>
                      ))}
                    </div>

                    {productImages.length > 1 && (
                      <>
                        <button
                          type="button"
                          className="pdp-slide-arrow pdp-slide-prev"
                          aria-label="Previous image"
                          onClick={() =>
                            handleSelectImage(
                              (safeImgIdx - 1 + productImages.length) %
                                productImages.length
                            )
                          }
                        >
                          &lsaquo;
                        </button>
                        <button
                          type="button"
                          className="pdp-slide-arrow pdp-slide-next"
                          aria-label="Next image"
                          onClick={() =>
                            handleSelectImage(
                              (safeImgIdx + 1) % productImages.length
                            )
                          }
                        >
                          &rsaquo;
                        </button>
                      </>
                    )}
                  </div>

                  <div className="pdp-thumbs-fade-wrap">
                    <div
                      ref={thumbStripRef}
                      className="pdp-thumbs-real"
                      role="group"
                      aria-label="Product images"
                    >
                      {productImages.map((imgUrl, idx) => (
                        <button
                          key={imgUrl}
                          type="button"
                          className="pdp-thumb-img-btn"
                          aria-pressed={safeImgIdx === idx}
                          onClick={() => handleSelectImage(idx)}
                        >
                          <img
                            src={imgUrl}
                            alt={`${product.name} thumbnail ${idx + 1}`}
                            className="pdp-thumb-img"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div
                    className="pdp-stage"
                    style={{
                      background:
                        product.bg ||
                        "linear-gradient(135deg, #E9EDE2 0%, #DAD7CD 100%)",
                    }}
                  >
                    <StageVisual product={product} details={details} view={view} />
                  </div>

                  <div className="pdp-thumbs" role="group" aria-label="Product views">
                    {GALLERY_THUMBS.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        className="pdp-thumb-btn"
                        aria-pressed={view === t.id}
                        onClick={() => setView(t.id)}
                      >
                        <span className="pdp-thumb-num">{t.num}</span>
                        <span className="pdp-thumb-label">{t.label}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Right Cleanly Structured Buy-Box */}
            <div className="pdp-buybox">
              {/* Header */}
              <div className="pdp-header-block">
                <div className="pdp-rating-row">
                  <span className="pdp-stars" aria-hidden="true">
                    &#9733;&#9733;&#9733;&#9733;&#9733;
                  </span>
                  <span>
                    <strong style={{ color: "var(--charcoal)" }}>4.9</strong>{" "}
                    (640+ Verified Reviews) &bull; In Stock
                  </span>
                </div>

                <h1 className="pdp-title">{product.name}</h1>
              </div>

              {/* Step 1: Variant Selection */}
              <div>
                <div className="pdp-step-head">
                  <span>{details.axisLabel}</span>
                  <span className="pdp-step-value">{activeVariant.replace(/_/g, " ")}</span>
                </div>

                <div className="pdp-variant-grid" role="group" aria-label="Select option">
                  {product.variants.map((v) => (
                    <button
                      key={v}
                      type="button"
                      className="pdp-variant-card"
                      aria-pressed={activeVariant === v}
                      onClick={() => {
                        setSelectedVariant(v);
                        const thumbUrl = product.variantThumbnails?.[v];
                        if (thumbUrl) {
                          let targetIdx = productImages.indexOf(thumbUrl);
                          if (targetIdx === -1) {
                            const baseName = thumbUrl
                              .split("/")
                              .pop()
                              ?.replace(/-[0-9A-Za-z]{24,}\.[a-z]+$/i, "");
                            if (baseName) {
                              targetIdx = productImages.findIndex((u) =>
                                u.includes(baseName)
                              );
                            }
                          }
                          if (targetIdx !== -1) {
                            handleSelectImage(targetIdx);
                          } else {
                            pauseAndScheduleResume();
                            setVariantOverrideUrl(thumbUrl);
                          }
                        }
                      }}
                    >
                      <div className="pdp-variant-top">
                        <span className="pdp-radio" aria-hidden="true">
                          <span className="pdp-radio-inner" />
                        </span>
                        <span className="pdp-variant-name">{v.replace(/_/g, " ")}</span>
                      </div>
                      <span className="pdp-variant-note">
                        {details.variantNotes[v] || "Signature Ritulite formula"}
                      </span>
                    </button>
                  ))}
                </div>
                <p className="pdp-variant-active-note">
                  {details.variantNotes[activeVariant] || "Signature Ritulite formula"}
                </p>
              </div>

              {/* Step 2: Frequency Selection (Consumables) */}
              {isConsumable && (
                <div>
                  <div className="pdp-step-head">
                    <span>2. Choose Frequency</span>
                    <span className="pdp-step-value" style={{ color: "var(--terracotta)" }}>
                      Most Popular: Save 20%
                    </span>
                  </div>

                  <div className="pdp-plan-card">
                    <div
                      role="button"
                      tabIndex={0}
                      className={`pdp-plan-row ${plan === "sub" ? "selected" : ""}`}
                      onClick={() => setPlan("sub")}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setPlan("sub");
                        }
                      }}
                    >
                      <div className="pdp-plan-left">
                        <span className="pdp-radio" style={{ marginTop: "3px" }} aria-hidden="true">
                          <span className="pdp-radio-inner" />
                        </span>
                        <div>
                          <div className="pdp-plan-title-row">
                            <span className="pdp-plan-title pdp-plan-title-desktop">
                              Subscribe &amp; Save 20%
                            </span>
                            <span className="pdp-plan-title pdp-plan-title-mobile">
                              Subscribe
                            </span>
                            <span className="pdp-save-pill">20% OFF</span>
                          </div>
                          <div className="pdp-plan-sub pdp-plan-desktop-only">
                            Every 30 days &bull; Skip or cancel anytime
                          </div>
                          <ul className="pdp-sub-perks pdp-plan-desktop-only">
                            <li>&#10003; Free 25ml Walnut Scoop ($18 value) on 1st box</li>
                            <li>&#10003; Priority access to seasonal fruit drops</li>
                          </ul>
                        </div>
                      </div>

                      <div className="pdp-plan-price-col">
                        <div className="pdp-plan-price">
                          ${subUnitPrice.toFixed(2)}
                        </div>
                        <div className="pdp-plan-strike">
                          ${activeVariantPrice.toFixed(2)}
                        </div>
                      </div>
                    </div>

                    <div
                      role="button"
                      tabIndex={0}
                      className={`pdp-plan-row ${plan === "one" ? "selected" : ""}`}
                      onClick={() => setPlan("one")}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setPlan("one");
                        }
                      }}
                    >
                      <div className="pdp-plan-left" style={{ alignItems: "center" }}>
                        <span className="pdp-radio" aria-hidden="true">
                          <span className="pdp-radio-inner" />
                        </span>
                        <div>
                          <div className="pdp-plan-title pdp-plan-title-desktop">
                            One-Time Purchase
                          </div>
                          <div className="pdp-plan-title pdp-plan-title-mobile">
                            One-Time
                          </div>
                          <div className="pdp-plan-sub pdp-plan-desktop-only">
                            Standard single pouch order
                          </div>
                        </div>
                      </div>

                      <div className="pdp-plan-price-col">
                        <div className="pdp-plan-price" style={{ color: "var(--charcoal)" }}>
                          ${activeVariantPrice.toFixed(2)}
                        </div>
                      </div>
                    </div>
                  </div>

                  {plan === "sub" && (
                    <div className="pdp-plan-mobile-hint">
                      &#10003; Every 30 days &bull; Free 25ml Scoop ($18) on 1st box &bull; Skip or cancel anytime
                    </div>
                  )}
                </div>
              )}

              {/* Quantity & Primary Add to Bag */}
              <div className="pdp-atc-row">
                <div className="pdp-qty-box">
                  <button
                    type="button"
                    className="pdp-qty-btn"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                  >
                    &minus;
                  </button>
                  <span className="pdp-qty-val">{qty}</span>
                  <button
                    type="button"
                    className="pdp-qty-btn"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  className="pdp-atc-btn"
                  onClick={handleAddToBag}
                >
                  {isConsumable && plan === "sub"
                    ? `Add Subscription · $${totalPrice}`
                    : `Add to Bag · $${totalPrice}`}
                </button>
              </div>

              {/* Trust Micro-Grid */}
              <div className="pdp-trust-grid">
                <div className="pdp-trust-item">Free US Shipping $50+</div>
                <div className="pdp-trust-item">30-Day Guarantee</div>
                <div className="pdp-trust-item">3rd-Party Lab Tested</div>
              </div>

              {/* Accordions */}
              <div className="pdp-accordions">
                <div className="pdp-acc-item">
                  <button
                    type="button"
                    className="pdp-acc-btn"
                    aria-expanded={openAcc === 0}
                    onClick={() => setOpenAcc(openAcc === 0 ? null : 0)}
                  >
                    <span>Full Active Ingredients &amp; Botanical Profile</span>
                    <span className="pdp-acc-icon">
                      {openAcc === 0 ? "−" : "+"}
                    </span>
                  </button>
                  {openAcc === 0 && (
                    <div className="pdp-acc-body">{details.ingredients}</div>
                  )}
                </div>

                <div className="pdp-acc-item">
                  <button
                    type="button"
                    className="pdp-acc-btn"
                    aria-expanded={openAcc === 1}
                    onClick={() => setOpenAcc(openAcc === 1 ? null : 1)}
                  >
                    <span>Supplement Facts &amp; Calories</span>
                    <span className="pdp-acc-icon">
                      {openAcc === 1 ? "−" : "+"}
                    </span>
                  </button>
                  {openAcc === 1 && (
                    <div className="pdp-acc-body">
                      <div className="pdp-facts-box">
                        <div className="pdp-facts-title">Supplement Facts</div>
                        {details.facts.map((f) => (
                          <div key={f.label} className="pdp-fact-line">
                            <span>{f.label}</span>
                            <strong>{f.value}</strong>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="pdp-acc-item">
                  <button
                    type="button"
                    className="pdp-acc-btn"
                    aria-expanded={openAcc === 2}
                    onClick={() => setOpenAcc(openAcc === 2 ? null : 2)}
                  >
                    <span>How to Prepare Your Daily Ritual</span>
                    <span className="pdp-acc-icon">
                      {openAcc === 2 ? "−" : "+"}
                    </span>
                  </button>
                  {openAcc === 2 && (
                    <div className="pdp-acc-body">{details.prep}</div>
                  )}
                </div>

                <div className="pdp-acc-item">
                  <button
                    type="button"
                    className="pdp-acc-btn"
                    aria-expanded={openAcc === 3}
                    onClick={() => setOpenAcc(openAcc === 3 ? null : 3)}
                  >
                    <span>FDA Compliance &amp; Storage</span>
                    <span className="pdp-acc-icon">
                      {openAcc === 3 ? "−" : "+"}
                    </span>
                  </button>
                  {openAcc === 3 && (
                    <div className="pdp-acc-body">
                      *These statements have not been evaluated by the Food and
                      Drug Administration. This product is not intended to
                      diagnose, treat, cure, or prevent any disease. Store in a
                      cool, dry place away from direct sunlight; keep pouch
                      tightly sealed and best used within 60 days of opening.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>

      {product.cat === "superfood" && (
        <ProductStorySections
          product={product}
          story={details.story}
          onAddPrimary={handleAddToBag}
          primaryPriceLabel={`$${unitPrice.toFixed(2)}`}
        />
      )}

      {product.cat === "coffee" && (
        <CoffeeStorySections
          story={details.coffeeStory || getCoffeeStoryByProductId(product.id)}
          pdpStory={details.story}
          productTitle={product.name}
          productThumbnail={product.thumbnail}
          accent={product.accent}
          primaryPriceLabel={`$${unitPrice.toFixed(2)}`}
        />
      )}
      </div>

      <SiteFooter />
    </>
  );
}

export default function ProductDetailPage() {
  return (
    <Suspense fallback={null}>
      <ProductDetailContent />
    </Suspense>
  );
}
