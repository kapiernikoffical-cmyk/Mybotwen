# Sxlabaura

**Sxlabaura** turns a public webpage URL into a precise, copyable UI implementation prompt. It renders the page in a sandboxed Playwright Chromium browser at **1440×900** and **390×844**, inspects the DOM and computed CSS, maps visible sections, and generates an English prompt for coding tools.

The main interface is in Burmese. Technical labels such as `URL`, `CSS`, `IPv4`, and `Copy prompt` stay in English.

## Stack

- Next.js 15 (App Router) + TypeScript
- Node.js API route (`/api/analyze`)
- Playwright Chromium (fresh isolated browser context per analysis)
- Outbound SSRF guard (blocks private, loopback, link-local, and metadata destinations for navigations, redirects, and subresources)

## Setup

### Requirements

- Node.js 20+
- npm 10+
- ~400MB disk for Playwright Chromium (installed via `npx playwright install chromium`)

### Install

```bash
git clone https://github.com/kapiernikoffical-cmyk/Mybotwen.git
cd Mybotwen
npm install
npx playwright install chromium
```

### Run (development)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production

```bash
npm run build
npm start
```

### Deploy on Vercel (public)

1. Open [https://vercel.com/new](https://vercel.com/new)
2. Import GitHub repo `kapiernikoffical-cmyk/Mybotwen`
3. Set **Production Branch** to `cursor/vercel-deploy-48a6` (or merge to `main` first)
4. Framework: Next.js (auto-detected)
5. Click **Deploy**

The analyze API uses `@sparticuz/chromium` on Vercel (serverless). Local/dev still uses Playwright’s Chromium. Hobby plans may time out on heavy pages — Pro / higher `maxDuration` is more reliable.

## Usage

1. Enter a public `http://` or `https://` URL in the hero field.
2. Click **Analyze website**.
3. Review the three result views:
   - **UI breakdown** — section map with preview highlights and desktop/mobile measurements
   - **Generated prompt** — English implementation prompt with **Copy prompt**
   - **Host & IP** — public DNS A/AAAA results for requested and final hostnames

## Security notes

- Only public HTTP/HTTPS pages are accepted.
- Each analysis uses a **fresh isolated browser context**.
- Request routing aborts private/loopback/link-local/metadata destinations (including CDN-resolved hosts that point at blocked ranges).
- Failed analyses return actionable errors and are **never** replaced with sample results.

## Project layout

```
src/
  app/                 # Next.js pages + /api/analyze
  components/          # Hero, results tabs, brand mark
  lib/
    analyzer/          # Playwright renderer + DOM/CSS extractors
    dns.ts             # Public DNS lookup
    prompt.ts          # Prompt generator
    ssrf.ts            # URL/IP policy
    types.ts
public/
  favicon.svg          # Penguin mark at favicon size
  penguin.svg
```

## Verified example

After starting the app, analyze `https://example.com`. You should see:

- Sections such as content / heading blocks with measured bounds
- A generated English prompt starting with page-wide design rules
- Public DNS A/AAAA records for `example.com` under **Host & IP**

See `docs/VERIFIED_EXAMPLE.md` for a checked run against two different public pages.
