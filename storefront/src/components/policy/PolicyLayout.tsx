"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "@/app/ritulite-home.css";
import "./ritulite-policy.css";
import { SiteHeader } from "@/components/global/SiteHeader";
import { SiteFooter } from "@/components/global/SiteFooter";

const POLICY_LINKS = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/refund-policy", label: "Refund & Returns" },
  { href: "/shipping-policy", label: "Shipping Policy" },
];

interface PolicyLayoutProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  lastUpdated?: string;
  children: React.ReactNode;
}

export function PolicyLayout({
  eyebrow,
  title,
  subtitle,
  lastUpdated = "December 29, 2026",
  children,
}: PolicyLayoutProps) {
  const pathname = usePathname();

  return (
    <>
      <SiteHeader />

      <main className="policy-page">
        <div className="policy-container">
          <header className="policy-hero">
            <div className="policy-eyebrow">{eyebrow}</div>
            <h1 className="policy-title">{title}</h1>
            <div className="policy-meta">
              <span>{subtitle}</span>
              <span>&bull;</span>
              <span>Last updated: {lastUpdated}</span>
            </div>
          </header>

          <div className="policy-grid">
            <nav className="policy-nav" aria-label="Legal policies">
              <div className="policy-nav-label">Policies</div>
              {POLICY_LINKS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`policy-nav-link ${isActive ? "active" : ""}`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <span>{item.label}</span>
                    {isActive && <span aria-hidden="true">&rarr;</span>}
                  </Link>
                );
              })}
            </nav>

            <div className="policy-card">
              <article className="policy-article">{children}</article>

              <div className="policy-contact-card">
                <div>
                  <h3>Need help with an order or policy question?</h3>
                  <p>
                    Our customer care team responds within 1 business day
                    (Monday–Friday, 9 AM – 6 PM ET).
                  </p>
                </div>
                <a
                  href="mailto:support@ritulite.com"
                  className="policy-contact-btn"
                >
                  support@ritulite.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
