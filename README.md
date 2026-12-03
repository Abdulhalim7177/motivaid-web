# MotivAid Web (`usemotivaid.com`)

Official landing page for **MotivAid** — a voice-first, offline-capable clinical decision support app for Postpartum Haemorrhage (PPH) response aligned with the WHO E-MOTIVE bundle.

## Tech Stack

- **Next.js 15** (App Router, static export to `out/`)
- **TypeScript** + **Tailwind CSS v4**
- **Cloudflare Pages** via **Wrangler CLI**

## Local Development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & Deploy to Cloudflare Pages

1. Authenticate Wrangler with your Cloudflare account (one-time):

```bash
pnpm exec wrangler login
```

2. Build and deploy:

```bash
pnpm run deploy
```

3. Attach your custom domain **`usemotivaid.com`** (and `www.usemotivaid.com`):
   - In the Cloudflare Dashboard → **Workers & Pages** → **`motivaid-web`** → **Custom domains** → **Set up a custom domain** → enter `usemotivaid.com`.
   - Cloudflare automatically configures DNS and SSL if the domain is on your Cloudflare account.

## Updating Contact Details

Edit `SITE_CONFIG` in [`src/data/content.ts`](src/data/content.ts) to update the team email, phone number, or copy.
