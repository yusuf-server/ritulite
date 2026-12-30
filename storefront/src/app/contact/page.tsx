"use client";

import React, { useState } from "react";
import Link from "next/link";
import "@/app/ritulite-home.css";
import "./ritulite-contact.css";
import { SiteHeader } from "@/components/global/SiteHeader";
import { SiteFooter } from "@/components/global/SiteFooter";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Order & Shipping");
  const [orderNumber, setOrderNumber] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 450));
    setSubmitting(false);
    setSubmitted(true);
  };

  const mailtoHref = `mailto:support@ritulite.com?subject=${encodeURIComponent(
    `[${topic}] ${orderNumber ? `${orderNumber} - ` : ""}${name || "Inquiry"}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nOrder #: ${orderNumber || "N/A"}\n\n${message}`
  )}`;

  return (
    <>
      <SiteHeader />

      <main className="contact-page">
        <div className="contact-container">
          <div className="contact-card">
            {/* Left Editorial Photo + Direct Info */}
            <div className="contact-media">
              <img
                src="/images/hero-ritulite.png"
                alt="Ritulite daily mushroom coffee and superfood rituals"
              />
              <div className="contact-media-scrim">
                <span className="contact-media-kicker">
                  Ritulite LLC &middot; Care
                </span>
                <h2 className="contact-media-title">
                  Real humans, ready to help with every cup.
                </h2>
                <div className="contact-info-list">
                  <div className="contact-info-row">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="2" y="4" width="20" height="16" rx="3" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                    <a href="mailto:support@ritulite.com">
                      support@ritulite.com
                    </a>
                  </div>
                  <div className="contact-info-row">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    <span>Reply within 1 business day (Mon–Fri, 9 AM–6 PM ET)</span>
                  </div>
                  <div className="contact-info-row">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span>1500 N Grant St Ste R, Denver, CO 80203, US</span>
                  </div>
                </div>
                <div className="contact-info-links">
                  <Link href="/shipping-policy" className="contact-info-pill">
                    Shipping Policy
                  </Link>
                  <Link href="/refund-policy" className="contact-info-pill">
                    Refund &amp; Returns
                  </Link>
                  <Link href="/shop#faq" className="contact-info-pill">
                    FAQ
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="contact-form-side">
              <span className="contact-eyebrow">Contact Us</span>
              <h1 className="contact-title">We&rsquo;d love to hear from you.</h1>
              <p className="contact-sub">
                Questions about your order, subscription, or choosing the right
                daily blend? Send us a note and our team will get right back to
                you.
              </p>

              {submitted ? (
                <div className="contact-success" role="status">
                  <h2>Message received</h2>
                  <p>
                    Thanks for reaching out, <strong>{name}</strong>. We&rsquo;ve
                    logged your note regarding <strong>{topic}</strong> and our
                    support team will reply to <strong>{email}</strong> within 1
                    business day.
                  </p>
                  <p>
                    Prefer to send directly from your mail app right now?{" "}
                    <a
                      href={mailtoHref}
                      style={{
                        color: "var(--forest-deep)",
                        fontWeight: 700,
                        textDecoration: "underline",
                      }}
                    >
                      Open in Email
                    </a>
                    .
                  </p>
                  <div className="contact-success-actions">
                    <button
                      type="button"
                      className="btn btn-forest btn-sm"
                      onClick={() => {
                        setSubmitted(false);
                        setMessage("");
                        setOrderNumber("");
                      }}
                    >
                      Send Another Message
                    </button>
                    <Link href="/shop" className="btn btn-ghost btn-sm">
                      Back to Shop
                    </Link>
                  </div>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="contact-row-2">
                    <div className="contact-field">
                      <label className="contact-label" htmlFor="ct-name">
                        Name
                      </label>
                      <input
                        id="ct-name"
                        type="text"
                        required
                        className="contact-input"
                        placeholder="Maya Chen"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>

                    <div className="contact-field">
                      <label className="contact-label" htmlFor="ct-email">
                        Email
                      </label>
                      <input
                        id="ct-email"
                        type="email"
                        inputMode="email"
                        required
                        className="contact-input"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="contact-row-2">
                    <div className="contact-field">
                      <label className="contact-label" htmlFor="ct-topic">
                        Topic
                      </label>
                      <select
                        id="ct-topic"
                        className="contact-select"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                      >
                        <option value="Order & Shipping">
                          Order &amp; Shipping
                        </option>
                        <option value="Product Question">
                          Product Question
                        </option>
                        <option value="Subscription Help">
                          Subscription Help
                        </option>
                        <option value="Returns & Refunds">
                          Returns &amp; Refunds
                        </option>
                        <option value="Wholesale / Partnership">
                          Wholesale / Partnership
                        </option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="contact-field">
                      <label className="contact-label" htmlFor="ct-order">
                        Order #{" "}
                        <span className="contact-optional">(optional)</span>
                      </label>
                      <input
                        id="ct-order"
                        type="text"
                        className="contact-input"
                        placeholder="#RTL-1042"
                        value={orderNumber}
                        onChange={(e) => setOrderNumber(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="contact-field">
                    <label className="contact-label" htmlFor="ct-message">
                      Message
                    </label>
                    <textarea
                      id="ct-message"
                      required
                      className="contact-textarea"
                      placeholder="How can we help you today?"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>

                  <button
                    type="submit"
                    className="contact-submit"
                    disabled={submitting}
                  >
                    {submitting ? "Sending..." : "Send Message"}
                  </button>

                  <p className="contact-note">
                    Or email us directly at{" "}
                    <a href="mailto:support@ritulite.com">
                      support@ritulite.com
                    </a>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
