"use client";

import React, { useRef, useState } from "react";
import type { ProductItem } from "@/data/products";
import type { PdpStoryData } from "@/data/pdp-details";

interface Props {
  product: ProductItem;
  story: PdpStoryData;
  onAddPrimary: () => void;
  primaryPriceLabel: string;
}

function StatRingSvg({ percent }: { percent: number }) {
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (percent / 100) * circumference;

  return (
    <div className="pdp-stat-ring-wrap">
      <svg width="112" height="112" viewBox="0 0 112 112" aria-hidden="true">
        <circle
          cx="56"
          cy="56"
          r={radius}
          fill="none"
          stroke="var(--pdp-ring-track, #DAD7CD)"
          strokeWidth="9"
        />
        <circle
          cx="56"
          cy="56"
          r={radius}
          fill="none"
          stroke="var(--pdp-ring-stroke, #588157)"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          transform="rotate(-90 56 56)"
        />
      </svg>
      <span className="pdp-stat-percent">{percent}%</span>
    </div>
  );
}

export function ProductStorySections({
  product,
  story,
  onAddPrimary,
  primaryPriceLabel,
}: Props) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const ingTrackRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showAllIngredients, setShowAllIngredients] = useState(false);
  const [activeIngIdx, setActiveIngIdx] = useState(0);
  const accent = product.accent || "#3A5A40";

  const scrollCarousel = (dir: -1 | 1) => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  const handleIngScroll = () => {
    const el = ingTrackRef.current;
    if (!el || el.clientWidth === 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    if (idx !== activeIngIdx && idx >= 0 && idx < story.ingredients.length) {
      setActiveIngIdx(idx);
    }
  };

  const scrollToIng = (idx: number) => {
    const el = ingTrackRef.current;
    if (!el) return;
    setActiveIngIdx(idx);
    el.scrollTo({
      left: idx * el.clientWidth,
      behavior: "smooth",
    });
  };

  const totalIngredients = story.ingredients.length;
  const visibleIngredients =
    totalIngredients > 6 && !showAllIngredients
      ? story.ingredients.slice(0, 6)
      : story.ingredients;
  const ingGridClass =
    visibleIngredients.length === 1
      ? "pdp-ing-grid pdp-ing-cols-1"
      : visibleIngredients.length === 2 || visibleIngredients.length === 4
        ? "pdp-ing-grid pdp-ing-cols-2"
        : "pdp-ing-grid pdp-ing-cols-3";
  const isOddIngredients = visibleIngredients.length % 2 === 1;

  return (
    <div className="pdp-story-root">
      {/* 1. Benefits Marquee Banner */}
      {story.marqueeItems.length > 0 && (
        <div className="pdp-story-marquee" aria-hidden="true">
          <div className="pdp-story-marquee-track">
            {[...story.marqueeItems, ...story.marqueeItems].map((item, i) => (
              <span key={`${item}-${i}`} className="pdp-story-marquee-item">
                <span className="pdp-marquee-dot">&#9650;</span>
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* 2. Dynamic Ingredients & Trust Icons */}
      {totalIngredients > 0 && (
        <section className="pdp-story-section">
          <div className="pdp-story-container">
            <div className="pdp-story-head-center">
              <div className="pdp-story-eyebrow">
                {totalIngredients} CLEAN ACTIVE ELEMENTS IN EVERY SCOOP
              </div>
              <h2 className="pdp-story-h2">{story.ingredientsTitle}</h2>
            </div>

            <div
              ref={ingTrackRef}
              className={ingGridClass}
              onScroll={handleIngScroll}
            >
              {visibleIngredients.map((ing, idx) => {
                const isLastOdd =
                  isOddIngredients && idx === visibleIngredients.length - 1;
                return (
                  <article
                    key={ing.name}
                    className={`pdp-ing-card ${isLastOdd ? "pdp-ing-card-span" : ""}`}
                  >
                    <img
                      src={ing.image || "/images/placeholder-ingredient.svg"}
                      alt={ing.name}
                      className="pdp-ing-img"
                    />
                    <h3 className="pdp-ing-name">{ing.name}</h3>
                    <span className="pdp-ing-badge">{ing.badge}</span>
                    <p className="pdp-ing-desc">{ing.desc}</p>
                  </article>
                );
              })}
            </div>

            {visibleIngredients.length > 1 && (
              <div className="pdp-ing-dots" role="tablist" aria-label="Ingredients">
                {visibleIngredients.map((ing, idx) => (
                  <button
                    key={ing.name}
                    type="button"
                    role="tab"
                    aria-selected={activeIngIdx === idx}
                    aria-label={`View ${ing.name}`}
                    className={`pdp-ing-dot ${activeIngIdx === idx ? "active" : ""}`}
                    onClick={() => scrollToIng(idx)}
                  />
                ))}
              </div>
            )}

            {totalIngredients > 6 && (
              <div className="pdp-ing-expand-wrap">
                <button
                  type="button"
                  className="pdp-ing-expand-btn"
                  onClick={() => setShowAllIngredients((prev) => !prev)}
                >
                  {showAllIngredients
                    ? "Show Fewer Ingredients"
                    : `View All ${totalIngredients} Ingredients`}
                </button>
              </div>
            )}

            {story.certifications.length > 0 && (
              <div className="pdp-cert-marquee-wrap" aria-label="Certifications and quality standards">
                <div className="pdp-cert-marquee-track">
                  {[...story.certifications, ...story.certifications].map(
                    (rawCert, idx) => {
                      const cert =
                        typeof rawCert === "string"
                          ? { label: rawCert }
                          : rawCert;
                      return (
                        <div
                          key={`${cert.label}-${idx}`}
                          className="pdp-cert-item"
                        >
                          {cert.image ? (
                            <img
                              src={cert.image}
                              alt={cert.label}
                              className="pdp-cert-logo"
                            />
                          ) : (
                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              className="pdp-cert-icon"
                              aria-hidden="true"
                            >
                              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                              <polyline points="9 12 11 14 15 10" />
                            </svg>
                          )}
                          <span>{cert.label}</span>
                        </div>
                      );
                    }
                  )}
                </div>
              </div>
            )}

            <div className="pdp-story-cta-center">
              <button
                type="button"
                className="pdp-story-atc-btn"
                onClick={onAddPrimary}
              >
                Add {product.name} to Bag &middot; {primaryPriceLabel}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 3. Social Proof Header & Testimonial Carousel */}
      {story.testimonials.length > 0 && (
        <section className="pdp-story-section pdp-story-cream-band">
          <div className="pdp-story-container">
            <div className="pdp-story-head-center">
              <div className="pdp-story-eyebrow">
                {story.reviewsEyebrow} &nbsp;
                <span className="pdp-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
              </div>
              <h2 className="pdp-story-h2">{story.reviewsTitle}</h2>
              <p className="pdp-story-sub">{story.reviewsSubtitle}</p>
            </div>

            <div className="pdp-ugc-carousel-wrap">
              <div ref={carouselRef} className="pdp-ugc-track">
                {story.testimonials.map((t) => (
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
                  onClick={() => scrollCarousel(-1)}
                  aria-label="Previous review"
                >
                  &larr;
                </button>
                <button
                  type="button"
                  className="pdp-ugc-arrow"
                  onClick={() => scrollCarousel(1)}
                  aria-label="Next review"
                >
                  &rarr;
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. Effects Over Time (90-Day Timeline / Daily Use) */}
      {story.timelineCards.length > 0 && (
        <section className="pdp-story-section pdp-story-sand-band">
          <div className="pdp-story-container">
            <div className="pdp-story-head-center">
              <h2 className="pdp-story-h2">{story.timelineTitle}</h2>
            </div>

            <div className="pdp-timeline-grid">
              {story.timelineCards.map((card) => (
                <article key={card.period} className="pdp-timeline-card">
                  <div className="pdp-timeline-period">{card.period}</div>
                  <h3 className="pdp-timeline-title">{card.title}</h3>
                  <ul className="pdp-timeline-list">
                    {card.points.map((pt) => (
                      <li key={pt}>
                        <span className="pdp-timeline-check">&#10003;</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Product Experience & Quality Feature Split */}
      <section className="pdp-story-section">
        <div className="pdp-story-container">
          <div className="pdp-split-grid">
            <div className="pdp-split-copy">
              <span className="pdp-split-pill">{story.splitPill}</span>
              <h2 className="pdp-story-h2" style={{ textAlign: "left" }}>
                {story.splitTitle}
              </h2>
              <p className="pdp-split-sub">{story.splitSubtitle}</p>

              <div className="pdp-split-features">
                {story.splitFeatures.map((f) => (
                  <div key={f.title} className="pdp-split-feature-item">
                    <h4>{f.title}</h4>
                    <p>{f.desc}</p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="pdp-story-atc-btn"
                onClick={onAddPrimary}
              >
                Get Started &middot; {primaryPriceLabel}
              </button>
            </div>

            <div
              className="pdp-split-visual"
              style={{
                background:
                  product.bg ||
                  "linear-gradient(135deg, #E9EDE2 0%, #DAD7CD 100%)",
              }}
            >
              <div className="pdp-split-callout pdp-callout-top">
                {story.splitCallouts[0]}
              </div>

              <svg
                width="190"
                height="230"
                viewBox="0 0 114 138"
                fill="none"
                aria-hidden="true"
              >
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
                  fontSize="7"
                >
                  {product.name}
                </text>
                <rect
                  x="34"
                  y="92"
                  width="46"
                  height="4"
                  rx="2"
                  fill={accent}
                  fillOpacity="0.35"
                />
                <rect
                  x="40"
                  y="108"
                  width="34"
                  height="10"
                  rx="5"
                  fill={accent}
                />
              </svg>

              <div className="pdp-split-callout pdp-callout-bottom">
                {story.splitCallouts[1]}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Ingredient & Value Comparison Table */}
      {story.showComparison && (
        <section className="pdp-story-section pdp-story-cream-band">
          <div className="pdp-story-container">
            <div className="pdp-story-head-center">
              <h2 className="pdp-story-h2">{story.compareTitle}</h2>
              <p className="pdp-story-sub">
                *Compare price based on a 1-month supply of each standalone
                ingredient
              </p>
            </div>

            <div className="pdp-compare-table-wrap">
              <table className="pdp-compare-table">
                <thead>
                  <tr>
                    <th>Key Ingredients</th>
                    <th className="pdp-compare-highlight">Ritulite</th>
                    <th>Bought Separately</th>
                  </tr>
                </thead>
                <tbody>
                  {story.compareRows.map((row) => (
                    <tr key={row.ingredient}>
                      <td>{row.ingredient}</td>
                      <td className="pdp-compare-highlight">
                        <span className="pdp-compare-check">&#10003;</span>
                      </td>
                      <td className="pdp-compare-muted">{row.comparePrice}</td>
                    </tr>
                  ))}
                  <tr className="pdp-compare-total-row">
                    <td>Monthly Total</td>
                    <td className="pdp-compare-highlight">
                      <strong>{primaryPriceLabel}</strong>
                    </td>
                    <td className="pdp-compare-muted">
                      <s>{story.compareTotal}</s>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* 7. How to Make Your Ritual (3 Steps) */}
      <section className="pdp-story-section pdp-story-sand-band">
        <div className="pdp-story-container">
          <div className="pdp-story-head-center">
            <h2 className="pdp-story-h2">{story.stepsTitle}</h2>
          </div>

          <div className="pdp-steps-grid">
            {story.steps.map((s) => (
              <div key={s.step} className="pdp-step-item">
                <div className="pdp-step-circle">{s.step}</div>
                <h3 className="pdp-step-title">{s.title}</h3>
                <p className="pdp-step-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Benefits You Can Feel (Customer Survey Rings) */}
      {story.showStats && (
        <section className="pdp-story-section">
          <div className="pdp-story-container">
            <div className="pdp-story-head-center">
              <h2 className="pdp-story-h2">{story.statsTitle}</h2>
              <p className="pdp-story-sub">{story.statsFootnote}</p>
            </div>

            <div className="pdp-stats-grid">
              {story.stats.map((st) => (
                <div key={st.label} className="pdp-stat-card">
                  <StatRingSvg percent={st.percent} />
                  <p className="pdp-stat-label">{st.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. Category-Specific FAQ */}
      <section className="pdp-story-section pdp-story-cream-band">
        <div className="pdp-story-container pdp-faq-wrap">
          <div className="pdp-story-head-center">
            <div className="pdp-story-eyebrow">FAQ</div>
            <h2 className="pdp-story-h2">Frequently Asked Questions</h2>
          </div>

          <div className="pdp-faq-list">
            {story.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="pdp-faq-item">
                  <button
                    type="button"
                    className="pdp-faq-btn"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{faq.q}</span>
                    <span className="pdp-faq-plus" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && <p className="pdp-faq-ans">{faq.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
