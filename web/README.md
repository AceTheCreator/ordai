# Ordai website

Marketing site for Ordai, an AI agency that designs, builds and runs AI agents and automation.

**Stack:** Next.js 15 (App Router, fully static pre-rendering) · React 19 · TypeScript · Tailwind CSS v4 · Motion

## Develop

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build && pnpm start
```

## Edit copy

All copy and settings live in [`src/content/site.ts`](src/content/site.ts), taken from
*Ordai: Positioning & Messaging (Draft v1)*. Open decisions are flagged there:

- `config.headline`: homepage headline A / B / C
- `config.flagshipName`: flagship offer name
- `config.trust`: trust strip under the hero; **leave empty until there is a real client or pilot in each market/industry**

Words wrapped in `*asterisks*` in titles render in the serif accent style.

## Environment

Copy `.env.example` to `.env.local` and set the booking link, demo-agent link and production URL.

## SEO

- Every page is pre-rendered to static HTML (crawlable without JavaScript)
- Metadata, Open Graph and Twitter cards in `src/app/layout.tsx`; OG image generated at build time (`src/app/opengraph-image.tsx`)
- JSON-LD: `ProfessionalService`, `WebSite`, `FAQPage`
- `robots.txt` and `sitemap.xml` generated from `src/app/robots.ts` and `src/app/sitemap.ts`

## Deploy

Built for Vercel (zero config: import the repo, set root directory to `web`). Any Node host works with `pnpm build && pnpm start`.
