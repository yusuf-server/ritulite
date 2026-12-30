"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

// Replace these image URLs with your own photos (e.g. https://cdn.ritulite.com/...)
const ABOUT_MENU_ITEMS = [
  {
    href: "/about",
    label: "About Us",
    image: "/images/hero-ritulite.png",
    alt: "The people and story behind Ritulite",
  },
  {
    href: "/contact",
    label: "Contact Us",
    image: "/images/hero-ritulite.png",
    alt: "Reach out to the Ritulite care team",
  },
];

export function SiteHeader() {
  const { itemCount, setIsCartOpen, setIsSpinOpen } = useCart();
  const { isAuthenticated, user } = useAuth();
  const [aboutOpen, setAboutOpen] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openAboutMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setAboutOpen(true);
  };

  const scheduleCloseAboutMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setAboutOpen(false);
    }, 150);
  };

  const closeAboutImmediately = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setAboutOpen(false);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAboutOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  return (
    <>
      <div className="top-ribbon" id="topRibbon">
        Free US Shipping $50+ &nbsp;&middot;&nbsp;{" "}
        <span>Subscribe &amp; Save 20%</span> &nbsp;&middot;&nbsp; Free Walnut
        Scoop on Your First Order
      </div>

      <div className="header-shell">
        <header className="pill-nav">
          <Link href="/" className="brand-lockup">
            <span className="brand-name">Ritulite</span>
            <span className="brand-tag">Daily Rituals</span>
          </Link>

          <nav className="nav-links" aria-label="Primary">
            <Link href="/#taste">Why Ritulite</Link>
            <Link href="/#quiz">1-Min Quiz</Link>
            <Link href="/shop">Shop (37 SKUs)</Link>
            <Link href="/#bundles">Bundles</Link>
            <div
              className={`nav-mega-trigger${aboutOpen ? " is-open" : ""}`}
              onMouseEnter={openAboutMenu}
              onMouseLeave={scheduleCloseAboutMenu}
              onFocus={openAboutMenu}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  scheduleCloseAboutMenu();
                }
              }}
            >
              <Link
                href="/about"
                className="nav-mega-link"
                aria-expanded={aboutOpen}
                aria-haspopup="true"
                onClick={closeAboutImmediately}
              >
                <span>About</span>
                <svg
                  className="nav-mega-chevron"
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </Link>
            </div>
            <Link href="/#journal">Journal</Link>
          </nav>

          <div className="nav-right">
            <button
              type="button"
              className="btn btn-terra btn-sm desktop-spin"
              onClick={() => setIsSpinOpen(true)}
            >
              Spin &amp; Win
            </button>
            <Link
              href={isAuthenticated ? "/account" : "/login"}
              className="circle-btn"
              aria-label={isAuthenticated ? "Account" : "Sign in"}
              title={isAuthenticated ? `${user?.firstName || "Account"}` : "Sign in"}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
              </svg>
              {isAuthenticated && (
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: "2px",
                    right: "2px",
                    width: "8px",
                    height: "8px",
                    borderRadius: "999px",
                    background: "var(--forest)",
                    border: "1.5px solid #fff",
                  }}
                />
              )}
            </Link>
            <button
              type="button"
              className="circle-btn"
              onClick={() => setIsCartOpen(true)}
              aria-label="Open Bag"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <path d="M16 10a4 4 0 0 1-8 0"></path>
              </svg>
              <span className="bag-dot" id="bagCount">
                {itemCount}
              </span>
            </button>
          </div>
        </header>

        <div
          className={`about-mega-wrap${aboutOpen ? " is-open" : ""}`}
          onMouseEnter={openAboutMenu}
          onMouseLeave={scheduleCloseAboutMenu}
          aria-hidden={!aboutOpen}
        >
          <div className="about-mega-panel" role="menu" aria-label="About menu">
            <div className="about-mega-grid">
              {ABOUT_MENU_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  role="menuitem"
                  className="about-mega-card"
                  tabIndex={aboutOpen ? 0 : -1}
                  onClick={closeAboutImmediately}
                >
                  <div className="about-mega-img-wrap">
                    <img src={item.image} alt={item.alt} />
                  </div>
                  <span className="about-mega-label">{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
