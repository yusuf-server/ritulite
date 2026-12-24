"use client";

import React from "react";
import type { PdpCompareRow } from "@/data/pdp-details";

interface PdpComparisonTableProps {
  mode: "coffee" | "superfood";
  productName: string;
  rituliteImage?: string;
  otherImage?: string;
  rows?: PdpCompareRow[];
  primaryPriceLabel?: string;
  compareTotal?: string;
}

const DEFAULT_COFFEE_ROWS: PdpCompareRow[] = [
  { ingredient: "No Jitters", comparePrice: "✕" },
  { ingredient: "Positive Mood", comparePrice: "✕" },
  { ingredient: "Gut Support", comparePrice: "✕" },
  { ingredient: "Less Acidic", comparePrice: "✕" },
  { ingredient: "USDA Organic", comparePrice: "✕" },
];

function KraftPouchFallback({ label }: { label: string }) {
  return (
    <div className="pdp-cmp-kraft-wrap">
      <svg
        width="48"
        height="58"
        viewBox="0 0 64 78"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M12 8C12 5.8 13.8 4 16 4H48C50.2 4 52 5.8 52 8V14H12V8Z"
          fill="#D4B595"
        />
        <path
          d="M12 14H52L55 68C55.1 71.3 52.4 74 49 74H15C11.6 74 8.9 71.3 9 68L12 14Z"
          fill="#DFC4A6"
          stroke="#C2A07D"
          strokeWidth="1.5"
        />
        <line
          x1="12"
          y1="14"
          x2="52"
          y2="14"
          stroke="#BC9A77"
          strokeWidth="1.5"
        />
      </svg>
      <span className="pdp-cmp-kraft-label">{label}</span>
    </div>
  );
}

export function PdpComparisonTable({
  mode,
  productName,
  rituliteImage,
  otherImage,
  rows,
  primaryPriceLabel = "$31.20",
  compareTotal = "$148/mo",
}: PdpComparisonTableProps) {
  const isCoffee = mode === "coffee";
  const displayRows =
    rows && rows.length > 0
      ? rows
      : isCoffee
        ? DEFAULT_COFFEE_ROWS
        : [];

  const col1Title = isCoffee ? "Coffee Quality" : "Key Ingredients";
  const col2Title = isCoffee ? "Premium Arabica" : "Ritulite Superfood";
  const col3Title = isCoffee ? "Low Quality" : "Bought Separately";
  const otherLabel = isCoffee ? "Regular Coffee" : "Other Powders";

  const footerLabel = isCoffee ? "100% Real Mushroom" : "Monthly Total";
  const footerRitulite = isCoffee
    ? "We only use fruiting-body extracts, no cheap mycelium."
    : primaryPriceLabel;
  const footerOther = isCoffee ? "No mushroom, no benefits" : compareTotal;

  return (
    <div className="pdp-cmp-editorial-wrap">
      <table className="pdp-cmp-editorial">
        <thead>
          <tr className="pdp-cmp-media-row">
            <th aria-label="Feature" />
            <th className="pdp-cmp-dark-col pdp-cmp-dark-top">
              <div className="pdp-cmp-img-slot">
                {rituliteImage ? (
                  <img src={rituliteImage} alt={productName} />
                ) : (
                  <div className="pdp-cmp-badge-fallback">Ritulite</div>
                )}
              </div>
            </th>
            <th>
              <div className="pdp-cmp-img-slot">
                {otherImage ? (
                  <img src={otherImage} alt={otherLabel} />
                ) : (
                  <KraftPouchFallback label={otherLabel} />
                )}
              </div>
            </th>
          </tr>
          <tr className="pdp-cmp-head-row">
            <th>{col1Title}</th>
            <th className="pdp-cmp-dark-col">{col2Title}</th>
            <th>{col3Title}</th>
          </tr>
        </thead>
        <tbody>
          {displayRows.map((row) => {
            const showCrossOnly =
              isCoffee || row.comparePrice === "✕" || row.comparePrice === "x";
            return (
              <tr key={row.ingredient}>
                <td>{row.ingredient}</td>
                <td className="pdp-cmp-dark-col">
                  <span className="pdp-cmp-circle-check" aria-label="Included">
                    &#10003;
                  </span>
                </td>
                <td>
                  {showCrossOnly ? (
                    <span
                      className="pdp-cmp-circle-cross"
                      aria-label="Not included"
                    >
                      &#10005;
                    </span>
                  ) : (
                    <span className="pdp-cmp-price-txt">{row.comparePrice}</span>
                  )}
                </td>
              </tr>
            );
          })}
          <tr className="pdp-cmp-foot-row">
            <td>{footerLabel}</td>
            <td className="pdp-cmp-dark-col pdp-cmp-dark-bottom">
              <span className="pdp-cmp-foot-highlight">{footerRitulite}</span>
            </td>
            <td>
              {isCoffee ? (
                <span className="pdp-cmp-foot-muted">{footerOther}</span>
              ) : (
                <s className="pdp-cmp-foot-muted">{footerOther}</s>
              )}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
