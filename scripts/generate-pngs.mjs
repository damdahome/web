// Generate PNG versions of every Damda brand-asset SVG.
// Run: node scripts/generate-pngs.mjs
// Uses @resvg/resvg-js (pure JS/WASM — no native binaries, works on Windows).

import { Resvg } from "@resvg/resvg-js";
import fs from "node:fs";
import path from "node:path";

const BRAND_DIR = path.resolve(process.cwd(), "brand-assets");

// Width targets per file (height auto-calculated from viewBox aspect ratio)
const SIZES = {
  "damda-mark.svg": 512,
  "damda-mark-white.svg": 512,
  "damda-mark-avatar.svg": 512,
  "damda-lockup-stacked.svg": 800,
  "damda-lockup-stacked-white.svg": 800,
  "damda-lockup-horizontal.svg": 1000,
  "damda-lockup-horizontal-white.svg": 1000,
};

function convert(svgPath, outPath, width) {
  const svgBuffer = fs.readFileSync(svgPath);
  const resvg = new Resvg(svgBuffer, {
    fitTo: { mode: "width", value: width },
    background: "rgba(0,0,0,0)", // transparent default; opaque SVGs keep their rect
  });
  const pngData = resvg.render();
  const pngBuffer = pngData.asPng();
  fs.writeFileSync(outPath, pngBuffer);
  const { width: w, height: h } = pngData;
  return { w, h, bytes: pngBuffer.length };
}

let total = 0;
for (const [svgName, width] of Object.entries(SIZES)) {
  const svgPath = path.join(BRAND_DIR, svgName);
  if (!fs.existsSync(svgPath)) {
    console.warn(`  SKIP ${svgName} (not found)`);
    continue;
  }
  const pngName = svgName.replace(/\.svg$/, ".png");
  const outPath = path.join(BRAND_DIR, pngName);
  const { w, h, bytes } = convert(svgPath, outPath, width);
  const kb = (bytes / 1024).toFixed(1);
  console.log(`  ${pngName}  ${w}x${h}  ${kb} KB`);
  total += bytes;
}

console.log(`\nDone. ${Object.keys(SIZES).length} PNGs generated, ${(total / 1024).toFixed(1)} KB total.`);
