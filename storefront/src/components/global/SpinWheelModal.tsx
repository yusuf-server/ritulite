"use client";

import React, { useState } from "react";
import { useCart } from "@/context/CartContext";

const PRIZES = [
  { label: "15% OFF", code: "RITUAL15" },
  { label: "10% OFF", code: "RITUAL10" },
  { label: "Free Walnut Scoop ($35+)", code: "SCOOP35" },
  { label: "Free Dad Cap ($50+)", code: "CAP50" },
];

export function SpinWheelModal() {
  const { isSpinOpen, setIsSpinOpen, applyPromo } = useCart();
  const [email, setEmail] = useState("");
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<(typeof PRIZES)[number] | null>(null);

  if (!isSpinOpen) return null;

  const handleSpin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || spinning) return;
    setSpinning(true);
    setTimeout(() => {
      const picked = PRIZES[Math.floor(Math.random() * PRIZES.length)];
      setResult(picked);
      applyPromo(picked.code);
      setSpinning(false);
    }, 1200);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
      onClick={() => setIsSpinOpen(false)}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-[var(--cream)] p-7 shadow-2xl border border-black/10 relative text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setIsSpinOpen(false)}
          className="absolute top-4 right-4 w-8 h-8 rounded-full border border-black/10 flex items-center justify-center text-sm hover:bg-black/5"
          aria-label="Close spin wheel"
        >
          ✕
        </button>

        <div className="inline-block px-3 py-1 rounded-full bg-[#E9EDE2] text-[var(--terracotta-deep)] text-[11px] font-bold tracking-wider uppercase mb-3">
          Welcome Ritual
        </div>
        <h2 className="font-display text-3xl font-bold text-[var(--forest)]">
          Spin to Unlock Your Gift
        </h2>
        <p className="text-sm text-[var(--muted)] mt-1.5">
          Win up to 15% OFF or a free walnut scoop / dad cap on your first order.
        </p>

        <div className="my-6 flex justify-center">
          <div
            className={`w-36 h-36 rounded-full border-8 border-[var(--forest)] bg-[conic-gradient(var(--terracotta)_0deg_90deg,var(--sand)_90deg_180deg,var(--teal)_180deg_270deg,var(--forest)_270deg_360deg)] flex items-center justify-center shadow-lg transition-transform duration-1000 ${
              spinning ? "rotate-[720deg]" : ""
            }`}
          >
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center font-display font-bold text-[var(--forest)] text-sm shadow">
              GO
            </div>
          </div>
        </div>

        {result ? (
          <div className="p-4 rounded-2xl bg-[#E9EDE2] border border-[var(--forest)]/20">
            <p className="text-sm font-semibold text-[var(--forest)]">
              🎉 You won: <span className="font-bold">{result.label}</span>
            </p>
            <p className="text-xs text-[var(--muted)] mt-1">
              Code <span className="font-mono font-bold">{result.code}</span>{" "}
              has been automatically applied to your bag.
            </p>
            <button
              onClick={() => setIsSpinOpen(false)}
              className="mt-4 w-full py-2.5 rounded-full bg-[var(--forest)] text-white text-sm font-semibold"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <form onSubmit={handleSpin} className="space-y-3">
            <input
              type="email"
              required
              placeholder="Enter your email to spin..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-full border border-black/15 bg-white text-sm focus:outline-none focus:border-[var(--terracotta)]"
            />
            <button
              type="submit"
              disabled={spinning}
              className="w-full py-3 rounded-full bg-[var(--terracotta)] text-white font-semibold text-sm hover:bg-[var(--terracotta-deep)] transition disabled:opacity-60"
            >
              {spinning ? "Spinning..." : "Spin the Wheel →"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
