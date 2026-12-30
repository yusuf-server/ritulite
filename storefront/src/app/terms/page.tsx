import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PolicyLayout } from "@/components/policy/PolicyLayout";

export const metadata: Metadata = {
  title: "Terms of Service | Ritulite",
  description:
    "Terms and Conditions governing use of the Ritulite storefront, customer accounts, subscriptions, orders, and disclaimers.",
};

export default function TermsPage() {
  return (
    <Suspense fallback={null}>
      <PolicyLayout
        eyebrow="Legal & Compliance"
        title="Terms of Service"
        subtitle="Terms & Conditions for ritulite.com"
      >
        <div className="policy-callout">
          By accessing <strong>https://ritulite.com</strong> or placing an order
          with <strong>Ritulite LLC</strong> (&ldquo;Ritulite&rdquo;), you agree
          to these Terms of Service, our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>,{" "}
          <Link href="/refund-policy">Refund &amp; Return Policy</Link>, and{" "}
          <Link href="/shipping-policy">Shipping Policy</Link>.
        </div>

        <section>
          <h2>1. Eligibility &amp; Store Use</h2>
          <p>
            You must be at least 18 years old (or the age of majority in your
            jurisdiction) to create an account or make a purchase. You agree to
            use the site solely for lawful personal shopping and not to attempt
            to disrupt, scrape, reverse-engineer, or abuse our systems or
            promotional codes.
          </p>
        </section>

        <section>
          <h2>2. Customer Accounts &amp; Security</h2>
          <ul>
            <li>
              You are responsible for maintaining the confidentiality of your
              account email, password, and all activity performed under your
              account.
            </li>
            <li>
              You agree to provide accurate, current, and complete billing,
              shipping, and contact information for all orders.
            </li>
            <li>
              We reserve the right to suspend or terminate accounts involved in
              fraudulent orders, abusive behavior, or repeated unauthorized
              chargebacks.
            </li>
          </ul>
        </section>

        <section>
          <h2>3. Products, Pricing &amp; Order Acceptance</h2>
          <p>
            <strong>Ritulite LLC</strong> sells functional mushroom coffees,
            freeze-dried fruit superfood powders, curated daily ritual bundles,
            and caps &amp; water bottles.
          </p>
          <ul>
            <li>
              All prices are listed in <strong>U.S. Dollars (USD)</strong>{" "}
              unless stated otherwise at checkout. Applicable taxes and shipping
              fees are displayed before payment confirmation.
            </li>
            <li>
              We strive for accurate product descriptions, ingredient lists, and
              pricing, but reserve the right to correct typographical errors or
              cancel/refund orders affected by obvious pricing mistakes or stock
              shortages.
            </li>
            <li>
              Receipt of an order confirmation email does not prevent us from
              canceling an order if it fails fraud screening or cannot be
              fulfilled.
            </li>
          </ul>
        </section>

        <section>
          <h2>4. Subscribe &amp; Save (Recurring Billing Terms)</h2>
          <p>
            When you select <strong>Subscribe &amp; Save 20%</strong>, you
            authorize Ritulite to automatically charge your chosen payment
            method at the recurring delivery cadence selected at checkout (e.g.,
            every 30 days) until you pause, skip, or cancel.
          </p>
          <ul>
            <li>
              You may <strong>skip, pause, change cadence, or cancel</strong>{" "}
              your subscription anytime in your{" "}
              <Link href="/account">Account Portal</Link> or by emailing{" "}
              <a href="mailto:support@ritulite.com">support@ritulite.com</a>{" "}
              prior to your next renewal date.
            </li>
            <li>
              Complimentary first-order gifts (such as the 25ml walnut scoop)
              apply once per new subscriber household.
            </li>
          </ul>
        </section>

        <section>
          <h2>5. Promotions &amp; Discount Codes</h2>
          <p>
            Promotional codes (such as <code>RITUAL10</code>,{" "}
            <code>QUIZ15</code>, or <code>WELCOME10</code>) are limited to one
            code per order unless otherwise specified, cannot be redeemed for
            cash, and generally cannot be combined with already-discounted
            bundles.
          </p>
        </section>

        <section>
          <h2>6. Intellectual Property</h2>
          <p>
            All trademarks, brand names (&ldquo;Ritulite&rdquo;), logos, product
            packaging designs, photography, copy, recipes, graphics, and site
            code are the exclusive property of Ritulite or its licensors and are
            protected by copyright and trademark laws. You may not copy,
            reproduce, or commercially exploit any site content without our
            prior written consent.
          </p>
        </section>

        <section>
          <h2>7. Health, Dietary &amp; FDA Disclaimer</h2>
          <p>
            <strong>
              Statements on this website have not been evaluated by the U.S.
              Food and Drug Administration (FDA).
            </strong>{" "}
            Ritulite mushroom coffees and freeze-dried superfood powders are
            dietary products intended to support general wellness and are{" "}
            <strong>
              not intended to diagnose, treat, cure, or prevent any disease
            </strong>
            .
          </p>
          <p>
            Always consult a qualified healthcare provider before starting any
            new supplement or functional beverage, especially if you are
            pregnant, nursing, have a medical condition, or take prescription
            medications.
          </p>
        </section>

        <section>
          <h2>8. Limitation of Liability &amp; Governing Law</h2>
          <p>
            To the fullest extent permitted by applicable law, Ritulite shall
            not be liable for any indirect, incidental, special, or
            consequential damages arising from your use of the website or
            products. Our total cumulative liability for any claim relating to
            an order shall not exceed the amount you actually paid for that
            order.
          </p>
          <p>
            These Terms are governed by the laws of the United States and the
            state in which Ritulite is registered, without regard to conflict of
            law principles.
          </p>
        </section>

        <section>
          <h2>9. Contact &amp; Updates</h2>
          <p>
            We may update these Terms of Service from time to time. Continued
            use of the website after changes are posted constitutes acceptance
            of the revised Terms. Questions may be sent to{" "}
            <a href="mailto:support@ritulite.com">support@ritulite.com</a>.
          </p>
        </section>
      </PolicyLayout>
    </Suspense>
  );
}
