"use strict";
/*
  Valentine's theme pack for the Cozy Friends scenes: love-themed props, accessories
  and 7 new backdrops, using the same 7 characters and thick-line style.
*/
const cozy = require("./cozy");
const { p, circ, ell, rect, line, tube, at, face, sparkle, heart, flower, cloud, character } = cozy.parts;
const { PROPS, ACCESSORIES, BACKDROPS, CHARACTERS, CHAR_ORDER } = cozy;

function rose(cx, cy, r, c = "red") {
  return ell(cx - r * 0.95, cy + r * 0.55, r * 0.5, r * 0.28, "green", -30) + ell(cx + r * 0.95, cy + r * 0.55, r * 0.5, r * 0.28, "green", 30) +
    circ(cx, cy, r, c) +
    line(`M${cx - r * 0.55} ${cy + r * 0.05} Q${cx} ${cy - r * 0.75} ${cx + r * 0.55} ${cy + r * 0.05}`) +
    line(`M${cx - r * 0.25} ${cy + r * 0.35} Q${cx} ${cy - r * 0.2} ${cx + r * 0.3} ${cy + r * 0.3}`);
}
const smallBow = (x, y, c = "red") => p(`M${x} ${y} L${x - 22} ${y - 13} Q${x - 28} ${y} ${x - 22} ${y + 13} Z`, c) + p(`M${x} ${y} L${x + 22} ${y - 13} Q${x + 28} ${y} ${x + 22} ${y + 13} Z`, c) + circ(x, y, 7, c);

// ---------- props (origin = bottom center) ----------
Object.assign(PROPS, {
  heartBalloons: () => line("M0 -6 C-10 -60 -50 -110 -50 -150 M0 -6 C0 -70 5 -140 5 -196 M0 -6 C10 -60 50 -100 52 -138") +
    heart(-50, -182, 36, "red") + heart(52, -169, 34, "lilac") + heart(5, -232, 38, "pink") +
    ell(-62, -196, 6, 10, "white", 25) + ell(-8, -248, 6, 10, "white", 25) + smallBow(0, -12, "pink"),
  envelope: () => rect(-78, -104, 156, 104, 10, "white") + line("M-78 -100 L0 -42 L78 -100 M-74 -4 L-22 -48 M74 -4 L22 -48") + heart(0, -46, 22, "red"),
  heartCookie: () => heart(0, -62, 64, "brown") + heart(0, -66, 46, "pink") + face(0, -74, 22),
  cupcake: () => p("M-52 -82 H52 L40 0 H-40 Z", "pink") + line("M-26 -82 L-20 0 M0 -82 V0 M26 -82 L20 0") +
    p("M-62 -82 C-78 -112 -44 -132 -32 -122 C-32 -164 32 -164 32 -122 C44 -132 78 -112 62 -82 Z", "cream") + heart(0, -170, 18, "red") + face(0, -114, 20),
  roses: (c = "sky") => line("M-34 -100 V-170 M0 -100 V-190 M34 -100 V-166") +
    rose(-38, -178, 25, "red") + rose(38, -174, 25, "red") + rose(0, -212, 27, "pink") +
    p("M-52 -100 H52 L40 0 H-40 Z", c) + rect(-58, -110, 116, 22, 8, c) + heart(0, -50, 18, "pink"),
  heartBox: () => heart(0, -84, 84, "red") + heart(0, -88, 58, "pink") + smallBow(0, -112, "yellow"),
  lollipop: () => tube("M0 0 V-118", 12, "white") + heart(0, -160, 46, "pink") +
    line("M-22 -168 Q0 -186 22 -168 M-12 -150 Q0 -160 12 -150") + smallBow(0, -112, "red"),
  loveJar: () => rect(-56, -140, 112, 140, 26, "white") + rect(-63, -162, 126, 26, 10, "pink") +
    heart(-22, -72, 15, "red") + heart(22, -44, 14, "pink") + heart(20, -104, 13, "lilac") + heart(-24, -30, 12, "yellow") + heart(-14, -112, 11, "mint"),
  mailbox: () => tube("M0 0 V-112", 24, "brown") + p("M-72 -110 V-168 C-72 -218 72 -218 72 -168 V-110 Z", "red") +
    line("M-72 -132 H72") + tube("M76 -128 V-200", 8, "yellow") + p("M76 -200 H112 V-176 H76 Z", "yellow") + heart(-8, -164, 20, "pink") +
    rect(-46, -226, 70, 44, 6, "white") + line("M-46 -226 L-11 -200 L24 -226"),
});

// ---------- accessories (get the character kind so hugging arms match) ----------
Object.assign(ACCESSORIES, {
  hugHeart: (kind) => {
    const c = CHARACTERS[kind].color;
    return heart(0, -60, 48, "red") + ell(-46, -62, 15, 21, c, 25) + ell(46, -62, 15, 21, c, -25);
  },
  heartBoppers: () => tube("M-58 -200 Q0 -262 58 -200", 9, "pink") +
    line("M-18 -232 Q-34 -252 -40 -276 M18 -232 Q34 -252 40 -276") + heart(-42, -292, 17, "red") + heart(42, -292, 17, "red"),
  heartCrown: () => p("M-46 -220 L-46 -264 L-23 -240 L0 -276 L23 -240 L46 -264 L46 -220 Z", "yellow") + heart(0, -238, 11, "red"),
});

// ---------- backdrops ----------
function garland(y0) {
  let s = line(`M-20 ${y0} Q150 ${y0 + 50} 300 ${y0 + 10} Q450 ${y0 + 50} 620 ${y0}`);
  const pts = [[60, y0 + 26], [180, y0 + 34], [300, y0 + 16], [420, y0 + 34], [540, y0 + 26]];
  pts.forEach(([x, y], i) => { s += heart(x, y + 22, 18, i % 2 ? "pink" : "red"); });
  return s;
}

Object.assign(BACKDROPS, {
  vroom: {
    title: "Love Notes", props: ["envelope", "heartBox", "roses", "candle", "mailbox", "loveJar"], acc: ["hugHeart", "bow", "heartBoppers"],
    draw: () => {
      let s = rect(-20, -20, 640, 470, 0, "wall");
      for (let y = 150; y < 420; y += 90) for (let x = 40; x < 600; x += 520) s += heart(x, y, 12, "pink");
      s += heart(300, 200, 112, "sky") + line("M300 164 V296 M214 206 H386");
      s += rect(176, 300, 248, 18, 9, "brown");
      s += rect(70, 150, 90, 80, 10, "yellow") + heart(115, 190, 20, "red") + rect(440, 150, 90, 80, 10, "mint") + flower(485, 190, 20, "pink");
      s += garland(30);
      s += rect(-20, 440, 640, 180, 0, "floor") + line("M-20 500 H620 M100 440 V500 M260 500 V620 M420 440 V500 M560 500 V620");
      s += ell(300, 560, 280, 52, "pink") + ell(300, 560, 215, 36, "red") + ell(300, 560, 145, 21, "white");
      return s;
    },
  },
  vbakery: {
    title: "Sweetheart Bakery", props: ["cupcake", "heartCookie", "cake", "loveJar", "teapot", "lollipop"], acc: ["chefHat", "hugHeart", "bow"],
    draw: () => {
      let s = rect(-20, -20, 640, 640, 0, "wall");
      for (let y = 0; y < 400; y += 80) for (let x = 0; x < 600; x += 80) {
        const pink = ((x + y) / 80) % 2;
        s += rect(x + 6, y + 6, 68, 68, 10, pink ? "pink" : "white");
        if (!pink) s += heart(x + 40, y + 38, 13, "red");
      }
      s += rect(150, 40, 300, 170, 16, "sky") + line("M300 40 V210 M150 125 H450") +
        p("M130 20 H470 V60 Q440 80 410 60 Q380 80 350 60 Q320 80 290 60 Q260 80 230 60 Q200 80 170 60 Q150 74 130 60 Z", "pink");
      s += rect(-20, 400, 640, 40, 8, "brown") + rect(-20, 440, 640, 180, 0, "cream");
      s += rect(30, 460, 160, 130, 14, "white") + rect(220, 460, 160, 130, 14, "white") + rect(410, 460, 160, 130, 14, "white");
      s += heart(170, 524, 10, "red") + heart(240, 524, 10, "red") + heart(550, 524, 10, "red");
      return s;
    },
  },
  vgarden: {
    title: "Rose Garden", props: ["roses", "heartBalloons", "tulips", "strawberry", "present", "lollipop"], acc: ["flowerCrown", "heartCrown", "sunHat"],
    draw: () => {
      let s = rect(-20, -20, 640, 640, 0, "sky");
      for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; s += tube(`M${80 + Math.cos(a) * 60} ${80 + Math.sin(a) * 60} L${80 + Math.cos(a) * 78} ${80 + Math.sin(a) * 78}`, 8, "yellow"); }
      s += circ(80, 80, 46, "yellow") + face(80, 82, 27) + cloud(520, 80, 0.65);
      s += p("M-20 400 C150 370 450 370 620 400 V620 H-20 Z", "green");
      s += tube("M160 470 V230 A140 140 0 0 1 440 230 V470", 26, "white");
      for (let i = 0; i <= 8; i++) {
        const a = Math.PI - (i / 8) * Math.PI;
        s += rose(300 + Math.cos(a) * 140, 230 - Math.sin(a) * 140, 20, i % 2 ? "pink" : "red");
      }
      s += rose(160, 330, 20, "pink") + rose(440, 330, 20, "red") + rose(160, 420, 20, "red") + rose(440, 420, 20, "pink");
      s += flower(40, 470, 20, "pink") + flower(565, 465, 22, "lilac") + flower(568, 575, 18, "yellow", "orange") + flower(32, 580, 18, "red");
      return s;
    },
  },
  vsky: {
    title: "Love Is in the Air", props: ["heartBalloons", "envelope", "present", "lollipop", "balloon", "heartCookie"], acc: ["heartBoppers", "bow", "hugHeart"],
    draw: () => {
      let s = rect(-20, -20, 640, 640, 0, "sky");
      ["red", "orange", "yellow", "green", "blue"].forEach((c, i) => {
        const r = 170 - i * 22;
        s += tube(`M${520 - r} 400 A${r} ${r} 0 0 1 ${520 + r} 400`, 22, c);
      });
      s += heart(120, 120, 72, "red") + line("M72 118 Q120 148 168 118 M120 97 V183") +
        line("M96 178 L104 220 M144 178 L136 220") + rect(92, 214, 56, 40, 8, "brown");
      s += cloud(330, 100, 0.65) + cloud(560, 70, 0.5);
      s += heart(250, 220, 14, "pink") + heart(40, 300, 12, "lilac") + heart(580, 170, 12, "pink");
      s += p("M-20 380 C100 330 220 350 320 390 C420 350 520 340 620 370 V620 H-20 Z", "green");
      s += p("M-20 470 C150 440 450 440 620 470 V620 H-20 Z", "mint");
      s += flower(40, 520, 18, "pink") + flower(565, 515, 20, "lilac");
      return s;
    },
  },
  vcafe: {
    title: "Valentine Café", props: ["cupcake", "mug", "heartCookie", "icecream", "cake", "teapot"], acc: ["bow", "heartCrown", "heartBoppers"],
    draw: () => {
      let s = rect(-20, -20, 640, 640, 0, "cream");
      for (let y = 140, row = 0; y < 430; y += 48, row++) for (let x = row % 2 ? -48 : 0; x < 620; x += 96) s += rect(x + 4, y + 4, 88, 40, 6, "peach");
      for (let x = 0, i = 0; x < 600; x += 75, i++) s += p(`M${x} -20 H${x + 75} V90 A37.5 37.5 0 0 1 ${x} 90 Z`, i % 2 ? "white" : "red");
      s += rect(200, 170, 200, 150, 14, "sky") + line("M300 170 V320 M200 245 H400") + heart(300, 245, 40, "pink");
      s += rect(-20, 440, 640, 30, 8, "brown") + rect(-20, 470, 640, 150, 0, "white");
      for (let x = 0; x < 600; x += 100) s += rect(x + 10, 490, 80, 110, 12, "pink") + heart(x + 50, 545, 14, "white");
      return s;
    },
  },
  vpicnic: {
    title: "Sweetheart Picnic", props: ["strawberry", "heartBox", "roses", "teapot", "cupcake", "loveJar"], acc: ["sunHat", "flowerCrown", "hugHeart"],
    draw: () => {
      let s = rect(-20, -20, 640, 640, 0, "sky");
      s += cloud(150, 90, 0.9) + cloud(380, 70, 0.6);
      s += p("M-20 360 C150 330 450 330 620 360 V620 H-20 Z", "green");
      s += tube("M530 380 V250", 40, "brown") + heart(530, 190, 95, "green") + heart(495, 170, 12, "red") + heart(565, 160, 12, "red") + heart(530, 225, 12, "red") + heart(490, 230, 10, "pink") + heart(572, 222, 10, "pink");
      s += p("M40 440 L560 440 L620 600 L-20 600 Z", "white");
      const rows = [440, 480, 520, 560, 600];
      for (let r = 0; r < rows.length - 1; r++) {
        const y0 = rows[r], y1 = rows[r + 1];
        const w0 = 520 + ((y0 - 440) / 160) * 640, w1 = 520 + ((y1 - 440) / 160) * 640;
        for (let ci = 0; ci < 8; ci++) {
          if ((ci + r) % 2) continue;
          const a0 = 300 - w0 / 2 + (w0 / 8) * ci, b0 = a0 + w0 / 8, a1 = 300 - w1 / 2 + (w1 / 8) * ci, b1 = a1 + w1 / 8;
          s += p(`M${a0} ${y0} L${b0} ${y0} L${b1} ${y1} L${a1} ${y1} Z`, "pink");
        }
      }
      return s;
    },
  },
  vnight: {
    title: "Starry Wishes", props: ["candle", "envelope", "mug", "heartBalloons", "heartBox", "loveJar"], acc: ["hugHeart", "scarf", "bow"],
    draw: () => {
      let s = rect(-20, -20, 640, 640, 0, "night");
      s += p("M470 50 A80 80 0 1 0 540 170 A62 62 0 1 1 470 50 Z", "yellow");
      s += sparkle(80, 70, 28) + sparkle(330, 110, 24) + sparkle(560, 260, 18) + sparkle(40, 240, 18);
      s += heart(220, 55, 16, "pink") + heart(170, 185, 13, "pink") + heart(400, 40, 12, "pink");
      s += cloud(160, 320, 1.1) + cloud(480, 330, 0.9);
      s += p("M-20 450 C120 400 250 430 320 450 C420 420 520 410 620 440 V620 H-20 Z", "blue");
      s += p("M-20 520 C150 490 450 490 620 520 V620 H-20 Z", "lilac");
      return s;
    },
  },
});

// ---------- scenes ----------
const ORDER = ["vroom", "vbakery", "vgarden", "vsky", "vcafe", "vpicnic", "vnight"];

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
    if (ch === "frog") acc = bd === "vnight" ? "scarf" : "hugHeart"; // hats would cover Pip's eyes
    if (ch === "bunny" && (acc === "heartBoppers" || acc === "heartCrown" || acc === "chefHat")) acc = "hugHeart"; // ears in the way
    if (ch === "chick" && (acc === "scarf" || acc === "heartBoppers")) acc = "hugHeart";
    const name = CHARACTERS[ch].name;
    list.push({ id: `v${k + 1}`, backdrop: bd, character: ch, left, right, acc, sleepy: bd === "vnight", title: `${name}${name.endsWith("s") ? "'" : "'s"} ${B.title}` });
  }
  list.push({
    id: "v50", backdrop: "vroom", title: "Happy Valentine's Day!",
    custom: () =>
      at(62, 380, 0.62, PROPS.heartBalloons()) + at(538, 380, 0.62, PROPS.heartBalloons()) +
      at(250, 505, 0.62, character("bear") + ACCESSORIES.heartBoppers()) + at(395, 505, 0.62, character("bunny") + ACCESSORIES.hugHeart("bunny")) +
      at(105, 520, 0.62, character("cat") + ACCESSORIES.bow()) + at(525, 520, 0.62, character("chick") + ACCESSORIES.heartCrown()) +
      at(180, 600, 0.55, character("panda") + ACCESSORIES.hugHeart("panda")) + at(320, 610, 0.55, character("frog", { open: true }) + ACCESSORIES.hugHeart("frog")) +
      at(455, 600, 0.55, character("puppy") + ACCESSORIES.heartBoppers()),
  });
  return list;
}

module.exports = { ...cozy, sceneList };
