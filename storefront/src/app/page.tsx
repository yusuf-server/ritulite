"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import "./ritulite-home.css";
import { useCart } from "@/context/CartContext";
import { SiteHeader } from "@/components/global/SiteHeader";
import { SiteFooter } from "@/components/global/SiteFooter";
import { DEFAULT_HOME_CONFIG, type HomeConfig } from "@/data/home-default";
import { fetchMedusaHomepage } from "@/lib/medusa-home";
import { PRODUCTS, type ProductItem } from "@/data/products";
import { fetchMedusaCatalog } from "@/lib/medusa-products";
import {
  RITULITE_QUIZ_QUESTIONS,
  matchQuizProduct,
  type QuizAnswers,
} from "@/data/quiz-engine";

function BenefitIcon({ icon }: { icon: string }) {
  switch (icon) {
    case "energy":
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    case "gut":
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      );
    case "calm":
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      );
    case "focus":
    default:
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
  }
}

export default function HomePage() {
  const { addItem, applyPromo } = useCart();
  const [home, setHome] = useState<HomeConfig>(DEFAULT_HOME_CONFIG);
  const [catalogProducts, setCatalogProducts] = useState<ProductItem[]>(PRODUCTS);
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<QuizAnswers>({ q4: [], q8: [] });
  const [quizDone, setQuizDone] = useState(false);
  const [quizSelectedVariant, setQuizSelectedVariant] = useState<string | null>(
    null
  );
  const [playingId, setPlayingId] = useState<string | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  useEffect(() => {
    let active = true;
    fetchMedusaHomepage().then((data) => {
      if (active) setHome(data);
    });
    fetchMedusaCatalog().then(({ products }) => {
      if (active && products.length > 0) {
        setCatalogProducts(products);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const toggleUgcVideo = (id: string) => {
    Object.entries(videoRefs.current).forEach(([vid, el]) => {
      if (el && vid !== id) {
        el.pause();
      }
    });

    const target = videoRefs.current[id];
    if (playingId === id) {
      target?.pause();
      setPlayingId(null);
      return;
    }

    if (target) {
      const src = target.getAttribute("data-src");
      if (src && !target.src) {
        target.src = src;
      }
      if (target.src) {
        target.play().catch(() => {});
      }
    }
    setPlayingId(id);
  };

  const quizQuestions = RITULITE_QUIZ_QUESTIONS;
  const currentQuestion = quizQuestions[quizStep] || quizQuestions[0];

  const advanceQuizStep = () => {
    if (quizStep < quizQuestions.length - 1) {
      setQuizStep((s) => s + 1);
    } else {
      setQuizDone(true);
      applyPromo(home.quiz_section.outcome.promo_code || "QUIZ15");
    }
  };

  const handleSelectQuizOption = (optionId: string) => {
    const qId = currentQuestion.id;

    if (currentQuestion.type === "single") {
      setQuizAnswers((prev) => ({ ...prev, [qId]: optionId }));
      advanceQuizStep();
      return;
    }

    const maxSel = currentQuestion.maxSelections || 2;
    setQuizAnswers((prev) => {
      const currentArr = prev[qId] as string[];
      if (currentArr.includes(optionId)) {
        return { ...prev, [qId]: currentArr.filter((id) => id !== optionId) };
      }
      if (currentArr.length >= maxSel) {
        return { ...prev, [qId]: [...currentArr.slice(1), optionId] };
      }
      return { ...prev, [qId]: [...currentArr, optionId] };
    });
  };

  const matchedRule = matchQuizProduct(quizAnswers);
  const matchedCatalogProduct =
    catalogProducts.find(
      (p) =>
        p.id === matchedRule.productKey ||
        p.id.startsWith(matchedRule.productKey)
    ) ||
    PRODUCTS.find(
      (p) =>
        p.id === matchedRule.productKey ||
        p.id.startsWith(matchedRule.productKey)
    ) ||
    PRODUCTS[0];
  const matchedDefaultVariant =
    (quizAnswers.q3 === "A"
      ? matchedCatalogProduct.variants.find(
          (v) => v.toLowerCase() !== "original"
        )
      : quizAnswers.q3 === "B"
        ? matchedCatalogProduct.variants.find(
            (v) => v.toLowerCase() === "original"
          )
        : undefined) ||
    matchedCatalogProduct.variants[0] ||
    "Standard";

  const matchedVariant =
    quizSelectedVariant &&
    matchedCatalogProduct.variants.includes(quizSelectedVariant)
      ? quizSelectedVariant
      : matchedDefaultVariant;
  const matchedPrice =
    matchedCatalogProduct.variantPrices?.[matchedVariant] ??
    matchedCatalogProduct.price;
  const matchedVariantId =
    matchedCatalogProduct.variantIds?.[matchedVariant];
  const matchedThumb =
    matchedCatalogProduct.variantThumbnails?.[matchedVariant] ||
    matchedCatalogProduct.thumbnail;

  const heroImageCss = home.hero.hero_image
    ? `url("${home.hero.hero_image}")`
    : undefined;

  return (
    <>
      <SiteHeader />

      {/* 2. Full-Bleed Editorial Hero Banner */}
      <section
        className="hero-banner"
        style={
          heroImageCss
            ? ({ "--hero-bg-image": heroImageCss } as React.CSSProperties)
            : undefined
        }
      >
        <div className="hero-banner-inner">
          <div className="hero-banner-content reveal in-view">
            <div className="hero-rating-row">
              <span className="hero-stars" aria-hidden="true">
                &#9733;&#9733;&#9733;&#9733;&#9733;
              </span>
              <span>{home.hero.rating_text}</span>
            </div>

            <h1 className="hero-title">
              {home.hero.title} <i>{home.hero.title_italic}</i>
            </h1>

            <p className="hero-sub">{home.hero.subtitle}</p>

            <div className="hero-benefits">
              {home.hero.benefits.map((b, idx) => (
                <div key={`${b.label}-${idx}`} className="hero-benefit-item">
                  <span className="hero-benefit-icon" aria-hidden="true">
                    <BenefitIcon icon={b.icon} />
                  </span>
                  <span>{b.label}</span>
                </div>
              ))}
            </div>

            <div className="hero-perk-line">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#DAD7CD" strokeWidth="1.8" aria-hidden="true">
                <polyline points="20 12 20 22 4 22 4 12" />
                <rect x="2" y="7" width="20" height="5" />
                <line x1="12" y1="22" x2="12" y2="7" />
                <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
                <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
              </svg>
              <div>
                <strong>{home.hero.perk_title}</strong>
                <span>{home.hero.perk_subtitle}</span>
              </div>
            </div>

            <div className="hero-actions">
              <Link href={home.hero.primary_cta.href || "/shop"} className="btn btn-terra">
                {home.hero.primary_cta.label}
              </Link>
              <a href={home.hero.secondary_cta.href || "#quiz"} className="btn btn-hero-outline">
                {home.hero.secondary_cta.label}
              </a>
            </div>

            <div className="hero-guarantee-row">
              {home.hero.guarantees.map((g, idx) => (
                <span key={`${g}-${idx}`}>&#10003; {g}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Marquee Trust Strip */}
      <div className="marquee-wrap" aria-hidden="true">
        <div className="marquee-track">
          {[...home.marquee_items, ...home.marquee_items].map((item, idx) => (
            <span key={`${item}-${idx}`}>{item}</span>
          ))}
        </div>
      </div>

      {/* 4. Solving the Superfood Taste Pain Point */}
      <section id="taste" className="section-wrap">
        <div className="section-intro reveal in-view">
          <div className="kicker">{home.taste_section.kicker}</div>
          <h2 className="section-title">{home.taste_section.title}</h2>
          <p style={{ color: "var(--muted)", fontSize: "16px" }}>
            {home.taste_section.subtitle}
          </p>
        </div>

        <div className="taste-architect reveal in-view">
          <div className="track-card track-fruit">
            <div>
              <span className="kicker" style={{ marginBottom: "10px" }}>
                {home.taste_section.fruit_track.kicker}
              </span>
              <h3
                className="serif"
                style={{ fontSize: "28px", marginBottom: "10px" }}
              >
                {home.taste_section.fruit_track.title}
              </h3>
              <p style={{ fontSize: "14px", color: "var(--muted)" }}>
                {home.taste_section.fruit_track.description}
              </p>
              <div className="fruit-orbit">
                {home.taste_section.fruit_track.fruits.map((f) => (
                  <span key={f} className="fruit-badge">
                    {f}
                  </span>
                ))}
              </div>
            </div>
            <Link
              href="/shop?cat=superfood"
              className="btn btn-terra btn-sm"
              style={{ width: "fit-content" }}
            >
              {home.taste_section.fruit_track.cta_label}
            </Link>
          </div>

          <div className="track-card track-pure">
            <div>
              <span
                className="kicker"
                style={{
                  background: "var(--forest-soft)",
                  color: "var(--forest)",
                  marginBottom: "10px",
                }}
              >
                {home.taste_section.pure_track.kicker}
              </span>
              <h3
                className="serif"
                style={{ fontSize: "28px", marginBottom: "10px" }}
              >
                {home.taste_section.pure_track.title}
              </h3>
              <p
                style={{
                  fontSize: "14px",
                  color: "var(--muted)",
                  marginBottom: "22px",
                }}
              >
                {home.taste_section.pure_track.description}
              </p>
            </div>
            <Link
              href="/shop?cat=superfood"
              className="btn btn-forest btn-sm"
              style={{ width: "fit-content" }}
            >
              {home.taste_section.pure_track.cta_label}
            </Link>
          </div>

          <div className="track-roast">
            <div>
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "1.2px",
                  color: "var(--teal)",
                }}
              >
                {home.taste_section.roast_track.kicker}
              </span>
              <h3
                className="serif"
                style={{ fontSize: "24px", marginTop: "2px" }}
              >
                {home.taste_section.roast_track.title}
              </h3>
              <p
                style={{
                  fontSize: "13.5px",
                  color: "var(--muted)",
                  marginTop: "4px",
                }}
              >
                {home.taste_section.roast_track.description}
              </p>
            </div>
            <Link href="/shop?cat=coffee" className="btn btn-ghost btn-sm">
              {home.taste_section.roast_track.cta_label}
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Full-Bleed Dark Interactive Quiz Studio */}
      <section id="quiz" className="quiz-studio">
        <div className="quiz-inner reveal in-view">
          <div>
            <div
              className="kicker"
              style={{
                background: "rgba(255,255,255,0.1)",
                color: "#A3B18A",
              }}
            >
              {home.quiz_section.kicker}
            </div>
            <h2 className="section-title" style={{ color: "#fff" }}>
              {home.quiz_section.title}
            </h2>
            <p
              style={{
                color: "#CFC9BD",
                fontSize: "15.5px",
                marginBottom: "22px",
              }}
            >
              {home.quiz_section.description}
            </p>
            <div
              style={{
                display: "grid",
                gap: "10px",
                fontSize: "13px",
                color: "#DCD6CA",
              }}
            >
              {home.quiz_section.bullets.map((bullet, idx) => (
                <div key={idx}>&#10003; {bullet}</div>
              ))}
            </div>
          </div>

          <div className="quiz-card-dark">
            {!quizDone && currentQuestion ? (
              <div>
                <div className="step-dots">
                  {quizQuestions.map((qItem, i) => (
                    <span
                      key={qItem.id}
                      className={`step-dot ${i <= quizStep ? "done" : ""}`}
                    />
                  ))}
                </div>
                <div
                  style={{
                    fontSize: "11.5px",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    color: "#A3B18A",
                    marginBottom: "8px",
                  }}
                >
                  Step {quizStep + 1} of {quizQuestions.length} &bull;{" "}
                  {currentQuestion.type === "ranking"
                    ? "Rank Top 2"
                    : currentQuestion.type === "multiple"
                      ? "Select Up to 2"
                      : "Single Choice"}
                </div>
                <h3
                  className="serif"
                  style={{
                    fontSize: "24px",
                    fontWeight: 600,
                    marginBottom: "16px",
                    lineHeight: 1.25,
                  }}
                >
                  {currentQuestion.question}
                </h3>
                <div>
                  {currentQuestion.options.map((opt) => {
                    const qId = currentQuestion.id;
                    const arrVal =
                      currentQuestion.type === "single"
                        ? []
                        : (quizAnswers[qId] as string[]);
                    const isSelected =
                      currentQuestion.type === "single"
                        ? quizAnswers[qId] === opt.id
                        : arrVal.includes(opt.id);
                    const rankIndex =
                      currentQuestion.type === "ranking"
                        ? arrVal.indexOf(opt.id)
                        : -1;

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        className={`quiz-opt-dark ${isSelected ? "selected" : ""}`}
                        onClick={() => handleSelectQuizOption(opt.id)}
                      >
                        <span>{opt.label}</span>
                        {currentQuestion.type === "ranking" && rankIndex >= 0 ? (
                          <span className="quiz-rank-badge">#{rankIndex + 1}</span>
                        ) : currentQuestion.type === "multiple" && isSelected ? (
                          <span className="quiz-rank-badge">&#10003;</span>
                        ) : (
                          <span>&rarr;</span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {(quizStep > 0 || currentQuestion.type !== "single") && (
                  <div className="quiz-nav-row">
                    {quizStep > 0 && (
                      <button
                        type="button"
                        className="quiz-back-btn"
                        onClick={() => setQuizStep((s) => Math.max(0, s - 1))}
                      >
                        &larr; Back
                      </button>
                    )}
                    {currentQuestion.type !== "single" && (
                      <button
                        type="button"
                        className="quiz-next-btn"
                        disabled={(quizAnswers[currentQuestion.id] as string[]).length === 0}
                        onClick={advanceQuizStep}
                      >
                        {quizStep === quizQuestions.length - 1
                          ? "See My Ritual →"
                          : "Continue →"}
                      </button>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="quiz-outcome" style={{ display: "block" }}>
                <div
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "1.2px",
                    color: "var(--terracotta)",
                  }}
                >
                  {home.quiz_section.outcome.eyebrow}
                </div>
                <h3
                  className="serif"
                  style={{ fontSize: "26px", margin: "4px 0 6px" }}
                >
                  {matchedRule.name}
                </h3>
                <p
                  style={{
                    fontSize: "13.5px",
                    color: "var(--muted)",
                    marginBottom: "8px",
                  }}
                >
                  {matchedRule.tagline}
                </p>

                <div className="quiz-result-product">
                  {matchedThumb && (
                    <img
                      src={matchedThumb}
                      alt={matchedCatalogProduct.name}
                      className="quiz-result-thumb"
                    />
                  )}
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: "14px",
                        fontWeight: 700,
                        color: "var(--charcoal)",
                      }}
                    >
                      {matchedCatalogProduct.name}
                    </div>
                    <div style={{ fontSize: "12px", color: "var(--muted)" }}>
                      {matchedVariant} &bull; ${matchedPrice}
                    </div>
                  </div>
                </div>

                {matchedCatalogProduct.variants.length > 0 && (
                  <div className="quiz-variant-picker">
                    <span className="quiz-variant-label">
                      {matchedCatalogProduct.cat === "coffee"
                        ? "Select Roast:"
                        : matchedCatalogProduct.cat === "superfood"
                          ? "Select Flavour:"
                          : "Select Option:"}
                    </span>
                    <div className="quiz-variant-pills">
                      {matchedCatalogProduct.variants.map((v) => (
                        <button
                          key={v}
                          type="button"
                          className={`quiz-variant-pill ${
                            matchedVariant === v ? "active" : ""
                          }`}
                          onClick={() => setQuizSelectedVariant(v)}
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div
                  style={{
                    display: "inline-block",
                    padding: "7px 14px",
                    borderRadius: "10px",
                    background: "var(--forest)",
                    color: "#fff",
                    fontSize: "12.5px",
                    fontWeight: 700,
                  }}
                >
                  {home.quiz_section.outcome.promo_label}
                </div>
                <div
                  style={{
                    marginTop: "16px",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "10px",
                  }}
                >
                  <Link
                    href={`/products/${matchedCatalogProduct.id}`}
                    className="btn btn-forest btn-sm"
                  >
                    Shop This Ritual &rarr;
                  </Link>
                  <button
                    type="button"
                    className="btn btn-terra btn-sm"
                    onClick={() =>
                      addItem({
                        title: matchedCatalogProduct.name,
                        variantTitle: matchedVariant,
                        price: matchedPrice,
                        quantity: 1,
                        variantId: matchedVariantId,
                        thumbnail: matchedThumb,
                      })
                    }
                  >
                    Add to Bag &mdash; ${matchedPrice}
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => {
                      setQuizStep(0);
                      setQuizAnswers({ q4: [], q8: [] });
                      setQuizSelectedVariant(null);
                      setQuizDone(false);
                    }}
                  >
                    Retake Quiz
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 6. Horizontal Bundle Carousel */}
      <section id="catalog" className="section-wrap">
        <div className="shelf-controls reveal in-view">
          <div>
            <div className="kicker">{home.bundles_section.kicker}</div>
            <h2 className="section-title" style={{ marginBottom: "4px" }}>
              {home.bundles_section.title}
            </h2>
            <p style={{ fontSize: "14px", color: "var(--muted)" }}>
              {home.bundles_section.subtitle}
            </p>
          </div>
        </div>

        <div className="bundle-split-stack reveal in-view">
          {home.bundles_section.cards.slice(0, 2).map((b) => (
            <article key={b.id} className="bundle-split-card">
              <div
                className="bundle-split-media"
                style={!b.image ? { background: b.bg } : undefined}
              >
                {b.image ? (
                  <img src={b.image} alt={b.title} />
                ) : (
                  <svg width="240" height="190" viewBox="0 0 200 160" fill="none">
                    <rect x="22" y="22" width="66" height="96" rx="10" fill="#FFF" stroke={b.accent} strokeWidth="2" />
                    <text x="55" y="68" textAnchor="middle" fill={b.accent} fontFamily="Cormorant Garamond, serif" fontWeight="700" fontSize="11">Ritulite</text>
                    <rect x="112" y="22" width="66" height="96" rx="10" fill="#FFF" stroke={b.accent} strokeWidth="2" />
                    <text x="145" y="68" textAnchor="middle" fill={b.accent} fontFamily="Cormorant Garamond, serif" fontWeight="700" fontSize="11">Ritulite</text>
                    <rect x="64" y="14" width="74" height="112" rx="12" fill="#FFF" stroke={b.accent} strokeWidth="2.5" />
                    <circle cx="101" cy="54" r="15" fill={b.accent} fillOpacity="0.14" />
                    <text x="101" y="58" textAnchor="middle" fill={b.accent} fontFamily="Cormorant Garamond, serif" fontWeight="700" fontSize="13">Ritulite</text>
                    <rect x="78" y="80" width="46" height="5" rx="2.5" fill={b.accent} fillOpacity="0.7" />
                    <rect x="85" y="92" width="32" height="8" rx="4" fill={b.accent} />
                  </svg>
                )}
              </div>
              <div className="bundle-split-body">
                <div>
                  <span className="bundle-off-pill">{b.off}</span>
                  <h3 className="serif bundle-split-title">{b.title}</h3>
                  {b.subtitle && (
                    <p className="bundle-split-sub">{b.subtitle}</p>
                  )}
                  <div className="bundle-price-row" style={{ marginTop: "14px" }}>
                    <span className="bundle-old-price">${b.old_price}</span>
                    <span className="bundle-new-price" style={{ fontSize: "24px" }}>
                      ${b.price}
                    </span>
                  </div>
                  <ul className="bundle-perks" style={{ marginBottom: 0 }}>
                    {b.perks.map((perk) => (
                      <li key={perk}>
                        <span className="bundle-check">&#10003;</span>
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <button
                    type="button"
                    className="bundle-split-atc"
                    onClick={() =>
                      addItem({
                        title: b.title,
                        variantTitle: b.off,
                        price: b.price,
                        quantity: 1,
                        variantId: b.variant_id || undefined,
                        thumbnail: b.image || undefined,
                      })
                    }
                  >
                    Add To Cart &mdash; ${b.price}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* UGC Video & Verified 5-Star Reviews Module */}
        <div className="ugc-section reveal in-view">
          <div>
            <div className="kicker">{home.ugc_section.kicker}</div>
            <h2 className="section-title" style={{ marginBottom: "8px" }}>
              {home.ugc_section.title}
            </h2>
            <p style={{ fontSize: "14.5px", color: "var(--muted)", maxWidth: "620px" }}>
              {home.ugc_section.subtitle}
            </p>
            <div className="ugc-rating-pill">
              <span className="ugc-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
              <span>{home.ugc_section.rating_text}</span>
            </div>
          </div>

          <div className="ugc-video-grid">
            {home.ugc_section.videos.map((v) => {
              const isPlaying = playingId === v.id;
              return (
                <article key={v.id} className="ugc-card">
                  <div className="ugc-top-tags">
                    <span className="ugc-tag-pill">{v.product_tag}</span>
                    <span className="ugc-tag-pill">{v.type_tag}</span>
                  </div>

                  <div className="video-frame" style={{ background: v.frame_bg }}>
                    <video
                      ref={(el) => {
                        videoRefs.current[v.id] = el;
                      }}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      poster={v.poster_url || undefined}
                      data-src={v.video_url}
                    />
                    <span className="video-duration-pill">{v.duration_tag}</span>
                    <button
                      type="button"
                      className="video-play-btn"
                      onClick={() => toggleUgcVideo(v.id)}
                      aria-label={isPlaying ? `Pause ${v.creator} video` : `Play ${v.creator} video`}
                    >
                      {isPlaying ? "❚❚" : "▶"}
                    </button>
                    <p className="video-quote">
                      {isPlaying && !v.video_url
                        ? "Preview active — add .mp4 URL in Medusa to stream video."
                        : v.quote}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="ugc-reviews-head">
            <h3 className="serif" style={{ fontSize: "24px", fontWeight: 700, color: "var(--charcoal)" }}>
              {home.ugc_section.reviews_title}
            </h3>
            <span style={{ fontSize: "12.5px", color: "var(--muted)" }}>
              {home.ugc_section.reviews_subtitle}
            </span>
          </div>

          <div className="ugc-reviews-grid">
            {home.ugc_section.reviews.map((r) => (
              <article key={r.title} className="review-card">
                <div style={{ display: "grid", gap: "10px" }}>
                  <div className="review-top">
                    <span className="ugc-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                    <span className="review-verified">{r.badge}</span>
                  </div>
                  <h4 className="review-title">{r.title}</h4>
                  <p className="review-body">{r.body}</p>
                </div>
                <div className="review-foot">
                  <strong style={{ color: "var(--charcoal)" }}>{r.author}</strong>
                  <span>{r.product}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Comparison Matrix */}
        <div className="matrix-wrap reveal in-view">
          <table>
            <thead>
              <tr>
                {home.comparison_matrix.headers.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {home.comparison_matrix.rows.map((row) => (
                <tr key={row.criteria}>
                  <td>
                    <strong>{row.criteria}</strong>
                  </td>
                  <td className="hl-col">{row.ritulite}</td>
                  <td style={row.regular_coffee.startsWith("✕") ? { color: "#A93226" } : undefined}>
                    {row.regular_coffee}
                  </td>
                  <td style={row.standard_greens.startsWith("✕") ? { color: "#A93226" } : undefined}>
                    {row.standard_greens}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 7. Bundles, SEO Journal & FDA Disclaimer */}
      <section
        id="bundles"
        className="section-wrap"
        style={{ paddingTop: "10px" }}
      >
        <div className="section-intro reveal in-view">
          <div className="kicker">{home.editorial_section.kicker}</div>
          <h2 className="section-title">{home.editorial_section.title}</h2>
        </div>

        <div className="editorial-grid reveal in-view">
          <div className="ed-card">
            <span className="kicker">{home.editorial_section.bundles_card.badge}</span>
            <h3 className="serif" style={{ fontSize: "26px" }}>
              {home.editorial_section.bundles_card.title}
            </h3>
            <ul className="ed-list">
              {home.editorial_section.bundles_card.items.map((item, idx) => (
                <li key={idx}>
                  <strong>{item.strong}</strong> {item.text}
                </li>
              ))}
            </ul>
          </div>

          <div className="ed-card" id="journal">
            <span
              className="kicker"
              style={{
                background: "var(--forest-soft)",
                color: "var(--forest)",
              }}
            >
              {home.editorial_section.journal_card.badge}
            </span>
            <h3 className="serif" style={{ fontSize: "26px" }}>
              {home.editorial_section.journal_card.title}
            </h3>
            <ul className="ed-list">
              {home.editorial_section.journal_card.items.map((item, idx) => (
                <li key={idx}>
                  <strong>{item.title}</strong>
                  <br />
                  <span style={{ fontSize: "12px", color: "var(--muted)" }}>
                    {item.keywords}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="fda-bar reveal in-view">
          {home.editorial_section.fda_disclaimer}
        </div>
      </section>

      {/* 8. Footer */}
      <SiteFooter />
    </>
  );
}
