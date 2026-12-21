"use strict";
/*
  Cozy coloring scenes built from original parts: 7 chubby characters, accessories,
  ~20 cute props and 7 patterned backdrops. Thick lines, big spaces, happy faces.
  Each shape has a color key (class "c-<key>") so a scene can be line art (interior)
  or filled with pastels (cover).
*/

const W = 600;
const STROKE = 7;

const PALETTE = {
  pink: "#f7b2c4", peach: "#ffc4a3", yellow: "#ffe08a", mint: "#9fdccf", sky: "#a8d4ff",
  lilac: "#c9b8f5", green: "#b8e8a8", brown: "#d9b38c", cream: "#fff1d6", red: "#f58f8f",
  orange: "#ffb070", white: "#ffffff", grey: "#d8d8e0", tea: "#c98f5e", blue: "#8fb8f0",
  wall: "#fde8d7", floor: "#e7c9a5", sea: "#9fd3f0", sand: "#f6e2b3", night: "#b9b4ea",
};

// ---------- primitives ----------
const p = (d, c = "white") => `<path class="c-${c}" d="${d}"/>`;
const circ = (cx, cy, r, c = "white") => `<circle class="c-${c}" cx="${cx}" cy="${cy}" r="${r}"/>`;
const ell = (cx, cy, rx, ry, c = "white", rot = 0) =>
  `<ellipse class="c-${c}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ""}/>`;
const rect = (x, y, w, h, r = 0, c = "white") => `<rect class="c-${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
const line = (d) => `<path class="line" d="${d}"/>`;
const dot = (cx, cy, r) => `<circle class="eye" cx="${cx}" cy="${cy}" r="${r}"/>`;
const tube = (d, width, c = "white") =>
  `<path class="tube-out" d="${d}" style="stroke-width:${width + STROKE * 2}px"/><path class="tube-in c-${c}" d="${d}" style="stroke-width:${width}px"/>`;
const at = (x, y, k, body) => `<g transform="translate(${x} ${y}) scale(${k})">${body}</g>`;

function face(cx, cy, s, { sleepy = false, blush = "pink", mouth = true, open = false } = {}) {
  const ex = s * 0.45, ey = cy - s * 0.05;
  const eyes = sleepy
    ? line(`M${cx - ex - s * 0.2} ${ey} Q${cx - ex} ${ey + s * 0.22} ${cx - ex + s * 0.2} ${ey}`) +
      line(`M${cx + ex - s * 0.2} ${ey} Q${cx + ex} ${ey + s * 0.22} ${cx + ex + s * 0.2} ${ey}`)
    : `<ellipse class="eye" cx="${cx - ex}" cy="${ey}" rx="${s * 0.14}" ry="${s * 0.19}"/>` +
      `<ellipse class="eye" cx="${cx + ex}" cy="${ey}" rx="${s * 0.14}" ry="${s * 0.19}"/>` +
      `<circle class="shine" cx="${cx - ex + s * 0.045}" cy="${ey - s * 0.08}" r="${s * 0.055}"/>` +
      `<circle class="shine" cx="${cx + ex + s * 0.045}" cy="${ey - s * 0.08}" r="${s * 0.055}"/>`;
  let m = "";
  if (mouth) {
    m = open
      ? p(`M${cx - s * 0.18} ${cy + s * 0.14} Q${cx} ${cy + s * 0.5} ${cx + s * 0.18} ${cy + s * 0.14} Z`, "red")
      : line(`M${cx - s * 0.16} ${cy + s * 0.18} Q${cx} ${cy + s * 0.38} ${cx + s * 0.16} ${cy + s * 0.18}`);
  }
  const cheeks = ell(cx - s * 0.8, cy + s * 0.28, s * 0.2, s * 0.12, blush) + ell(cx + s * 0.8, cy + s * 0.28, s * 0.2, s * 0.12, blush);
  return cheeks + eyes + m;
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
function cloud(cx, cy, k = 1, c = "white") {
  return p(`M${cx - 70 * k} ${cy} C${cx - 95 * k} ${cy} ${cx - 95 * k} ${cy - 40 * k} ${cx - 62 * k} ${cy - 40 * k} C${cx - 60 * k} ${cy - 75 * k} ${cx - 10 * k} ${cy - 80 * k} ${cx} ${cy - 52 * k} C${cx + 15 * k} ${cy - 80 * k} ${cx + 65 * k} ${cy - 70 * k} ${cx + 60 * k} ${cy - 38 * k} C${cx + 95 * k} ${cy - 40 * k} ${cx + 95 * k} ${cy} ${cx + 70 * k} ${cy} Z`, c);
}

// ---------- characters (origin = bottom center, about 250 tall) ----------
const CHARACTERS = {
  cat: { name: "Mochi", color: "peach" },
  bear: { name: "Biscuit", color: "brown" },
  bunny: { name: "Clover", color: "pink" },
  frog: { name: "Pip", color: "green" },
  puppy: { name: "Waffles", color: "cream" },
  chick: { name: "Sunny", color: "yellow" },
  panda: { name: "Bao", color: "white" },
};

function character(kind, { sleepy = false, open = false } = {}) {
  const c = CHARACTERS[kind].color;
  let back = "", front = "", head = "", feat = "";
  const fopts = { sleepy, open, blush: kind === "bunny" ? "red" : "pink" };
  if (kind === "chick") {
    back += p("M-8 -235 Q0 -275 12 -238 Q22 -262 30 -232 Z", c);
    front += ell(-38, -6, 26, 14, "orange") + ell(38, -6, 26, 14, "orange");
    front += ell(0, -110, 92, 108, c);
    front += ell(-92, -100, 22, 40, c, 20) + ell(92, -100, 22, 40, c, -20);
    front += face(0, -150, 62, { ...fopts, mouth: false });
    front += p("M-16 -120 L16 -120 L0 -98 Z", "orange");
    return back + front;
  }
  if (kind === "cat") back += tube("M60 -30 C130 -30 140 -110 105 -125", 26, c);
  if (kind === "bunny") back += circ(70, -30, 22, "white");
  if (kind === "puppy") back += tube("M62 -40 C100 -50 110 -80 100 -100", 18, c);
  front += ell(-38, -8, 28, 16, c) + ell(38, -8, 28, 16, c);
  front += ell(0, -64, 80, 64, c);
  const tummy = { bear: "cream", bunny: "white", puppy: "white", frog: "yellow", panda: "white", cat: "cream" }[kind];
  front += ell(0, -54, 46, 38, tummy);
  front += ell(-66, -72, 20, 28, c, 20) + ell(66, -72, 20, 28, c, -20);
  if (kind === "cat") {
    head += p("M-62 -195 L-58 -252 L-12 -222 Z", c) + p("M62 -195 L58 -252 L12 -222 Z", c);
    head += p("M-52 -205 L-50 -236 L-26 -219 Z", "pink") + p("M52 -205 L50 -236 L26 -219 Z", "pink");
  }
  if (kind === "bear" || kind === "panda") {
    const ec = kind === "panda" ? "grey" : c, inner = kind === "panda" ? "grey" : "pink";
    head += circ(-54, -214, 24, ec) + circ(54, -214, 24, ec) + circ(-54, -214, 11, inner) + circ(54, -214, 11, inner);
  }
  if (kind === "bunny") {
    head += ell(-30, -262, 19, 56, c, -8) + ell(30, -262, 19, 56, c, 8);
    head += ell(-30, -258, 8, 36, "white", -8) + ell(30, -258, 8, 36, "white", 8);
  }
  if (kind === "frog") {
    head += circ(-42, -212, 30, c) + circ(42, -212, 30, c) + circ(-42, -212, 17, "white") + circ(42, -212, 17, "white");
    head += ell(0, -160, 90, 64, c);
  } else {
    head += circ(0, -160, 74, c);
  }
  if (kind === "puppy") head += ell(-74, -150, 22, 44, "brown", 18) + ell(74, -150, 22, 44, "brown", -18) + circ(32, -196, 18, "brown");
  if (kind === "panda") head += ell(-34, -164, 20, 25, "grey", 25) + ell(34, -164, 20, 25, "grey", -25);
  if (kind === "frog") {
    feat += `<ellipse class="eye" cx="-42" cy="-212" rx="8" ry="11"/><ellipse class="eye" cx="42" cy="-212" rx="8" ry="11"/>` +
      `<circle class="shine" cx="-39" cy="-216" r="3"/><circle class="shine" cx="45" cy="-216" r="3"/>`;
    feat += ell(-60, -145, 13, 8, "pink") + ell(60, -145, 13, 8, "pink");
    feat += open ? p("M-30 -150 Q0 -112 30 -150 Z", "red") : line("M-30 -150 Q0 -125 30 -150");
  } else {
    feat += face(0, -158, 62, fopts);
  }
  if (kind === "cat") feat += line("M-18 -228 Q-14 -216 -18 -204 M0 -232 V-206 M18 -228 Q14 -216 18 -204") +
    line("M-104 -150 H-70 M-102 -132 L-70 -136 M104 -150 H70 M102 -132 L70 -136");
  if (kind === "bear" || kind === "panda") feat += ell(0, -140, 9, 6, "brown");
  return back + front + head + feat;
}

const ACCESSORIES = {
  bow: () => p("M0 -226 L-34 -246 Q-44 -226 -34 -206 Z", "red") + p("M0 -226 L34 -246 Q44 -226 34 -206 Z", "red") + circ(0, -226, 10, "red"),
  partyHat: () => p("M-34 -224 L0 -300 L34 -224 Z", "sky") + line("M-17 -262 L20 -244 M-6 -286 L12 -275") + circ(0, -302, 12, "yellow"),
  chefHat: () => p("M-44 -222 V-248 C-80 -250 -70 -300 -36 -292 C-30 -322 30 -322 36 -292 C70 -300 80 -250 44 -248 V-222 Z", "white") + line("M-44 -232 H44"),
  beanie: () => p("M-70 -200 C-70 -290 70 -290 70 -200 Z", "blue") + rect(-74, -212, 148, 26, 12, "sky") + circ(0, -282, 18, "white"),
  scarf: () => p("M-70 -100 Q0 -80 70 -100 L70 -78 Q0 -58 -70 -78 Z", "red") + p("M30 -84 L56 -84 L62 -30 L34 -30 Z", "red") + line("M40 -40 V-30 M50 -40 V-30"),
  flowerCrown: () => flower(-46, -222, 17, "pink") + flower(0, -238, 19, "yellow", "orange") + flower(46, -222, 17, "lilac"),
  sunHat: () => ell(0, -214, 100, 20, "yellow") + p("M-56 -216 C-56 -290 56 -290 56 -216 Z", "yellow") + p("M-56 -228 H56 V-214 H-56 Z", "pink"),
};

// ---------- props (origin = bottom center) ----------
const PROPS = {
  mug: (c = "sky") => p("M60 -95 C112 -95 112 -30 60 -32 L60 -50 C88 -50 88 -78 60 -78 Z", c) +
    p("M-50 -120 H60 V-18 Q60 0 40 0 H-30 Q-50 0 -50 -18 Z", c) + ell(5, -120, 55, 10, "tea") + heart(5, -55, 16, "pink") +
    tube("M-15 -140 C-30 -160 0 -170 -15 -195", 10) + tube("M25 -140 C10 -160 40 -170 25 -195", 10),
  plant: (c = "orange") => ell(-40, -150, 20, 50, "green", -35) + ell(40, -150, 20, 50, "green", 35) + ell(0, -175, 22, 55, "green") +
    line("M-40 -150 L-20 -110 M40 -150 L20 -110 M0 -170 V-110") + p("M-55 -100 H55 L42 0 H-42 Z", c) + rect(-62, -112, 124, 24, 8, c) + face(0, -50, 24),
  books: () => rect(-80, -40, 160, 40, 8, "red") + line("M-60 -40 V0 M60 -40 V0") + rect(-66, -78, 132, 38, 8, "sky") + line("M-50 -78 V-40") +
    rect(-74, -114, 148, 36, 8, "yellow") + line("M50 -114 V-78") + heart(0, -96, 11, "pink"),
  lamp: () => ell(0, -10, 50, 12, "yellow") + rect(-8, -150, 16, 140, 6, "yellow") + p("M-60 -140 H60 L40 -230 H-40 Z", "pink") + line("M-55 -165 H55"),
  donut: () => circ(0, -60, 62, "brown") + p("M-56 -72 C-60 -120 60 -120 56 -72 C40 -60 30 -78 18 -64 C6 -52 -6 -70 -18 -60 C-30 -50 -44 -70 -56 -72 Z", "pink") +
    ell(0, -66, 18, 12, "white") + tube("M-30 -96 l10 -6", 6, "yellow") + tube("M20 -100 l10 6", 6, "mint") + tube("M34 -80 l6 -10", 6, "sky") + tube("M-40 -76 l8 8", 6, "lilac"),
  strawberry: () => p("M0 0 C-70 -40 -70 -120 0 -112 C70 -120 70 -40 0 0 Z", "red") + p("M-40 -108 L-20 -122 L0 -110 L20 -122 L40 -108 L20 -100 L0 -104 L-20 -100 Z", "green") +
    face(0, -60, 28, { blush: "pink" }) + ell(-30, -30, 3, 6, "yellow") + ell(28, -34, 3, 6, "yellow") + ell(0, -22, 3, 6, "yellow"),
  teapot: (c = "mint") => p("M66 -70 C110 -86 120 -130 140 -132 L132 -118 C120 -110 112 -64 70 -46 Z", c) +
    p("M-70 -60 C-120 -60 -120 -125 -66 -110 L-62 -94 C-96 -100 -96 -76 -66 -76 Z", c) +
    p("M-72 -100 C-72 -150 72 -150 72 -100 C80 -30 50 0 0 0 C-50 0 -80 -30 -72 -100 Z", c) + ell(0, -130, 46, 12, c) + circ(0, -150, 12, "yellow") + face(0, -60, 34),
  jar: () => rect(-55, -140, 110, 140, 26, "white") + rect(-62, -160, 124, 26, 10, "red") + circ(-20, -70, 16, "brown") + circ(22, -40, 14, "brown") + circ(18, -100, 13, "brown") + rect(-40, -126, 80, 24, 8, "yellow"),
  tulips: (c = "sky") => line("M-30 -100 V-170 M0 -100 V-190 M30 -100 V-165") +
    p("M-48 -176 L-42 -200 L-30 -186 L-18 -200 L-12 -176 Q-30 -160 -48 -176 Z", "red") +
    p("M-18 -196 L-12 -220 L0 -206 L12 -220 L18 -196 Q0 -180 -18 -196 Z", "pink") +
    p("M12 -171 L18 -195 L30 -181 L42 -195 L48 -171 Q30 -155 12 -171 Z", "yellow") +
    p("M-52 -100 H52 L40 0 H-40 Z", c) + rect(-58, -110, 116, 22, 8, c),
  pumpkin: () => tube("M0 -112 C0 -130 10 -140 22 -140", 10, "green") + ell(-38, -55, 40, 55, "orange") + ell(38, -55, 40, 55, "orange") + ell(0, -56, 42, 58, "orange") + face(0, -52, 28, { blush: "red" }),
  present: (c = "lilac") => rect(-60, -100, 120, 100, 6, c) + rect(-70, -128, 140, 32, 6, c) + rect(-12, -128, 24, 128, 0, "pink") +
    p("M0 -128 C-40 -170 -60 -130 0 -128 Z", "pink") + p("M0 -128 C40 -170 60 -130 0 -128 Z", "pink"),
  cake: () => rect(-80, -70, 160, 70, 12, "cream") + rect(-70, -130, 140, 62, 12, "pink") +
    p("M-70 -110 Q-60 -96 -50 -110 Q-40 -96 -30 -110 Q-20 -96 -10 -110 Q0 -96 10 -110 Q20 -96 30 -110 Q40 -96 50 -110 Q60 -96 70 -110 V-120 Q70 -130 60 -130 H-60 Q-70 -130 -70 -120 Z", "white") +
    rect(-35, -175, 14, 45, 4, "sky") + rect(-7, -180, 14, 50, 4, "yellow") + rect(21, -175, 14, 45, 4, "mint") +
    p("M-28 -178 Q-36 -192 -28 -202 Q-20 -192 -28 -178 Z", "orange") + p("M0 -183 Q-8 -197 0 -207 Q8 -197 0 -183 Z", "orange") + p("M28 -178 Q20 -192 28 -202 Q36 -192 28 -178 Z", "orange") + face(0, -36, 28),
  yarn: (c = "mint") => circ(0, -50, 50, c) + line("M-38 -75 C-5 -60 20 -30 28 -5 M-30 -10 C-5 -30 25 -50 45 -45 M-15 -95 C5 -80 35 -65 47 -45") + tube("M40 -12 C70 0 60 20 100 18", 8, c),
  cactus: () => tube("M0 -90 V-190", 40, "green") + tube("M0 -130 H-34 V-165", 24, "green") + tube("M0 -115 H34 V-150", 24, "green") +
    p("M-45 -90 H45 L35 0 H-35 Z", "orange") + face(0, -165, 20, { blush: "pink" }) + flower(0, -214, 13, "pink"),
  balloon: (c = "red") => tube("M0 0 C10 -40 -10 -80 0 -120", 4) + ell(0, -175, 42, 52, c) + p("M-8 -122 H8 L0 -132 Z", c) + ell(-14, -192, 8, 14, "white", 20),
  candle: () => rect(-26, -120, 52, 120, 10, "lilac") + p("M0 -126 Q-16 -150 0 -172 Q16 -150 0 -126 Z", "orange") + p("M0 -132 Q-7 -144 0 -156 Q7 -144 0 -132 Z", "yellow") + face(0, -60, 20),
  icecream: () => p("M-40 -110 L0 0 L40 -110 Z", "brown") + line("M-26 -72 L14 -106 M-14 -36 L30 -82 M26 -72 L-14 -106 M14 -36 L-30 -82") +
    circ(0, -150, 46, "mint") + circ(-34, -118, 22, "mint") + circ(34, -118, 22, "mint") + circ(0, -196, 14, "red") + face(0, -148, 30),
  snowman: () => circ(0, -60, 60, "white") + circ(0, -160, 44, "white") + face(0, -162, 30) + rect(-36, -215, 72, 14, 6, "red") + rect(-24, -260, 48, 50, 6, "red") +
    dot(0, -80, 6) + dot(0, -50, 6) + line("M-55 -90 L-100 -120 M55 -90 L100 -120"),
  watermelon: () => p("M-80 -80 A80 80 0 0 0 80 -80 Z", "green") + p("M-66 -80 A66 66 0 0 0 66 -80 Z", "red") +
    ell(-30, -55, 4, 8, "brown") + ell(0, -40, 4, 8, "brown") + ell(30, -55, 4, 8, "brown"),
  sandcastle: () => rect(-80, -60, 160, 60, 4, "sand") + rect(-60, -130, 120, 70, 4, "sand") + rect(-30, -185, 60, 55, 4, "sand") +
    p("M-14 0 V-30 A14 14 0 0 1 14 -30 V0 Z", "brown") + line("M0 -185 V-225") + p("M0 -225 L30 -214 L0 -203 Z", "red") + circ(-35, -95, 10, "white") + circ(35, -95, 10, "white"),
};

// ---------- backdrops (whole 600x600) ----------
const BACKDROPS = {
  room: {
    title: "Cozy Corner", props: ["mug", "plant", "books", "lamp", "yarn", "candle"], acc: ["bow", "scarf", null],
    draw: () => {
      let s = rect(-20, -20, 640, 470, 0, "wall");
      for (let x = 40; x < 600; x += 120) s += heart(x, 70, 10, "pink");
      s += p("M200 280 V140 A100 100 0 0 1 400 140 V280 Z", "sky") + line("M300 40 V280 M200 170 H400");
      s += p("M170 30 C210 120 160 220 200 300 L160 300 C140 200 150 100 150 30 Z", "pink") + p("M430 30 C390 120 440 220 400 300 L440 300 C460 200 450 100 450 30 Z", "pink");
      s += rect(130, 20, 340, 18, 9, "brown");
      s += rect(30, 130, 100, 80, 10, "yellow") + heart(80, 170, 22, "red") + rect(470, 120, 100, 100, 50, "mint") + flower(520, 170, 22, "pink");
      s += rect(-20, 440, 640, 180, 0, "floor") + line("M-20 500 H620 M100 440 V500 M260 500 V620 M420 440 V500 M560 500 V620");
      s += ell(300, 560, 280, 52, "lilac") + ell(300, 560, 215, 36, "pink") + ell(300, 560, 145, 21, "yellow");
      return s;
    },
  },
  kitchen: {
    title: "Baking Day", props: ["cake", "donut", "jar", "teapot", "strawberry", "mug"], acc: ["chefHat", "chefHat", "bow"],
    draw: () => {
      let s = rect(-20, -20, 640, 640, 0, "wall");
      for (let y = 0; y < 400; y += 80) for (let x = 0; x < 600; x += 80) s += rect(x + 6, y + 6, 68, 68, 10, ((x + y) / 80) % 2 ? "white" : "mint");
      s += rect(150, 40, 300, 170, 16, "sky") + line("M300 40 V210 M150 125 H450") + p("M130 20 H470 V60 Q440 80 410 60 Q380 80 350 60 Q320 80 290 60 Q260 80 230 60 Q200 80 170 60 Q150 74 130 60 Z", "red");
      s += rect(-20, 400, 640, 40, 8, "brown") + rect(-20, 440, 640, 180, 0, "cream");
      s += rect(30, 460, 160, 130, 14, "white") + rect(220, 460, 160, 130, 14, "white") + rect(410, 460, 160, 130, 14, "white");
      s += circ(170, 525, 9, "yellow") + circ(240, 525, 9, "yellow") + circ(550, 525, 9, "yellow");
      return s;
    },
  },
  garden: {
    title: "Garden Party", props: ["tulips", "cactus", "plant", "strawberry", "watermelon", "balloon"], acc: ["flowerCrown", "sunHat", "bow"],
    draw: () => {
      let s = rect(-20, -20, 640, 640, 0, "sky");
      for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; s += tube(`M${90 + Math.cos(a) * 68} ${90 + Math.sin(a) * 68} L${90 + Math.cos(a) * 88} ${90 + Math.sin(a) * 88}`, 8, "yellow"); }
      s += circ(90, 90, 52, "yellow") + face(90, 92, 30) + cloud(330, 110, 0.9) + cloud(510, 70, 0.7);
      for (let x = 10; x < 600; x += 60) s += p(`M${x} 440 V300 L${x + 20} 280 L${x + 40} 300 V440 Z`, "white");
      s += rect(-20, 330, 640, 22, 4, "white") + rect(-20, 390, 640, 22, 4, "white");
      s += p("M-20 430 C150 400 450 400 620 430 V620 H-20 Z", "green");
      s += flower(40, 480, 20, "pink") + flower(560, 470, 22, "lilac") + flower(565, 575, 18, "yellow", "orange") + flower(35, 580, 18, "sky");
      return s;
    },
  },
  night: {
    title: "Sweet Dreams", props: ["candle", "books", "lamp", "yarn", "mug", "balloon"], acc: ["beanie", "scarf", null],
    draw: () => {
      let s = rect(-20, -20, 640, 640, 0, "night");
      s += p("M470 50 A80 80 0 1 0 540 170 A62 62 0 1 1 470 50 Z", "yellow");
      s += sparkle(80, 70, 28) + sparkle(220, 50, 18) + sparkle(330, 110, 24) + sparkle(560, 260, 18) + sparkle(40, 240, 18) + sparkle(170, 180, 14);
      s += cloud(160, 310, 1.1) + cloud(480, 330, 0.9);
      s += p("M-20 450 C120 400 250 430 320 450 C420 420 520 410 620 440 V620 H-20 Z", "blue");
      s += p("M-20 520 C150 490 450 490 620 520 V620 H-20 Z", "lilac");
      return s;
    },
  },
  cafe: {
    title: "Café Treats", props: ["icecream", "donut", "mug", "cake", "strawberry", "teapot"], acc: ["bow", "partyHat", null],
    draw: () => {
      let s = rect(-20, -20, 640, 640, 0, "cream");
      for (let y = 140, row = 0; y < 430; y += 48, row++) for (let x = row % 2 ? -48 : 0; x < 620; x += 96) s += rect(x + 4, y + 4, 88, 40, 6, "peach");
      for (let x = 0, i = 0; x < 600; x += 75, i++) s += p(`M${x} -20 H${x + 75} V90 A37.5 37.5 0 0 1 ${x} 90 Z`, i % 2 ? "white" : "pink");
      s += rect(200, 170, 200, 150, 14, "sky") + line("M300 170 V320 M200 245 H400");
      s += rect(-20, 440, 640, 30, 8, "brown") + rect(-20, 470, 640, 150, 0, "white");
      for (let x = 0; x < 600; x += 100) s += rect(x + 10, 490, 80, 110, 12, "mint");
      return s;
    },
  },
  picnic: {
    title: "Picnic Day", props: ["watermelon", "strawberry", "jar", "cake", "balloon", "teapot"], acc: ["sunHat", "flowerCrown", null],
    draw: () => {
      let s = rect(-20, -20, 640, 640, 0, "sky");
      s += cloud(150, 90, 0.9) + cloud(430, 80, 0.8);
      s += p("M-20 360 C150 330 450 330 620 360 V620 H-20 Z", "green");
      s += tube("M530 380 V230", 44, "brown") + cloud(530, 270, 1.5, "green") + heart(490, 200, 12, "red") + heart(570, 225, 12, "red") + heart(520, 160, 12, "red");
      s += p("M40 440 L560 440 L620 600 L-20 600 Z", "white");
      const rows = [440, 480, 520, 560, 600];
      for (let r = 0; r < rows.length - 1; r++) {
        const y0 = rows[r], y1 = rows[r + 1];
        const w0 = 520 + ((y0 - 440) / 160) * 640, w1 = 520 + ((y1 - 440) / 160) * 640;
        for (let ci = 0; ci < 8; ci++) {
          if ((ci + r) % 2) continue;
          const a0 = 300 - w0 / 2 + (w0 / 8) * ci, b0 = a0 + w0 / 8, a1 = 300 - w1 / 2 + (w1 / 8) * ci, b1 = a1 + w1 / 8;
          s += p(`M${a0} ${y0} L${b0} ${y0} L${b1} ${y1} L${a1} ${y1} Z`, "red");
        }
      }
      return s;
    },
  },
  beach: {
    title: "Beach Day", props: ["sandcastle", "icecream", "watermelon", "strawberry", "icecream", "sandcastle"], acc: ["sunHat", null, "bow"],
    draw: () => {
      let s = rect(-20, -20, 640, 640, 0, "sky");
      s += circ(500, 90, 55, "yellow") + face(500, 92, 32) + cloud(170, 90, 0.8);
      s += p("M-20 280 H620 V440 H-20 Z", "sea");
      s += line("M40 320 q20 -14 40 0 q20 14 40 0 M300 350 q20 -14 40 0 q20 14 40 0 M460 300 q20 -14 40 0 q20 14 40 0 M120 390 q20 -14 40 0 q20 14 40 0");
      s += p("M-20 420 C150 400 450 400 620 420 V620 H-20 Z", "sand");
      s += line("M70 200 V430");
      s += p("M-10 270 Q70 170 150 270 Q130 250 110 270 Q90 250 70 270 Q50 250 30 270 Q10 250 -10 270 Z", "red") + line("M70 190 L50 270 M70 190 L90 270");
      s += p("M560 560 l10 -20 l10 20 l20 -8 l-12 18 l14 14 l-22 -2 l-8 20 l-6 -20 l-22 4 l14 -16 l-14 -14 Z", "orange");
      return s;
    },
  },
};

// ---------- scenes ----------
const ORDER = ["room", "kitchen", "garden", "night", "cafe", "picnic", "beach"];
const CHAR_ORDER = ["cat", "bear", "bunny", "frog", "puppy", "chick", "panda"];

function sceneList() {
  const list = [];
  for (let k = 0; k < 49; k++) {
    const bd = ORDER[k % 7];
    const ch = CHAR_ORDER[(k + Math.floor(k / 7)) % 7];
    const B = BACKDROPS[bd];
    const r = Math.floor(k / 7);
    const left = B.props[r % B.props.length];
    let right = B.props[(r + 3) % B.props.length];
    if (right === left) right = B.props[(r + 4) % B.props.length];
    let acc = B.acc[r % B.acc.length];
    if (ch === "chick" && acc === "scarf") acc = null;
    if (ch === "frog") acc = bd === "night" || bd === "room" ? "scarf" : null;
    list.push({ id: `s${k + 1}`, backdrop: bd, character: ch, left, right, acc, sleepy: bd === "night", title: `${CHARACTERS[ch].name}${CHARACTERS[ch].name.endsWith("s") ? "'" : "'s"} ${B.title}` });
  }
  list.push({ id: "s50", backdrop: "garden", friends: true, title: "All Friends Together" });
  return list;
}

function drawScene(sc) {
  let s = BACKDROPS[sc.backdrop].draw();
  if (sc.custom) return s + sc.custom();
  if (sc.friends) {
    s += at(70, 300, 0.7, PROPS.balloon("red")) + at(530, 300, 0.7, PROPS.balloon("lilac"));
    s += at(105, 520, 0.62, character("cat")) + at(250, 505, 0.62, character("bear") + ACCESSORIES.partyHat()) + at(395, 505, 0.62, character("bunny")) + at(525, 520, 0.62, character("chick"));
    s += at(180, 600, 0.55, character("panda")) + at(320, 610, 0.55, character("frog", { open: true })) + at(455, 600, 0.55, character("puppy"));
    return s;
  }
  s += at(112, 575, 0.85, PROPS[sc.left]());
  s += at(490, 575, 0.85, PROPS[sc.right]());
  s += at(300, 575, 1.12, character(sc.character, { sleepy: sc.sleepy }) + (sc.acc ? ACCESSORIES[sc.acc](sc.character) : ""));
  return s;
}

function styleBlock(colored) {
  const r = colored ? "svg.col" : "svg.ln";
  const fills = colored
    ? Object.entries(PALETTE).map(([k, v]) => `${r} .c-${k}{fill:${v}}`).join("")
    : `${r} [class^="c-"],${r} [class*=" c-"]{fill:#fff}`;
  return `<style>
    ${r} path,${r} circle,${r} ellipse,${r} rect{stroke:#111;stroke-width:${STROKE};stroke-linejoin:round;stroke-linecap:round}
    ${fills}
    ${r} .line{fill:none}
    ${r} .eye{fill:#111;stroke:none}
    ${r} .shine{fill:#fff;stroke:none}
    ${r} .tube-out{fill:none;stroke:#111}
    ${r} .tube-in{fill:none;stroke:#fff}
    ${colored ? Object.entries(PALETTE).map(([k, v]) => `${r} .tube-in.c-${k}{stroke:${v}}`).join("") : ""}
    ${r} .frame{fill:none;stroke:#111;stroke-width:9}
  </style>`;
}

function characterSvg(kind, { colored = true } = {}) {
  return `<svg class="${colored ? "col" : "ln"}" xmlns="http://www.w3.org/2000/svg" viewBox="-150 -320 300 330">${styleBlock(colored)}${character(kind)}</svg>`;
}

function sceneSvg(sc, { colored = false } = {}) {
  const clip = `<clipPath id="f${sc.id}${colored ? "c" : ""}"><rect x="6" y="6" width="588" height="588" rx="36"/></clipPath>`;
  return `<svg class="${colored ? "col" : "ln"}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${W}">${styleBlock(colored)}<defs>${clip}</defs><g clip-path="url(#f${sc.id}${colored ? "c" : ""})">${drawScene(sc)}</g><rect class="frame" x="6" y="6" width="588" height="588" rx="36"/></svg>`;
}

// Theme packs (e.g. cozy-valentine.js) add their own props, accessories and backdrops through these.
const parts = { p, circ, ell, rect, line, dot, tube, at, face, sparkle, heart, flower, cloud, character };

module.exports = { sceneSvg, sceneList, characterSvg, PALETTE, CHARACTERS, CHAR_ORDER, PROPS, ACCESSORIES, BACKDROPS, parts };
