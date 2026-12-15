"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { sdk } from "@/lib/medusa";

export interface CartItem {
  id: string;
  title: string;
  variantTitle: string;
  price: number;
  quantity: number;
  isSubscription?: boolean;
  emoji?: string;
  variantId?: string;
  thumbnail?: string;
}

interface CartContextType {
  items: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isSpinOpen: boolean;
  setIsSpinOpen: (open: boolean) => void;
  appliedPromo: string | null;
  applyPromo: (code: string) => Promise<void>;
  updateCartEmail: (email: string) => Promise<void>;
  addItem: (item: Omit<CartItem, "id">) => Promise<void>;
  updateQuantity: (id: string, delta: number) => Promise<void>;
  removeItem: (id: string) => Promise<void>;
  subtotal: number;
  itemCount: number;
  freeShippingThreshold: number;
  freeShippingProgress: number;
  amountToFreeShipping: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_ID_KEY = "ritulite_cart_id";
const LOCAL_ITEMS_KEY = "ritulite_local_cart_items";
const PROMO_KEY = "ritulite_promo_code";
const FREE_SHIPPING_THRESHOLD = 50;

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSpinOpen, setIsSpinOpen] = useState(false);
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [cartId, setCartId] = useState<string | null>(null);
  const [regionId, setRegionId] = useState<string | null>(null);

  // Hydrate from localStorage & initialize Medusa region/cart
  useEffect(() => {
    try {
      const savedItems = localStorage.getItem(LOCAL_ITEMS_KEY);
      if (savedItems) setItems(JSON.parse(savedItems));
      const savedPromo = localStorage.getItem(PROMO_KEY);
      if (savedPromo) setAppliedPromo(savedPromo);
      const savedCartId = localStorage.getItem(CART_ID_KEY);
      if (savedCartId) setCartId(savedCartId);
    } catch {
      // ignore storage errors
    }

    // Fetch US/default region in background
    sdk.store.region
      .list()
      .then(({ regions }) => {
        if (regions && regions.length > 0) {
          const usRegion =
            regions.find((r: { currency_code?: string; id: string }) => r.currency_code === "usd") || regions[0];
          setRegionId(usRegion.id);
        }
      })
      .catch(() => {
        // Offline/proxy fallback: local cart still works seamlessly
      });
  }, []);

  const persistLocalItems = useCallback((next: CartItem[]) => {
    setItems(next);
    try {
      localStorage.setItem(LOCAL_ITEMS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }, []);

  const ensureMedusaCart = useCallback(async (): Promise<string | null> => {
    if (cartId) return cartId;
    if (!regionId) return null;
    try {
      const { cart } = await sdk.store.cart.create({ region_id: regionId });
      setCartId(cart.id);
      localStorage.setItem(CART_ID_KEY, cart.id);
      return cart.id;
    } catch {
      return null;
    }
  }, [cartId, regionId]);

  const addItem = useCallback(
    async (newItem: Omit<CartItem, "id">) => {
      const key = `${newItem.title}__${newItem.variantTitle}__${newItem.isSubscription ? "sub" : "once"}`;
      setItems((prev) => {
        const existing = prev.find((i) => i.id === key);
        const next = existing
          ? prev.map((i) =>
              i.id === key ? { ...i, quantity: i.quantity + newItem.quantity } : i
            )
          : [...prev, { ...newItem, id: key }];
        try {
          localStorage.setItem(LOCAL_ITEMS_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
      setIsCartOpen(true);

      // Sync with Medusa v2 if variantId is provided
      if (newItem.variantId) {
        const activeCartId = await ensureMedusaCart();
        if (activeCartId) {
          sdk.store.cart
            .createLineItem(activeCartId, {
              variant_id: newItem.variantId,
              quantity: newItem.quantity,
              metadata: {
                purchase_type: newItem.isSubscription
                  ? "subscribe_save_20"
                  : "one_time",
              },
            })
            .catch(() => {});
        }
      }
    },
    [ensureMedusaCart]
  );

  const updateQuantity = useCallback(
    async (id: string, delta: number) => {
      setItems((prev) => {
        const next = prev
          .map((item) =>
            item.id === id ? { ...item, quantity: item.quantity + delta } : item
          )
          .filter((item) => item.quantity > 0);
        try {
          localStorage.setItem(LOCAL_ITEMS_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    []
  );

  const removeItem = useCallback(
    async (id: string) => {
      const next = items.filter((i) => i.id !== id);
      persistLocalItems(next);
    },
    [items, persistLocalItems]
  );

  const applyPromo = useCallback(
    async (code: string) => {
      const normalized = code.trim().toUpperCase();
      setAppliedPromo(normalized);
      try {
        localStorage.setItem(PROMO_KEY, normalized);
      } catch {
        // ignore
      }
      if (cartId) {
        sdk.store.cart
          .addPromotions(cartId, { promo_codes: [normalized] })
          .catch(() => {});
      }
    },
    [cartId]
  );

  const updateCartEmail = useCallback(
    async (rawEmail: string) => {
      const cleanEmail = rawEmail.trim().toLowerCase();
      if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) return;
      if (!cartId) return;
      try {
        await sdk.store.cart.update(cartId, { email: cleanEmail });
      } catch {
        // Ignore network errors during background cart email sync
      }
    },
    [cartId]
  );

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const freeShippingProgress = Math.min(
    100,
    (subtotal / FREE_SHIPPING_THRESHOLD) * 100
  );
  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        setIsCartOpen,
        isSpinOpen,
        setIsSpinOpen,
        appliedPromo,
        applyPromo,
        updateCartEmail,
        addItem,
        updateQuantity,
        removeItem,
        subtotal,
        itemCount,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        freeShippingProgress,
        amountToFreeShipping,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
