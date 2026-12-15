"use client";

import React, { useState } from "react";
import Link from "next/link";
import "../ritulite-home.css";
import "./ritulite-checkout.css";
import { useCart, type CartItem } from "@/context/CartContext";

function SummaryContent({
  items,
  subtotal,
  discountCodeInput,
  setDiscountCodeInput,
  appliedPromo,
  onApplyPromo,
  discountAmount,
  shippingCost,
  totalAmount,
}: {
  items: CartItem[];
  subtotal: number;
  discountCodeInput: string;
  setDiscountCodeInput: (v: string) => void;
  appliedPromo: string | null;
  onApplyPromo: (e: React.FormEvent) => void;
  discountAmount: number;
  shippingCost: number;
  totalAmount: number;
}) {
  return (
    <div>
      <div className="ck-summary-items">
        {items.map((item) => (
          <div key={item.id} className="ck-summary-item">
            <div className="ck-thumb-wrap">
              {item.thumbnail ? (
                <img src={item.thumbnail} alt={item.title} />
              ) : (
                <svg
                  width="26"
                  height="30"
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
                </svg>
              )}
              <span className="ck-qty-badge">{item.quantity}</span>
            </div>

            <div className="ck-item-meta">
              <div className="ck-item-name">{item.title}</div>
              <div className="ck-item-var">{item.variantTitle}</div>
            </div>

            <div className="ck-item-price">
              ${(item.price * item.quantity).toFixed(2)}
            </div>
          </div>
        ))}
      </div>

      <form className="ck-discount-form" onSubmit={onApplyPromo}>
        <input
          type="text"
          value={discountCodeInput}
          onChange={(e) => setDiscountCodeInput(e.target.value)}
          placeholder="Discount code or gift card"
          className="ck-input"
          aria-label="Discount code"
        />
        <button type="submit" className="ck-discount-btn">
          Apply
        </button>
      </form>

      <div className="ck-cost-lines">
        <div className="ck-cost-row">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        {appliedPromo && discountAmount > 0 && (
          <div
            className="ck-cost-row"
            style={{ color: "var(--forest)", fontWeight: 600 }}
          >
            <span>Discount ({appliedPromo})</span>
            <span>&minus;${discountAmount.toFixed(2)}</span>
          </div>
        )}

        <div className="ck-cost-row">
          <span>Shipping</span>
          <span>
            {shippingCost === 0 ? "FREE" : `$${shippingCost.toFixed(2)}`}
          </span>
        </div>

        <div className="ck-cost-row">
          <span>Estimated taxes</span>
          <span>$0.00</span>
        </div>

        <div className="ck-cost-total">
          <span>Total</span>
          <div>
            <span className="ck-currency-tag">USD</span>
            <span>${totalAmount.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  const { items, subtotal, appliedPromo, applyPromo, updateCartEmail } = useCart();

  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(false);
  const [discountCodeInput, setDiscountCodeInput] = useState("");
  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">(
    "standard"
  );
  const [paymentMethod, setPaymentMethod] = useState<
    "card" | "paypal" | "afterpay"
  >("card");
  const [sameBilling, setSameBilling] = useState(true);
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [stateCode, setStateCode] = useState("");
  const [zip, setZip] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const discountRate =
    appliedPromo === "HOLIDAY20"
      ? 0.2
      : appliedPromo === "QUIZ15"
        ? 0.15
        : appliedPromo === "RITUAL10" || appliedPromo === "WELCOME10"
          ? 0.1
          : 0;
  const discountAmount = subtotal * discountRate;
  const standardShippingCost = subtotal >= 50 || subtotal === 0 ? 0 : 6.95;
  const shippingCost =
    shippingMethod === "express" ? 12.95 : standardShippingCost;
  const totalAmount = Math.max(0, subtotal - discountAmount + shippingCost);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = discountCodeInput.trim().toUpperCase();
    if (!code) return;
    applyPromo(code);
    setDiscountCodeInput("");
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="ck-shell">
        <header className="ck-topbar">
          <div className="ck-topbar-inner">
            <Link href="/" className="ck-brand">
              Ritulite
            </Link>
            <Link href="/shop" className="ck-bag-link">
              Continue Shopping
            </Link>
          </div>
        </header>

        <div className="ck-success-box">
          <div
            style={{
              width: "52px",
              height: "52px",
              margin: "0 auto 16px",
              borderRadius: "999px",
              background: "var(--forest)",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
            }}
          >
            &#10003;
          </div>
          <div
            style={{
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--terracotta)",
              marginBottom: "6px",
            }}
          >
            Order #RTL-1042 Confirmed
          </div>
          <h1
            className="serif"
            style={{
              fontSize: "34px",
              fontWeight: 700,
              color: "var(--charcoal)",
              marginBottom: "10px",
            }}
          >
            Thank you{firstName ? `, ${firstName}` : ""}!
          </h1>
          <p
            style={{
              fontSize: "14px",
              color: "var(--muted)",
              lineHeight: 1.6,
              marginBottom: "24px",
            }}
          >
            Your order summary (${totalAmount.toFixed(2)} USD) is ready for
            Medusa v2 payment session completion. A confirmation will be sent to{" "}
            <strong>{email || "your email"}</strong>.
          </p>
          <Link href="/shop" className="btn btn-forest">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="ck-shell">
      {/* Top Distraction-Free Header */}
      <header className="ck-topbar">
        <div className="ck-topbar-inner">
          <Link href="/" className="ck-brand">
            Ritulite
          </Link>
          <Link href="/cart" className="ck-bag-link" aria-label="Return to bag">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
            >
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span>Bag</span>
          </Link>
        </div>
      </header>

      {/* Mobile Collapsible Order Summary */}
      <div className="ck-mobile-summary-bar">
        <button
          type="button"
          className="ck-mobile-summary-toggle"
          aria-expanded={mobileSummaryOpen}
          onClick={() => setMobileSummaryOpen((v) => !v)}
        >
          <span>
            {mobileSummaryOpen ? "Hide order summary" : "Show order summary"}{" "}
            {mobileSummaryOpen ? "▴" : "▾"}
          </span>
          <strong style={{ fontSize: "16px", color: "var(--charcoal)" }}>
            ${totalAmount.toFixed(2)}
          </strong>
        </button>

        {mobileSummaryOpen && (
          <div className="ck-mobile-summary-panel">
            <SummaryContent
              items={items}
              subtotal={subtotal}
              discountCodeInput={discountCodeInput}
              setDiscountCodeInput={setDiscountCodeInput}
              appliedPromo={appliedPromo}
              onApplyPromo={handleApplyPromo}
              discountAmount={discountAmount}
              shippingCost={shippingCost}
              totalAmount={totalAmount}
            />
          </div>
        )}
      </div>

      {/* Main 2-Column Split */}
      <div className="ck-main-split">
        {/* Left Column: Express + Contact + Delivery + Shipping + Payment */}
        <div className="ck-left-col">
          <div className="ck-express-box">
            <div className="ck-express-label">Express checkout</div>
            <div className="ck-express-btns">
              <button
                type="button"
                className="ck-express-btn ck-express-shop"
                onClick={() => setOrderPlaced(true)}
              >
                Shop Pay
              </button>
              <button
                type="button"
                className="ck-express-btn ck-express-apple"
                onClick={() => setOrderPlaced(true)}
              >
                Apple Pay
              </button>
              <button
                type="button"
                className="ck-express-btn ck-express-gpay"
                onClick={() => setOrderPlaced(true)}
              >
                Google Pay
              </button>
            </div>
          </div>

          <div className="ck-or-divider">OR</div>

          <form onSubmit={handlePlaceOrder}>
            {/* Contact */}
            <section className="ck-section">
              <div className="ck-section-head">
                <h2 className="ck-section-title">Contact</h2>
                <Link href="/cart" className="ck-section-sub">
                  Edit bag
                </Link>
              </div>
              <div className="ck-field-grid">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => void updateCartEmail(email)}
                  placeholder="Email"
                  className="ck-input"
                  aria-label="Email"
                />
                <label className="ck-checkbox-row">
                  <input type="checkbox" defaultChecked />
                  <span>Email me with news and exclusive ritual offers</span>
                </label>
              </div>
            </section>

            {/* Delivery */}
            <section className="ck-section">
              <div className="ck-section-head">
                <h2 className="ck-section-title">Delivery</h2>
              </div>
              <div className="ck-field-grid">
                <select className="ck-select" defaultValue="US" aria-label="Country">
                  <option value="US">United States</option>
                  <option value="CA">Canada</option>
                  <option value="GB">United Kingdom</option>
                  <option value="DE">Germany</option>
                </select>

                <div className="ck-row-2">
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First name"
                    className="ck-input"
                  />
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Last name"
                    className="ck-input"
                  />
                </div>

                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Address"
                  className="ck-input"
                />
                <input
                  type="text"
                  placeholder="Apartment, suite, etc. (optional)"
                  className="ck-input"
                />

                <div className="ck-row-3">
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City"
                    className="ck-input"
                  />
                  <input
                    type="text"
                    required
                    value={stateCode}
                    onChange={(e) => setStateCode(e.target.value)}
                    placeholder="State"
                    className="ck-input"
                  />
                  <input
                    type="text"
                    required
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                    placeholder="ZIP code"
                    className="ck-input"
                  />
                </div>

                <input
                  type="tel"
                  placeholder="Phone (for delivery updates)"
                  className="ck-input"
                />
              </div>
            </section>

            {/* Shipping Method */}
            <section className="ck-section">
              <div className="ck-section-head">
                <h2 className="ck-section-title">Shipping method</h2>
              </div>

              <div className="ck-option-box">
                <div
                  role="button"
                  tabIndex={0}
                  className={`ck-option-row ${shippingMethod === "standard" ? "selected" : ""}`}
                  onClick={() => setShippingMethod("standard")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setShippingMethod("standard");
                    }
                  }}
                >
                  <div className="ck-option-left">
                    <span className="ck-radio-circle">
                      <span className="ck-radio-dot" />
                    </span>
                    <div>
                      <div style={{ fontWeight: 600 }}>
                        Standard US Shipping
                      </div>
                      <div style={{ fontSize: "12px", color: "var(--muted)" }}>
                        3&ndash;5 business days
                      </div>
                    </div>
                  </div>
                  <strong>
                    {standardShippingCost === 0
                      ? "FREE"
                      : `$${standardShippingCost.toFixed(2)}`}
                  </strong>
                </div>

                <div
                  role="button"
                  tabIndex={0}
                  className={`ck-option-row ${shippingMethod === "express" ? "selected" : ""}`}
                  onClick={() => setShippingMethod("express")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setShippingMethod("express");
                    }
                  }}
                >
                  <div className="ck-option-left">
                    <span className="ck-radio-circle">
                      <span className="ck-radio-dot" />
                    </span>
                    <div>
                      <div style={{ fontWeight: 600 }}>
                        Express Priority Shipping
                      </div>
                      <div style={{ fontSize: "12px", color: "var(--muted)" }}>
                        1&ndash;2 business days
                      </div>
                    </div>
                  </div>
                  <strong>$12.95</strong>
                </div>
              </div>
            </section>

            {/* Payment */}
            <section className="ck-section">
              <div className="ck-section-head">
                <h2 className="ck-section-title">Payment</h2>
                <span className="ck-section-sub">
                  All transactions are secure and encrypted.
                </span>
              </div>

              <div className="ck-option-box">
                <div
                  role="button"
                  tabIndex={0}
                  className={`ck-option-row ${paymentMethod === "card" ? "selected" : ""}`}
                  onClick={() => setPaymentMethod("card")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setPaymentMethod("card");
                    }
                  }}
                >
                  <div className="ck-option-left">
                    <span className="ck-radio-circle">
                      <span className="ck-radio-dot" />
                    </span>
                    <span style={{ fontWeight: 600 }}>Credit / Debit Card</span>
                  </div>
                  <span style={{ fontSize: "12px", color: "var(--muted)" }}>
                    VISA &bull; MC &bull; AMEX
                  </span>
                </div>

                {paymentMethod === "card" && (
                  <div className="ck-card-panel">
                    <input
                      type="text"
                      required
                      placeholder="Card number"
                      className="ck-input"
                    />
                    <div className="ck-row-2">
                      <input
                        type="text"
                        required
                        placeholder="Expiration date (MM / YY)"
                        className="ck-input"
                      />
                      <input
                        type="text"
                        required
                        placeholder="Security code"
                        className="ck-input"
                      />
                    </div>
                    <input
                      type="text"
                      required
                      placeholder="Name on card"
                      className="ck-input"
                    />
                    <label className="ck-checkbox-row">
                      <input
                        type="checkbox"
                        checked={sameBilling}
                        onChange={(e) => setSameBilling(e.target.checked)}
                      />
                      <span>Use shipping address as billing address</span>
                    </label>
                  </div>
                )}

                <div
                  role="button"
                  tabIndex={0}
                  className={`ck-option-row ${paymentMethod === "paypal" ? "selected" : ""}`}
                  onClick={() => setPaymentMethod("paypal")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setPaymentMethod("paypal");
                    }
                  }}
                >
                  <div className="ck-option-left">
                    <span className="ck-radio-circle">
                      <span className="ck-radio-dot" />
                    </span>
                    <span style={{ fontWeight: 600 }}>PayPal</span>
                  </div>
                </div>

                <div
                  role="button"
                  tabIndex={0}
                  className={`ck-option-row ${paymentMethod === "afterpay" ? "selected" : ""}`}
                  onClick={() => setPaymentMethod("afterpay")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setPaymentMethod("afterpay");
                    }
                  }}
                >
                  <div className="ck-option-left">
                    <span className="ck-radio-circle">
                      <span className="ck-radio-dot" />
                    </span>
                    <span style={{ fontWeight: 600 }}>
                      Afterpay (4 interest-free payments)
                    </span>
                  </div>
                </div>
              </div>
            </section>

            <button type="submit" className="ck-pay-btn">
              Pay now &middot; ${totalAmount.toFixed(2)}
            </button>
          </form>

          <footer className="ck-footer-links">
            <a href="#refund">Refund policy</a>
            <a href="#shipping">Shipping policy</a>
            <a href="#privacy">Privacy policy</a>
            <a href="#terms">Terms of service</a>
          </footer>
        </div>

        {/* Right Column: Sticky Order Summary */}
        <aside className="ck-right-col" aria-label="Order summary">
          <div className="ck-right-sticky">
            <SummaryContent
              items={items}
              subtotal={subtotal}
              discountCodeInput={discountCodeInput}
              setDiscountCodeInput={setDiscountCodeInput}
              appliedPromo={appliedPromo}
              onApplyPromo={handleApplyPromo}
              discountAmount={discountAmount}
              shippingCost={shippingCost}
              totalAmount={totalAmount}
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
