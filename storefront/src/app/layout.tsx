import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import { CartDrawer } from "@/components/global/CartDrawer";
import { SpinWheelModal } from "@/components/global/SpinWheelModal";
import { MobileDock } from "@/components/global/MobileDock";

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Ritulite | Daily Rituals, Made Lighter",
  description:
    "Functional mushroom coffee & freeze-dried superfood powders for daily energy, focus, and calm.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--cream)] text-[var(--charcoal)] font-sans">
        <AuthProvider>
          <CartProvider>
            {children}
            <CartDrawer />
            <SpinWheelModal />
            <Suspense fallback={null}>
              <MobileDock />
            </Suspense>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
