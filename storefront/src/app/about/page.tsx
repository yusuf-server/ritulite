import type { Metadata } from "next";
import Link from "next/link";
import "@/app/ritulite-home.css";
import "./ritulite-about.css";
import { SiteHeader } from "@/components/global/SiteHeader";
import { SiteFooter } from "@/components/global/SiteFooter";

export const metadata: Metadata = {
  title: "About Ritulite — Lighter Daily Rituals",
  description:
    "At Ritulite, we believe the best rituals are the ones you actually keep. Explore our story, standards, and functional superfood and mushroom coffee blends.",
};

// Replace this path with your real team / company group photo URL (e.g. https://cdn.ritulite.com/team.jpg)
const TEAM_PHOTO_URL = "https://cdn.ritulite.com/ritulite-memebers.jpeg";

const VALUES = [
  {
    num: "01",
    title: "Daily rituals, made lighter.",
    text: "We focus on formulas that deliver real functional support without unnecessary extras. No clutter. No overpromising. Just honest ingredients and clear benefits.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Intentional simplicity.",
    text: "Whether it’s a scoop of superfood powder or a cup of functional coffee, our products are made to fit into your morning, your afternoon, or your wind-down — not take it over.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Quality you can feel.",
    text: "We prioritize thoughtfully sourced ingredients, clean formulations, and transparent labeling so you know exactly what you’re putting into your body.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

const SUPPORT_AREAS = ["Energy", "Calm", "Focus", "Recovery", "Balance"];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />

      <main className="about-page">
        <div className="about-container">
          {/* 1. Editorial Hero */}
          <section className="about-hero">
            <span className="about-eyebrow">Our Philosophy</span>
            <h1 className="about-title">About Ritulite</h1>
            <p className="about-lead">
              At Ritulite, we believe the best rituals are the ones you actually
              keep.
            </p>
            <p className="about-intro">
              We create functional superfood powders and adaptogenic coffees
              designed to support your body and mind &mdash; without adding
              complexity to your day. Every product is built around a simple
              idea: daily wellness should feel light, intentional, and easy to
              return to.
            </p>
            <div className="about-hero-tags" aria-label="Core principles">
              <span>Operated by Ritulite LLC</span>
              <span>Clean Formulations</span>
              <span>Functional Blends</span>
              <span>Built for Real Life</span>
            </div>
          </section>

          {/* 2. Large Team / People Showcase */}
          <section className="about-team-section" aria-label="The Ritulite Team">
            <div className="about-team-frame">
              <img
                src={TEAM_PHOTO_URL}
                alt="The people behind Ritulite crafting daily superfood and mushroom coffee rituals"
              />
              <div className="about-team-scrim">
                <span className="about-team-kicker">The People Behind Ritulite</span>
                <h2 className="about-team-headline">
                  Formulators, coffee lovers &amp; everyday ritual builders.
                </h2>
                <p className="about-team-caption">
                  Behind every scoop and cup is a dedicated team obsessed with
                  ingredient synergy, honest labeling, and blends you genuinely
                  look forward to reaching for each day.
                </p>
              </div>
            </div>

            <div className="about-team-meta-bar">
              <div className="about-team-meta-item">
                <span className="about-team-meta-label">Product &amp; R&amp;D</span>
                <span className="about-team-meta-title">Purposeful Blends</span>
                <p className="about-team-meta-desc">
                  Every adaptogen, mushroom, and botanical is paired for how it
                  works together in your daily routine.
                </p>
              </div>
              <div className="about-team-meta-item">
                <span className="about-team-meta-label">Sourcing &amp; Quality</span>
                <span className="about-team-meta-title">Transparent Standards</span>
                <p className="about-team-meta-desc">
                  Clean raw ingredients, clear labels, and zero unnecessary
                  fillers &mdash; from farm sourcing to final pouch.
                </p>
              </div>
              <div className="about-team-meta-item">
                <span className="about-team-meta-label">Customer Care</span>
                <span className="about-team-meta-title">Real Human Support</span>
                <p className="about-team-meta-desc">
                  Questions about finding your ritual? Our team responds
                  personally at{" "}
                  <a
                    href="mailto:support@ritulite.com"
                    style={{
                      color: "var(--forest-deep)",
                      fontWeight: 600,
                      textDecoration: "underline",
                      textUnderlineOffset: "3px",
                    }}
                  >
                    support@ritulite.com
                  </a>
                  .
                </p>
              </div>
            </div>
          </section>

          {/* 3. Our Story */}
          <section className="about-story-card">
            <div>
              <div className="about-section-eyebrow">Our Story</div>
              <h2 className="about-section-title">
                Born from a quiet frustration.
              </h2>
              <div className="about-story-quote">
                &ldquo;Something that could slip naturally into the rhythm of
                real life.&rdquo;
              </div>
            </div>

            <div className="about-story-body">
              <p>
                Ritulite began with a quiet frustration. So many wellness
                products demanded too much &mdash; complicated routines,
                overwhelming ingredient lists, or results that felt distant. We
                wanted something different. Something that could slip naturally
                into the rhythm of real life.
              </p>
              <p>
                We started formulating with purpose: clean, functional
                ingredients chosen for how they work together, not just how they
                sound on a label. From vibrant superfood blends to thoughtfully
                crafted mushroom and adaptogen coffees, each product is designed
                to support a specific need &mdash; energy, calm, focus,
                recovery, or balance &mdash; while remaining simple to use.
              </p>
              <div className="about-need-pills" aria-label="Functional focus areas">
                {SUPPORT_AREAS.map((area) => (
                  <span key={area} className="about-need-pill">
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* 4. What We Stand For */}
          <section className="about-values-section">
            <div className="about-values-header">
              <div className="about-section-eyebrow">What We Stand For</div>
              <h2 className="about-section-title" style={{ marginBottom: 0 }}>
                Three promises in every pouch.
              </h2>
            </div>

            <div className="about-values-grid">
              {VALUES.map((item) => (
                <article key={item.num} className="about-value-card">
                  <div className="about-value-top">
                    <span className="about-value-icon">{item.icon}</span>
                    <span className="about-value-num">{item.num}</span>
                  </div>
                  <h3 className="about-value-title">{item.title}</h3>
                  <p className="about-value-text">{item.text}</p>
                </article>
              ))}
            </div>
          </section>

          {/* 5. Our Approach & Closing Welcome */}
          <section className="about-approach-band">
            <div className="about-approach-inner">
              <div className="about-section-eyebrow">Our Approach</div>
              <h2 className="about-section-title">
                Small, repeatable actions compound.
              </h2>
              <p className="about-approach-copy">
                We don&rsquo;t believe wellness has to be extreme to be
                effective. Instead, we create tools that help you show up more
                consistently &mdash; with better energy, clearer focus, calmer
                evenings, or stronger recovery. Small, repeatable actions
                compound. That&rsquo;s the real power of a ritual.
              </p>
              <p className="about-approach-copy">
                Ritulite is for people who want to feel better in their everyday
                lives &mdash; not just on perfect days.
              </p>

              <div className="about-approach-divider" aria-hidden="true" />

              <p className="about-welcome-small">
                Welcome to lighter daily rituals.
              </p>
              <h3 className="about-welcome-big">Welcome to Ritulite.</h3>

              <div className="about-cta-row">
                <Link href="/shop" className="about-cta-primary">
                  Shop All Rituals
                </Link>
                <Link href="/#quiz" className="about-cta-secondary">
                  Take the 1-Min Quiz
                </Link>
                <Link href="/contact" className="about-cta-secondary">
                  Contact Us
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
