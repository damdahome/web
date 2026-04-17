// One-time: extract ㄷ (U+3137) glyph path from Noto Serif KR 900
// Outputs SVG path data + viewBox info to console for embedding in brand assets.

import opentype from "opentype.js";
import fs from "node:fs";
import path from "node:path";
import https from "node:https";

const FONT_URL = "https://raw.githubusercontent.com/google/fonts/main/ofl/notoserifkr/NotoSerifKR%5Bwght%5D.ttf";
const FONT_PATH = path.resolve(process.cwd(), "scripts", ".noto-serif-kr.ttf");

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

if (!fs.existsSync(FONT_PATH)) {
  console.log("Downloading Noto Serif KR 900...");
  await download(FONT_URL, FONT_PATH);
  console.log("Downloaded", fs.statSync(FONT_PATH).size, "bytes");
}

const buf = fs.readFileSync(FONT_PATH);
const font = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));

const ch = "ㄷ"; // U+3137
const glyph = font.charToGlyph(ch);
console.log("Glyph name:", glyph.name, "unicode:", glyph.unicode);
console.log("Advance width:", glyph.advanceWidth);

// Render at a normalized em size of 1000 (typical font em)
// Then scale to fit a target viewBox.
const fontSize = 1000;
const emPath = glyph.getPath(0, font.unitsPerEm, fontSize);
console.log("\nviewBox units per em:", font.unitsPerEm);
console.log("\nPath (y-flipped, at y=unitsPerEm baseline):");
console.log(emPath.toPathData(2));

// Bounding box
const bbox = emPath.getBoundingBox();
console.log("\nBounding box:");
console.log(JSON.stringify(bbox, null, 2));
