"use strict";
/*
  Hand-built cozy coloring scenes: chubby shapes, thick lines, big spaces, cute faces.
  Every scene is original. Each shape carries a color key (class="c-<key>") so the same
  drawing can be printed as line art (interior) or filled with pastels (cover).
*/

const W = 600;
const STROKE = 7;

const PALETTE = {
  pink: "#f7b2c4", peach: "#ffc4a3", yellow: "#ffe08a", mint: "#9fdccf", sky: "#a8d4ff",
  lilac: "#c9b8f5", green: "#b8e8a8", brown: "#d9b38c", cream: "#fff1d6", red: "#f58f8f",
  orange: "#ffb070", white: "#ffffff", grey: "#d8d8e0", tea: "#c98f5e", blue: "#8fb8f0",
};

// ---------- small building blocks ----------
const p = (d, c = "white", extra = "") => `<path class="c-${c}" d="${d}" ${extra}/>`;
const circ = (cx, cy, r, c = "white") => `<circle class="c-${c}" cx="${cx}" cy="${cy}" r="${r}"/>`;
const ell = (cx, cy, rx, ry, c = "white") => `<ellipse class="c-${c}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
const line = (d) => `<path class="line" d="${d}"/>`;
// A thick outlined tube along a path (tails, steam, yarn, letters).
const tube = (d, width, c = "white") =>
  `<path class="tube-out" d="${d}" style="stroke-width:${width + STROKE * 2}px"/><path class="tube-in c-${c}" d="${d}" style="stroke-width:${width}px"/>`;

function face(cx, cy, s, { sleepy = false, blush = "pink" } = {}) {
  const ex = s * 0.45, ey = cy - s * 0.05;
  const eyes = sleepy
    ? line(`M${cx - ex - s * 0.2} ${ey} Q${cx - ex} ${ey + s * 0.22} ${cx - ex + s * 0.2} ${ey}`) +
      line(`M${cx + ex - s * 0.2} ${ey} Q${cx + ex} ${ey + s * 0.22} ${cx + ex + s * 0.2} ${ey}`)
    : `<ellipse class="eye" cx="${cx - ex}" cy="${ey}" rx="${s * 0.14}" ry="${s * 0.19}"/>` +
      `<ellipse class="eye" cx="${cx + ex}" cy="${ey}" rx="${s * 0.14}" ry="${s * 0.19}"/>` +
      `<circle class="shine" cx="${cx - ex + s * 0.045}" cy="${ey - s * 0.08}" r="${s * 0.055}"/>` +
      `<circle class="shine" cx="${cx + ex + s * 0.045}" cy="${ey - s * 0.08}" r="${s * 0.055}"/>`;
  const mouth = line(`M${cx - s * 0.16} ${cy + s * 0.18} Q${cx} ${cy + s * 0.38} ${cx + s * 0.16} ${cy + s * 0.18}`);
  const cheeks = ell(cx - s * 0.8, cy + s * 0.28, s * 0.2, s * 0.12, blush) + ell(cx + s * 0.8, cy + s * 0.28, s * 0.2, s * 0.12, blush);
  return cheeks + eyes + mouth;
}

function sparkle(cx, cy, r, c = "yellow") {
  const k = r * 0.28;
  return p(`M${cx} ${cy - r} Q${cx + k} ${cy - k} ${cx + r} ${cy} Q${cx + k} ${cy + k} ${cx} ${cy + r} Q${cx - k} ${cy + k} ${cx - r} ${cy} Q${cx - k} ${cy - k} ${cx} ${cy - r} Z`, c);
}

function heart(cx, cy, s, c = "pink") {
  return p(`M${cx} ${cy + s * 0.9} C${cx - s * 1.4} ${cy - s * 0.1} ${cx - s * 0.7} ${cy - s} ${cx} ${cy - s * 0.35} C${cx + s * 0.7} ${cy - s} ${cx + s * 1.4} ${cy - s * 0.1} ${cx} ${cy + s * 0.9} Z`, c);
}

function flower(cx, cy, r, petal = "pink", mid = "yellow") {
  let out = "";
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    out += circ(cx + Math.cos(a) * r * 0.75, cy + Math.sin(a) * r * 0.75, r * 0.55, petal);
  }
  return out + circ(cx, cy, r * 0.5, mid);
}

// ---------- scenes ----------
const SCENES = {
  teaTime: () => {
    let s = "";
    s += p("M30 470 H570 V545 Q570 560 555 560 H45 Q30 560 30 545 Z", "sky");
    for (let x = 70; x < 560; x += 80) s += circ(x, 515, 16, "white");
    s += ell(300, 465, 195, 32, "white");
    s += p("M438 285 C540 265 545 410 418 400 L424 372 C500 372 500 305 446 315 Z", "pink");
    s += p("M150 250 H450 C450 385 400 452 300 452 C200 452 150 385 150 250 Z", "pink");
    s += ell(300, 250, 150, 28, "white") + ell(300, 252, 128, 17, "tea");
    s += heart(215, 395, 22, "red") + heart(388, 395, 22, "red");
    s += face(300, 335, 80, { blush: "red" });
    s += tube("M245 205 C220 175 270 160 245 125", 14) + tube("M300 200 C275 165 325 150 300 105", 14) + tube("M355 205 C330 175 380 160 355 125", 14);
    s += circ(85, 423, 48, "brown") + face(85, 420, 34, { blush: "peach" }) + circ(60, 395, 6, "tea") + circ(112, 448, 6, "tea");
    s += circ(520, 423, 48, "brown") + face(520, 420, 34, { blush: "peach" }) + circ(545, 393, 6, "tea") + circ(492, 448, 6, "tea");
    s += sparkle(80, 120, 32) + sparkle(520, 110, 38) + heart(130, 240, 20) + heart(480, 230, 18) + sparkle(560, 300, 18, "lilac") + sparkle(40, 300, 18, "lilac");
    return s;
  },

  mushroomHouse: () => {
    let s = "";
    s += p("M0 500 C150 458 450 458 600 500 V585 H0 Z", "green");
    s += p("M222 300 C212 380 204 450 198 492 H402 C396 450 388 380 378 300 Z", "cream");
    s += p("M265 492 V425 A35 35 0 0 1 335 425 V492 Z", "brown") + circ(322, 462, 6, "yellow");
    s += circ(300, 352, 27, "sky") + line("M300 325 V379 M273 352 H327");
    s += p("M88 312 C88 150 200 80 300 80 C400 80 512 150 512 312 C420 338 180 338 88 312 Z", "red");
    s += circ(165, 205, 30, "white") + circ(300, 135, 33, "white") + circ(435, 210, 30, "white") + circ(140, 285, 16, "white") + circ(460, 285, 16, "white");
    s += face(300, 248, 62, { blush: "pink" });
    // snail
    s += p("M48 500 C48 470 80 468 105 468 H190 C205 468 208 500 190 500 Z", "mint");
    s += circ(125, 435, 42, "yellow") + line("M125 435 m-6 0 a6 6 0 1 1 12 0 a14 14 0 1 1 -26 0 a22 22 0 1 1 42 0 a30 30 0 1 1 -58 0");
    s += circ(190, 445, 26, "mint") + `<ellipse class="eye" cx="184" cy="441" rx="3.5" ry="5"/><ellipse class="eye" cx="200" cy="441" rx="3.5" ry="5"/>` + line("M186 454 Q192 460 198 454");
    s += line("M184 421 L176 398 M200 421 L206 398") + circ(176, 395, 6, "mint") + circ(206, 395, 6, "mint");
    // flowers
    s += line("M500 492 V430 M548 500 V455");
    s += p("M500 470 C470 455 470 445 500 455 Z", "green") + flower(500, 420, 30, "pink") + flower(548, 448, 22, "lilac");
    s += sparkle(70, 110, 32) + sparkle(540, 120, 34) + heart(560, 230, 16, "pink") + heart(40, 230, 16, "pink");
    return s;
  },

  sleepyCat: () => {
    let s = "";
    s += p("M70 470 C70 395 530 395 530 470 C530 528 70 528 70 470 Z", "lilac");
    s += line("M120 470 C220 492 380 492 480 470");
    s += tube("M440 450 C540 445 545 360 485 350", 34, "peach");
    s += p("M150 455 C140 340 220 315 320 315 C430 315 485 360 475 455 Z", "peach");
    s += p("M205 238 L190 150 L262 205 Z", "peach") + p("M395 238 L410 150 L338 205 Z", "peach");
    s += p("M211 225 L203 175 L245 207 Z", "pink") + p("M389 225 L397 175 L355 207 Z", "pink");
    s += circ(300, 300, 112, "peach");
    s += line("M280 200 Q285 215 280 230 M300 196 V226 M320 200 Q315 215 320 230");
    s += face(300, 310, 78, { sleepy: true, blush: "pink" });
    s += line("M160 318 H205 M162 340 L206 333 M440 318 H395 M438 340 L394 333");
    s += ell(230, 452, 32, 20, "peach") + ell(318, 458, 32, 20, "peach");
    // yarn
    s += circ(100, 420, 48, "mint") + line("M62 395 C95 410 120 440 128 465 M70 440 C95 420 125 400 145 405 M85 380 C105 395 135 410 147 430");
    s += tube("M140 455 C180 480 160 520 210 520", 8, "mint");
    // moon and Zzz
    s += p("M500 80 A70 70 0 1 0 560 170 A55 55 0 1 1 500 80 Z", "yellow");
    s += tube("M395 120 H425 L395 150 H425", 10, "sky") + tube("M440 70 H462 L440 92 H462", 8, "sky");
    s += sparkle(80, 110, 30) + sparkle(160, 60, 18, "lilac") + sparkle(560, 260, 20, "lilac") + heart(60, 260, 18);
    return s;
  },

  cupcakes: () => {
    let s = "";
    s += ell(300, 515, 250, 30, "sky");
    const cupcake = (cx, by, k, frost, wrap, cherry = true) => {
      const w = 85 * k, h = 95 * k, top = by - h;
      let o = "";
      o += p(`M${cx - w} ${top} H${cx + w} L${cx + w * 0.78} ${by} H${cx - w * 0.78} Z`, wrap);
      for (let i = -2; i <= 2; i++) o += line(`M${cx + i * w * 0.36} ${top + 6} L${cx + i * w * 0.3} ${by - 6}`);
      o += p(`M${cx - w * 1.1} ${top + 4} C${cx - w * 1.3} ${top - 45 * k} ${cx - w * 0.8} ${top - 70 * k} ${cx - w * 0.55} ${top - 62 * k} C${cx - w * 0.45} ${top - 118 * k} ${cx + w * 0.45} ${top - 118 * k} ${cx + w * 0.55} ${top - 62 * k} C${cx + w * 0.8} ${top - 70 * k} ${cx + w * 1.3} ${top - 45 * k} ${cx + w * 1.1} ${top + 4} Z`, frost);
      if (cherry) o += line(`M${cx} ${top - 98 * k} Q${cx + 8} ${top - 125 * k} ${cx + 22 * k} ${top - 132 * k}`) + circ(cx, top - 95 * k, 17 * k, "red");
      o += face(cx, top - 38 * k, 44 * k, { blush: "red" });
      o += tube(`M${cx - w * 0.36} ${top - 62 * k} l10 -6`, 6, "yellow") + tube(`M${cx - w * 0.05} ${top - 68 * k} l10 4`, 6, "sky") + tube(`M${cx + w * 0.26} ${top - 60 * k} l10 6`, 6, "mint");
      return o;
    };
    s += cupcake(150, 485, 0.9, "mint", "yellow");
    s += cupcake(450, 485, 0.9, "lilac", "peach");
    s += cupcake(300, 470, 1.15, "pink", "sky");
    s += sparkle(70, 100, 30) + sparkle(530, 90, 34) + heart(300, 70, 26, "pink") + sparkle(40, 300, 18, "lilac") + sparkle(565, 300, 18, "lilac");
    return s;
  },
};

function sceneSvg(name, { colored = false } = {}) {
  const fills = colored
    ? Object.entries(PALETTE).map(([k, v]) => `.c-${k}{fill:${v}}`).join("")
    : `[class^="c-"],[class*=" c-"]{fill:#fff}`;
  const style = `<style>
    path,circle,ellipse{stroke:#111;stroke-width:${STROKE};stroke-linejoin:round;stroke-linecap:round}
    ${fills}
    .line{fill:none}
    .eye{fill:#111;stroke:none}
    .shine{fill:#fff;stroke:none}
    .tube-out{fill:none;stroke:#111}
    .tube-in{fill:none;stroke:#fff}
    ${colored ? Object.entries(PALETTE).map(([k, v]) => `.tube-in.c-${k}{stroke:${v}}`).join("") : ""}
  </style>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${W}">${style}${SCENES[name]()}</svg>`;
}

module.exports = { sceneSvg, SCENES, PALETTE };
