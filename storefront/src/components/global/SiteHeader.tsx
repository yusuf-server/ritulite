"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

export function SiteHeader() {
  const { itemCount, setIsCartOpen, setIsSpinOpen } = useCart();
  const { isAuthenticated, user } = useAuth();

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
      </div>
    </>
  );
}
