# Ritulite Storefront & Medusa v2 — Project Handoff

> **Last Updated:** 2026-12-14  
> **Workspace:** `/Users/yusuf-macdestop/Documents/ritulite/storefront` (Next.js 16.5.0 App Router + React 19.3.1 + Tailwind CSS v4 + `@medusajs/js-sdk` 2.21.2)  
> **Medusa v2 Backend:** `https://api.ritulite.com` (configured in `storefront/.env.local`)

---

## 1. Visual Design System & Color Palette

The entire storefront has been unified to the Coolors organic sage/pine palette:

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--cream` | `#F4F3EE` | Page background |
| `--sand` | `#DAD7CD` | Dust Grey — section bands, progress tracks, secondary buttons |
| `--sage` | `#A3B18A` | Dry Sage — highlights, mobile/dark accents, borders |
| `--terracotta` | `#588157` | Fern — secondary CTA pills, badges, stat ring strokes |
| `--forest` | `#3A5A40` | Hunter Green — primary CTAs, active tabs, headings |
| `--forest-deep` | `#344E41` | Pine Teal — top announcement ribbon, footer, dark surfaces |
| `--forest-soft` | `#E9EDE2` | Soft Sage tint — selected variant/subscription cards, promo pills |
| `--charcoal` | `#1E2822` | Primary text |
| `--muted` | `#525D54` | Secondary text |

### Per-Product Superfood PDP Themes (`src/data/pdp-theme.ts`)
On `/products/[id]`, products with `cat === "superfood"` override CSS variables dynamically by handle prefix (`getSuperfoodThemeVars(product.id)`):
- `forest-guard`: `#B3BFA9`
- `deep-rest`: `#A3B6C1`
- `feminine-glow`: `#DDA0A1`
- `energy-pulse`: `#F5B87B`
- `cleanse-core`: `#CF9574`
- `calm-rose`: `#F0C3C5`
- `golden-shield`: `#F7E29C`

> **Tailwind v4 CSS Cascade Note:** In `src/app/ritulite-home.css`, the `*` / `a` / `button` / `:focus-visible` resets are wrapped inside `@layer base { ... }`. Keep any global element resets inside `@layer base` so they never override Tailwind v4 `@layer utilities`.

---

## 2. Implemented Pages & Routes

### 2.1 Home Page (`src/app/page.tsx` + `src/app/ritulite-home.css`)
- Uses shared `SiteHeader` and `SiteFooter`.
- **Full-Bleed Editorial Hero Banner (`.hero-banner`):**
  - Uses local high-res image `public/images/hero-ritulite.png` (`2624 × 1568`) with pixel-matched vertical studio gradient and bidirectional `mask-image` feathering on `.hero-banner::before`.
  - Features 5-star review strip, serif `H1`, 4 benefit icons, subscription gift callout, 2 CTAs (`Shop All Rituals` → `/shop`, `Take 1-Min Quiz` → `#quiz`), and shipping/guarantee strip.
- Includes marquee trust strip, interactive 1-min quiz (`QUIZ15` promo), bundle carousel, UGC video section, verified reviews, comparison table, and journal/footer.

### 2.2 Shop Page (`src/app/shop/page.tsx` + `src/app/shop/ritulite-shop.css`)
- **100% Dynamic Medusa Catalog (no static fallback products mixed in):**
  - Fetches products & category tabs via `fetchMedusaCatalog()` (`src/lib/medusa-products.ts`).
  - Dynamic category tabs (`ALL` + active Medusa `categories`/`tags` such as `SUPERFOOD`).
- **Animated Skeleton Loader (`ShopSkeleton`):** Shimmer skeleton shown while fetching from Medusa, then fades in.
- **Product Grid:** 4-column desktop / 2-column mobile.
  - Full-bleed 1:1 `object-fit: cover` product image (`product.thumbnail` by default; switches to `variantThumbnails[explicitVariant]` if user clicks a variant pill on the card).
  - Compact single-line mobile buttons (`Add to Bag · $XX` / `Subscribe · $XX.XX`).
- Below grid: Subscribe & Save 3-step section + 8-item FAQ accordion.

### 2.3 Product Detail Page (`src/app/products/[id]/page.tsx` + `ritulite-pdp.css` + `src/components/pdp/ProductStorySections.tsx`)
- Wrapped in `<Suspense>` for Next.js 16 `cacheComponents` compatibility with `useParams()`.
- **Animated Skeleton Loader (`PdpSkeleton`):** Shown until `fetchMedusaProductByHandle(routeId)` resolves, preventing static-to-remote data flash.
- **Responsive Breadcrumb:** `Home / Shop All / Category / Product` (single-line horizontal scroll on mobile).
- **Main Gallery & Thumbnails:**
  - Full-bleed 1:1 auto-sliding carousel (`3.5s` interval, pauses on hover/touch/click, resumes after `5s` idle).
  - Single-row horizontal thumbnail strip with right-edge fade mask (`mask-image`). Horizontal strip syncs via `strip.scrollTo(...)` (never `scrollIntoView()`, which would jump mobile page scroll to top).
  - Clicking a Flavor variant on the right jumps the main carousel to that variant's `metadata.thumbnail` (matching exact URL or filename prefix before Medusa ULID, without adding duplicate thumbnails).
- **Re-Architected Buy-Box:**
  - Rating + `H1` title (`pdp-subtitle` and `pdp-lead` removed per user request).
  - Step 1: Variant cards (2-col desktop; compact 2-col pills on mobile with 1-line active flavor note below).
  - Step 2: Subscribe & Save 20% vs One-Time Purchase (vertical on desktop; horizontal 2-col cards + 1-line mobile hint on `<= 640px`).
  - Quantity stepper + Add to Bag button + 3-col Trust Strip (horizontal on both desktop & mobile) + 4 Accordions.
- **9-Module Story Section (`ProductStorySections.tsx`) — Rendered ONLY for `product.cat === "superfood"`:**
  1. Benefits Marquee Banner
  2. Dynamic Ingredients Grid (auto-adapts columns for 1, 2/4, 3/6+ items; centered large cutout image + uppercase title + solid pill badge + desc; mobile uses horizontal swipeable carousel with indicator dots) + Auto-scrolling Certification Logo Marquee with edge fade (`certifications` supports `{ label, image }` or `string`) + CTA button
  3. Testimonial Carousel (`image` / `video` / `poster` supported, with SVG placeholder fallback `public/images/placeholder-ugc.svg`)
  4. 90-Day Effects Over Time (3 cards)
  5. Experience & Quality Split
  6. Ingredient & Monthly Value Comparison Table
  7. 3-Step Preparation Guide
  8. Benefits Survey Stat Rings (SVG progress rings)
  9. Category FAQ Accordion

### 2.4 Cart Page (`src/app/cart/page.tsx` + `src/app/cart/ritulite-cart.css`)
- Free shipping progress bar (`$50` threshold), full item list with real SKU `thumbnail`, variant & subscription badge, quantity stepper, promo code input (`RITUAL10` = 10% off, `QUIZ15` = 15% off), Order Summary, and `Proceed to Checkout →` link to `/checkout`.

### 2.5 Checkout Page (`src/app/checkout/page.tsx` + `src/app/checkout/ritulite-checkout.css`)
- **Shopify Checkout Two-Column Split Layout:**
  - Distraction-free top bar (`Ritulite` + `Bag` link to `/cart`).
  - Mobile collapsible `Show order summary ▾` accordion at top.
  - Left column: Express checkout (`Shop Pay`, `Apple Pay`, `Google Pay`), Contact, Delivery, Shipping Method (`FREE` ≥ `$50` or `$6.95`; Express `$12.95`), Payment (`Credit / Debit Card`, `PayPal`, `Afterpay`), `Pay now` → Order Confirmation view (`#RTL-1042`).
  - Right column: Sticky summary sidebar with `64×64px` thumbnails + circular quantity badges, discount code form, and cost breakdown.

### 2.6 Account Portal (`src/app/account/page.tsx` + `src/app/account/ritulite-account.css`)
- Member banner + responsive sidebar (desktop) / horizontal scrollable tabs (mobile):
  - **Orders:** Filter (`All` / `In Transit` / `Delivered`), expandable details, 1-click `Reorder to Bag`.
  - **Subscriptions:** Cadence selector (`Every 2 / 4 / 6 / 8 weeks`), `Skip Next Box`, `Pause / Resume`.
  - **Addresses:** Saved cards, `Set Default`, `Delete`, `+ Add Address` form.
  - **Account Settings:** Profile form + SMS/Email preference toggles.

### 2.7 Global Components & Context
- `src/context/CartContext.tsx`: LocalStorage-persisted cart (`ritulite_local_cart_items`, `ritulite_promo_code`, `ritulite_cart_id`), Medusa region/cart sync, `CartItem` includes `variantId` and `thumbnail`.
- `src/components/global/CartDrawer.tsx`: Slide-out bag showing real SKU thumbnails, shipping bar, promo badge, `Proceed to Checkout →` (`/checkout`) & `View Full Bag` (`/cart`).
- `src/components/global/MobileDock.tsx`: Floating dark frosted glass bottom pill (`HOME`, `SHOP`, `CART`, `ACCOUNT`) hidden on `/checkout`, featuring pure-white sequential SVG stroke-draw animation (`dockStrokeDraw` in `globals.css`) on the active tab.
- `src/components/global/SiteHeader.tsx` & `SiteFooter.tsx`: Shared floating pill header & arched-wordmark footer.
- `src/components/global/SpinWheelModal.tsx`: Spin & Win promo modal.

---

## 3. Medusa v2 Integration & Tooling

### 3.1 Live Backend Observations (`https://api.ritulite.com`)
- **Regions:** Currently `/store/regions` only has **1 region**: `Europe` (`reg_01M92GY1PJN90TG94H9G3GA2WC`, `currency_code: "eur"`).
- **Variant Prices Workaround:** Because variants have `USD` prices configured (e.g. `$39.00`) and no `USD` Region exists yet, `calculated_price` returns `null`. `src/lib/medusa-products.ts` explicitly requests `*variants.prices` in `fields` and reads `currency_code === "usd"` from `variant.prices` when `calculated_price` is `null`.
- **Category & Tag Detection:** `fetchMedusaCatalog()` extracts tabs from `categories` and `tags` attached to actual products (ignoring empty starter categories like `Shirts`, `Pants`, `Sweatshirts`).
- **Variant Thumbnails:** `fields` includes `+variants.metadata` so `variant.metadata.thumbnail` is mapped to `variantThumbnails[title]`.

### 3.2 Bulk Metadata Sync Tools (Root Directory `/Users/yusuf-macdestop/Documents/ritulite/`)
- `medusa-pdp-template.json`: Ready-to-edit JSON template keyed by product `handle` (pre-filled for `forest-guard-immunity-boost`, including `ingredients[].image`, `certifications[].image`, `testimonials[].image/video/poster`, `timeline_cards`, `compare_rows`, `steps`, `stats`, `faqs`, `pdp_story`).
- `sync-medusa-metadata.mjs`: CLI script to push `medusa-pdp-template.json` into Medusa Admin `POST /admin/products/:id`:
  ```bash
  MEDUSA_ADMIN_TOKEN="sk_..." node sync-medusa-metadata.mjs
  ```

---

## 4. Verification Status & Known Next Steps

### Last Verified Checks
- `npx tsc --noEmit` — **Passed (0 errors)** across all storefront files.
- `npx eslint` — **Passed (0 errors)** on all newly created/modified pages & components (`src/app/shop/page.tsx`, `src/app/products/[id]/page.tsx`, `src/app/cart/page.tsx`, `src/app/checkout/page.tsx`, `src/app/account/page.tsx`, `src/components/pdp/ProductStorySections.tsx`, `src/components/global/CartDrawer.tsx`, `src/components/global/MobileDock.tsx`, `src/lib/medusa-products.ts`).
- Note: `npm run build` inside the agent sandbox fails due to no network access for `next/font/google` and sandbox loopback TCP restrictions for Turbopack workers; run `npm run dev` or `npm run build` in the local terminal outside the sandbox to verify full production bundle.

### Recommended Next Steps for the Next Session
1. **Create a US (`usd`) Region in Medusa Admin** (`Settings → Regions`) so `calculated_price` and real Medusa Cart/Checkout sessions (`sdk.store.cart.complete`) work end-to-end in USD.
2. **Connect Checkout (`/checkout`) to Real Medusa v2 Payment & Shipping:** Replace the demo `orderPlaced` state in `src/app/checkout/page.tsx` with `sdk.store.cart.update` (shipping address), `sdk.store.cart.addShippingMethod`, and `sdk.store.payment.initiatePaymentSession` (Stripe).
3. **Connect Account Portal (`/account`) to Medusa Customer Auth:** Wire `sdk.auth.login("customer", "emailpass", ...)` and `sdk.store.order.list()` / `sdk.store.customer.retrieve()` to replace the demo `INITIAL_ORDERS` / `INITIAL_ADDRESSES`.
4. **Populate Product Metadata & Real Assets:** Run `sync-medusa-metadata.mjs` after filling real CDN URLs for ingredient cutouts, certification logos, and UGC testimonial images/videos in `medusa-pdp-template.json`.
5. **Pre-existing Minor Cleanup:** `src/context/CartContext.tsx` line 55 has a pre-existing `react-hooks/set-state-in-effect` ESLint error, and `src/app/page.tsx` has 3 unused variable warnings (`selectedVariants`, `setSelectedVariants`, `filteredProducts`).
