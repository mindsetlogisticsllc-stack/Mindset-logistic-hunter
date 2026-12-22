// Makes 1080x1080 Facebook/Instagram ad images for BidBrief. Usage: node make-ads.js
const { chromium } = require("playwright");
const path = require("path");
const P = "#4f3ee8", INK = "#17133a";
const base = `*{box-sizing:border-box}body{margin:0;width:1080px;height:1080px;font-family:Inter,sans-serif;color:${INK};overflow:hidden}
h1{font-family:'Inter Display';font-weight:900;margin:0;line-height:1.02;letter-spacing:-.01em}
.brand{position:absolute;bottom:56px;left:72px;font-family:'Inter Display';font-weight:800;font-size:40px;display:flex;align-items:center;gap:14px}
.logo{width:52px;height:52px;border-radius:14px;background:${P};display:flex;align-items:center;justify-content:center;color:#fff;font-size:30px}
.url{position:absolute;bottom:64px;right:72px;font-size:30px;font-weight:600;opacity:.75}
.card{background:#fff;border-radius:32px;box-shadow:0 20px 60px rgba(23,19,58,.18);padding:44px 48px}
.pill{display:inline-block;padding:10px 22px;border-radius:40px;font-weight:800;font-size:28px}`;
const brand = `<div class="brand"><div class="logo">B</div>BidBrief</div><div class="url">bidbriefapp.com</div>`;
const ads = {
  "ad1-bid-check": `<body style="background:linear-gradient(160deg,#efeaff,#dfe9ff)">
    <div style="padding:80px 72px 0"><div class="pill" style="background:${P};color:#fff">FREE FOR SMALL CONTRACTORS</div>
    <h1 style="font-size:92px;margin-top:30px">Is that government bid <span style="color:${P}">worth it?</span></h1>
    <div class="card" style="margin-top:48px">
      <div style="font-size:26px;opacity:.6;font-weight:600">EXAMPLE · JANITORIAL SERVICES · VA MEDICAL CENTER · TX</div>
      <div style="display:flex;align-items:center;gap:20px;margin:18px 0 22px"><div class="pill" style="background:#d8f5e3;color:#11683a;font-size:40px">✓ Worth a look</div></div>
      <div style="font-size:30px;line-height:1.5">✓ Small-business set-aside<br>✓ Similar contracts paid $85K–$140K/yr<br>✓ 16 days to respond</div>
    </div>
    <div style="font-size:34px;font-weight:700;margin-top:34px">Paste any SAM.gov notice. Get an answer in seconds.</div></div>${brand}</body>`,
  "ad2-find-contracts": `<body style="background:${P};color:#fff">
    <div style="padding:90px 72px 0"><h1 style="font-size:100px;color:#fff">Find government contracts in <span style="color:#ffd84d">your trade.</span></h1>
    <div style="display:flex;flex-wrap:wrap;gap:18px;margin-top:56px">${["Cleaning","Landscaping","Trucking","Construction","HVAC","Security","Roofing","Moving"].map(t=>`<div class="pill" style="background:rgba(255,255,255,.16);border:3px solid rgba(255,255,255,.5);font-size:34px;padding:14px 30px">${t}</div>`).join("")}</div>
    <div style="font-size:40px;font-weight:700;margin-top:60px;line-height:1.3">Every open contract by state,<br>with deadlines. Free to browse.</div></div>
    <div class="brand" style="color:#fff"><div class="logo" style="background:#fff;color:${P}">B</div>BidBrief</div><div class="url" style="color:#fff">bidbriefapp.com</div></body>`,
  "ad3-weekly-email": `<body style="background:linear-gradient(160deg,#fff6db,#ffe8d6)">
    <div style="padding:80px 72px 0"><h1 style="font-size:96px">Stop digging through <span style="color:${P}">SAM.gov.</span></h1>
    <div class="card" style="margin-top:50px">
      <div style="font-size:28px;font-weight:700;opacity:.6">📬 Example · Monday · Your free weekly list</div>
      <div style="font-size:42px;font-weight:800;margin:14px 0 22px">Top open contracts in your trade</div>
      ${["Grounds maintenance · Fort Cavazos, TX · due Jan 14","Custodial services · GSA, Dallas · due Jan 20","Snow & lawn care · USDA, OK · due Jan 22"].map(r=>`<div style="font-size:29px;padding:14px 0;border-top:2px solid #eee">• ${r}</div>`).join("")}
    </div>
    <div style="font-size:36px;font-weight:700;margin-top:36px">Free every Monday. Unsubscribe anytime.</div></div>${brand}</body>`,
};
(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1080, height: 1080 } });
  for (const [name, body] of Object.entries(ads)) {
    await pg.setContent(`<html><head><meta charset="utf-8"><style>${base}</style></head>${body}</html>`);
    await pg.screenshot({ path: path.join(__dirname, `${name}.png`) });
  }
  await b.close();
  console.log("done");
})();
