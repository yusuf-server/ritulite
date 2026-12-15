"use client";

import React, { useState } from "react";
import Link from "next/link";
import "../ritulite-home.css";
import "./ritulite-cart.css";
import { SiteHeader } from "@/components/global/SiteHeader";
import { SiteFooter } from "@/components/global/SiteFooter";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const {
    items,
    updateQuantity,
    removeItem,
    subtotal,
    itemCount,
    freeShippingProgress,
    amountToFreeShipping,
    appliedPromo,
    applyPromo,
  } = useCart();

  const [promoInput, setPromoInput] = useState("");
  const unlockedFreeShipping = amountToFreeShipping <= 0;

  const discountRate =
    appliedPromo === "HOLIDAY20"
      ? 0.2
      : appliedPromo === "QUIZ15"
        ? 0.15
        : appliedPromo === "RITUAL10" || appliedPromo === "WELCOME10"
          ? 0.1
          : 0;
  const discountAmount = subtotal * discountRate;
  const estimatedTotal = Math.max(0, subtotal - discountAmount);

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    applyPromo(code);
    setPromoInput("");
  };

  return (
    <>
      <SiteHeader />

      <main className="cart-page">
        <div className="cart-container">
          <div className="cart-header">
            <div>
              <div className="cart-eyebrow">YOUR RITUAL BAG</div>
              <h1 className="cart-h1">
                Shopping Bag ({itemCount} {itemCount === 1 ? "item" : "items"})
              </h1>
            </div>
            <Link href="/shop" className="cart-continue">
              &larr; Continue Shopping
            </Link>
          </div>

          {items.length === 0 ? (
            <div className="cart-empty">
              <h2
                className="serif"
                style={{
                  fontSize: "32px",
                  fontWeight: 700,
                  color: "var(--forest)",
                  marginBottom: "8px",
                }}
              >
                Your ritual bag is empty
              </h2>
              <p
                style={{
                  fontSize: "14.5px",
                  color: "var(--muted)",
                  marginBottom: "24px",
                }}
              >
                Explore our organic mushroom coffees and freeze-dried fruit
                superfoods.
              </p>
              <Link href="/shop" className="btn btn-forest">
                Explore All Rituals
              </Link>
            </div>
          ) : (
            <>
              <div className="cart-shipping-banner">
                <div className="cart-shipping-text">
                  {unlockedFreeShipping
                    ? "You've unlocked FREE US Priority Shipping!"
                    : `Add $${amountToFreeShipping.toFixed(2)} more to unlock FREE US Shipping ($50+)`}
                </div>
                <div className="cart-shipping-track">
                  <div
                    className="cart-shipping-fill"
                    style={{ width: `${freeShippingProgress}%` }}
                  />
                </div>
              </div>

              <div className="cart-grid">
                <div className="cart-items-col">
                  {items.map((item) => (
                    <article key={item.id} className="cart-item-card">
                      <div className="cart-item-thumb">
                        {item.thumbnail ? (
                          <img src={item.thumbnail} alt={item.title} />
                        ) : (
                          <svg
                            width="32"
                            height="36"
                            viewBox="0 0 28 32"
                            fill="none"
                            aria-hidden="true"
                          >
                            <rect
                              x="4"
                              y="3"
                              width="20"
                              height="26"
                              rx="4"
                              fill="#FFFFFF"
                              stroke="#3A5A40"
                              strokeWidth="1.6"
                            />
                            <circle
                              cx="14"
                              cy="13"
                              r="4.5"
                              fill="#E9EDE2"
                              stroke="#588157"
                              strokeWidth="1.2"
                            />
                            <rect
                              x="8"
                              y="21"
                              width="12"
                              height="3"
                              rx="1.5"
                              fill="#3A5A40"
                            />
                          </svg>
                        )}
                      </div>

                      <div className="cart-item-info">
                        <div>
                          <div className="cart-item-top">
                            <h2 className="cart-item-title">{item.title}</h2>
                            <button
                              type="button"
                              className="cart-item-remove"
                              onClick={() => removeItem(item.id)}
                            >
                              Remove
                            </button>
                          </div>
                          <div className="cart-item-variant">
                            <span>{item.variantTitle}</span>
                            {item.isSubscription && (
                              <span className="cart-sub-badge">
                                Subscribe &amp; Save 20%
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="cart-item-bottom">
                          <div className="cart-qty-pill">
                            <button
                              type="button"
                              className="cart-qty-btn"
                              onClick={() => updateQuantity(item.id, -1)}
                              aria-label={`Decrease quantity of ${item.title}`}
                            >
                              &minus;
                            </button>
                            <span className="cart-qty-val">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              className="cart-qty-btn"
                              onClick={() => updateQuantity(item.id, 1)}
                              aria-label={`Increase quantity of ${item.title}`}
                            >
                              +
                            </button>
                          </div>

                          <div className="cart-item-price">
                            ${(item.price * item.quantity).toFixed(2)}
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                <aside className="cart-summary-card">
                  <h2 className="cart-summary-title">Order Summary</h2>

                  <form className="cart-promo-form" onSubmit={handlePromoSubmit}>
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo code (e.g. RITUAL10)"
                      className="cart-promo-input"
                      aria-label="Promo code"
                    />
                    <button type="submit" className="cart-promo-btn">
                      Apply
                    </button>
                  </form>

                  {appliedPromo && (
                    <div className="cart-promo-active">
                      <span>Code Applied: {appliedPromo}</span>
                      <span>&#10003; Active</span>
                    </div>
                  )}

                  <div className="cart-totals">
                    <div className="cart-total-row">
                      <span>Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div
                        className="cart-total-row"
                        style={{ color: "var(--forest)", fontWeight: 600 }}
                      >
                        <span>Discount ({appliedPromo})</span>
                        <span>&minus;${discountAmount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="cart-total-row">
                      <span>US Shipping</span>
                      <span>
                        {unlockedFreeShipping
                          ? "FREE"
                          : "Calculated at checkout"}
                      </span>
                    </div>
                    <div className="cart-total-row cart-total-grand">
                      <span>Estimated Total</span>
                      <span style={{ color: "var(--forest)" }}>
                        ${estimatedTotal.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <Link href="/checkout" className="cart-checkout-btn">
                    Proceed to Checkout &rarr;
                  </Link>

                  <p className="cart-trust-note">
                    30-Day Empty-Bag Guarantee &bull; Cancel subscriptions
                    anytime
                  </p>
                </aside>
              </div>
            </>
          )}
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
