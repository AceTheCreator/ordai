# Ordai

Website for **Ordai**, an AI agency that designs, builds and runs AI agents and automation for growing businesses.

The site lives in [`web/`](web/): a fully static Next.js site with two pages, the homepage (`/`) and About (`/about`).

## Quick start

Requires Node 20+ and [pnpm](https://pnpm.io).

```bash
cd web
pnpm install
cp .env.example .env.local   # then fill in the links
pnpm dev                     # http://localhost:3000
```

| Command      | What it does                         |
| ------------ | ------------------------------------ |
| `pnpm dev`   | Dev server with hot reload           |
| `pnpm build` | Production build (static HTML)       |
| `pnpm start` | Serve the production build           |
| `pnpm lint`  | ESLint                               |

## Stack

- **Next.js 15** (App Router, every page pre-rendered to static HTML) and **React 19**
- **TypeScript**
- **Tailwind CSS v4**: design tokens in `src/app/globals.css`
- **Motion**: scroll reveals, parallax and the live-call demo
- **Lenis**: smooth scrolling

## Editing content

All copy and settings are in one file: [`web/src/content/site.ts`](web/src/content/site.ts). You rarely need to touch the components to change what the site says.

- `config`: site name, URLs, email, which homepage headline to show (`A` / `B` / `C`), flagship name.
- `config.trust`: the "Serving businesses in…" strip under the hero. **Keep it empty until there is a real client or pilot** in that market or industry.
- One export per homepage section (`hero`, `problem`, `services`, `flagship`, `useCases`, `howWeWork`, `difference`, `faqs`, `finalCta`).
- `about`: everything on the About page.
- `nav`: header and footer links. Section links use `/#id` so they work from every page.

Words wrapped in `*asterisks*` in a title render in the muted accent tone, e.g. `"We build the AI your business *runs on.*"`.

### Content rules

These come from the positioning doc (*Ordai: Positioning & Messaging*) and apply to every change:

- Broad on the website, specific in the conversation.
- The main call to action is **"Book a strategy call"**. Engagements follow **Discovery → Build → Run**.
- No pricing tiers and no tool or vendor names.
- Never claim clients, markets or results we don't have.

## Project structure

```
web/
├── src/
│   ├── app/
│   │   ├── layout.tsx            # shell: nav, footer, metadata, JSON-LD, theme + reveal scripts
│   │   ├── page.tsx              # homepage (composes the sections)
│   │   ├── about/page.tsx        # About page
│   │   ├── globals.css           # tokens, dark/light themes, shared component classes
│   │   ├── opengraph-image.tsx   # social share image, generated at build
│   │   ├── robots.ts, sitemap.ts
│   │   └── icon.svg
│   ├── components/
│   │   ├── sections/             # one file per homepage section + footer
│   │   ├── ui.tsx                # Button, SectionHead, HeaderBar, Logo, …
│   │   ├── Art.tsx               # original SVG illustrations
│   │   ├── LiveCall.tsx          # animated example call in the hero
│   │   ├── ScrollFX.tsx          # smooth scroll + all scroll animations
│   │   ├── Reveal.tsx            # reveal wrapper
│   │   ├── ThemeToggle.tsx       # dark/light switch (in the footer)
│   │   └── Nav.tsx
│   ├── content/site.ts           # all copy and settings
│   └── lib/text.tsx              # *accent* text helper
└── .env.example
```

## How a few things work

**Themes.** Dark is the default. The light theme swaps the colour tokens under `:root[data-theme="light"]` in `globals.css`. The choice is saved in `localStorage` and applied before first paint, so there is no flash.

**Scroll animations.** Effects are switched on with data attributes, so a new section needs no animation code:

| Attribute              | Effect                                   |
| ---------------------- | ---------------------------------------- |
| `data-reveal`          | fade/slide in (`data-delay="0.1"` to stagger) |
| `data-split`           | heading reveals word by word             |
| `data-draw`            | hairline draws across                    |
| `data-count`           | number counts up                         |
| `data-parallax="20"`   | element drifts while scrolling           |

Content is only hidden for animation once JavaScript has loaded. Visitors without JavaScript, search engines and people with *reduce motion* turned on see everything straight away.

## Environment variables

Set these in `web/.env.local` locally and in your hosting dashboard for production:

| Variable                  | Used for                                              |
| ------------------------- | ----------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`    | Canonical URLs, sitemap, social share image           |
| `NEXT_PUBLIC_BOOKING_URL` | Every "Book a strategy call" button (Cal.com, Calendly…) |
| `NEXT_PUBLIC_DEMO_URL`    | "Hear our AI agent live" (`tel:` link or demo URL)    |

Without them, the site falls back to `https://ordai.ai`, a `mailto:` link and the on-page demo.

## SEO

- Static HTML for every page, readable without JavaScript.
- Per-page titles, descriptions and canonical URLs, plus Open Graph and Twitter cards.
- Structured data (JSON-LD): `ProfessionalService`, `WebSite`, `FAQPage`.
- `robots.txt` and `sitemap.xml` are generated. **Add new pages to `src/app/sitemap.ts`.**

## Deploy

Made for [Vercel](https://vercel.com): import the repo, set **Root Directory** to `web`, add the environment variables and deploy. Any host that runs Node works too: run `pnpm build && pnpm start`.
