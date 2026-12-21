"use strict";
/*
  Builds the upload-ready "Bold & Easy Cozy Friends" KDP paperback:
    interior.pdf  8.5x11 in, no bleed, one scene per sheet (blank backs)
    cover.pdf     full wraparound cover with bleed, colored scenes
    preview-*.png pictures to check before uploading

  Usage: node build-cozy.js <book.json> <output folder>
*/
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const book = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
// "theme": "valentine" loads cozy-valentine.js; no theme = the everyday Cozy Friends scenes.
const { sceneSvg, sceneList, characterSvg, CHARACTERS } = require(book.theme ? `./cozy-${book.theme}` : "./cozy");
const outDir = process.argv[3];
fs.mkdirSync(outDir, { recursive: true });

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const scenes = sceneList();
const byId = Object.fromEntries(scenes.map((s) => [s.id, s]));
if (new Set(scenes.map((s) => sceneSvg(s))).size !== scenes.length) throw new Error("Two scenes are the same.");

const BASE_CSS = `
  @page { size: 8.5in 11in; margin: 0; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: "Inter", sans-serif; color: #111; }
  .page { width: 8.5in; height: 11in; position: relative; overflow: hidden; page-break-after: always; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 0.75in; text-align: center; }
  .tip { position: absolute; bottom: 0.6in; left: 0.75in; right: 0.75in; font-size: 9pt; color: #999; }
  .scene { width: 7.2in; height: 7.2in; }
  .scene svg { width: 100%; height: 100%; }
  .caption { margin-top: 0.3in; font-family: "Inter Display"; font-weight: 800; font-size: 20pt; }
  h1 { font-family: "Inter Display"; font-weight: 900; font-size: 46pt; line-height: 1.05; margin: 0 0 0.25in; }
  h2 { font-weight: 500; font-size: 17pt; margin: 0; color: #333; }
  .small { font-size: 11pt; line-height: 1.6; color: #333; max-width: 5.8in; }
  .friends { display: grid; grid-template-columns: repeat(4, 1.5in); gap: 0.2in 0.3in; justify-content: center; margin-top: 0.3in; }
  .friends div { font-weight: 700; font-size: 12pt; }
  .friends svg { width: 1.5in; height: 1.65in; }
`;
const blank = () => `<div class="page"><div class="tip">Tip: slide a sheet of paper behind the page you're coloring so markers don't bleed through.</div></div>`;

function interiorHtml() {
  const pages = [];
  pages.push(`<div class="page"><div class="scene" style="width:4.2in;height:4.2in;margin-bottom:0.4in">${sceneSvg(byId[book.titleScene])}</div>
    <h1>${esc(book.title)}</h1><h2>${esc(book.subtitle)}</h2><p style="margin-top:0.4in;font-size:13pt;font-weight:600">${esc(book.author)}</p></div>`);
  pages.push(`<div class="page" style="justify-content:flex-end"><div class="small" style="text-align:left;margin-bottom:0.5in">
    <p><strong>${esc(book.title)}</strong></p>
    <p>Copyright © ${book.year} ${esc(book.publisher)}. All rights reserved.</p>
    <p>No part of this book may be copied, reproduced, or shared in any form without written permission from the publisher, except for coloring it in and sharing pictures of your finished pages.</p>
    <p>All characters and designs in this book are original.</p></div></div>`);
  pages.push(`<div class="page"><h2 style="font-size:28pt;font-weight:800;color:#111">This book belongs to</h2>
    <div style="width:5.5in;border-bottom:3px solid #111;height:0.9in"></div></div>`);
  pages.push(blank());
  const friends = Object.entries(CHARACTERS).map(([k, v]) => `<div>${characterSvg(k, { colored: false })}<br>${esc(v.name)}</div>`).join("");
  pages.push(`<div class="page"><h2 style="font-size:28pt;font-weight:800;color:#111">Meet the Cozy Friends!</h2>
    <p class="small" style="margin:0.15in 0 0">Color them in any colors you like. You'll find them all through the book.</p>
    <div class="friends">${friends}</div></div>`);
  pages.push(blank());
  const swatches = Array.from({ length: 20 }, () => `<div style="border:2.5px solid #111;border-radius:50%;width:1.05in;height:1.05in"></div>`).join("");
  pages.push(`<div class="page"><h2 style="font-size:26pt;font-weight:800;color:#111;margin-bottom:0.15in">Test your colors here</h2>
    <p class="small" style="margin:0 0 0.35in">Try your pencils, markers or pens before you start.</p>
    <div style="display:grid;grid-template-columns:repeat(4,1.05in);gap:0.35in">${swatches}</div></div>`);
  pages.push(blank());
  for (const sc of scenes) {
    pages.push(`<div class="page"><div class="scene">${sceneSvg(sc)}</div><div class="caption">${esc(sc.title)}</div></div>`);
    pages.push(blank());
  }
  pages.push(`<div class="page"><h2 style="font-size:30pt;font-weight:800;color:#111;margin-bottom:0.3in">Thank you!</h2>
    <p class="small" style="font-size:14pt">${esc(book.thankYouLine || "We hope Mochi, Biscuit, Clover, Pip, Waffles, Sunny and Bao made you smile.")}<br><br>
    If you enjoyed this book, please leave a quick review on Amazon. It helps our small business more than you know.</p></div>`);
  if (pages.length % 2) pages.push(blank());
  return { html: `<!doctype html><html><head><meta charset="utf-8"><style>${BASE_CSS}</style></head><body>${pages.join("")}</body></html>`, count: pages.length };
}

function coverHtml(pageCount) {
  const spine = pageCount * 0.002252;
  const bleed = 0.125;
  const width = bleed * 2 + 8.5 * 2 + spine;
  const height = 11 + bleed * 2;
  const frontLeft = bleed + 8.5 + spine;
  const c = book.colors;
  const friendsRow = Object.keys(CHARACTERS).map((k) => `<div style="width:1in;height:1.1in">${characterSvg(k)}</div>`).join("");
  const thumbs = book.backScenes.map((id) => `<div style="width:2.2in;height:2.2in;background:#fff;border-radius:0.2in">${sceneSvg(byId[id])}</div>`).join("");
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>
    @page { size: ${width}in ${height}in; margin: 0; }
    * { box-sizing: border-box; }
    body { margin: 0; width: ${width}in; height: ${height}in; position: relative; font-family: "Inter", sans-serif; overflow: hidden;
      background: linear-gradient(160deg, ${c.bgA}, ${c.bgB} 55%, ${c.bgC}); }
    svg { width: 100%; height: 100%; display: block; }
    .panel { position: absolute; top: 0; height: ${height}in; }
    .front { left: ${frontLeft}in; width: ${8.5 + bleed}in; padding: ${bleed + 0.45}in ${bleed + 0.5}in ${bleed + 0.5}in 0.5in; display: flex; flex-direction: column; align-items: center; text-align: center; }
    .back { left: 0; width: ${bleed + 8.5}in; padding: ${bleed + 0.6}in 0.65in ${bleed + 0.6}in ${bleed + 0.65}in; color: #2a1b3d; }
    .badge { background: ${c.accent}; color: #fff; font-weight: 800; font-size: 14pt; padding: 0.07in 0.26in; border-radius: 0.3in; letter-spacing: 0.05em; }
    h1 { font-family: "Inter Display"; font-weight: 900; font-size: 58pt; line-height: 0.95; margin: 0.14in 0 0.08in; color: #2a1b3d; }
    h1 span { color: ${c.accent}; }
    .sub { font-size: 16.5pt; font-weight: 700; color: #3d2c52; margin: 0; }
    .hero { width: 6.2in; height: 6.2in; margin-top: 0.22in; border-radius: 0.45in; box-shadow: 0 8px 26px rgba(0,0,0,.2); background: #fff; }
    .sticker { position: absolute; right: 0.55in; top: 4.05in; width: 1.5in; height: 1.5in; border-radius: 50%; background: ${c.accent}; color: #fff; border: 0.06in solid #fff;
      display: flex; flex-direction: column; align-items: center; justify-content: center; transform: rotate(12deg); box-shadow: 0 4px 14px rgba(0,0,0,.25); }
    .sticker b { font-family: "Inter Display"; font-weight: 900; font-size: 38pt; line-height: 1; }
    .sticker span { font-weight: 800; font-size: 10pt; text-align: center; line-height: 1.15; }
    .author { margin-top: auto; font-weight: 700; font-size: 14pt; color: #2a1b3d; }
  </style></head><body>
    <div class="panel back">
      <h2 style="font-family:'Inter Display';font-weight:900;font-size:29pt;margin:0 0 0.16in">${esc(book.backHeadline)}</h2>
      ${book.backText.map((t) => `<p style="font-size:13pt;line-height:1.5;margin:0 0 0.13in">${esc(t)}</p>`).join("")}
      <ul style="font-size:13pt;line-height:1.6;padding-left:0.25in;margin:0.05in 0 0.18in">${book.backBullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
      <div style="font-weight:800;font-size:14pt;margin-bottom:0.04in">Meet the Cozy Friends</div>
      <div style="display:flex;gap:0.06in;margin-bottom:0.22in">${friendsRow}</div>
      <div style="display:flex;gap:0.25in">${thumbs}</div>
    </div>
    <div class="panel front">
      <div class="badge">${esc(book.badge)}</div>
      <h1>${esc(book.coverTitleA)}<br><span>${esc(book.coverTitleB)}</span></h1>
      <p class="sub">${esc(book.coverSubtitle)}</p>
      <div class="hero">${sceneSvg(byId[book.coverScene], { colored: true })}</div>
      <div class="sticker"><b>50</b><span>${book.stickerLines ? book.stickerLines.map(esc).join("<br>") : "CUTE<br>SCENES"}</span></div>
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

  const shot = await browser.newPage({ viewport: { width: Math.round(cover.width * 96), height: Math.round(cover.height * 96) } });
  await shot.setContent(cover.html, { waitUntil: "load" });
  await shot.screenshot({ path: path.join(outDir, "preview-cover.png") });
  const inner = await browser.newPage({ viewport: { width: 816, height: 1056 } });
  await inner.setContent(interior.html, { waitUntil: "load" });
  for (const [name, idx] of [["title", 0], ["friends", 4], ["scene-1", 8], ["scene-2", 10]]) {
    await inner.evaluate((i) => window.scrollTo(0, document.querySelectorAll(".page")[i].offsetTop), idx);
    await inner.screenshot({ path: path.join(outDir, `preview-${name}.png`) });
  }
  await browser.close();
  const info = { pages: interior.count, spineInches: Number(cover.spine.toFixed(4)), coverInches: `${cover.width.toFixed(4)} x ${cover.height}` };
  fs.writeFileSync(path.join(outDir, "build-info.json"), JSON.stringify(info, null, 2) + "\n");
  console.log(info);
})();
