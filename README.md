# yogo — Korean tech marketplace

A production-grade Next.js rebuild of a Claude Design prototype (the `prototype/` folder has the original HTML/JSX handoff).

## Stack

- Next.js 16 (App Router, Turbopack) + React 19
- TypeScript + Tailwind CSS v4
- Zustand (cart + onboarding persistence via localStorage)
- Pretendard Variable font via jsDelivr

## Run locally

```bash
npm install
npm run dev
# http://localhost:3000
```

### Open on your phone

The dev server binds to all interfaces. Start it with:

```bash
npm run dev -- --hostname 0.0.0.0
```

Find your Mac's LAN IP (`ipconfig getifaddr en0`), then open `http://<that-ip>:3000/home` on your phone (must be on the same Wi-Fi). Tap the Safari share sheet → **Add to Home Screen** to install as a PWA.

## Routes

| Path | Screen |
|---|---|
| `/onboarding` | 3-slide intro + phone login |
| `/home` | Feed + hero + dawn strip + daily deal + trending grid |
| `/category` | Left-rail categories + top-in-category list |
| `/search` | Recent + trending; filter/sort sheet |
| `/product/[id]` | Image carousel, specs/reviews/QA tabs, buy sheet |
| `/cart` | Multi-select, per-item qty, dawn-cutoff banner |
| `/checkout` | Address, delivery mode, payment, summary |
| `/order/complete` | Animated check + dawn tracker |
| `/live` | Full-bleed livestream with simulated chat + hearts |
| `/reviews/[id]` | Full reviews list |
| `/my` | Profile, orders grid, quick actions, settings |

The bottom tab bar groups home/category/live/cart/my under `(tabs)`.

## Design tokens

Defined as CSS variables in `app/globals.css` and exposed to Tailwind via `@theme inline`:

- Accent `oklch(0.56 0.22 258)` (electric blue)
- Ink: `#0B0D12` · Sale red `#F23648` · Dawn teal `oklch(0.58 0.17 195)`
- Radii 10 / 12 / 14 / 20px · font Pretendard

## Structure

```
app/
  (tabs)/       tab-bar layout + home, category, live, cart, my
  onboarding/   login flow
  product/[id]/ PDP
  search/       search modal
  checkout/     checkout flow
  order/complete/  success screen
  reviews/[id]/ full reviews
  layout.tsx    root + ToastProvider + PWA manifest
  page.tsx      redirects onboarded users → /home
  globals.css   design tokens + keyframes
components/ui/  ProductCard, TabBar, TopBar, Toast, Stepper, Checkbox, Badge, Placeholder
components/     ReviewsBlock
lib/            icons.tsx, data.ts, store.ts (Zustand)
prototype/      original HTML/JSX handoff (reference)
```

## Deploy

Deploy to Vercel (GitHub integration or `vercel --prod`). PWA manifest is at `/manifest.webmanifest`.
