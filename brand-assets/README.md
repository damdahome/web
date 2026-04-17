# Damda Brand Assets

Version 1.0 · April 2026
V3 Serif ㄷ mark system — path-based for maximum compatibility (no font dependency).

## Files

| File | Use | Background |
|------|-----|------------|
| `damda-mark.svg` | Symbol only, standalone | Transparent (place on light backgrounds) |
| `damda-mark-white.svg` | Symbol only, inverse | Transparent (place on dark backgrounds) |
| `damda-mark-avatar.svg` | Social profile, Calendly avatar | Solid Sage Forest (ready to use) |
| `damda-lockup-stacked.svg` | Full logo, vertical stack | Transparent (light bg) |
| `damda-lockup-stacked-white.svg` | Full logo, vertical, inverse | Transparent (dark bg) |
| `damda-lockup-horizontal.svg` | Email signature, header, wide formats | Transparent (light bg) |
| `damda-lockup-horizontal-white.svg` | Horizontal, inverse | Transparent (dark bg) |

## Color Values (Exact)

- **Sage Forest** `#3D5A47` — Primary mark color
- **Warm Cotton** `#FAF7F3` — Inverse / light on dark
- **Warm Terracotta** `#C7956D` — Accent only (not used in base logo)
- Background rule: Never pure white (`#FFFFFF`). Use Warm Cotton.

## Usage by Context

### Calendly Profile Picture
Upload `damda-mark-avatar.svg` (or convert to PNG at 400×400).

### Email Signature
Use `damda-lockup-horizontal.svg`. Recommended display size: 160×60px. If your email client doesn't render SVG reliably (older Outlook), convert to PNG at 2× resolution (320×120px) and host the PNG.

### Instagram Profile
Upload `damda-mark-avatar.svg` as a PNG export (400×400).

### Website Favicon
Already deployed as `public/favicon.svg` in the Damda repo — same mark, simplified for 32×32 rendering.

### Presentation Decks, Letterhead
Use `damda-lockup-stacked.svg`.

### Vehicle Magnets, Aprons, Crew Shirts
Use `damda-mark.svg` (symbol only — maximum recognition at a distance).

## Converting SVG to PNG (when needed)

Some services (older email clients, printed collateral) prefer PNG.

- **cloudconvert.com** (free, no signup) — drag SVG, select PNG, choose resolution.
- **macOS Preview** — open SVG, Export As PNG at desired size.
- **Command line** (if rsvg-convert installed): `rsvg-convert -w 512 damda-mark.svg > damda-mark-512.png`

## Publishing to GitHub (for shareable URLs)

```bash
cd C:/damda
git init  # if not already a git repo
git add brand-assets/
git commit -m "Add Damda brand assets v1.0"
git remote add origin https://github.com/damdahome/web.git
git push -u origin main
```

Once pushed, each file is accessible via:
```
https://raw.githubusercontent.com/damdahome/web/main/brand-assets/damda-mark.svg
https://raw.githubusercontent.com/damdahome/web/main/brand-assets/damda-mark-avatar.png
https://raw.githubusercontent.com/damdahome/web/main/brand-assets/damda-lockup-horizontal.png
```

Once the site is live on Cloudflare Pages, the same files are also served from the Damda domain:
```
https://damdahome.ca/brand-assets/damda-mark-avatar.png
https://damdahome.ca/brand-assets/damda-lockup-horizontal.png
```

Paste that URL into email signature image source, Calendly profile image field, or any other tool that accepts an image URL.

## Minimum Size Rules

| Asset | Minimum display size |
|-------|---------------------|
| Mark alone | 32×32 px (favicon minimum) |
| Stacked lockup | 120×120 px |
| Horizontal lockup | 180×65 px |

Below these sizes, serif terminals and letter-spacing become illegible — use mark alone instead.

## Spacing / Clear Space

Maintain clear space around the logo equal to the height of the ㄷ mark's horizontal stroke. Do not place text, icons, or other marks inside this buffer.

## What NOT to Do

- Do not stretch or skew the mark (always preserve aspect ratio)
- Do not recolor outside the brand palette (Sage / Cotton only for logo)
- Do not add drop shadows, gradients, or outlines
- Do not rotate the mark (always upright)
- Do not place on backgrounds that clash (no pure white, no neon)
- Do not crop or truncate

## Version

v1.0 · April 2026 · Based on Concept 04 V3 Serif ㄷ decision.
Source: `C:/damda/damda-logo-concepts-v2.jsx` (Concept 04 Deep Dive · Original ㄷ Orientation · V3 Serif).
