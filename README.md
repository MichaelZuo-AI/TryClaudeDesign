# TryClaudeDesign — yogo

A Korean tech marketplace prototype built from a Claude Design handoff.

## What's here

`yogo.html` is the entry point: a fully interactive, 11-screen mobile web app inside an iOS 26 device frame.

Screens: Onboarding → Home · Category · Search · PDP · Cart · Checkout · Order Complete · Live · Reviews · My Page.

Real state: add-to-cart with flying-dot animation, swipeable PDP carousel, filter/sort sheet, pull-to-refresh, toasts, dawn-delivery (새벽배송) badges, animated order confirmation, live chat simulation.

## Stack

- React 18 + Babel standalone (in-browser JSX) via CDN
- Pretendard Variable via jsDelivr
- No build step, no dependencies to install

Structure:

```
yogo.html        entry + inlined design-system CSS + root App
ios-frame.jsx    iOS 26 liquid-glass device frame
shared.jsx       Icon set + mock product data
components.jsx   UI atoms: ProductCard, Stepper, Toast, TabBar, pull-to-refresh
screens-1.jsx    Onboarding, Home
screens-2.jsx    Category, Search
screens-3.jsx    PDP + inline reviews
screens-4.jsx    Cart, Checkout
screens-5.jsx    Order Complete, Live, Reviews, My Page
```

## Run it

Because the prototype loads `.jsx` scripts dynamically, it must be served over HTTP (not `file://`):

```bash
python3 -m http.server 8000
# open http://localhost:8000/yogo.html
```

## Design tokens

- Accent: electric blue `oklch(0.56 0.22 258)`
- Ink-1 `#0B0D12` · sale red `#F23648` · dawn teal `oklch(0.58 0.17 195)`
- Radii: 10 / 12 / 14 / 20px
- Font: Pretendard Variable

## Dev nav

Below the phone frame is a route-hopper chip row for jumping between screens without replaying flows.
