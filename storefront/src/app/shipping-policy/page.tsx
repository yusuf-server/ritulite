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
            <strong>1–2 Business Days</strong>
            <span>Order processing &amp; packing time (Mon–Fri)</span>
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
          <h2>1. Order Processing Times</h2>
          <p>
            All in-stock orders placed on <strong>ritulite.com</strong> are
            processed and packed within <strong>1–2 business days</strong>{" "}
            (Monday through Friday, excluding U.S. federal holidays). Orders
            placed after 2:00 PM ET or over the weekend begin processing the
            next business day.
          </p>
          <p>
            During major promotional launches or holiday peaks, processing may
            take an additional 1–2 business days.
          </p>
        </section>

        <section>
          <h2>2. U.S. Shipping Rates &amp; Delivery Estimates</h2>
          <div className="policy-table-wrap">
            <table className="policy-table">
              <thead>
                <tr>
                  <th>Shipping Method</th>
                  <th>Cost</th>
                  <th>Estimated Transit Time</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>Standard US Shipping</strong> (Orders $50+)
                  </td>
                  <td>
                    <strong>FREE</strong>
                  </td>
                  <td>3–7 business days</td>
                </tr>
                <tr>
                  <td>
                    <strong>Standard US Shipping</strong> (Orders under $50)
                  </td>
                  <td>$6.95</td>
                  <td>3–7 business days</td>
                </tr>
                <tr>
                  <td>
                    <strong>Express US Shipping</strong>
                  </td>
                  <td>$12.95</td>
                  <td>2–3 business days</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            <em>
              Transit times are carrier estimates starting from the day your
              package ships (not the day the order is placed). Weather, peak
              holiday volume, or carrier delays may occasionally extend delivery.
            </em>
          </p>
        </section>

        <section>
          <h2>3. Shipping Confirmation &amp; Tracking</h2>
          <p>
            As soon as your order leaves our fulfillment facility, you will
            receive a shipping confirmation email from{" "}
            <code>orders@ritulite.com</code> containing your carrier tracking
            number and link. Please allow up to <strong>24–48 hours</strong> for
            the first carrier scan to update.
          </p>
        </section>

        <section>
          <h2>4. Incorrect Address &amp; Order Changes</h2>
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
          <h2>5. Lost, Missing, or Damaged Packages</h2>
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
          <h2>6. International Shipping &amp; Duties</h2>
          <p>
            We currently prioritize fast fulfillment within the{" "}
            <strong>United States</strong> (including the contiguous 48
            states; Alaska, Hawaii, and P.O. boxes may experience slightly longer
            transit times). International shipping availability, duties, and
            taxes—when enabled for your region—are calculated transparently at
            checkout. Any applicable local import duties or customs fees are the
            responsibility of the recipient unless marked DDP at checkout.
          </p>
        </section>

        <section>
          <h2>7. Subscriptions &amp; Recurring Shipments</h2>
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
