"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import "./ritulite-home.css";
import { useCart } from "@/context/CartContext";
import { SiteHeader } from "@/components/global/SiteHeader";
import { SiteFooter } from "@/components/global/SiteFooter";
import { PRODUCTS, type CatKey } from "@/data/products";

const UGC_VIDEOS = [
  {
    id: "ugc-1",
    productTag: "Daily Edge Coffee",
    typeTag: "POV Routine",
    durationTag: "Medium Roast • 0:24",
    quote: '"Swapped my 2nd espresso for Daily Edge—smooth focus all morning with zero afternoon crash."',
    creator: "Maya Chen",
    handle: "@mayachen.wellness",
    initials: "MC",
    avatarBg: "#3A5A40",
    channel: "TikTok",
    frameBg: "linear-gradient(160deg, #3D2B1F 0%, #1E1610 100%)",
    dataSrc: "",
  },
  {
    id: "ugc-2",
    productTag: "Forest Guard Apple",
    typeTag: "Taste Test",
    durationTag: "Freeze-Dried Apple • 0:31",
    quote: '"Zero grassiness! Tasted like crisp green apple in cold water—finally a greens powder I don\'t dread."',
    creator: "Jordan Taylor",
    handle: "@jordantaylorfit",
    initials: "JT",
    avatarBg: "#588157",
    channel: "IG Reels",
    frameBg: "linear-gradient(160deg, #1E4430 0%, #10241A 100%)",
    dataSrc: "",
  },
  {
    id: "ugc-3",
    productTag: "Cleanse Core Mango",
    typeTag: "Gut Reset",
    durationTag: "Freeze-Dried Mango • 0:19",
    quote: '"Real freeze-dried mango flavor with prebiotics & fiber—super easy to keep up with every morning."',
    creator: "Lauren Reed",
    handle: "@laurenreed.daily",
    initials: "LR",
    avatarBg: "#344E41",
    channel: "TikTok",
    frameBg: "linear-gradient(160deg, #7A4B23 0%, #3E2511 100%)",
    dataSrc: "",
  },
  {
    id: "ugc-4",
    productTag: "Coconut Bowl + Glow",
    typeTag: "Aesthetic Bowl",
    durationTag: "Raspberry + Coconut Bowl • 0:27",
    quote: '"Scooping Raspberry Feminine Glow into the coconut bowl set feels like a cafe breakfast at home."',
    creator: "Sofia Patel",
    handle: "@sofiapatel.eats",
    initials: "SP",
    avatarBg: "#6D3549",
    channel: "IG Reels",
    frameBg: "linear-gradient(160deg, #5A283A 0%, #2C121B 100%)",
    dataSrc: "",
  },
  {
    id: "ugc-5",
    productTag: "40oz Tumbler + Scoop",
    typeTag: "Daily Carry",
    durationTag: "25ml Scoop + 40oz Cup • 0:22",
    quote: '"The 25ml walnut scoop hits the exact serving every time, and my iced drink stays cold all day."',
    creator: "Devon Brooks",
    handle: "@devonbrooks.active",
    initials: "DB",
    avatarBg: "#31494E",
    channel: "TikTok",
    frameBg: "linear-gradient(160deg, #1E3E46 0%, #0F2126 100%)",
    dataSrc: "",
  },
];

const VERIFIED_REVIEWS = [
  {
    badge: "✓ Verified Buyer",
    title: '"Finally a greens powder that doesn\'t taste like yard clippings"',
    body: '"I\'ve tried four greens powders and threw half of them out because of the chalky/stevia taste. Forest Guard with Freeze-Dried Green Apple is super refreshing and has zero fake sweetener aftertaste."',
    author: "Hannah W. • Austin, TX",
    product: "Forest Guard (Green Apple)",
  },
  {
    badge: "✓ Verified Subscriber",
    title: '"Steady morning focus without the 2 PM slump"',
    body: '"Picked Medium Roast for Daily Edge Coffee and switched to the monthly subscription after week one. Smooth, balanced flavor and my focus stays calm and locked in through back-to-back calls."',
    author: "Carlos M. • Denver, CO",
    product: "Daily Edge (Medium Roast)",
  },
  {
    badge: "✓ Verified Buyer",
    title: '"Gentle evening wind-down with zero morning grogginess"',
    body: '"Deep Rest in Blueberry helps me switch off after late work nights without feeling knocked out or groggy the next morning. Paired it with Reishi Calm Coffee in the AM/PM bundle."',
    author: "Rachel K. • Seattle, WA",
    product: "Deep Rest (Blueberry)",
  },
  {
    badge: "✓ Verified Buyer",
    title: '"Love the mango flavor + actual prebiotic fiber I can feel"',
    body: '"Cleanse Core with Organic Mango mixes easily and tastes like real fruit rather than candy syrup. Noticeably lighter digestion and way less bloating after lunch."',
    author: "Priya N. • Chicago, IL",
    product: "Cleanse Core (Mango)",
  },
];

const BUNDLE_CARDS = [
  {
    id: "am-pm-bundle",
    title: "AM / PM Complete Ritual Bundle",
    oldPrice: 83,
    price: 68,
    off: "18% OFF",
    perks: [
      "Daily Edge Mushroom Coffee (30 Cups)",
      "Deep Rest Blueberry Superfood",
      "Free 25ml Walnut & Steel Scoop",
    ],
    bg: "linear-gradient(180deg, #F5EAD8 0%, #EFE1C8 100%)",
    accent: "#3A5A40",
  },
  {
    id: "fruit-trio-bundle",
    title: "Beginner's Fruit Superfood Trio",
    oldPrice: 124,
    price: 99,
    off: "20% OFF",
    perks: [
      "Forest Guard (Green Apple) + Cleanse Core (Mango)",
      "Energy Pulse (Blood Orange) — 0g Added Sugar",
      "Free 40oz Insulated Ritual Tumbler",
    ],
    bg: "linear-gradient(180deg, #E8F2E8 0%, #D5E8D6 100%)",
    accent: "#588157",
  },
  {
    id: "coffee-lovers-bundle",
    title: "Mushroom Coffee Lovers Bundle",
    oldPrice: 154,
    price: 118,
    off: "23% OFF",
    perks: [
      "All 4 Functional Mushroom Coffees",
      "Choose Medium Roast or Dark Roast",
      "Free Vintage Washed Dad Cap",
    ],
    bg: "linear-gradient(180deg, #F2E7DC 0%, #E7D5C3 100%)",
    accent: "#3A5A40",
  },
  {
    id: "smoothie-bowl-kit",
    title: "Smoothie Bowl Aesthetic Kit",
    oldPrice: 115,
    price: 97,
    off: "15% OFF",
    perks: [
      "Feminine Glow (Raspberry) + Calm Rose (Strawberry)",
      "Organic Reclaimed Coconut Bowl & Spoon Set",
      "Zero Stevia Aftertaste",
    ],
    bg: "linear-gradient(180deg, #F9E5E7 0%, #F2CFD4 100%)",
    accent: "#9E3B55",
  },
  {
    id: "active-outdoor-kit",
    title: "Active Outdoor Ritual Kit",
    oldPrice: 139,
    price: 111,
    off: "20% OFF",
    perks: [
      "Forge Performance Coffee + Energy Pulse",
      "Washed Dad Cap + Everyday Canvas Tote",
      "Free US Priority Shipping",
    ],
    bg: "linear-gradient(180deg, #E5EEF0 0%, #D0E1E5 100%)",
    accent: "#344E41",
  },
];

const QUIZ_DATA = [
  {
    meta: "Step 1 of 5 • Morning Energy",
    q: "How do you want your mornings to feel?",
    opts: [
      "Sharp mental focus without caffeine jitters",
      "Clean gut & greens hydration first thing",
      "Calm, grounded energy with half the caffeine",
    ],
  },
  {
    meta: "Step 2 of 5 • Taste Preference",
    q: "Which flavor profile excites you most?",
    opts: [
      "Smooth Medium Roast or bold Dark Roast coffee",
      "Crisp real freeze-dried fruit (0g added sugar)",
      "Pure unflavored botanicals for smoothies",
    ],
  },
  {
    meta: "Step 3 of 5 • Digestion & Bloating",
    q: "How is your daily digestion?",
    opts: [
      "Smooth most days, just need steady energy",
      "Often bloated—need gentle fiber & probiotics",
      "Sensitive to acidic regular coffee",
    ],
  },
  {
    meta: "Step 4 of 5 • Movement",
    q: "What does your workout routine look like?",
    opts: [
      "Morning lift / run—need clean pre-workout endurance",
      "Pilates, yoga, or daily 10k walks",
      "Evening recovery & stretching",
    ],
  },
  {
    meta: "Step 5 of 5 • Evening Wind-Down",
    q: "How easily do you unwind at night?",
    opts: [
      "Mind races at 10 PM—need deep sleep support",
      "Sleep well, mostly optimizing daytime focus",
      "Looking for a caffeine-free evening ritual",
    ],
  },
];

export default function HomePage() {
  const { addItem, applyPromo } = useCart();
  const [cat, setCat] = useState<CatKey>("all");
  const [selectedVariants, setSelectedVariants] = useState<
    Record<string, string>
  >({});
  const [quizStep, setQuizStep] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const carouselRef = useRef<HTMLDivElement>(null);

  const toggleUgcVideo = (id: string) => {
    // Pause all other videos so only one plays at a time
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

  const scrollCarousel = (dir: -1 | 1) => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({ left: dir * 330, behavior: "smooth" });
  };

  const filteredProducts =
    cat === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === cat);

  const handleQuizOpt = () => {
    if (quizStep < QUIZ_DATA.length - 1) {
      setQuizStep((s) => s + 1);
    } else {
      setQuizDone(true);
      applyPromo("QUIZ15");
    }
  };

  return (
    <>
      <SiteHeader />

      {/* 2. Full-Bleed Editorial Hero Banner */}
      <section className="hero-banner">
        <div className="hero-banner-inner">
          <div className="hero-banner-content reveal in-view">
            <div className="hero-rating-row">
              <span className="hero-stars" aria-hidden="true">
                &#9733;&#9733;&#9733;&#9733;&#9733;
              </span>
              <span>4.9/5 &bull; 1,850+ Five-Star US Reviews</span>
            </div>

            <h1 className="hero-title">
              Daily Rituals, <i>Made Lighter.</i>
            </h1>

            <p className="hero-sub">
              Powered by 100% Organic Arabica mushroom coffee and real
              freeze-dried fruit superfoods for lasting energy, sharper focus,
              and effortless gut support.
            </p>

            <div className="hero-benefits">
              <div className="hero-benefit-item">
                <span className="hero-benefit-icon" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </span>
                <span>Sharp Focus</span>
              </div>
              <div className="hero-benefit-item">
                <span className="hero-benefit-icon" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                </span>
                <span>Clean Energy</span>
              </div>
              <div className="hero-benefit-item">
                <span className="hero-benefit-icon" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </span>
                <span>Gut Support</span>
              </div>
              <div className="hero-benefit-item">
                <span className="hero-benefit-icon" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                </span>
                <span>Deep Calm</span>
              </div>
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
                <strong>Free 25ml Walnut Scoop + 20% Off</strong>
                <span>Included with your first monthly subscription</span>
              </div>
            </div>

            <div className="hero-actions">
              <Link href="/shop" className="btn btn-terra">
                Shop All Rituals
              </Link>
              <a href="#quiz" className="btn btn-hero-outline">
                Take 1-Min Quiz
              </a>
            </div>

            <div className="hero-guarantee-row">
              <span>&#10003; Free US shipping on orders $50+</span>
              <span>&#10003; 30-Day Empty-Bag Guarantee</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Marquee Trust Strip */}
      <div className="marquee-wrap" aria-hidden="true">
        <div className="marquee-track">
          <span>100% Fruiting Body Mushrooms</span>
          <span>0g Added Sugar</span>
          <span>Organic Freeze-Dried Fruit Infusions</span>
          <span>Zero Stevia Aftertaste</span>
          <span>30-Day Empty-Bag Guarantee</span>
          <span>Free US Shipping $50+</span>
          <span>100% Fruiting Body Mushrooms</span>
          <span>0g Added Sugar</span>
          <span>Organic Freeze-Dried Fruit Infusions</span>
          <span>Zero Stevia Aftertaste</span>
          <span>30-Day Empty-Bag Guarantee</span>
          <span>Free US Shipping $50+</span>
        </div>
      </div>

      {/* 4. Solving the Superfood Taste Pain Point */}
      <section id="taste" className="section-wrap">
        <div className="section-intro reveal in-view">
          <div className="kicker">The Superfood Taste Problem — Solved</div>
          <h2 className="section-title">
            Great Formulas Shouldn&apos;t Taste Like Lawn Clippings.
          </h2>
          <p style={{ color: "var(--muted)", fontSize: "16px" }}>
            Across the greens and superfood category, the #1 reason customers
            quit is chalky bitterness or fake stevia sweeteners. Ritulite gives
            you two intentional tracks—real freeze-dried fruit or pure
            unflavored botanicals.
          </p>
        </div>

        <div className="taste-architect reveal in-view">
          <div className="track-card track-fruit">
            <div>
              <span className="kicker" style={{ marginBottom: "10px" }}>
                Beginner &amp; Taste-First Track
              </span>
              <h3
                className="serif"
                style={{ fontSize: "28px", marginBottom: "10px" }}
              >
                Organic Freeze-Dried Fruit Infusions
              </h3>
              <p style={{ fontSize: "14px", color: "var(--muted)" }}>
                Crafted with real organic freeze-dried fruit powders—
                <strong>0g added sugar</strong>, zero stevia aftertaste, and
                only ~2–5 kcal difference per scoop.
              </p>
              <div className="fruit-orbit">
                {[
                  "Green Apple",
                  "Mango",
                  "Blood Orange",
                  "Raspberry",
                  "Pineapple",
                  "Strawberry",
                  "Blueberry",
                ].map((f) => (
                  <span key={f} className="fruit-badge">
                    {f}
                  </span>
                ))}
              </div>
            </div>
            <a
              href="#catalog"
              className="btn btn-terra btn-sm"
              style={{ width: "fit-content" }}
              onClick={() => setCat("superfood")}
            >
              Shop Fruit Superfoods
            </a>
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
                Purist Botanical Track
              </span>
              <h3
                className="serif"
                style={{ fontSize: "28px", marginBottom: "10px" }}
              >
                Original Unflavored Blends
              </h3>
              <p
                style={{
                  fontSize: "14px",
                  color: "var(--muted)",
                  marginBottom: "22px",
                }}
              >
                Pure roots, fruiting-body mushrooms, prebiotic fibers, and plant
                extracts without fruit flavorings—ideal for green smoothies,
                overnight oats, or purists who prefer clean, unaltered
                botanicals.
              </p>
            </div>
            <a
              href="#catalog"
              className="btn btn-forest btn-sm"
              style={{ width: "fit-content" }}
              onClick={() => setCat("superfood")}
            >
              Explore Original Blends
            </a>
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
                Coffee Roast Precision
              </span>
              <h3
                className="serif"
                style={{ fontSize: "24px", marginTop: "2px" }}
              >
                Medium Roast &amp; Dark Roast Selection on Every Coffee
              </h3>
              <p
                style={{
                  fontSize: "13.5px",
                  color: "var(--muted)",
                  marginTop: "4px",
                }}
              >
                Pick smooth hazelnut-cocoa <strong>Medium Roast</strong> or
                bold, low-acid <strong>Dark Roast</strong> for hot brews or iced
                lattes.
              </p>
            </div>
            <a
              href="#catalog"
              className="btn btn-ghost btn-sm"
              onClick={() => setCat("coffee")}
            >
              Shop Mushroom Coffee
            </a>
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
              1-Minute Ritual Finder
            </div>
            <h2 className="section-title" style={{ color: "#fff" }}>
              Not Sure Where to Start? Take the 5-Step Quiz.
            </h2>
            <p
              style={{
                color: "#CFC9BD",
                fontSize: "15.5px",
                marginBottom: "22px",
              }}
            >
              Answer 5 quick questions across your daily routine, digestion,
              workouts, sleep, and taste preference to unlock a tailored product
              match plus an instant bundle discount code.
            </p>
            <div
              style={{
                display: "grid",
                gap: "10px",
                fontSize: "13px",
                color: "#DCD6CA",
              }}
            >
              <div>&#10003; Personalized AM/PM stack recommendation</div>
              <div>
                &#10003; Matched to your exact roast or freeze-dried fruit
                preference
              </div>
              <div>
                &#10003; Unlocks up to 18% Bundle Savings + Extra 10–15% Code
              </div>
            </div>
          </div>

          <div className="quiz-card-dark">
            {!quizDone ? (
              <div>
                <div className="step-dots">
                  {QUIZ_DATA.map((_, i) => (
                    <span
                      key={i}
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
                  {QUIZ_DATA[quizStep].meta}
                </div>
                <h3
                  className="serif"
                  style={{
                    fontSize: "25px",
                    fontWeight: 600,
                    marginBottom: "18px",
                    lineHeight: 1.25,
                  }}
                >
                  {QUIZ_DATA[quizStep].q}
                </h3>
                <div>
                  {QUIZ_DATA[quizStep].opts.map((opt) => (
                    <button
                      key={opt}
                      className="quiz-opt-dark"
                      onClick={handleQuizOpt}
                    >
                      <span>{opt}</span>
                      <span>&rarr;</span>
                    </button>
                  ))}
                </div>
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
                  Your Matched Ritual
                </div>
                <h3
                  className="serif"
                  style={{ fontSize: "26px", margin: "4px 0 8px" }}
                >
                  AM Focus + PM Deep Rest Stack
                </h3>
                <p
                  style={{
                    fontSize: "13.5px",
                    color: "var(--muted)",
                    marginBottom: "10px",
                  }}
                >
                  Crafted for smooth daytime focus without jitters and
                  caffeine-free evening recovery.
                </p>
                <p
                  style={{
                    fontSize: "14.5px",
                    fontWeight: 700,
                    marginBottom: "14px",
                  }}
                >
                  Recommended: Daily Edge Coffee + Deep Rest (Blueberry)
                </p>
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
                  Code QUIZ15 Applied (15% OFF)
                </div>
                <div
                  style={{
                    marginTop: "16px",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "10px",
                  }}
                >
                  <a href="#bundles" className="btn btn-forest btn-sm">
                    View Matched Bundle
                  </a>
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => {
                      setQuizStep(0);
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
            <div className="kicker">Curated Ritual Bundles &bull; Up To 23% Off</div>
            <h2 className="section-title" style={{ marginBottom: "4px" }}>
              Shop Our Best-Selling Bundles
            </h2>
            <p style={{ fontSize: "14px", color: "var(--muted)" }}>
              Swipe or use arrows to explore &bull; Free US shipping on orders $50+
            </p>
          </div>
        </div>

        <div ref={carouselRef} className="bundle-carousel-track reveal in-view">
          {BUNDLE_CARDS.map((b) => (
            <article key={b.id} className="bundle-card">
              <div className="bundle-art" style={{ background: b.bg }}>
                <svg width="200" height="160" viewBox="0 0 200 160" fill="none">
                  {/* Back Pouch Left */}
                  <rect x="22" y="22" width="66" height="96" rx="10" fill="#FFF" stroke={b.accent} strokeWidth="2" />
                  <text x="55" y="68" textAnchor="middle" fill={b.accent} fontFamily="Cormorant Garamond, serif" fontWeight="700" fontSize="11">Ritulite</text>
                  {/* Back Pouch Right */}
                  <rect x="112" y="22" width="66" height="96" rx="10" fill="#FFF" stroke={b.accent} strokeWidth="2" />
                  <text x="145" y="68" textAnchor="middle" fill={b.accent} fontFamily="Cormorant Garamond, serif" fontWeight="700" fontSize="11">Ritulite</text>
                  {/* Center Hero Pouch */}
                  <rect x="64" y="14" width="74" height="112" rx="12" fill="#FFF" stroke={b.accent} strokeWidth="2.5" />
                  <circle cx="101" cy="54" r="15" fill={b.accent} fillOpacity="0.14" />
                  <text x="101" y="58" textAnchor="middle" fill={b.accent} fontFamily="Cormorant Garamond, serif" fontWeight="700" fontSize="13">Ritulite</text>
                  <rect x="78" y="80" width="46" height="5" rx="2.5" fill={b.accent} fillOpacity="0.7" />
                  <rect x="85" y="92" width="32" height="8" rx="4" fill={b.accent} />
                </svg>
              </div>
              <div className="bundle-body">
                <div>
                  <h3 className="serif" style={{ fontSize: "24px", fontWeight: 700, color: "var(--charcoal)", lineHeight: 1.2 }}>
                    {b.title}
                  </h3>
                  <div className="bundle-price-row">
                    <span className="bundle-old-price">${b.oldPrice}</span>
                    <span className="bundle-new-price">${b.price}</span>
                    <span className="bundle-off-pill">{b.off}</span>
                  </div>
                  <ul className="bundle-perks">
                    {b.perks.map((perk) => (
                      <li key={perk}>
                        <span className="bundle-check">&#10003;</span>
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  className="bundle-atc"
                  onClick={() =>
                    addItem({
                      title: b.title,
                      variantTitle: b.off,
                      price: b.price,
                      quantity: 1,
                    })
                  }
                >
                  Add To Cart
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="carousel-nav">
          <button
            type="button"
            className="carousel-arrow"
            onClick={() => scrollCarousel(-1)}
            aria-label="Previous bundles"
          >
            &larr;
          </button>
          <button
            type="button"
            className="carousel-arrow"
            onClick={() => scrollCarousel(1)}
            aria-label="Next bundles"
          >
            &rarr;
          </button>
        </div>

        {/* UGC Video & Verified 5-Star Reviews Module */}
        <div className="ugc-section reveal in-view">
          <div>
            <div className="kicker">User Generated Content &bull; TikTok &amp; Instagram</div>
            <h2 className="section-title" style={{ marginBottom: "8px" }}>
              Real Morning Rituals From Creators &amp; Everyday Buyers
            </h2>
            <p style={{ fontSize: "14.5px", color: "var(--muted)", maxWidth: "620px" }}>
              Curated clips from TikTok &amp; Instagram showing how people mix Ritulite coffee and fruit superfoods into real routines—followed by verified 5-star customer reviews.
            </p>
            <div className="ugc-rating-pill">
              <span className="ugc-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
              <span>4.9 / 5 Average &bull; 1,850+ Verified 5-Star Ratings</span>
            </div>
          </div>

          <div className="ugc-video-grid">
            {UGC_VIDEOS.map((v) => {
              const isPlaying = playingId === v.id;
              return (
                <article key={v.id} className="ugc-card">
                  <div className="ugc-top-tags">
                    <span className="ugc-tag-pill">{v.productTag}</span>
                    <span className="ugc-tag-pill">{v.typeTag}</span>
                  </div>

                  <div className="video-frame" style={{ background: v.frameBg }}>
                    <video
                      ref={(el) => {
                        videoRefs.current[v.id] = el;
                      }}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      data-src={v.dataSrc}
                    />
                    <span className="video-duration-pill">{v.durationTag}</span>
                    <button
                      type="button"
                      className="video-play-btn"
                      onClick={() => toggleUgcVideo(v.id)}
                      aria-label={isPlaying ? `Pause ${v.creator} video` : `Play ${v.creator} video`}
                    >
                      {isPlaying ? "❚❚" : "▶"}
                    </button>
                    <p className="video-quote">
                      {isPlaying && !v.dataSrc
                        ? "Preview active — add .mp4 URL to data-src to stream video."
                        : v.quote}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="ugc-reviews-head">
            <h3 className="serif" style={{ fontSize: "24px", fontWeight: 700, color: "var(--charcoal)" }}>
              Verified 5-Star Customer Reviews
            </h3>
            <span style={{ fontSize: "12.5px", color: "var(--muted)" }}>
              Real feedback on taste, clean energy, sleep, and daily consistency
            </span>
          </div>

          <div className="ugc-reviews-grid">
            {VERIFIED_REVIEWS.map((r) => (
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
                <th>Key Criteria</th>
                <th>Ritulite (Coffee &amp; Superfoods)</th>
                <th>Regular Coffee</th>
                <th>Standard Greens Powders</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Taste &amp; Daily Adherence</strong>
                </td>
                <td className="hl-col">
                  &#10003; Organic freeze-dried fruit (0g added sugar) OR pure
                  Original
                </td>
                <td>&#10003; Familiar roast flavor</td>
                <td style={{ color: "#A93226" }}>
                  &#10005; Often grassy/chalky or heavy stevia aftertaste
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Energy &amp; Focus Profile</strong>
                </td>
                <td className="hl-col">
                  &#10003; Smooth focus with L-Theanine, adaptogens &amp;
                  mushrooms
                </td>
                <td style={{ color: "#A93226" }}>
                  &#10005; Sharp caffeine spike &amp; afternoon crash
                </td>
                <td style={{ color: "#A93226" }}>
                  &#10005; No coffee/adaptogen energy synergy
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Customization &amp; Savings</strong>
                </td>
                <td className="hl-col">
                  &#10003; Roast &amp; flavor choices + 20% monthly Save &amp;
                  Bundle deals
                </td>
                <td style={{ color: "#A93226" }}>
                  &#10005; Limited functional blends
                </td>
                <td style={{ color: "#A93226" }}>
                  &#10005; Single flavor rigidity
                </td>
              </tr>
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
          <div className="kicker">Bundle Savings &amp; Ingredient Science</div>
          <h2 className="section-title">
            Curated Bundles &amp; Wellness Journal
          </h2>
        </div>

        <div className="editorial-grid reveal in-view">
          <div className="ed-card">
            <span className="kicker">Save 15% – 20%</span>
            <h3 className="serif" style={{ fontSize: "26px" }}>
              High-Converting Ritual Bundles
            </h3>
            <ul className="ed-list">
              <li>
                <strong>AM / PM Complete Ritual Bundle (18% OFF):</strong> Daily
                Edge Coffee + Deep Rest (Blueberry) + Free 25ml Walnut Scoop.
              </li>
              <li>
                <strong>Beginner&apos;s Fruit Superfood Trio (20% OFF):</strong>{" "}
                Forest Guard (Green Apple) + Cleanse Core (Mango) + Energy Pulse
                (Blood Orange) + 40oz Tumbler.
              </li>
              <li>
                <strong>Smoothie Bowl Aesthetic Kit (15% OFF):</strong> Feminine
                Glow (Raspberry) + Calm Rose (Strawberry) + Organic Coconut Bowl
                Set.
              </li>
              <li>
                <strong>Active Outdoor Kit (20% OFF):</strong> Forge Performance
                Coffee + Energy Pulse + Washed Dad Cap + Canvas Tote.
              </li>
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
              SEO &amp; Education
            </span>
            <h3 className="serif" style={{ fontSize: "26px" }}>
              Wellness &amp; Ingredient Journal
            </h3>
            <ul className="ed-list">
              <li>
                <strong>
                  &ldquo;Why Do Greens Powders Taste Like Grass? How Freeze-Dried
                  Fruit Fixes Adherence&rdquo;
                </strong>
                <br />
                <span style={{ fontSize: "12px", color: "var(--muted)" }}>
                  Keywords: best tasting superfood powder, greens without stevia
                </span>
              </li>
              <li>
                <strong>
                  &ldquo;Fruiting Body vs. Mycelium: Choosing Real Mushroom
                  Coffee&rdquo;
                </strong>
                <br />
                <span style={{ fontSize: "12px", color: "var(--muted)" }}>
                  Keywords: fruiting body mushroom coffee, coffee without
                  jitters
                </span>
              </li>
              <li>
                <strong>
                  &ldquo;Magnesium Glycinate, Reishi &amp; L-Theanine for Calm
                  Sleep&rdquo;
                </strong>
                <br />
                <span style={{ fontSize: "12px", color: "var(--muted)" }}>
                  Keywords: calm sleep supplement powder, stress relief
                  adaptogens
                </span>
              </li>
              <li>
                <strong>
                  &ldquo;Psyllium Husk, Probiotics &amp; Gentle Gut
                  Health&rdquo;
                </strong>
                <br />
                <span style={{ fontSize: "12px", color: "var(--muted)" }}>
                  Keywords: daily fiber probiotic powder, gut cleanse superfood
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="fda-bar reveal in-view">
          <strong>*FDA Disclaimer &amp; Storage Compliance:</strong> These
          statements have not been evaluated by the Food and Drug
          Administration. These products are not intended to diagnose, treat,
          cure, or prevent any disease. Store in a cool, dry place away from
          direct sunlight; keep pouches tightly sealed and best used within 60
          days of opening.
        </div>
      </section>

      {/* 8. Footer */}
      <SiteFooter />
    </>
  );
}
