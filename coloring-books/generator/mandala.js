"use strict";
/*
  Original "bold and easy" mandala generator.
  Every design is drawn from geometry with a seeded random generator, so the
  same seed always gives the same page and no outside artwork is used.
  Coordinates: centered on 0,0, radius 100.
*/

function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

const pick = (r, list) => list[Math.floor(r() * list.length)];
const f = (n) => Number(n.toFixed(2));
const pt = (rad, ang) => [f(rad * Math.cos(ang)), f(rad * Math.sin(ang))];

function rotateAll(n, offset, draw) {
  let out = "";
  for (let i = 0; i < n; i++) out += draw(offset + (i * 2 * Math.PI) / n);
  return out;
}

// Teardrop petal from r1 to r2, centered on angle a, half-width w (radians at r1..).
function petal(r1, r2, a, w, round) {
  const [x1, y1] = pt(r1, a);
  const [x2, y2] = pt(r2, a);
  const mid = r1 + (r2 - r1) * (round ? 0.55 : 0.45);
  const [lx, ly] = pt(mid, a - w);
  const [rx, ry] = pt(mid, a + w);
  const [lx2, ly2] = pt(r2 * (round ? 0.98 : 0.9), a - w * (round ? 0.9 : 0.35));
  const [rx2, ry2] = pt(r2 * (round ? 0.98 : 0.9), a + w * (round ? 0.9 : 0.35));
  return `<path d="M${x1} ${y1} C${lx} ${ly} ${lx2} ${ly2} ${x2} ${y2} C${rx2} ${ry2} ${rx} ${ry} ${x1} ${y1}Z"/>`;
}

function circle(cx, cy, r) {
  return `<circle cx="${cx}" cy="${cy}" r="${f(r)}"/>`;
}

// Scalloped band: n bumps on a ring from r1 out to r2.
function scallops(r1, r2, n, a0) {
  let d = "";
  for (let i = 0; i < n; i++) {
    const a = a0 + (i * 2 * Math.PI) / n;
    const b = a + (2 * Math.PI) / n;
    const [sx, sy] = pt(r1, a);
    const [ex, ey] = pt(r1, b);
    const [cx, cy] = pt(r2 * 1.12, (a + b) / 2);
    d += `${i === 0 ? `M${sx} ${sy}` : ""} Q${cx} ${cy} ${ex} ${ey}`;
  }
  return `<path d="${d} Z"/>`;
}

// Pointed star band.
function spikes(r1, r2, n, a0) {
  let d = "";
  for (let i = 0; i < n; i++) {
    const a = a0 + (i * 2 * Math.PI) / n;
    const [bx, by] = pt(r1, a - Math.PI / n);
    const [tx, ty] = pt(r2, a);
    d += `${i === 0 ? "M" : "L"}${bx} ${by} L${tx} ${ty} `;
  }
  return `<path d="${d}Z"/>`;
}

function ring(r) {
  return `<circle cx="0" cy="0" r="${f(r)}"/>`;
}

/*
  Build one mandala. Layers go from the outside in; each later (inner) layer
  is filled white and covers the one below, which keeps the regions big and
  easy to color.
*/
function mandala(seed) {
  const r = rng(seed * 7919 + 13);
  const sym = pick(r, [6, 8, 8, 10, 12]);
  const half = Math.PI / sym;
  const layers = 3 + Math.floor(r() * 2); // 3-4 layers: bold and easy
  let radius = 98;
  let out = "";
  let offset = r() < 0.5 ? 0 : half;

  for (let i = 0; i < layers; i++) {
    const next = radius * (0.66 + r() * 0.08);
    const kind = i === 0 ? pick(r, ["petals", "round", "scallop", "spikes"]) : pick(r, ["petals", "round", "scallop", "spikes", "dots", "double"]);

    if (kind === "petals" || kind === "round") {
      const w = half * (0.85 + r() * 0.5);
      out += rotateAll(sym, offset, (a) => petal(next * 0.85, radius, a, w, kind === "round"));
      if (r() < 0.3) out += rotateAll(sym, offset, (a) => petal(next * 0.95, radius * 0.8, a, w * 0.5, true));
    } else if (kind === "scallop") {
      out += scallops(next, radius, sym * (sym <= 8 && r() < 0.5 ? 2 : 1), offset);
    } else if (kind === "spikes") {
      out += spikes(next, radius, sym * (sym <= 8 && r() < 0.5 ? 2 : 1), offset);
    } else if (kind === "dots") {
      out += ring((radius + next) / 2 + (radius - next) * 0.35);
      const dr = Math.min((radius - next) * 0.33, ((radius + next) / 2) * Math.sin(half) * 0.7);
      out += rotateAll(sym, offset, (a) => {
        const [x, y] = pt((radius + next) / 2, a);
        return circle(x, y, dr);
      });
    } else if (kind === "double") {
      const w = half * 0.9;
      out += rotateAll(sym, offset, (a) => petal(next * 0.9, radius, a, w, false));
      out += rotateAll(sym, offset + half, (a) => petal(next * 0.9, radius * 0.86, a, w * 0.8, true));
    }

    out += ring(next);
    radius = next;
    offset = r() < 0.5 ? offset : offset + half;
    if (radius < 30) break;
  }

  // Center flower.
  const cs = pick(r, [5, 6]);
  out += rotateAll(cs, 0, (a) => petal(0, radius * 0.95, a, Math.PI / cs, true));
  out += ring(radius * 0.38);

  return { svg: out, sym };
}

function mandalaSvg(seed, { stroke = 2.2, fill = "#fff", colors = null } = {}) {
  const { svg } = mandala(seed);
  let body = svg;
  if (colors) {
    let i = 0;
    body = body.replace(/<(path|circle) /g, (m, tag) => `<${tag} fill="${colors[i++ % colors.length]}" `);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-104 -104 208 208"><g fill="${fill}" stroke="#111" stroke-width="${stroke}" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
}

module.exports = { mandalaSvg, mandala, rng };
