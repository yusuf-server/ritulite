"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

function CartItemThumb({
  title,
  isSubscription,
  thumbnail,
}: {
  title: string;
  isSubscription?: boolean;
  thumbnail?: string;
}) {
  const isMerch = /scoop|cap|tote|bowl|tumbler/i.test(title);
  const isBundle = /bundle|kit|trio/i.test(title);

  return (
    <div className="w-16 h-16 rounded-xl bg-[var(--sand)]/80 border border-[var(--forest)]/10 flex flex-col items-center justify-center shrink-0 relative overflow-hidden">
      {thumbnail ? (
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover"
        />
      ) : isBundle ? (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="8" width="14" height="19" rx="3" fill="#FFFFFF" stroke="#3A5A40" strokeWidth="1.5" />
          <rect x="14" y="5" width="14" height="21" rx="3" fill="#E9EDE2" stroke="#344E41" strokeWidth="1.5" />
          <circle cx="21" cy="14" r="3" fill="#588157" />
        </svg>
      ) : isMerch ? (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="5" y="5" width="18" height="18" rx="6" fill="#FFFFFF" stroke="#3A5A40" strokeWidth="1.5" />
          <circle cx="14" cy="14" r="4" fill="#A3B18A" />
        </svg>
      ) : (
        <svg width="28" height="32" viewBox="0 0 28 32" fill="none" aria-hidden="true">
          <rect x="4" y="3" width="20" height="26" rx="4" fill="#FFFFFF" stroke="#3A5A40" strokeWidth="1.6" />
          <circle cx="14" cy="13" r="4.5" fill="#E9EDE2" stroke="#588157" strokeWidth="1.2" />
          <rect x="8" y="21" width="12" height="3" rx="1.5" fill="#3A5A40" />
        </svg>
      )}
      {isSubscription && (
        <span className="absolute bottom-0 inset-x-0 bg-[var(--forest)] text-white text-[8px] font-bold tracking-wider uppercase text-center py-0.5">
          Auto
        </span>
      )}
    </div>
  );
}

export function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeItem,
    subtotal,
    itemCount,
    freeShippingProgress,
    amountToFreeShipping,
    appliedPromo,
  } = useCart();

  if (!isCartOpen) return null;

  const unlockedFreeShipping = amountToFreeShipping <= 0;

  return (
    <div
      className="fixed inset-0 z-[100] flex justify-end bg-[#1e2822]/50 backdrop-blur-sm transition-opacity"
      onClick={() => setIsCartOpen(false)}
    >
      <aside
        className="w-full max-w-md bg-[var(--cream)] h-full flex flex-col shadow-2xl border-l border-[var(--forest)]/12"
        onClick={(e) => e.stopPropagation()}
        aria-label="Shopping Bag"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md border-b border-[var(--forest)]/10">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="font-display text-2xl font-bold text-[var(--forest)] leading-none">
                Your Ritual Bag
              </h2>
              {itemCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-[#E9EDE2] text-[var(--forest)] text-[11px] font-bold">
                  {itemCount}
                </span>
              )}
            </div>
            <p className="text-xs text-[var(--muted)] mt-1.5">
              {unlockedFreeShipping
                ? "Free US Priority Shipping unlocked"
                : `Add $${amountToFreeShipping.toFixed(2)} more for FREE US shipping`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="w-9 h-9 rounded-full border border-[var(--forest)]/15 bg-[var(--cream)] text-[var(--charcoal)] flex items-center justify-center text-base hover:bg-[var(--sand)] transition"
            aria-label="Close bag"
          >
            ✕
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="px-6 py-3 bg-[var(--sand)]/55 border-b border-[var(--forest)]/10">
          <div className="h-2 w-full rounded-full bg-[var(--sand)] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[var(--forest)] to-[var(--terracotta)] transition-all duration-500"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          {items.length === 0 ? (
            <div className="text-center py-16 px-4">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[var(--sand)] flex items-center justify-center">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#3A5A40" strokeWidth="1.8">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
              </div>
              <p className="font-display text-2xl text-[var(--forest)] font-bold">
                Your ritual bag is empty
              </p>
              <p className="text-sm text-[var(--muted)] mt-1.5 mb-6">
                Start with an AM mushroom coffee or freeze-dried fruit superfood.
              </p>
              <Link
                href="/shop"
                onClick={() => setIsCartOpen(false)}
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[var(--forest)] text-white text-xs font-bold tracking-wider uppercase hover:bg-[var(--forest-deep)] transition"
              >
                Explore All Rituals
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex gap-3.5 p-3.5 rounded-2xl bg-white border border-[var(--forest)]/10 shadow-[0_6px_20px_-10px_rgba(30,40,34,0.12)]"
              >
                <CartItemThumb
                  title={item.title}
                  isSubscription={item.isSubscription}
                  thumbnail={item.thumbnail}
                />

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold text-[14px] leading-snug text-[var(--charcoal)]">
                        {item.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-[11px] font-medium text-[var(--muted)] hover:text-red-600 shrink-0 transition"
                      >
                        Remove
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 mt-1">
                      <span className="text-xs text-[var(--muted)]">
                        {item.variantTitle}
                      </span>
                      {item.isSubscription && (
                        <span className="inline-block px-2 py-0.5 rounded-full bg-[#E9EDE2] text-[var(--forest)] font-semibold text-[10px]">
                          Subscribe &amp; Save 20%
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-3 pt-2 border-t border-[var(--forest)]/8">
                    <div className="inline-flex items-center bg-[var(--cream)] border border-[var(--forest)]/12 rounded-full">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-7 h-7 flex items-center justify-center text-sm text-[var(--charcoal)] hover:bg-[var(--sand)] rounded-l-full transition"
                        aria-label={`Decrease quantity of ${item.title}`}
                      >
                        −
                      </button>
                      <span className="px-2.5 text-xs font-bold text-[var(--charcoal)]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-7 h-7 flex items-center justify-center text-sm text-[var(--charcoal)] hover:bg-[var(--sand)] rounded-r-full transition"
                        aria-label={`Increase quantity of ${item.title}`}
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="font-bold text-sm text-[var(--forest)]">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                      {item.quantity > 1 && (
                        <div className="text-[10px] text-[var(--muted)]">
                          ${item.price.toFixed(2)} each
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-[var(--forest)]/12 bg-white space-y-3">
            {appliedPromo && (
              <div className="flex items-center justify-between text-xs px-3.5 py-2 rounded-xl bg-[#E9EDE2] text-[var(--forest)] font-semibold">
                <span>Promo Applied: {appliedPromo}</span>
                <span>&#10003; Active</span>
              </div>
            )}

            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs text-[var(--muted)]">
                <span>US Shipping</span>
                <span className={unlockedFreeShipping ? "font-semibold text-[var(--forest)]" : ""}>
                  {unlockedFreeShipping ? "FREE" : "Calculated at checkout"}
                </span>
              </div>
              <div className="flex items-center justify-between text-base font-bold text-[var(--charcoal)]">
                <span>Subtotal</span>
                <span className="text-lg text-[var(--forest)]">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Link
                href="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="w-full py-3.5 px-5 rounded-full bg-[var(--forest)] text-white text-center font-bold text-xs tracking-wider uppercase hover:bg-[var(--forest-deep)] shadow-md transition"
              >
                Proceed to Checkout &rarr;
              </Link>
              <Link
                href="/cart"
                onClick={() => setIsCartOpen(false)}
                className="w-full py-2 text-center text-xs font-semibold text-[var(--forest)] hover:underline"
              >
                View Full Bag
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
