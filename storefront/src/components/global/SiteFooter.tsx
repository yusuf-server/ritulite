"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export function SiteFooter() {
  const { setIsCartOpen, setIsSpinOpen, applyPromo } = useCart();
  const [footerEmail, setFooterEmail] = useState("");
  const [footerSubbed, setFooterSubbed] = useState(false);

  return (
    <footer className="ritulite-footer">
      <div className="footer-container">
        <div className="footer-arch-wrap">
          <svg
            className="footer-arch-svg"
            viewBox="0 0 500 145"
            aria-label="RITULITE"
            role="img"
          >
            <defs>
              <path id="rituliteArchPath" d="M 38,132 Q 250,26 462,132" />
            </defs>
            <text
              fill="#FFFFFF"
              fontFamily="'Cormorant Garamond', Georgia, serif"
              fontSize="68"
              fontWeight="700"
              letterSpacing="7"
            >
              <textPath
                href="#rituliteArchPath"
                startOffset="50%"
                textAnchor="middle"
              >
                RITULITE
              </textPath>
            </text>
            <text
              x="442"
              y="88"
              fill="#FFFFFF"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontSize="18"
              fontWeight="600"
            >
              &reg;
            </text>
          </svg>
        </div>

        <div className="footer-main-grid">
          <div className="footer-left-col">
            <div className="footer-newsletter-box">
              <div className="footer-eyebrow">10% OFF YOUR FIRST ORDER</div>
              <form
                className="footer-email-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!footerEmail.trim()) return;
                  applyPromo("RITUAL10");
                  setFooterSubbed(true);
                  setFooterEmail("");
                }}
              >
                <input
                  type="email"
                  required
                  value={footerEmail}
                  onChange={(e) => setFooterEmail(e.target.value)}
                  placeholder="Your email address"
                  className="footer-email-input"
                  aria-label="Your email address"
                />
                <button
                  type="submit"
                  className="footer-email-submit"
                  aria-label="Subscribe for 10% off"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <polyline points="14 6 20 12 14 18" />
                  </svg>
                </button>
              </form>
              {footerSubbed && (
                <div className="footer-sub-msg">
                  &#10003; Welcome! Code RITUAL10 (10% OFF) applied to your bag.
                </div>
              )}
            </div>

            <div className="footer-meta-block">
              <div className="footer-socials" aria-label="Social Media">
                <a href="#instagram" aria-label="Instagram">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a href="#youtube" aria-label="YouTube">
                  <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                  </svg>
                </a>
                <a href="#tiktok" aria-label="TikTok">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                </a>
                <a href="#facebook" aria-label="Facebook">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
                  </svg>
                </a>
              </div>

              <button type="button" className="footer-country-btn">
                <span>United States</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
            </div>
          </div>

          <nav className="footer-nav-cols" aria-label="Footer Navigation">
            <div>
              <div className="footer-col-title">SHOP</div>
              <ul className="footer-col-list">
                <li>
                  <Link href="/shop?cat=coffee">Mushroom Coffee</Link>
                </li>
                <li>
                  <Link href="/shop?cat=superfood">Fruit Superfoods</Link>
                </li>
                <li>
                  <Link href="/#bundles">Ritual Bundles</Link>
                </li>
                <li>
                  <Link href="/shop">Shop All</Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="footer-col-title">LEARN</div>
              <ul className="footer-col-list">
                <li>
                  <Link href="/#catalog">Reviews</Link>
                </li>
                <li>
                  <Link href="/#taste">Product Quality</Link>
                </li>
                <li>
                  <Link href="/#quiz">1-Min Quiz</Link>
                </li>
                <li>
                  <Link href="/#journal">Blog</Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="footer-col-title">SUPPORT</div>
              <ul className="footer-col-list">
                <li>
                  <a href="mailto:support@ritulite.com">support@ritulite.com</a>
                </li>
                <li>
                  <Link href="/shop#faq">FAQ</Link>
                </li>
                <li>
                  <Link href="/shipping-policy">Shipping Policy</Link>
                </li>
                <li>
                  <Link href="/refund-policy">Refund &amp; Returns</Link>
                </li>
                <li>
                  <button type="button" onClick={() => setIsCartOpen(true)}>
                    Account / Bag
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <div className="footer-col-title">INQUIRIES</div>
              <ul className="footer-col-list">
                <li>
                  <Link href="/#bundles">Partners Zone</Link>
                </li>
                <li>
                  <Link href="/#bundles">Affiliate Program</Link>
                </li>
                <li>
                  <Link href="/#bundles">Wholesale</Link>
                </li>
                <li>
                  <Link href="/#bundles">Store Locator</Link>
                </li>
                <li>
                  <button type="button" onClick={() => setIsSpinOpen(true)}>
                    Refer A Friend
                  </button>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="footer-legal-row">
          <div>
            <div className="footer-copy">
              &copy;2026 Ritulite. All rights reserved.
            </div>
            <div className="footer-policy-links">
              <Link href="/privacy-policy">Privacy Policy</Link>
              <span>|</span>
              <Link href="/terms">Terms &amp; Conditions</Link>
              <span>|</span>
              <Link href="/refund-policy">Refund &amp; Return Policy</Link>
              <span>|</span>
              <Link href="/shipping-policy">Shipping Policy</Link>
              <span>|</span>
              <Link href="/privacy-policy#ccpa">
                Do Not Sell My Personal Information
              </Link>
            </div>
          </div>

          <p className="footer-disclaimer-fine">
            The statements made on this website have not been evaluated by the
            FDA (U.S. Food &amp; Drug Administration). The products sold on
            this website are not intended to diagnose, treat, cure, or prevent
            any disease. The information provided by this website or this
            company is not a substitute for a face-to-face consultation with
            your physician, and should not be construed as individual medical
            advice. Free US shipping applies on orders $50+. Subscribe &amp;
            Save 20% renews monthly and includes a complimentary 25ml walnut
            scoop on your first subscription shipment; cancel or skip anytime.
            Bundles are already discounted and cannot be combined with other
            promo codes unless stated at checkout.
          </p>
        </div>
      </div>
    </footer>
  );
}
