import React, { Suspense } from "react";
import type { Metadata } from "next";
import { PolicyLayout } from "@/components/policy/PolicyLayout";

export const metadata: Metadata = {
  title: "Privacy Policy | Ritulite",
  description:
    "How Ritulite collects, uses, and protects your personal and payment information under GDPR and CCPA standards.",
};

export default function PrivacyPolicyPage() {
  return (
    <Suspense fallback={null}>
      <PolicyLayout
        eyebrow="Legal & Compliance"
        title="Privacy Policy"
        subtitle="GDPR & CCPA Data Protection Notice"
      >
        <div className="policy-callout">
          <strong>Your privacy matters.</strong> Ritulite respects your personal
          information, never sells your data, and processes all payments through
          PCI-DSS compliant third-party providers. You may request access to or
          deletion of your data anytime by emailing{" "}
          <a href="mailto:support@ritulite.com">support@ritulite.com</a>.
        </div>

        <section>
          <h2>1. Scope &amp; Who We Are</h2>
          <p>
            This Privacy Policy describes how <strong>Ritulite LLC</strong>{" "}
            (&ldquo;Ritulite,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or
            &ldquo;our&rdquo;) collects,
            uses, discloses, and safeguards your personal information when you
            visit <strong>https://ritulite.com</strong>, create an account,
            purchase mushroom coffee, freeze-dried fruit superfoods, or
            accessories, or contact our customer support team.
          </p>
          <p>
            We operate in alignment with widely recognized privacy frameworks,
            including the EU/UK General Data Protection Regulation (
            <strong>GDPR</strong>) and the California Consumer Privacy Act /
            California Privacy Rights Act (<strong>CCPA / CPRA</strong>).
          </p>
        </section>

        <section>
          <h2>2. Information We Collect</h2>
          <h3>A. Information You Provide Directly</h3>
          <ul>
            <li>
              <strong>Account &amp; Contact Details:</strong> First name, last
              name, email address, phone number, and encrypted account password.
            </li>
            <li>
              <strong>Order &amp; Shipping Information:</strong> Billing
              address, shipping address, ordered items, subscription cadence,
              and delivery preferences.
            </li>
            <li>
              <strong>Customer Support &amp; Quiz Responses:</strong> Messages
              sent to <code>support@ritulite.com</code> and optional answers
              submitted in our 1-Minute Ritual Quiz to generate product matches.
            </li>
          </ul>

          <h3>B. Payment Information (PCI-DSS Protected)</h3>
          <p>
            All payment transactions are processed securely through certified
            PCI-DSS compliant payment processors (such as Stripe, PayPal, or
            Apple Pay / Google Pay when enabled).{" "}
            <strong>
              Ritulite does not store full credit card numbers, CVV codes, or
              banking credentials on our servers.
            </strong>{" "}
            We only receive limited transaction metadata such as payment status,
            last 4 digits, card brand, and billing postal code to fulfill orders
            and prevent fraud.
          </p>

          <h3>C. Automatically Collected Data</h3>
          <ul>
            <li>
              Device type, browser type, IP address, time zone, referring URL,
              and pages viewed for site security, analytics, and performance.
            </li>
            <li>
              Essential cookies and local storage tokens used to keep your
              shopping bag, applied promo codes, and signed-in session active.
            </li>
          </ul>
        </section>

        <section>
          <h2>3. How We Use Your Information</h2>
          <ul>
            <li>
              Process, fulfill, ship, and manage your one-time orders and
              monthly subscriptions.
            </li>
            <li>
              Send transactional emails from <code>orders@ritulite.com</code>{" "}
              and <code>noreply@ritulite.com</code> (order confirmations,
              shipping tracking, account verification, and password resets).
            </li>
            <li>
              Send cart reminder or promotional emails from{" "}
              <code>news@ritulite.com</code> when you enter your email during
              checkout or subscribe to our newsletter (you may unsubscribe at
              any time).
            </li>
            <li>
              Respond to customer inquiries, verify refunds, and prevent
              fraudulent transactions or chargeback abuse.
            </li>
            <li>
              Improve our website, formulations, and customer experience.
            </li>
          </ul>
        </section>

        <section>
          <h2>4. Sharing &amp; Third-Party Service Providers</h2>
          <p>
            We share personal information only with trusted service providers
            required to operate our storefront:
          </p>
          <ul>
            <li>
              <strong>Commerce &amp; Hosting:</strong> Medusa v2 backend
              infrastructure and Cloudflare edge delivery.
            </li>
            <li>
              <strong>Payment Processing:</strong> Certified payment gateways
              (e.g., Stripe) to process payments securely.
            </li>
            <li>
              <strong>Email Delivery:</strong> Resend for transactional and
              order-related emails.
            </li>
            <li>
              <strong>Fulfillment &amp; Carriers:</strong> Shipping partners
              (e.g., USPS, UPS, or DHL) solely to deliver your packages.
            </li>
          </ul>
          <p>
            We may also disclose information when required by law, subpoena, or
            to protect our rights, safety, and fraud-prevention obligations.
          </p>
        </section>

        <section id="ccpa">
          <h2>5. Your Privacy Rights (GDPR &amp; CCPA / CPRA)</h2>
          <p>
            Depending on your location (including the EEA, UK, and California),
            you have the right to:
          </p>
          <ul>
            <li>
              <strong>Access &amp; Portability:</strong> Request a copy of the
              personal data we hold about you.
            </li>
            <li>
              <strong>Correction:</strong> Ask us to update inaccurate or
              incomplete account details.
            </li>
            <li>
              <strong>Deletion (&ldquo;Right to be Forgotten&rdquo;):</strong>{" "}
              Request deletion of your personal data, subject to legal tax and
              order-record retention obligations.
            </li>
            <li>
              <strong>Opt-Out of Marketing:</strong> Click &ldquo;Unsubscribe&rdquo;
              in any marketing email or adjust your Account Settings.
            </li>
            <li>
              <strong>Do Not Sell My Personal Information:</strong> Ritulite{" "}
              <strong>does not sell or rent</strong> your personal information
              for monetary consideration. California residents may submit a
              privacy request anytime at{" "}
              <a href="mailto:support@ritulite.com">support@ritulite.com</a>.
            </li>
          </ul>
        </section>

        <section>
          <h2>6. Data Security &amp; Retention</h2>
          <p>
            We protect your data using HTTPS/TLS encryption in transit, access
            controls on our commerce systems, and hashed authentication
            credentials. We retain order records for as long as necessary to
            fulfill transactions, support returns or chargeback inquiries, and
            comply with tax and accounting regulations.
          </p>
        </section>

        <section>
          <h2>7. Children&apos;s Privacy &amp; Policy Updates</h2>
          <p>
            Our website is not intended for individuals under 18 years of age,
            and we do not knowingly collect data from children. We may update
            this Privacy Policy periodically; the &ldquo;Last updated&rdquo;
            date above reflects the most recent revision.
          </p>
        </section>
      </PolicyLayout>
    </Suspense>
  );
}
