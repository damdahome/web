# Damda 담다

Premium home setup and organization service for Metro Vancouver.
Live site: [damdahome.ca](https://damdahome.ca)

After the movers leave, Damda's team arrives, unpacks everything, organizes it using Korean-style methods, and removes all packing materials. The client walks into a fully set up home on their first night.

## Services (Phase 0)

| Service | Starting Price |
|---------|---------------|
| Fresh Start Unpack | From $1,150 (condo) · $1,850 (townhouse) · $2,950 (house) |
| K-NEST Home Organizing | From $850 (single space) · $3,500 (full home) |
| Realtor Closing Gifts | Welcome Touch $400 · Culinary Reset $750 · Executive Arrival $1,400 |

## Tech Stack

- [Vite](https://vitejs.dev) — dev server + build
- [React](https://react.dev) 19 — UI
- [Tailwind CSS](https://tailwindcss.com) v4 — utility styling
- Static brand asset pipeline: [fontkit](https://github.com/foliojs/fontkit) + [@resvg/resvg-js](https://github.com/yisibl/resvg-js)

## Local Development

```bash
npm install
npm run dev
# → http://localhost:5173
```

## Build & Deploy

```bash
npm run build
# → dist/ (deployed to Cloudflare Pages on push to main)
```

Hosted on Cloudflare Pages, auto-deploys on every commit to `main`.

## Brand Assets

`brand-assets/` contains the Damda logo system in SVG and PNG formats.
Every asset uses the real **Noto Serif KR 900** ㄷ glyph (extracted as a path — no font dependency at render time).

To regenerate after editing `scripts/build-brand-assets.mjs`:

```bash
node scripts/build-brand-assets.mjs
```

Public URLs (once repo is pushed):
- `raw.githubusercontent.com/{USERNAME}/damda/main/brand-assets/damda-mark-avatar.png`
- `damdahome.ca/brand-assets/damda-mark-avatar.png` (Cloudflare Pages serves repo files directly)

See `brand-assets/README.md` for usage rules.

## Repository Structure

```
damda/
├── src/                    # React source (damda-landing.jsx, main.jsx, index.css)
├── public/                 # Static assets (favicon.svg)
├── brand-assets/           # Logo SVGs + PNGs (public hotlinking)
├── scripts/                # Brand asset build scripts
├── index.html              # Entry
├── vite.config.js          # Vite config
└── package.json
```

## License

© 2026 Damda Home Services Ltd. All rights reserved. Brand, logo, and copy are proprietary.

Third-party dependencies retain their respective licenses (see `package-lock.json`). The Noto Serif KR font used to derive the ㄷ mark path is licensed under the SIL Open Font License 1.1.
