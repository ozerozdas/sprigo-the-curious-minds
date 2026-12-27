#!/usr/bin/env node
// Exports raster versions of the collection with headless Chrome (no npm dependencies):
//
//   collection/exports/scenes/<slug>.png   1600×1200 scene, animations at rest
//   collection/exports/scenes/<slug>.webp  same, if ImageMagick (`magick`) is installed
//   collection/exports/sheets/<slug>.png   model sheet: every state and mouth frame
//   collection/key-art.png, .github/social-preview.png   1280×640 key art
//
//   node scripts/export-art.mjs
//   CHROME=/path/to/chrome node scripts/export-art.mjs
//
// Run `node scripts/build-art.mjs` first. The tutor SVGs stay the source of truth; these files are for docs, stores
// and anywhere an SVG cannot be used.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { COLLECTION } from "../art-src/collection.mjs";
import { C, FONT } from "../art-src/lib.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
if (process.env.CHROME && !existsSync(process.env.CHROME)) {
  console.error(`CHROME=${process.env.CHROME} does not exist.`);
  process.exit(1);
}
const CHROME = process.env.CHROME || [
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].find((p) => existsSync(p));
if (!CHROME) {
  console.error("Chrome/Chromium not found. Set CHROME=/path/to/chrome.");
  process.exit(1);
}
const hasMagick = (() => {
  try { execFileSync("magick", ["-version"], { stdio: "ignore" }); return true; } catch { return false; }
})();
if (!hasMagick) console.warn("warning: ImageMagick (`magick`) not found — WebP scenes will NOT be updated.");

const work = mkdtempSync(join(tmpdir(), "curious-minds-"));
const read = (rel) => readFileSync(join(root, rel), "utf8");

function shoot(html, out, w, h) {
  const page = join(work, "page.html");
  writeFileSync(page, html);
  mkdirSync(dirname(out), { recursive: true });
  rmSync(out, { force: true });
  execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", `--window-size=${w},${h}`,
    "--virtual-time-budget=1000", `--screenshot=${out}`, `file://${page}`], { stdio: ["ignore", "ignore", "pipe"] });
  if (!existsSync(out)) throw new Error(`Chrome did not write ${out}`);
  console.log(out.replace(root + "/", ""));
}

const still = "<style>*{animation:none!important;transition:none!important}</style>";

// The same scoped rules the Sprigo app injects next to a character (frames and parts), applied per host.
const SCOPED = `svg{display:block;width:100%;height:100%}
[data-mouth-frame]{display:none!important}
:host([data-mouth="0"]) [data-mouth-frame="0"],:host([data-mouth="1"]) [data-mouth-frame="1"],
:host([data-mouth="2"]) [data-mouth-frame="2"],:host([data-mouth="3"]) [data-mouth-frame="3"]{display:inline!important}
[data-when]{display:none!important}
:host([data-parts="idle"]) [data-when="idle"],:host([data-parts="talking"]) [data-when="talking"],
:host([data-parts="thinking"]) [data-when="thinking"],:host([data-parts="listening"]) [data-when="listening"]{display:inline!important}
*{animation:none!important;transition:none!important}`;

const CELLS = [["idle", 0, "Idle"], ["talking", 1, "Talking · mouth 1"], ["talking", 2, "Talking · mouth 2"],
  ["talking", 3, "Talking · mouth 3"], ["thinking", 0, "Thinking"], ["listening", 0, "Listening"]];

try {
for (const t of COLLECTION) {
  const manifest = JSON.parse(read(`tutors/${t.slug}/sprigo-tutor.json`));
  const scene = read(`tutors/${t.slug}/scene.svg`);
  const character = read(`tutors/${t.slug}/character.svg`);

  const png = join(root, "collection/exports/scenes", `${t.slug}.png`);
  shoot(`<!doctype html><body style="margin:0">${still}<div style="width:1600px;height:1200px">${scene.replace("<svg ", '<svg width="1600" height="1200" ')}</div>`, png, 1600, 1200);
  if (hasMagick) {
    const webp = png.replace(/\.png$/, ".webp");
    execFileSync("magick", [png, "-quality", "86", webp]);
    console.log(webp.replace(root + "/", ""));
  }

  const cells = CELLS.map(([state, mouth, label]) => `<figure><span class="h" data-state="${state}" data-parts="${state}" data-mouth="${mouth}"></span><figcaption>${label}</figcaption></figure>`).join("");
  shoot(`<!doctype html><html><head><style>
    body{margin:0;background:${C.paper};font:600 14px ${FONT};color:${C.ink}}
    header{display:flex;align-items:baseline;gap:14px;padding:22px 28px 6px}
    h1{margin:0;font-size:30px;letter-spacing:1px} p{margin:0;color:${C.inkSoft};letter-spacing:0.5px;font-style:italic}
    .row{display:flex;gap:14px;padding:12px 28px 26px}
    figure{margin:0;width:236px;background:${C.cream};border:1.5px solid ${C.ink};border-radius:6px;overflow:hidden;box-shadow:3px 3px 0 rgba(43,36,32,0.35)}
    .h{display:block;width:236px;height:236px}
    figcaption{padding:9px 10px;background:${manifest.color};color:${C.cream};text-align:center;letter-spacing:0.6px;border-top:1.5px solid ${C.ink}}
  </style></head><body><header><h1>${manifest.name}</h1><p>${t.slug} · model sheet · The Curious Minds</p></header>
  <div class="row">${cells}</div>
  <script>const SVG=${JSON.stringify(character)};const CSS=${JSON.stringify(SCOPED)};
  for(const h of document.querySelectorAll('.h')){const s=h.attachShadow({mode:'open'});s.innerHTML=SVG+'<style>'+CSS+'</style>';}</script></body></html>`,
  join(root, "collection/exports/sheets", `${t.slug}.png`), 6 * 250 + 56, 366);
}

const key = read("collection/key-art.svg");
for (const out of ["collection/key-art.png", ".github/social-preview.png"]) {
  shoot(`<!doctype html><body style="margin:0">${key}`, join(root, out), 1280, 640);
}

} finally {
  rmSync(work, { recursive: true, force: true });
}
