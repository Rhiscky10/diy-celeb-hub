
# DIY Celebration Hub — Build Plan

A premium, editorial-style eCommerce site for buying DIY celebration kits (birthdays, Valentine's, parties, anniversaries, graduations, bundles). Noir & Gold palette, Instrument Serif headings + Work Sans body.

## Pages & Routes (TanStack Router, separate route files)
- `/` — Home: hero, featured packages, "How it works", testimonials, FAQ, newsletter
- `/shop` — All packages with filters (occasion, price range, difficulty) + search
- `/packages/$id` — Package detail: gallery, description, items included, step-by-step setup, add to cart
- `/cart` — Cart with quantity controls and total
- `/checkout` — Customer details, delivery, mock payment (Mobile Money / Bank Transfer / Cash)
- `/order/$id` — Order confirmation with summary
- `/about`, `/contact` — Brand storytelling + contact form

Each route gets its own SEO meta (title, description, og tags).

## Visual Direction
- **Palette:** Deep noir black `#0d0d0d` background, soft gold `#c9a84c` accents, warm light gold `#f0d78c` highlights
- **Type:** Instrument Serif (display, large headings, italic accents) + Work Sans (UI/body)
- **Feel:** Editorial luxury — generous whitespace, thin gold dividers, large serif headlines, subtle grain/gradient overlays, no harsh shadows
- **Motion:** Framer Motion — fade/slide on scroll, image parallax in hero, staggered card reveals, smooth cart drawer

## Core Functionality
- **Catalog:** ~12 dummy DIY packages across all 5 categories with realistic items + setup steps
- **Filtering:** Occasion chips, price range slider, difficulty toggle, live search — all combinable
- **Cart:** Persistent (localStorage) via Zustand-style context; floating cart drawer + dedicated cart page
- **Checkout:** Validated form (zod), saves order to Lovable Cloud, shows confirmation page with order ID
- **Mock payment:** Three options as radio cards; no real processor, marks order as "pending"

## Backend (Lovable Cloud)
- `orders` table: id, customer name/email/phone, delivery address, items (jsonb), total, payment method, status, created_at
- Public insert policy (guest checkout), no auth required for now
- Server function `createOrder` validates payload + inserts row
- Server function `getOrder(id)` fetches confirmation page data

## Components
Header with cart count, footer with newsletter, PackageCard, FilterSidebar, CartDrawer, StepList, OccasionBadge, DifficultyPill, RatingStars, TestimonialCard, FAQAccordion.

## Data
Strict `DIYPackage` type as specified — no perfume/fashion/gender logic anywhere. All dummy content themed around celebrations and emotional storytelling ("create the moment, don't just buy it").
