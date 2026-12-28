# Lutvi Abdullah (Upi) — Portfolio Website (Full Notion Auto-Sync)

Editorial portfolio for **Lutvi Abdullah (Upi)** (`https://lutviabdullah.github.io/`), fully synchronized with his live Notion portfolio (`https://trail-syringa-042.notion.site/Portfolio-in-Data-Analytics-c0369d3a6f4482e3bf98815a30e076fc`).

## How Full Notion Synchronization Works

Whenever you add, edit, or remove items in Notion — including **Featured Projects**, **AI & Machine Learning**, **Data Visualization / Dashboards**, **Microsoft Excel**, **SQL**, **R Programming**, **Study Case Decks**, **Library (Data Analytics & Game Theory)**, **Skills & Tools**, **Certifications & Achievements**, **What I Offer**, **Sample Work PDFs**, **Learn Data Analytics**, or your **Email address** — this portfolio updates automatically.

### Architecture

```text
Notion Public Site (trail-syringa-042.notion.site)
   │
   ├──► GitHub Actions (.github/workflows/sync-notion.yml)  [Daily 00:00 UTC + 1-click Run]
   │        └─► runs: node scripts/sync-notion.mjs (zero npm dependencies, no API token needed)
   │        └─► updates: data/portfolio.json (only commits when Notion actually changes)
   │        └─► GitHub Pages auto-redeploys https://lutviabdullah.github.io/
   │
   └──► [Optional] Cloudflare Worker (cloudflare-worker/notion-sync-worker.js)
            └─► Instant (<60s) live JSON hydration on page load via LIVE_SYNC_URL in script.js
```

## File Structure

- `index.html` — Editorial HTML5 layout (`upi.` pastel light/dark theme, EN/ID toggle, 12 theme-aware pastel SVG data visuals, Certifications, Services, Skills Dossiers, Archive, Library, Sync Badge).
- `styles.css` — Vanilla CSS pastel design system inspired by the E-Commerce Sales Funnel dashboard (`#fff6fa` / `#b53c57` pastel light default with sky, mint, lavender, butter accents; `#1b171c` / `#f49cb2` warm pastel dark mode).
- `script.js` — Theme & language switcher, Case Study modal, Copy Email (`lutvi.abd88@gmail.com`), R Programming filter, and live `data/portfolio.json` hydration engine.
- `data/portfolio.json` — Structured snapshot generated directly from Notion.
- `scripts/sync-notion.mjs` — Zero-dependency Node.js 18+ sync script fetching all Notion databases, R Programming pages, Library pages, and nested certification subpages.
- `.github/workflows/sync-notion.yml` — Automatic GitHub Actions sync workflow (daily cron + manual trigger).
- `cloudflare-worker/notion-sync-worker.js` — Optional free Cloudflare Worker for zero-delay real-time sync.

## Quick Deploy to `lutviabdullah.github.io` (2 Minutes, Zero API Keys!)

1. Extract `lutviabdullah-portfolio.zip` and copy **all files and folders** (including the hidden `.github/workflows/sync-notion.yml` folder!) into the root of your `lutviabdullah/lutviabdullah.github.io` repository.
2. Push to `main`:
   ```bash
   git add .
   git commit -m "Enable full automatic Notion portfolio sync"
   git push origin main
   ```
3. On GitHub, open your repo → **Settings → Actions → General → Workflow permissions**, ensure **Read and write permissions** is enabled, and save.
4. Done! GitHub Actions will automatically sync from Notion every 30 minutes (or click **Actions → Sync Portfolio from Notion → Run workflow** anytime for an immediate sync!).

## Local Manual Sync Test

Run anytime on your computer (Node.js 18+):

```bash
node scripts/sync-notion.mjs
```

## Optional: Instant 0-Delay Real-Time Sync (Cloudflare Worker)

If you want edits in Notion to appear immediately on page refresh without waiting for GitHub Actions:
1. Create a free Worker at Cloudflare Dashboard and paste `cloudflare-worker/notion-sync-worker.js`.
2. Deploy the Worker and copy its URL (e.g., `https://notion-sync.yourname.workers.dev`).
3. Paste that URL into `const LIVE_SYNC_URL = "..."` inside `script.js` and push.
