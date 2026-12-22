"use strict";
/*
  Builds a 6 x 9 in book PDF from the markdown chapters in ./manuscript.
  Usage: node build.js [output.pdf]
  Supports: # chapter title, ## section, **bold**, *italic*, "- " bullet lists, paragraphs.
*/
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const dir = __dirname;
const out = process.argv[2] || path.join(dir, "sample.pdf");
const TITLE = "Stand Tall, Speak Clear";
const SUBTITLE = "A Real-Talk Guide to Building Self-Esteem, Finding Your Confidence and Speaking Like a Leader";
const AUTHOR = "Mindset Studio";
const CONTENTS = [
  ["Before We Begin", ""],
  ["Part One: The Inside", "part"],
  ["1. The Voice in Your Head", ""], ["2. Self-Esteem Isn't Ego", ""], ["3. Keep Promises to Yourself", ""], ["4. Fear, Failure and Your Body", ""],
  ["Part Two: The Voice", "part"],
  ["5. Why You Freeze, and the First Ten Seconds", ""], ["6. Say It in Three", ""], ["7. Slow Down: Pace, Pauses and Filler Words", ""], ["8. Words That Carry Weight", ""], ["9. Listening Is Half of Speaking", ""],
  ["Part Three: The Leader", "part"],
  ["10. Presence Without Performance", ""], ["11. Hard Conversations", ""], ["12. Leading People, Including People Who Doubt You", ""], ["13. Your 30-Day Stand Tall Plan", ""],
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>");

function mdToHtml(md) {
  const blocks = md.trim().split(/\n\s*\n/);
  return blocks.map((b) => {
    if (b.startsWith("# ")) {
      const t = b.slice(2).trim();
      const m = t.match(/^Chapter (\d+): (.+)$/);
      return m ? `<section class="chapter"><div class="num">Chapter ${m[1]}</div><h1>${inline(m[2])}</h1>` : `<section class="chapter"><h1>${inline(t)}</h1>`;
    }
    if (b.startsWith("## ")) return `<h2>${inline(b.slice(3).trim())}</h2>`;
    if (b.split("\n").every((l) => l.startsWith("- "))) return `<ul>${b.split("\n").map((l) => `<li>${inline(l.slice(2))}</li>`).join("")}</ul>`;
    return `<p>${inline(b.replace(/\n/g, " "))}</p>`;
  }).join("\n") + "</section>";
}

const chapters = fs.readdirSync(path.join(dir, "manuscript")).filter((f) => f.endsWith(".md")).sort()
  .map((f) => mdToHtml(fs.readFileSync(path.join(dir, "manuscript", f), "utf8"))).join("\n");

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
  @page { size: 6in 9in; margin: 0.8in 0.7in 0.85in 0.75in; @bottom-center { content: counter(page); font-size: 9pt; color: #666; } }
  body { font-family: "Bitstream Charter", "Caladea", serif; font-size: 11.2pt; line-height: 1.55; color: #1a1a1a; margin: 0; }
  p { margin: 0 0 0.6em; orphans: 2; widows: 2; }
  h1, h2, .num, .tp h1, .contents h2 { font-family: "Inter Display", "Inter", sans-serif; }
  .chapter { page-break-before: always; }
  .chapter .num { margin-top: 1.1in; font-size: 10pt; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: #b4532a; }
  .chapter h1 { font-size: 25pt; line-height: 1.12; font-weight: 800; margin: 0.12in 0 0.4in; }
  h2 { font-size: 13.5pt; font-weight: 700; margin: 1.3em 0 0.45em; page-break-after: avoid; }
  ul { margin: 0 0 0.7em 1.1em; padding: 0; } li { margin-bottom: 0.3em; }
  em { font-style: italic; }
  .tp { page-break-after: always; height: 7.3in; display: flex; flex-direction: column; justify-content: center; text-align: center; }
  .tp h1 { font-size: 34pt; line-height: 1.05; font-weight: 900; margin: 0 0 0.25in; }
  .tp .sub { font-size: 12.5pt; font-style: italic; margin: 0 0.2in; }
  .tp .auth { margin-top: 1in; font-family: "Inter", sans-serif; font-weight: 600; letter-spacing: 0.08em; }
  .contents h2 { font-size: 20pt; margin: 0.6in 0 0.3in; }
  .contents div { font-size: 11pt; margin: 0.12em 0; } .contents .part { font-family: "Inter", sans-serif; font-weight: 700; margin-top: 0.9em; color: #b4532a; font-size: 10pt; text-transform: uppercase; letter-spacing: 0.1em; }
</style></head><body>
  <div class="tp"><h1>${esc(TITLE)}</h1><div class="sub">${esc(SUBTITLE)}</div><div class="auth">${esc(AUTHOR)}</div></div>
  <div class="contents"><h2>Contents</h2>${CONTENTS.map(([t, c]) => `<div class="${c}">${esc(t)}</div>`).join("")}</div>
  ${chapters}
</body></html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: "load" });
  await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
  await browser.close();
  console.log("wrote", out);
})();
