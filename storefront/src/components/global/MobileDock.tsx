"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";

const emptySubscribe = () => () => {};

export function MobileDock() {
  const pathname = usePathname();
  const { itemCount } = useCart();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  // Hide bottom dock on distraction-free checkout page
  if (pathname?.startsWith("/checkout")) return null;

  const activeIdx = pathname?.startsWith("/account")
    ? 3
    : pathname?.startsWith("/cart")
      ? 2
      : pathname?.startsWith("/shop") || pathname?.startsWith("/products")
        ? 1
        : 0;

  return (
    <div className="md:hidden fixed bottom-4 inset-x-4 z-50 pb-[env(safe-area-inset-bottom)] pointer-events-none">
      <nav
        aria-label="Mobile Bottom Navigation"
        className="pointer-events-auto mx-auto max-w-[330px] rounded-full bg-[#161c18]/90 backdrop-blur-xl p-1.5 border border-white/15 shadow-[0_18px_40px_rgba(0,0,0,0.42)]"
      >
        <div className="relative grid grid-cols-4 items-center">
          {/* Sliding Active Pill Indicator */}
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-1/4 rounded-full bg-white/18 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
            style={{ transform: `translateX(${activeIdx * 100}%)` }}
          />

          {/* 1. HOME */}
          <Link
            href="/"
            aria-label="HOME"
            aria-current={activeIdx === 0 ? "page" : undefined}
            className="relative z-10 h-11 flex items-center justify-center rounded-full active:scale-90 transition-transform duration-200"
          >
            <svg
              key={activeIdx === 0 ? "home-active" : "home-idle"}
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={activeIdx === 0 ? "2.2" : "1.8"}
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`transition-all duration-300 ${
                activeIdx === 0
                  ? "text-white scale-110 dock-svg-draw"
                  : "text-white/60 hover:text-white/90"
              }`}
            >
              <path
                pathLength={100}
                d="M3 10.5L12 3l9 7.5V20a1.5 1.5 0 0 1-1.5 1.5H15v-6h-6v6H4.5A1.5 1.5 0 0 1 3 20v-9.5z"
              />
            </svg>
          </Link>

          {/* 2. SHOP */}
          <Link
            href="/shop"
            aria-label="SHOP"
            aria-current={activeIdx === 1 ? "page" : undefined}
            className="relative z-10 h-11 flex items-center justify-center rounded-full active:scale-90 transition-transform duration-200"
          >
            <svg
              key={activeIdx === 1 ? "shop-active" : "shop-idle"}
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={activeIdx === 1 ? "2.2" : "1.8"}
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`transition-all duration-300 ${
                activeIdx === 1
                  ? "text-white scale-110 dock-svg-draw"
                  : "text-white/60 hover:text-white/90"
              }`}
            >
              <rect pathLength={100} x="3" y="3" width="7.5" height="7.5" rx="2" />
              <rect pathLength={100} x="13.5" y="3" width="7.5" height="7.5" rx="2" />
              <rect pathLength={100} x="3" y="13.5" width="7.5" height="7.5" rx="2" />
              <rect pathLength={100} x="13.5" y="13.5" width="7.5" height="7.5" rx="2" />
            </svg>
          </Link>

          {/* 3. CART */}
          <Link
            href="/cart"
            aria-label="CART"
            aria-current={activeIdx === 2 ? "page" : undefined}
            className="relative z-10 h-11 flex items-center justify-center rounded-full active:scale-90 transition-transform duration-200"
          >
            <div className="relative">
              <svg
                key={activeIdx === 2 ? "cart-active" : "cart-idle"}
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={activeIdx === 2 ? "2.2" : "1.8"}
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`transition-all duration-300 ${
                  activeIdx === 2
                    ? "text-white scale-110 dock-svg-draw"
                    : "text-white/60 hover:text-white/90"
                }`}
              >
                <path
                  pathLength={100}
                  d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"
                />
                <line pathLength={100} x1="3" y1="6" x2="21" y2="6" />
                <path pathLength={100} d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {isClient && itemCount > 0 && (
                <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#588157] text-white text-[10px] font-bold flex items-center justify-center shadow">
                  {itemCount}
                </span>
              )}
            </div>
          </Link>

          {/* 4. ACCOUNT */}
          <Link
            href="/account"
            aria-label="ACCOUNT"
            aria-current={activeIdx === 3 ? "page" : undefined}
            className="relative z-10 h-11 flex items-center justify-center rounded-full active:scale-90 transition-transform duration-200"
          >
            <svg
              key={activeIdx === 3 ? "account-active" : "account-idle"}
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={activeIdx === 3 ? "2.2" : "1.8"}
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`transition-all duration-300 ${
                activeIdx === 3
                  ? "text-white scale-110 dock-svg-draw"
                  : "text-white/60 hover:text-white/90"
              }`}
            >
              <circle pathLength={100} cx="12" cy="8" r="4" />
              <path pathLength={100} d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
            </svg>
          </Link>
        </div>
      </nav>
    </div>
  );
}
