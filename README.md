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
npm install
cp .env.example .env.local
npm run dev
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `NEXT_PUBLIC_SITE_URL` | `https://spendsense.datnp.com` | Canonical base URL |
| `NEXT_PUBLIC_CHAT_URL` | `https://chat.spendsense.datnp.com` | Web chat app URL |
| `NEXT_PUBLIC_FOOTER_AUTHOR` | `datnp.com` | Footer attribution |

## Project Structure

```
app/          — Layout, [lang] routing, sitemap, robots
components/   — Nav, Hero, FeatureGrid, HowItWorks, AiTones, Dashboard, OpenSource, Footer
lib/          — config.ts, i18n.ts
middleware.ts — Locale detection & redirect
```

## Deployment

```bash
npm run build
npm start -- --port 4013
```

## License

MIT
