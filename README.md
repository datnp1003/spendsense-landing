# SpendSense Landing Page

Landing page for SpendSense — AI-powered expense tracking via natural language chat.

Built with **Next.js 16**, **TailwindCSS 4**, and **Framer Motion**.

## Features

- 🌐 **i18n** — Vietnamese and English, auto-detect from browser
- 🎨 **Glassmorphism design** — Dark theme, Amber/Emerald palette
- ✨ **Animations** — Typewriter hero, scroll-reveal sections, tone transitions
- 📱 **Responsive** — Mobile-first, 12-col grid on desktop
- 🔍 **SEO optimized** — Sitemap, robots.txt, OpenGraph, JSON-LD structured data

## Quick Start

```bash
# Install dependencies
npm install

# Configure environment (optional — defaults work for local dev)
cp .env.example .env.local

# Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:4013` | Canonical base URL |
| `NEXT_PUBLIC_CHAT_URL` | `http://localhost:4012` | Web chat app URL (CTA buttons) |
| `NEXT_PUBLIC_FOOTER_AUTHOR` | `datnp.com` | Footer attribution |

## Project Structure

```
app/
├── layout.tsx          # Root layout, fonts, JSON-LD
├── [lang]/
│   ├── layout.tsx      # i18n metadata (OG, alternates)
│   └── page.tsx        # Page composition
├── sitemap.ts          # Dynamic sitemap
└── robots.ts           # robots.txt
components/
├── nav.tsx             # Sticky navbar with lang switch
├── hero.tsx            # Typewriter hero section
├── feature-grid.tsx    # 6 feature cards
├── how-it-works.tsx    # 3-step process
├── ai-tones.tsx        # 5-tone showcase with chat mockup
├── dashboard-preview.tsx  # Dashboard mockup
├── cta.tsx             # Bottom call-to-action
└── footer.tsx          # Site footer
lib/
├── config.ts           # Public site config (env vars)
└── i18n.ts             # Dictionary loader (vi + en)
middleware.ts           # Locale detection & redirect
```

## i18n

Translation keys live in `lib/i18n.ts` as a flat dictionary per locale.
Add a new key under both `vi` and `en`, then use `dict['your.key']` in components.

Supported locales: `vi`, `en`.

## Deployment

```bash
npm run build
npm start -- --port 4013
```

Static export: all pages are SSG (generateStaticParams).

## License

MIT
