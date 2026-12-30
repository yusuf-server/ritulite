import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PolicyLayout } from "@/components/policy/PolicyLayout";

export const metadata: Metadata = {
  title: "Shipping Policy | Ritulite",
  description:
    "Order processing times, US shipping rates, free shipping threshold, delivery estimates, and tracking details for Ritulite.",
};

export default function ShippingPolicyPage() {
  return (
    <Suspense fallback={null}>
      <PolicyLayout
        eyebrow="Delivery & Fulfillment"
        title="Shipping Policy"
        subtitle="Order Processing, Rates & Delivery Estimates"
      >
        <div className="policy-summary-grid">
          <div className="policy-summary-box">
            <strong>7–14 Days</strong>
            <span>Global shipping &amp; delivery (incl. customs)</span>
          </div>
          <div className="policy-summary-box">
            <strong>Free Over $50</strong>
            <span>Standard US shipping on qualifying orders</span>
          </div>
          <div className="policy-summary-box">
            <strong>Tracked Delivery</strong>
            <span>Live tracking emailed on every shipment</span>
          </div>
        </div>

        <section>
          <h2>1. Global Shipping &amp; Delivery Times</h2>
          <p>
            This Shipping Policy covers physical goods sold by{" "}
            <strong>Ritulite LLC</strong> (&ldquo;Ritulite&rdquo;), including
            functional mushroom coffees, freeze-dried fruit superfood powders,
            curated ritual bundles, and caps &amp; water bottles.
          </p>
          <p>
            We ship worldwide! Once your order is placed on{" "}
            <strong>ritulite.com</strong>, our team processes, picks, and packs
            your items for international dispatch. To ensure the fastest
            possible delivery, orders are automatically routed and shipped from
            the global fulfillment center closest to your location.
          </p>
          <p>
            Estimated total delivery time is <strong>7–14 days</strong>, which
            includes order processing, international transit, and customs
            clearance.
          </p>
          <p>
            <em>
              Please note: During major promotional launches, holidays, or
              unexpected customs delays, processing and delivery may take an
              additional few days.
            </em>
          </p>
        </section>

        <section>
          <h2>2. Shipping Confirmation &amp; Tracking</h2>
          <p>
            As soon as your order leaves our fulfillment facility, you will
            receive a shipping confirmation email from{" "}
            <code>orders@ritulite.com</code> containing your carrier tracking
            number and link. Please allow up to <strong>24–48 hours</strong> for
            the first carrier scan to update.
          </p>
        </section>

        <section>
          <h2>3. Incorrect Address &amp; Order Changes</h2>
          <p>
            Please double-check your shipping address before completing
            checkout. If you spot a typo, email{" "}
            <a href="mailto:support@ritulite.com">support@ritulite.com</a>{" "}
            immediately with your order number. Once a shipping label has been
            created or handed to the carrier, we can no longer reroute the
            package, and re-shipment fees may apply for returned-to-sender
            orders.
          </p>
        </section>

        <section>
          <h2>4. Lost, Missing, or Damaged Packages</h2>
          <ul>
            <li>
              <strong>Damaged in Transit:</strong> Take photos of the outer box
              and damaged product and email us within{" "}
              <strong>7 days of delivery</strong> for a free replacement.
            </li>
            <li>
              <strong>Marked Delivered, Not Received:</strong> Please check
              around porches, mailrooms, and with neighbors, and wait 24–48
              hours (carriers occasionally scan packages early). If it still
              does not turn up, contact{" "}
              <a href="mailto:support@ritulite.com">support@ritulite.com</a> and
              we will help investigate and resolve it.
            </li>
            <li>
              <strong>Stuck in Transit:</strong> If your tracking shows no
              movement for more than <strong>7 business days</strong> (domestic
              U.S.), reach out and we will assist with a carrier claim or
              replacement.
            </li>
          </ul>
          <p>
            For details on refunds and returns, please review our{" "}
            <Link href="/refund-policy">Refund &amp; Return Policy</Link>.
          </p>
        </section>

        <section>
          <h2>5. International Shipping &amp; Duties</h2>
          <p>
            All orders placed on <strong>ritulite.com</strong> ship globally
            from the fulfillment center closest to your location. We strive to
            make international delivery as seamless as possible: all applicable
            customs duties, import taxes, and clearance fees are already covered
            by us (or calculated at checkout where applicable). You will not be
            asked to pay any additional hidden fees upon delivery.
          </p>
          <p>
            Please note that while our estimated{" "}
            <strong>7–14 day delivery timeframe</strong> includes standard
            customs clearance, occasional inspections or regulatory holds by
            local customs authorities may cause slight delays beyond our
            control.
          </p>
        </section>

        <section>
          <h2>6. Subscriptions &amp; Recurring Shipments</h2>
          <p>
            Subscription renewals ship automatically on the schedule shown in
            your <Link href="/account">Account Portal</Link>. Qualifying
            subscription orders over $50 receive free standard U.S. shipping.
          </p>
        </section>
      </PolicyLayout>
    </Suspense>
  );
}
