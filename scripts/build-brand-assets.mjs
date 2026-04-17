// Build Damda brand assets using REAL Noto Serif KR 900 ㄷ glyph path (via fontkit variable font).
// Generates SVG + PNG for all 7 variants.

import * as fontkit from "fontkit";
import { Resvg } from "@resvg/resvg-js";
import fs from "node:fs";
import path from "node:path";
import https from "node:https";

const BRAND_DIR = path.resolve(process.cwd(), "brand-assets");
const FONT_PATH = path.resolve(process.cwd(), "scripts", ".noto-serif-kr.ttf");

const SAGE = "#3D5A47";
const COTTON = "#FAF7F3";

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return download(res.headers.location, dest).then(resolve, reject);
      }
      if (res.statusCode !== 200) return reject(new Error(`HTTP ${res.statusCode}`));
      res.pipe(file);
      file.on("finish", () => file.close(resolve));
    }).on("error", reject);
  });
}

async function ensureFont() {
  if (fs.existsSync(FONT_PATH)) return;
  const url = "https://raw.githubusercontent.com/google/fonts/main/ofl/notoserifkr/NotoSerifKR%5Bwght%5D.ttf";
  console.log("Downloading Noto Serif KR variable font...");
  await download(url, FONT_PATH);
}

// Return glyph bbox + transformed path commands for ㄷ at weight 900.
// Commands are transformed from font space (y-up, origin at baseline) to
// a normalized (0,0)-(targetW, targetH) box in SVG space (y-down).
function extractGlyph(char, weight = 900, targetW, offsetX = 0, offsetY = 0) {
  const font = fontkit.openSync(FONT_PATH);
  const variant = font.getVariation({ wght: weight });
  const glyph = variant.layout(char).glyphs[0];
  const bbox = glyph.bbox; // {minX, minY, maxX, maxY}

  const srcW = bbox.maxX - bbox.minX;
  const srcH = bbox.maxY - bbox.minY;
  const scale = targetW / srcW;
  const targetH = srcH * scale;

  // Transform: font coords (y-up) → SVG coords (y-down)
  // - x: subtract minX, scale, add offsetX
  // - y: (maxY - fontY), scale, add offsetY  (flips Y and shifts to start at 0)
  const tx = (x) => (x - bbox.minX) * scale + offsetX;
  const ty = (y) => (bbox.maxY - y) * scale + offsetY;

  let d = "";
  for (const cmd of glyph.path.commands) {
    const a = cmd.args;
    switch (cmd.command) {
      case "moveTo":
        d += `M${tx(a[0]).toFixed(2)} ${ty(a[1]).toFixed(2)}`;
        break;
      case "lineTo":
        d += `L${tx(a[0]).toFixed(2)} ${ty(a[1]).toFixed(2)}`;
        break;
      case "quadraticCurveTo":
        d += `Q${tx(a[0]).toFixed(2)} ${ty(a[1]).toFixed(2)} ${tx(a[2]).toFixed(2)} ${ty(a[3]).toFixed(2)}`;
        break;
      case "bezierCurveTo":
        d += `C${tx(a[0]).toFixed(2)} ${ty(a[1]).toFixed(2)} ${tx(a[2]).toFixed(2)} ${ty(a[3]).toFixed(2)} ${tx(a[4]).toFixed(2)} ${ty(a[5]).toFixed(2)}`;
        break;
      case "closePath":
        d += "Z";
        break;
    }
  }
  return { d, targetW, targetH };
}

function svgDoc({ viewBoxW, viewBoxH, bgFill, markPath, markFill, wordmark }) {
  const bg = bgFill ? `  <rect width="${viewBoxW}" height="${viewBoxH}" fill="${bgFill}"/>\n` : "";
  const mark = `  <path d="${markPath}" fill="${markFill}"/>\n`;
  const divider = wordmark?.divider
    ? `  <line x1="${wordmark.divider.x}" y1="${wordmark.divider.y1}" x2="${wordmark.divider.x}" y2="${wordmark.divider.y2}" stroke="${wordmark.fill}" stroke-width="1.5" opacity="0.45"/>\n`
    : "";
  const word = wordmark
    ? `  <text x="${wordmark.x}" y="${wordmark.y}" text-anchor="${wordmark.anchor}" font-family="Lora, Georgia, 'Times New Roman', serif" font-size="${wordmark.size}" font-weight="700" letter-spacing="${wordmark.tracking}" fill="${wordmark.fill}">DAMDA</text>\n`
    : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${viewBoxW} ${viewBoxH}">\n${bg}${mark}${divider}${word}</svg>\n`;
}

async function main() {
  await ensureFont();

  // ── Mark only (square 256×256, ㄷ width 170, centered) ──
  {
    const canvas = 256, markW = 170;
    // First compute what the height would be to center vertically
    const tmp = extractGlyph("ㄷ", 900, markW, 0, 0);
    const markH = tmp.targetH;
    const left = (canvas - markW) / 2;
    const top = (canvas - markH) / 2;
    const { d } = extractGlyph("ㄷ", 900, markW, left, top);
    for (const [name, opts] of [
      ["damda-mark.svg", { bgFill: null, markFill: SAGE }],
      ["damda-mark-white.svg", { bgFill: null, markFill: COTTON }],
      ["damda-mark-avatar.svg", { bgFill: SAGE, markFill: COTTON }],
    ]) {
      const svg = svgDoc({ viewBoxW: canvas, viewBoxH: canvas, markPath: d, ...opts });
      fs.writeFileSync(path.join(BRAND_DIR, name), svg);
      console.log(`wrote ${name}`);
    }
  }

  // ── Stacked lockup (400×400, ㄷ width 210 centered, DAMDA below) ──
  {
    const canvas = 400, markW = 210;
    const tmp = extractGlyph("ㄷ", 900, markW, 0, 0);
    const markH = tmp.targetH;
    const markLeft = (canvas - markW) / 2;
    const markTop = 80;
    const { d } = extractGlyph("ㄷ", 900, markW, markLeft, markTop);
    const wordmarkY = markTop + markH + 70;
    for (const [name, opts] of [
      ["damda-lockup-stacked.svg", { bgFill: null, markFill: SAGE, wordFill: SAGE }],
      ["damda-lockup-stacked-white.svg", { bgFill: null, markFill: COTTON, wordFill: COTTON }],
    ]) {
      const svg = svgDoc({
        viewBoxW: canvas, viewBoxH: canvas,
        bgFill: opts.bgFill, markPath: d, markFill: opts.markFill,
        wordmark: { x: canvas / 2, y: wordmarkY, anchor: "middle", size: 48, tracking: 10, fill: opts.wordFill },
      });
      fs.writeFileSync(path.join(BRAND_DIR, name), svg);
      console.log(`wrote ${name}`);
    }
  }

  // ── Horizontal lockup (500×180, ㄷ on left, DAMDA right) ──
  {
    const canvasW = 500, canvasH = 180, markH = 110;
    const tmp = extractGlyph("ㄷ", 900, 1, 0, 0); // just to get aspect ratio
    const aspectWH = 1 / tmp.targetH;
    const markW = markH * aspectWH;
    const markLeft = 30;
    const markTop = (canvasH - markH) / 2;
    const { d } = extractGlyph("ㄷ", 900, markW, markLeft, markTop);
    const dividerX = markLeft + markW + 28;
    const wordmarkX = dividerX + 26;
    const wordmarkY = canvasH / 2 + 20;
    for (const [name, opts] of [
      ["damda-lockup-horizontal.svg", { bgFill: null, markFill: SAGE, wordFill: SAGE }],
      ["damda-lockup-horizontal-white.svg", { bgFill: null, markFill: COTTON, wordFill: COTTON }],
    ]) {
      const svg = svgDoc({
        viewBoxW: canvasW, viewBoxH: canvasH,
        bgFill: opts.bgFill, markPath: d, markFill: opts.markFill,
        wordmark: {
          x: wordmarkX, y: wordmarkY, anchor: "start", size: 54, tracking: 10, fill: opts.wordFill,
          divider: { x: dividerX, y1: canvasH * 0.22, y2: canvasH * 0.78 },
        },
      });
      fs.writeFileSync(path.join(BRAND_DIR, name), svg);
      console.log(`wrote ${name}`);
    }
  }

  // ── Regenerate PNGs ──
  const SIZES = {
    "damda-mark.svg": 512,
    "damda-mark-white.svg": 512,
    "damda-mark-avatar.svg": 512,
    "damda-lockup-stacked.svg": 800,
    "damda-lockup-stacked-white.svg": 800,
    "damda-lockup-horizontal.svg": 1000,
    "damda-lockup-horizontal-white.svg": 1000,
  };

  console.log("\nRegenerating PNGs:");
  for (const [svgName, width] of Object.entries(SIZES)) {
    const svgPath = path.join(BRAND_DIR, svgName);
    const pngName = svgName.replace(/\.svg$/, ".png");
    const outPath = path.join(BRAND_DIR, pngName);
    const svgBuffer = fs.readFileSync(svgPath);
    const resvg = new Resvg(svgBuffer, {
      fitTo: { mode: "width", value: width },
      background: "rgba(0,0,0,0)",
    });
    const pngData = resvg.render();
    fs.writeFileSync(outPath, pngData.asPng());
    console.log(`  ${pngName}  ${pngData.width}x${pngData.height}`);
  }

  console.log("\nDone. Real Noto Serif KR 900 ㄷ embedded.");
}

main().catch((e) => { console.error(e); process.exit(1); });
