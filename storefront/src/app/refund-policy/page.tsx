import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PolicyLayout } from "@/components/policy/PolicyLayout";

export const metadata: Metadata = {
  title: "Refund & Return Policy | Ritulite",
  description:
    "Clear 30-day refund eligibility, return process, shipping cost responsibility, and refund processing timeline for Ritulite orders.",
};

export default function RefundPolicyPage() {
  return (
    <Suspense fallback={null}>
      <PolicyLayout
        eyebrow="Customer Protection"
        title="Refund & Return Policy"
        subtitle="30-Day Empty-Bag Guarantee & Hassle-Free Returns"
      >
        <div className="policy-summary-grid" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
          <div className="policy-summary-box">
            <strong>30 Days</strong>
            <span>Return or refund request window from delivery date</span>
          </div>
          <div className="policy-summary-box">
            <strong>5–10 Business Days</strong>
            <span>Refund issued back to original payment method</span>
          </div>
        </div>

        <div className="policy-callout">
          <strong>Need a refund or replacement?</strong> For orders purchased
          from <strong>Ritulite LLC</strong>, please email{" "}
          <a href="mailto:support@ritulite.com">support@ritulite.com</a> with
          your order number (e.g., <code>#RTL-1042</code>) before opening a
          dispute with your bank. Our team resolves eligible issues within{" "}
          <strong>1 business day</strong>.
        </div>

        <section>
          <h2>1. Non-Refundable / Non-Returnable Items</h2>
          <ul>
            <li>
              Requests submitted more than <strong>30 days</strong> after
              delivery.
            </li>
            <li>
              Opened consumable pouches from <strong>repeat orders</strong> or
              subsequent monthly subscription renewals (unless damaged or
              defective).
            </li>
            <li>
              Gift cards, complimentary promotional gifts (e.g., free walnut
              scoop), and original shipping fees (except when the return is due
              to our error or a damaged item).
            </li>
            <li>
              Packages refused at delivery or returned due to an incomplete or
              incorrect shipping address entered at checkout (original and
              re-shipment postage may be deducted).
            </li>
          </ul>
        </section>

        <section>
          <h2>2. Return Shipping Costs</h2>
          <div className="policy-table-wrap">
            <table className="policy-table">
              <thead>
                <tr>
                  <th>Return Reason</th>
                  <th>Who Pays Return Shipping?</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Damaged, defective, expired, or wrong item sent</td>
                  <td>
                    <strong>Ritulite covers 100%</strong> (free replacement or
                    prepaid label)
                  </td>
                </tr>
                <tr>
                  <td>Change of mind / unopened return within 30 days</td>
                  <td>
                    <strong>Customer</strong> is responsible for return shipping
                    costs (trackable carrier recommended)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2>3. Step-by-Step Return &amp; Refund Process</h2>
          <ol>
            <li>
              <strong>Submit a Request:</strong> Email{" "}
              <a href="mailto:support@ritulite.com">support@ritulite.com</a>{" "}
              with the subject line <code>Return / Refund — #RTL-XXXX</code>,
              your order number, the item(s), and a brief reason (plus photos if
              damaged or incorrect).
            </li>
            <li>
              <strong>Receive Approval &amp; Instructions:</strong> Within{" "}
              <strong>1 business day</strong>, our support team will confirm
              eligibility and provide the return authorization address or let
              you know if a return shipment is not required.{" "}
              <em>
                Please do not mail items back without prior authorization.
              </em>
            </li>
            <li>
              <strong>Inspection:</strong> Once your authorized return arrives
              at our warehouse, we inspect it within{" "}
              <strong>2 business days</strong> and send an email confirmation.
            </li>
            <li>
              <strong>Refund Issued:</strong> Approved refunds are automatically
              credited to your <strong>original payment method</strong> (credit
              card, debit card, PayPal, or digital wallet).
            </li>
          </ol>
        </section>

        <section>
          <h2>4. Refund Processing Timeline</h2>
          <p>
            Once approved, Ritulite initiates your refund immediately. Depending
            on your bank or card issuer, funds typically appear on your
            statement within <strong>5–10 business days</strong>. If more than
            10 business days have passed since your refund confirmation email,
            please contact your bank first and then reach out to{" "}
            <a href="mailto:support@ritulite.com">support@ritulite.com</a> so we
            can share the refund transaction reference (ARN).
          </p>
        </section>

        <section>
          <h2>5. Order Cancellations &amp; Subscription Changes</h2>
          <p>
            Orders begin processing quickly (typically within{" "}
            <strong>1–2 business days</strong>). If you need to cancel or edit
            an order before it ships, email us immediately. Subscriptions can be
            paused, skipped, or canceled anytime in your{" "}
            <Link href="/account">Account Portal</Link> prior to renewal.
          </p>
        </section>

        <section>
          <h2>6. Company &amp; Return Address</h2>
          <p>
            <strong>Ritulite LLC</strong>
            <br />
            1500 N Grant St Ste R
            <br />
            Denver, CO 80203
            <br />
            United States
          </p>
          <p>
            <em>
              Please email{" "}
              <a href="mailto:support@ritulite.com">support@ritulite.com</a> for
              return authorization before sending any package back to this
              address.
            </em>
          </p>
        </section>
      </PolicyLayout>
    </Suspense>
  );
}
