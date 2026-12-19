"use strict";
/*
  Builds a complete, upload-ready Amazon KDP paperback:
    interior.pdf  8.5x11 in, no bleed, black & white, one design per sheet
    cover.pdf     full wraparound cover (back + spine + front) with bleed
    preview-*.png pictures to check before uploading

  Usage: node build.js <book.json> <output folder>
*/
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const { mandalaSvg } = require("./mandala");

const book = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const outDir = process.argv[3];
fs.mkdirSync(outDir, { recursive: true });

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const TIP = "Tip: slide a sheet of paper behind the page you're coloring so markers don't bleed through.";
const seeds = Array.from({ length: book.designs }, (_, i) => book.seedStart + i);

// Every design must be different.
const unique = new Set(seeds.map((s) => mandalaSvg(s)));
if (unique.size !== seeds.length) throw new Error("Two designs came out the same; change seedStart.");
// No design may repeat one from another volume in this folder.
for (const dir of fs.readdirSync(path.join(__dirname, ".."))) {
  const other = path.join(__dirname, "..", dir, "book.json");
  if (!fs.existsSync(other) || path.resolve(other) === path.resolve(process.argv[2])) continue;
  const o = JSON.parse(fs.readFileSync(other, "utf8"));
  for (let i = 0; i < o.designs; i++) {
    if (unique.has(mandalaSvg(o.seedStart + i))) throw new Error(`A design repeats one in ${dir}; change seedStart.`);
  }
}

const BASE_CSS = `
  @page { size: 8.5in 11in; margin: 0; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: "Inter", sans-serif; color: #111; }
  .page { width: 8.5in; height: 11in; position: relative; overflow: hidden; page-break-after: always; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 0.75in; text-align: center; }
  .tip { position: absolute; bottom: 0.6in; left: 0.75in; right: 0.75in; font-size: 9pt; color: #999; }
  .design svg { width: 7.4in; height: 7.4in; }
  h1 { font-family: "Inter Display"; font-weight: 900; font-size: 46pt; line-height: 1.05; margin: 0 0 0.25in; }
  h2 { font-weight: 500; font-size: 17pt; margin: 0; color: #333; }
  .small { font-size: 10pt; line-height: 1.6; color: #333; max-width: 5.5in; }
`;

function blank() {
  return `<div class="page"><div class="tip">${TIP}</div></div>`;
}

function interiorHtml() {
  const pages = [];
  pages.push(`<div class="page"><div style="width:3.2in;margin-bottom:0.4in">${mandalaSvg(book.coverSeed, { stroke: 2.6 })}</div>
    <h1>${esc(book.title)}</h1>${book.volumeLabel ? `<h2 style="font-weight:800;color:#111">${esc(book.volumeLabel)}</h2>` : ""}<h2>${esc(book.subtitle)}</h2><p style="margin-top:0.5in;font-size:13pt;font-weight:600">${esc(book.author)}</p></div>`);
  pages.push(`<div class="page" style="justify-content:flex-end"><div class="small" style="text-align:left;margin-bottom:0.5in">
    <p><strong>${esc(book.title)}${book.volumeLabel ? ", " + esc(book.volumeLabel) : ""}</strong></p>
    <p>Copyright © ${book.year} ${esc(book.publisher)}. All rights reserved.</p>
    <p>No part of this book may be copied, reproduced, or shared in any form without written permission from the publisher, except for coloring it in and sharing pictures of your finished pages.</p>
    <p>All designs in this book are original.</p></div></div>`);
  pages.push(`<div class="page"><h2 style="font-size:28pt;font-weight:800;color:#111">This book belongs to</h2>
    <div style="width:5.5in;border-bottom:3px solid #111;height:0.9in"></div></div>`);
  pages.push(blank());
  const swatches = Array.from({ length: 24 }, () => `<div style="border:2.5px solid #111;border-radius:50%;width:1.05in;height:1.05in"></div>`).join("");
  pages.push(`<div class="page"><h2 style="font-size:26pt;font-weight:800;color:#111;margin-bottom:0.15in">Test your colors here</h2>
    <p class="small" style="margin:0 0 0.35in">Try your pencils, markers or pens before you start.</p>
    <div style="display:grid;grid-template-columns:repeat(4,1.05in);gap:0.35in">${swatches}</div></div>`);
  pages.push(blank());
  pages.push(`<div class="page"><h2 style="font-size:26pt;font-weight:800;color:#111;margin-bottom:0.35in">How to enjoy this book</h2>
    <div class="small" style="font-size:13pt;text-align:left">
    <p>• There's no wrong way to color. Pick any page and start.</p>
    <p>• Colored pencils, markers, crayons and gel pens all work. Fine-tip markers stay inside bold lines easily.</p>
    <p>• Each design has its own page with a blank back, so you can remove and frame your favorites.</p>
    <p>• Put a sheet of paper behind your page if you use markers.</p>
    <p>• Take your time. Five quiet minutes is enough.</p></div></div>`);
  pages.push(blank());
  for (const s of seeds) {
    pages.push(`<div class="page design">${mandalaSvg(s)}</div>`);
    pages.push(blank());
  }
  pages.push(`<div class="page"><h2 style="font-size:30pt;font-weight:800;color:#111;margin-bottom:0.3in">Thank you!</h2>
    <p class="small" style="font-size:14pt">We hope coloring these designs gave you some calm time.<br><br>
    If you enjoyed this book, please leave a quick review on Amazon. It helps our small business more than you know.</p></div>`);
  if (pages.length % 2) pages.push(blank());
  return { html: `<!doctype html><html><head><meta charset="utf-8"><style>${BASE_CSS}</style></head><body>${pages.join("")}</body></html>`, count: pages.length };
}

function coverHtml(pageCount) {
  const spine = pageCount * 0.002252; // KDP white paper
  const bleed = 0.125;
  const width = bleed * 2 + 8.5 * 2 + spine;
  const height = 11 + bleed * 2;
  const frontLeft = bleed + 8.5 + spine;
  const c = book.colors;
  const split = book.coverStyle === "split";
  const thumbs = book.backSeeds
    .map((s) => `<div style="background:#fff;border-radius:50%;padding:0.12in;width:1.6in;height:1.6in;box-shadow:0 2px 8px rgba(0,0,0,.15)">${mandalaSvg(s, { stroke: 3 })}</div>`)
    .join("");
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>
    @page { size: ${width}in ${height}in; margin: 0; }
    * { box-sizing: border-box; }
    body { margin: 0; width: ${width}in; height: ${height}in; position: relative; font-family: "Inter", sans-serif;
      background: linear-gradient(135deg, ${c.bgA}, ${c.bgB}); overflow: hidden; }
    .panel { position: absolute; top: 0; height: ${height}in; }
    .front { left: ${frontLeft}in; width: ${8.5 + bleed}in; padding: ${bleed + 0.55}in ${bleed + 0.55}in ${bleed + 0.55}in 0.55in; display: flex; flex-direction: column; align-items: center; text-align: center; }
    .back { left: 0; width: ${bleed + 8.5}in; padding: ${bleed + 0.7}in 0.7in ${bleed + 0.7}in ${bleed + 0.7}in; color: #1b1b2f; }
    .badge { background: ${c.accent}; color: #fff; font-weight: 800; font-size: 15pt; padding: 0.08in 0.28in; border-radius: 0.3in; letter-spacing: 0.04em; }
    h1 { font-family: "Inter Display"; font-weight: 900; font-size: 60pt; line-height: 0.98; margin: 0.18in 0 0.12in; color: #1b1b2f; }
    .vol { font-family: "Inter Display"; font-weight: 900; font-size: 26pt; color: ${c.accent}; margin: 0 0 0.1in; letter-spacing: 0.06em; text-transform: uppercase; }
    .sub { font-size: 17pt; font-weight: 600; color: #2b2b45; margin: 0; max-width: 6.6in; }
    .art { width: 6.3in; height: 6.3in; margin-top: 0.25in; background: #fff; border-radius: 50%; padding: 0.15in; box-shadow: 0 6px 24px rgba(0,0,0,.18); }
    .decor { position: absolute; opacity: 0.45; }
    .front { overflow: visible; }
    .art.split { position: relative; overflow: hidden; }
    .art.split .layer { position: absolute; inset: 0.15in; }
    .art.split .lines { background: #fff; clip-path: inset(0 0 0 50%); }
    .art.split .divider { position: absolute; top: 0.4in; bottom: 0.4in; left: calc(50% - 0.02in); border-left: 0.04in dashed ${c.accent}; opacity: 0.8; }
    .sticker { position: absolute; right: 0.75in; top: 3.95in; width: 1.55in; height: 1.55in; border-radius: 50%; background: ${c.accent}; color: #fff;
      display: flex; flex-direction: column; align-items: center; justify-content: center; transform: rotate(12deg); box-shadow: 0 4px 14px rgba(0,0,0,.25); border: 0.06in solid #fff; }
    .sticker b { font-family: "Inter Display"; font-weight: 900; font-size: 40pt; line-height: 1; }
    .sticker span { font-weight: 800; font-size: 10.5pt; letter-spacing: 0.05em; text-align: center; line-height: 1.15; margin-top: 0.03in; max-width: 1.2in; }
    .author { margin-top: auto; font-weight: 700; font-size: 14pt; color: #1b1b2f; }
  </style></head><body>
    <div class="panel back">
      <h2 style="font-family:'Inter Display';font-weight:900;font-size:30pt;margin:0 0 0.2in">${esc(book.backHeadline)}</h2>
      ${book.backText.map((p) => `<p style="font-size:13.5pt;line-height:1.55;margin:0 0 0.16in">${esc(p)}</p>`).join("")}
      <ul style="font-size:13.5pt;line-height:1.7;padding-left:0.25in;margin:0.1in 0 0.3in">${book.backBullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
      <div style="display:flex;gap:0.3in">${thumbs}</div>
    </div>
    ${split ? (book.decorSeeds || []).map((d) => `<div class="decor" style="left:${d.x}in;top:${d.y}in;width:${d.size}in;height:${d.size}in;transform:rotate(${d.rot || 0}deg)">${mandalaSvg(d.seed, { stroke: 2, colors: c.fills })}</div>`).join("") : ""}
    <div class="panel front">
      <div class="badge">${esc(book.badge)}</div>
      <h1>${esc(book.title)}</h1>${book.volumeLabel ? `<div class="vol">${esc(book.volumeLabel)}</div>` : ""}
      <p class="sub">${esc(book.coverSubtitle)}</p>
      ${split ? `<div class="art split"><div class="layer">${mandalaSvg(book.coverSeed, { stroke: 2.4, colors: c.fills })}</div><div class="layer lines">${mandalaSvg(book.coverSeed, { stroke: 2.4 })}</div><div class="divider"></div></div>
      <div class="sticker"><b>${esc(book.stickerTop || "50")}</b><span>${esc(book.stickerBottom || "NEW DESIGNS")}</span></div>` : `<div class="art">${mandalaSvg(book.coverSeed, { stroke: 2.4, colors: c.fills })}</div>`}
      <div class="author">${esc(book.author)}</div>
    </div>
  </body></html>`;
  return { html, width, height, spine };
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  const interior = interiorHtml();
  await page.setContent(interior.html, { waitUntil: "load" });
  await page.pdf({ path: path.join(outDir, "interior.pdf"), width: "8.5in", height: "11in", printBackground: true, preferCSSPageSize: true });

  const cover = coverHtml(interior.count);
  await page.setContent(cover.html, { waitUntil: "load" });
  await page.pdf({ path: path.join(outDir, "cover.pdf"), width: `${cover.width}in`, height: `${cover.height}in`, printBackground: true, preferCSSPageSize: true });

  // Previews
  const shot = await browser.newPage({ viewport: { width: Math.round(cover.width * 96), height: Math.round(cover.height * 96) } });
  await shot.setContent(cover.html, { waitUntil: "load" });
  await shot.screenshot({ path: path.join(outDir, "preview-cover.png") });
  const inner = await browser.newPage({ viewport: { width: 816, height: 1056 } });
  await inner.setContent(interior.html, { waitUntil: "load" });
  for (const [name, idx] of [["title", 0], ["how-to", 6], ["design-1", 8]]) {
    await inner.evaluate((i) => window.scrollTo(0, document.querySelectorAll(".page")[i].offsetTop), idx);
    await inner.screenshot({ path: path.join(outDir, `preview-${name}.png`) });
  }
  await browser.close();

  const info = { pages: interior.count, spineInches: Number(cover.spine.toFixed(4)), coverInches: `${cover.width.toFixed(4)} x ${cover.height}` };
  fs.writeFileSync(path.join(outDir, "build-info.json"), JSON.stringify(info, null, 2) + "\n");
  console.log(info);
})();
