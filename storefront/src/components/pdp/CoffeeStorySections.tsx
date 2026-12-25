"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  DEFAULT_COFFEE_STORY,
  type CoffeeStoryData,
} from "@/data/coffee-story";
import type { PdpStoryData } from "@/data/pdp-details";
import { PdpComparisonTable } from "./PdpComparisonTable";
import "./coffee-pdp.css";

interface CoffeeStorySectionsProps {
  story?: CoffeeStoryData;
  pdpStory?: PdpStoryData;
  productTitle?: string;
  productThumbnail?: string;
  accent?: string;
  primaryPriceLabel?: string;
}

function OrbitBenefitIcon({ icon }: { icon: string }) {
  switch (icon) {
    case "focus":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case "energy":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    case "gut":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </svg>
      );
    case "stress":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      );
    case "spark":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
        </svg>
      );
    case "ritual":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
          <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
          <line x1="6" y1="2" x2="6" y2="4" />
          <line x1="10" y1="2" x2="10" y2="4" />
          <line x1="14" y1="2" x2="14" y2="4" />
        </svg>
      );
    case "shield":
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      );
  }
}

export function CoffeeStorySections({
  story = DEFAULT_COFFEE_STORY,
  pdpStory,
  productTitle = "Ritulite Coffee",
  productThumbnail,
  accent = "#3A5A40",
  primaryPriceLabel = "$30.40",
}: CoffeeStorySectionsProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const ugcCarouselRef = useRef<HTMLDivElement>(null);
  const mobilePillsRef = useRef<HTMLDivElement>(null);
  const mobilePillRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const whyResumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const draggingRef = useRef(false);

  const ingredients = story.whats_inside.ingredients;
  const benefits = story.why_works.benefits;

  const [activeIngId, setActiveIngId] = useState<string>(
    ingredients[0]?.id || ""
  );
  const [activeBenefitId, setActiveBenefitId] = useState<string>(
    benefits[0]?.id || ""
  );
  const [whyAutoPlay, setWhyAutoPlay] = useState(true);
  const [whyTempPaused, setWhyTempPaused] = useState(false);
  const [sliderPct, setSliderPct] = useState(50);
  const [beanImgBroken, setBeanImgBroken] = useState(false);

  const activeIngredientIndex = Math.max(
    0,
    ingredients.findIndex((item) => item.id === activeIngId)
  );
  const activeIngredient = ingredients[activeIngredientIndex] || ingredients[0];
  const activeBenefit =
    benefits.find((item) => item.id === activeBenefitId) || benefits[0];

  const handleStepIngredient = (delta: -1 | 1) => {
    if (ingredients.length === 0) return;
    const nextIndex =
      (activeIngredientIndex + delta + ingredients.length) % ingredients.length;
    setActiveIngId(ingredients[nextIndex].id);
  };

  // Bi-directional scroll reveal (enter -> show, leave -> hide, re-enter -> show)
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const targets = root.querySelectorAll(".coffee-scroll-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          } else {
            entry.target.classList.remove("is-visible");
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Auto-cycle Why It Works benefits unless manually paused or hovering/touching
  useEffect(() => {
    if (!whyAutoPlay || whyTempPaused || benefits.length <= 1) return;

    const timer = setInterval(() => {
      setActiveBenefitId((prevId) => {
        const idx = benefits.findIndex((b) => b.id === prevId);
        const nextIdx = (idx + 1) % benefits.length;
        return benefits[nextIdx].id;
      });
    }, 3800);

    return () => clearInterval(timer);
  }, [whyAutoPlay, whyTempPaused, benefits]);

  // Smoothly keep active mobile pill centered inside horizontal strip without scrolling page
  useEffect(() => {
    const container = mobilePillsRef.current;
    const activeEl = mobilePillRefs.current[activeBenefitId];
    if (!container || !activeEl) return;

    const targetLeft =
      activeEl.offsetLeft -
      container.clientWidth / 2 +
      activeEl.offsetWidth / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, [activeBenefitId]);

  useEffect(() => {
    return () => {
      if (whyResumeTimerRef.current) clearTimeout(whyResumeTimerRef.current);
    };
  }, []);

  const pauseWhyTemporarily = (resumeAfterMs = 6000) => {
    setWhyTempPaused(true);
    if (whyResumeTimerRef.current) clearTimeout(whyResumeTimerRef.current);
    if (resumeAfterMs > 0) {
      whyResumeTimerRef.current = setTimeout(() => {
        setWhyTempPaused(false);
      }, resumeAfterMs);
    }
  };

  const handleManualSelectBenefit = (id: string) => {
    setActiveBenefitId(id);
    pauseWhyTemporarily(6000);
  };

  const updateSliderFromClientX = (clientX: number) => {
    const el = sliderRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.max(
      8,
      Math.min(92, ((clientX - rect.left) / rect.width) * 100)
    );
    setSliderPct(pct);
  };

  useEffect(() => {
    const handlePointerUp = () => {
      draggingRef.current = false;
    };
    window.addEventListener("pointerup", handlePointerUp);
    return () => window.removeEventListener("pointerup", handlePointerUp);
  }, []);

  const scrollUgcCarousel = (dir: -1 | 1) => {
    if (!ugcCarouselRef.current) return;
    ugcCarouselRef.current.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  const beanSrc = story.bean_image || "/images/coffee-bean.png";

  return (
    <div ref={rootRef} className="coffee-story-root">
      {/* SECTION 1: WHAT'S INSIDE (CREAM BAND) */}
      <section id="whats-inside" className="coffee-band coffee-band--cream">
        {!beanImgBroken && (
          <>
            <img
              className="coffee-bean-float coffee-bean-float--1"
              src={beanSrc}
              alt=""
              aria-hidden="true"
              onError={() => setBeanImgBroken(true)}
            />
            <img
              className="coffee-bean-float coffee-bean-float--1b"
              src={beanSrc}
              alt=""
              aria-hidden="true"
            />
            <img
              className="coffee-bean-float coffee-bean-float--1c"
              src={beanSrc}
              alt=""
              aria-hidden="true"
            />
            <img
              className="coffee-bean-float coffee-bean-float--2"
              src={beanSrc}
              alt=""
              aria-hidden="true"
              onError={() => setBeanImgBroken(true)}
            />
          </>
        )}

        <div className="coffee-container">
          <div className="coffee-section-head coffee-scroll-reveal">
            <div className="coffee-kicker">{story.whats_inside.eyebrow}</div>
            <h2>
              {story.whats_inside.title}{" "}
              <i>{story.whats_inside.title_italic}</i>
            </h2>
            <p>{story.whats_inside.subtitle}</p>
          </div>

          <div className="coffee-inside-grid">
            <div className="coffee-flatlay-frame coffee-scroll-reveal coffee-scroll-reveal-delay-1">
              {story.whats_inside.flatlay_image ? (
                <img
                  className="coffee-flatlay-media"
                  src={story.whats_inside.flatlay_image}
                  alt={`${productTitle} ingredients`}
                />
              ) : (
                <div className="coffee-flatlay-placeholder">
                  <div className="coffee-flatlay-circle">{productTitle}</div>
                  <span>Tap any numbered hotspot to explore the blend</span>
                </div>
              )}

              {ingredients.map((ing, idx) => (
                <button
                  key={ing.id}
                  type="button"
                  className={`coffee-hotspot ${
                    activeIngredient?.id === ing.id ? "active" : ""
                  }`}
                  style={{ top: ing.top, left: ing.left }}
                  onClick={() => setActiveIngId(ing.id)}
                  aria-label={ing.name}
                >
                  {idx + 1}
                </button>
              ))}
            </div>

            {activeIngredient && (
              <div className="coffee-ingredient-panel coffee-scroll-reveal coffee-scroll-reveal-delay-2">
                <div className="coffee-ing-head-row">
                  <span className="coffee-ing-tag">
                    {activeIngredient.num} &middot; {activeIngredient.tag}
                  </span>
                  <span className="coffee-ing-counter" aria-live="polite">
                    {activeIngredientIndex + 1} / {ingredients.length}
                  </span>
                </div>
                <div key={activeIngredient.id} className="coffee-ing-slide">
                  <h3>{activeIngredient.name}</h3>
                  <p>{activeIngredient.desc}</p>
                </div>

                {/* Desktop Pills */}
                <div className="coffee-ing-pills">
                  {ingredients.map((ing) => (
                    <button
                      key={ing.id}
                      type="button"
                      className={`coffee-ing-pill ${
                        activeIngredient.id === ing.id ? "active" : ""
                      }`}
                      onClick={() => setActiveIngId(ing.id)}
                    >
                      {ing.name}
                    </button>
                  ))}
                </div>

                {/* Mobile Icon-Only Prev / Animated Coffee Badge / Next */}
                <div className="coffee-ing-mobile-nav">
                  <button
                    type="button"
                    className="coffee-ing-nav-btn"
                    onClick={() => handleStepIngredient(-1)}
                    aria-label="Previous ingredient"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="15 18 9 12 15 6" />
                    </svg>
                  </button>

                  <div
                    key={activeIngredient.id}
                    className="coffee-ing-center-badge"
                  >
                    <svg className="coffee-badge-cup" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
                      <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
                      <line className="coffee-steam-1" x1="7" y1="2" x2="7" y2="5" />
                      <line className="coffee-steam-2" x1="12" y1="2" x2="12" y2="5" />
                    </svg>
                    <span>{activeIngredient.name}</span>
                  </div>

                  <button
                    type="button"
                    className="coffee-ing-nav-btn"
                    onClick={() => handleStepIngredient(1)}
                    aria-label="Next ingredient"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* WAVY DIVIDER: CREAM -> WARM LATTE */}
      <div
        className="coffee-wave-divider"
        style={{ background: "var(--cream, #f4f3ee)" }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 1440 64" preserveAspectRatio="none">
          <path
            d="M0,28 C120,56 240,0 360,28 C480,56 600,0 720,28 C840,56 960,0 1080,28 C1200,56 1320,0 1440,28 L1440,70 L0,70 Z"
            style={{ fill: "var(--latte-soft)" }}
          />
        </svg>
      </div>

      {/* SECTION 2: WHY DOES IT WORK? (WARM LATTE BAND) */}
      <section id="why-it-works" className="coffee-band coffee-band--latte">
        {!beanImgBroken && (
          <>
            <img
              className="coffee-bean-float coffee-bean-float--3"
              src={beanSrc}
              alt=""
              aria-hidden="true"
            />
            <img
              className="coffee-bean-float coffee-bean-float--3b"
              src={beanSrc}
              alt=""
              aria-hidden="true"
            />
            <img
              className="coffee-bean-float coffee-bean-float--4"
              src={beanSrc}
              alt=""
              aria-hidden="true"
            />
            <img
              className="coffee-bean-float coffee-bean-float--4b"
              src={beanSrc}
              alt=""
              aria-hidden="true"
            />
          </>
        )}

        <div className="coffee-container">
          <div
            className="coffee-why-grid"
            onMouseEnter={() => pauseWhyTemporarily(0)}
            onMouseLeave={() => {
              if (whyAutoPlay) setWhyTempPaused(false);
            }}
          >
            <div className="coffee-why-content coffee-scroll-reveal">
              <div className="coffee-why-header">
                <div className="coffee-kicker">{story.why_works.eyebrow}</div>
                <h2 className="coffee-why-heading">
                  {story.why_works.title}{" "}
                  <i>{story.why_works.title_italic}</i>
                </h2>
              </div>

              <div className="coffee-why-list">
                {benefits.map((b) => {
                  const isActive = activeBenefit?.id === b.id;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      className={`coffee-why-row ${isActive ? "active" : ""}`}
                      onClick={() => handleManualSelectBenefit(b.id)}
                      onMouseEnter={() => handleManualSelectBenefit(b.id)}
                    >
                      <span className="coffee-b-icon">
                        <OrbitBenefitIcon icon={b.icon} />
                      </span>
                      <div className="coffee-b-text">
                        <h4>{b.title}</h4>
                        <p>{b.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="coffee-why-media-wrap coffee-scroll-reveal coffee-scroll-reveal-delay-1">
              <div className="coffee-why-frame">
                {story.why_works.image || story.whats_inside.flatlay_image ? (
                  <img
                    src={
                      story.why_works.image || story.whats_inside.flatlay_image
                    }
                    alt={productTitle}
                  />
                ) : (
                  <div className="coffee-flatlay-placeholder">
                    <div className="coffee-flatlay-circle">{productTitle}</div>
                    <span>Set coffee_why_image in Medusa Metadata</span>
                  </div>
                )}

                {story.why_works.image && (
                  <div
                    className="coffee-steam-layer"
                    style={{
                      top: story.why_works.steam_top || "38%",
                      left: story.why_works.steam_left || "59%",
                    }}
                    aria-hidden="true"
                  >
                    <span className="coffee-steam-wisp coffee-steam-wisp--1" />
                    <span className="coffee-steam-wisp coffee-steam-wisp--2" />
                    <span className="coffee-steam-wisp coffee-steam-wisp--3" />
                    <span className="coffee-steam-wisp coffee-steam-wisp--4" />
                    <span className="coffee-steam-wisp coffee-steam-wisp--5" />
                    <span className="coffee-steam-wisp coffee-steam-wisp--6" />
                  </div>
                )}

                {activeBenefit && (
                  <div
                    key={activeBenefit.id}
                    className="coffee-why-glass-pill"
                  >
                    <span className="coffee-why-pill-dot" aria-hidden="true" />
                    <div>
                      <strong>{activeBenefit.title}</strong>
                      <span>{activeBenefit.desc}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile Option A: Single-row horizontal icon+title selector pills */}
            <div className="coffee-why-mobile-wrap">
              <div
                ref={mobilePillsRef}
                className="coffee-why-mobile-pills"
                role="tablist"
                aria-label="Coffee benefits"
                onTouchStart={() => pauseWhyTemporarily(6000)}
              >
                {benefits.map((b) => {
                  const isActive = activeBenefit?.id === b.id;
                  return (
                    <button
                      key={b.id}
                      ref={(el) => {
                        mobilePillRefs.current[b.id] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`coffee-why-mpill ${isActive ? "active" : ""}`}
                      onClick={() => handleManualSelectBenefit(b.id)}
                    >
                      <span className="coffee-why-mpill-icon">
                        <OrbitBenefitIcon icon={b.icon} />
                      </span>
                      <span className="coffee-why-mpill-text">{b.title}</span>
                    </button>
                  );
                })}
              </div>
              <div className="coffee-why-mobile-footer">
                <button
                  type="button"
                  className="coffee-why-play-btn"
                  onClick={() => {
                    setWhyAutoPlay((prev) => !prev);
                    setWhyTempPaused(false);
                  }}
                  aria-label={whyAutoPlay ? "Pause auto-cycle" : "Play auto-cycle"}
                >
                  {whyAutoPlay ? (
                    <>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <rect x="6" y="4" width="4" height="16" rx="1" />
                        <rect x="14" y="4" width="4" height="16" rx="1" />
                      </svg>
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <polygon points="6 4 20 12 6 20 6 4" />
                      </svg>
                      <span>Auto</span>
                    </>
                  )}
                </button>
                <div className="coffee-why-mobile-hint" aria-hidden="true">
                  <span>Swipe to explore</span>
                  <span className="coffee-why-hint-arrow">&rarr;</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WAVY DIVIDER: WARM LATTE -> CREAM */}
      <div
        className="coffee-wave-divider"
        style={{ background: "var(--latte-soft)" }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 1440 64" preserveAspectRatio="none">
          <path
            d="M0,28 C120,0 240,56 360,28 C480,0 600,56 720,28 C840,0 960,56 1080,28 C1200,0 1320,56 1440,28 L1440,70 L0,70 Z"
            fill="#F4F3EE"
          />
        </svg>
      </div>

      {/* SECTION 3: COMPARISON SLIDER (CREAM BAND) */}
      <section id="comparison" className="coffee-band coffee-band--cream">
        {!beanImgBroken && (
          <>
            <img
              className="coffee-bean-float coffee-bean-float--5"
              src={beanSrc}
              alt=""
              aria-hidden="true"
            />
            <img
              className="coffee-bean-float coffee-bean-float--5b"
              src={beanSrc}
              alt=""
              aria-hidden="true"
            />
            <img
              className="coffee-bean-float coffee-bean-float--5c"
              src={beanSrc}
              alt=""
              aria-hidden="true"
            />
          </>
        )}

        <div className="coffee-container">
          <div className="coffee-section-head coffee-scroll-reveal">
            <div className="coffee-kicker">{story.comparison.eyebrow}</div>
            <h2>
              {story.comparison.title} <i>{story.comparison.title_italic}</i>
            </h2>
            <p>{story.comparison.subtitle}</p>
          </div>

          <div className="coffee-compare-wrap coffee-scroll-reveal coffee-scroll-reveal-delay-1">
            <div
              ref={sliderRef}
              className="coffee-compare-slider"
              onPointerDown={(e) => {
                draggingRef.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                updateSliderFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (!draggingRef.current) return;
                updateSliderFromClientX(e.clientX);
              }}
            >
              <div
                className={`coffee-compare-side coffee-compare-right ${
                  story.comparison.right_image ? "has-bg-img" : ""
                }`}
                style={
                  story.comparison.right_image
                    ? {
                        backgroundImage: `linear-gradient(to left, rgba(20, 14, 12, 0.78) 0%, rgba(20, 14, 12, 0.25) 75%), url("${story.comparison.right_image}")`,
                      }
                    : undefined
                }
              >
                <span className="coffee-c-label">
                  {story.comparison.right_label}
                </span>
                <h3>{story.comparison.right_title}</h3>
                <ul className="coffee-compare-list">
                  {story.comparison.right_points.map((pt) => (
                    <li key={pt}>&#10003; {pt}</li>
                  ))}
                </ul>
              </div>

              <div
                className={`coffee-compare-side coffee-compare-left ${
                  story.comparison.left_image ? "has-bg-img" : ""
                }`}
                style={{
                  clipPath: `inset(0 ${100 - sliderPct}% 0 0)`,
                  ...(story.comparison.left_image
                    ? {
                        backgroundImage: `linear-gradient(to right, rgba(20, 14, 12, 0.78) 0%, rgba(20, 14, 12, 0.25) 75%), url("${story.comparison.left_image}")`,
                      }
                    : {}),
                }}
              >
                <span className="coffee-c-label">
                  {story.comparison.left_label}
                </span>
                <h3>{story.comparison.left_title}</h3>
                <ul className="coffee-compare-list">
                  {story.comparison.left_points.map((pt) => (
                    <li key={pt}>&#10005; {pt}</li>
                  ))}
                </ul>
              </div>

              <div
                className="coffee-compare-handle"
                style={{ left: `${sliderPct}%` }}
              >
                <div className="coffee-compare-knob">&#8596;</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: UGC TESTIMONIALS CAROUSEL (WARM LATTE BAND) */}
      {pdpStory && pdpStory.testimonials.length > 0 && (
        <>
          <div
            className="coffee-wave-divider"
            style={{ background: "var(--cream, #f4f3ee)" }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 1440 64" preserveAspectRatio="none">
              <path
                d="M0,28 C120,56 240,0 360,28 C480,56 600,0 720,28 C840,56 960,0 1080,28 C1200,56 1320,0 1440,28 L1440,70 L0,70 Z"
                style={{ fill: "var(--latte-soft)" }}
              />
            </svg>
          </div>

          <section className="coffee-band coffee-band--latte">
            {!beanImgBroken && (
              <>
                <img
                  className="coffee-bean-float coffee-bean-float--6"
                  src={beanSrc}
                  alt=""
                  aria-hidden="true"
                />
                <img
                  className="coffee-bean-float coffee-bean-float--7"
                  src={beanSrc}
                  alt=""
                  aria-hidden="true"
                />
              </>
            )}
            <div className="coffee-container">
              <div className="coffee-section-head coffee-scroll-reveal">
                <div className="coffee-kicker">
                  {pdpStory.reviewsEyebrow} &nbsp;
                  <span className="pdp-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                </div>
                <h2>{pdpStory.reviewsTitle}</h2>
                <p>{pdpStory.reviewsSubtitle}</p>
              </div>

              <div className="pdp-ugc-carousel-wrap coffee-scroll-reveal coffee-scroll-reveal-delay-1">
                <div ref={ugcCarouselRef} className="pdp-ugc-track">
                  {pdpStory.testimonials.map((t) => (
                    <article key={t.name} className="pdp-ugc-card">
                      {t.video ? (
                        <video
                          src={t.video}
                          poster={t.poster || t.image || "/images/placeholder-ugc.svg"}
                          controls
                          playsInline
                          preload="metadata"
                          className="pdp-ugc-media"
                        />
                      ) : (
                        <img
                          src={t.image || "/images/placeholder-ugc.svg"}
                          alt={t.name}
                          className="pdp-ugc-media"
                        />
                      )}
                      <div className="pdp-ugc-card-top">
                        <div
                          className="pdp-ugc-avatar"
                          style={{ background: accent }}
                        >
                          {t.initials}
                        </div>
                        <div>
                          <div className="pdp-ugc-stars">
                            &#9733;&#9733;&#9733;&#9733;&#9733;
                          </div>
                          <div className="pdp-ugc-name">{t.name}</div>
                        </div>
                      </div>
                      <h3 className="pdp-ugc-headline">{t.headline}</h3>
                      <p className="pdp-ugc-quote">&ldquo;{t.quote}&rdquo;</p>
                      <div className="pdp-ugc-meta">
                        <span className="pdp-verified-pill">&#10003; Verified</span>
                        <span>{t.meta}</span>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="pdp-ugc-controls">
                  <button
                    type="button"
                    className="pdp-ugc-arrow"
                    onClick={() => scrollUgcCarousel(-1)}
                    aria-label="Previous review"
                  >
                    &larr;
                  </button>
                  <button
                    type="button"
                    className="pdp-ugc-arrow"
                    onClick={() => scrollUgcCarousel(1)}
                    aria-label="Next review"
                  >
                    &rarr;
                  </button>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* SECTION 5: INGREDIENT & VALUE COMPARISON TABLE (CREAM BAND) */}
      {pdpStory && pdpStory.showComparison && pdpStory.compareRows.length > 0 && (
        <>
          <div
            className="coffee-wave-divider"
            style={{
              background:
                pdpStory.testimonials.length > 0
                  ? "var(--latte-soft)"
                  : "var(--cream, #f4f3ee)",
            }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 1440 64" preserveAspectRatio="none">
              <path
                d="M0,28 C120,0 240,56 360,28 C480,0 600,56 720,28 C840,0 960,56 1080,28 C1200,0 1320,56 1440,28 L1440,70 L0,70 Z"
                fill="#F4F3EE"
              />
            </svg>
          </div>

          <section className="coffee-band coffee-band--cream">
            {!beanImgBroken && (
              <>
                <img
                  className="coffee-bean-float coffee-bean-float--8"
                  src={beanSrc}
                  alt=""
                  aria-hidden="true"
                />
                <img
                  className="coffee-bean-float coffee-bean-float--9"
                  src={beanSrc}
                  alt=""
                  aria-hidden="true"
                />
              </>
            )}
            <div className="coffee-container">
              <div className="coffee-section-head coffee-scroll-reveal">
                <h2>{pdpStory.compareTitle}</h2>
                <p>
                  *Compare price based on a 1-month supply of each standalone
                  ingredient
                </p>
              </div>

              <div className="coffee-scroll-reveal coffee-scroll-reveal-delay-1">
                <PdpComparisonTable
                  mode="coffee"
                  productName={productTitle}
                  rituliteImage={
                    pdpStory.compareRituliteImage || productThumbnail
                  }
                  otherImage={pdpStory.compareOtherImage}
                  primaryPriceLabel={primaryPriceLabel}
                  compareTotal={pdpStory.compareTotal}
                />
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
