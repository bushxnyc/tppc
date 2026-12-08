# The Potted Poundcake

A Next.js 14 (App Router) recreation of [pottedpoundcake.com](https://pottedpoundcake.com) — a boutique
artisan bakery in Hapeville, Georgia offering small-batch signature cake bars and custom celebration cakes.

## Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** — brand palette (forest / ivory / gold / terra) and type scale
- **Framer Motion** — scroll reveals and the gallery lightbox
- **lucide-react** — icons
- Google Fonts: Cormorant Garamond (display), Plus Jakarta Sans (body), Pinyon Script

## Pages

| Route           | Description                                                        |
| --------------- | ------------------------------------------------------------------ |
| `/`             | Hero, approach statement, signature preview, custom preview, pillars |
| `/collection`   | Full signature collection (Timeless, House Signatures, Heritage)   |
| `/custom-cakes` | Portfolio gallery with lightbox + "how a commission works"         |
| `/our-story`    | Brand narrative and the three craft pillars                        |
| `/inquiries`    | Inquiry form (deep-links by flavor/type), where-to-buy, markets    |

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start
```

## Notes

Content, copy, flavor data and photography were sourced from the live site for a faithful visual clone.
The inquiry form is client-side only (no backend wired up). Images live in `public/photos/`.
