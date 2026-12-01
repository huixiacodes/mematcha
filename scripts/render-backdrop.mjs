// Renders the dusk + night landscape to static JPEG images in /public.
// Run with:  node scripts/render-backdrop.mjs
// (The site just cross-fades these two images, so scrolling stays smooth.)
// Needs Playwright:  npm i -D playwright && npx playwright install chromium
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");

const W = 2400, H = 1500;

// mulberry32 — small, well-distributed, deterministic
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
// Alpine range: a few sharp "tent" peaks + fractal detail on top
function range({ seed, base, peaks, detail = 40, floor = H }) {
  const r = rng(seed);
  const tents = Array.from({ length: peaks }, () => ({ x: r() * W, h: 160 + r() * 360, s: 0.32 + r() * 0.42 }));
  const noise = ridgePts({ seed: seed + 99, base: 0, amp: detail, rough: 0.64, depth: 10 });
  const n = noise.length;
  const pts = [];
  for (let i = 0; i < n; i++) {
    const x = (i / (n - 1)) * W;
    let h = 0;
    for (const t of tents) h = Math.max(h, t.h - Math.abs(x - t.x) * t.s);
    pts.push(`${i ? "L" : "M"}${x.toFixed(1)} ${(base - h + noise[i]).toFixed(1)}`);
  }
  return pts.join(" ") + ` L${W} ${floor} L0 ${floor} Z`;
}
function ridgePts({ seed, base, amp, rough, depth }) {
  const r = rng(seed);
  let pts = [base + (r() - 0.5) * amp, base + (r() - 0.5) * amp];
  let a = amp;
  for (let d = 0; d < depth; d++) {
    const n = [];
    for (let i = 0; i < pts.length - 1; i++) n.push(pts[i], (pts[i] + pts[i + 1]) / 2 + (r() - 0.5) * a);
    n.push(pts.at(-1));
    pts = n;
    a *= rough;
  }
  return pts;
}
function ridge({ seed, base, amp, rough = 0.55, depth = 9, floor = H }) {
  const r = rng(seed);
  let pts = [base + (r() - 0.5) * amp, base + (r() - 0.5) * amp];
  let a = amp;
  for (let d = 0; d < depth; d++) {
    const n = [];
    for (let i = 0; i < pts.length - 1; i++) n.push(pts[i], (pts[i] + pts[i + 1]) / 2 + (r() - 0.5) * a);
    n.push(pts.at(-1));
    pts = n;
    a *= rough;
  }
  const step = W / (pts.length - 1);
  return pts.map((y, i) => `${i ? "L" : "M"}${(i * step).toFixed(1)} ${y.toFixed(1)}`).join(" ") + ` L${W} ${floor} L0 ${floor} Z`;
}

const FAR = range({ seed: 21, base: 860, peaks: 7, detail: 190 });
const FAR2 = ridge({ seed: 77, base: 900, amp: 170, rough: 0.55 });
const MID = ridge({ seed: 8, base: 1000, amp: 150, rough: 0.5 });
const NEAR = ridge({ seed: 3, base: 1150, amp: 110, rough: 0.48 });

function flowers(seed, n) {
  const r = rng(seed);
  let out = "";
  for (let i = 0; i < n; i++) {
    const t = r();
    const y = 1185 + Math.pow(t, 0.8) * 315;
    const rad = 1.4 + ((y - 1185) / 315) * 6;
    out += `<circle cx="${(r() * W).toFixed(0)}" cy="${y.toFixed(0)}" r="${rad.toFixed(1)}" opacity="${(0.35 + r() * 0.5).toFixed(2)}"/>`;
  }
  return out;
}
function bokeh(seed, n) {
  const r = rng(seed);
  let out = "";
  for (let i = 0; i < n; i++) out += `<circle cx="${(r() * W).toFixed(0)}" cy="${(1300 + r() * 200).toFixed(0)}" r="${(14 + r() * 18).toFixed(0)}" opacity="${(0.3 + r() * 0.5).toFixed(2)}"/>`;
  return out;
}
function stars(seed, n) {
  const r = rng(seed);
  let out = "";
  for (let i = 0; i < n; i++) {
    out += `<circle cx="${(r() * W).toFixed(0)}" cy="${(r() * 720).toFixed(0)}" r="${(0.6 + r() * 1.6).toFixed(1)}" opacity="${(0.25 + r() * 0.7).toFixed(2)}"/>`;
  }
  return out;
}

function scene(night) {
  const c = night
    ? { sky: ["#05070c", "#0b101b", "#141c2c", "#1f283b", "#2a3349"], peak: "#3a4560", peakLow: "#1e2638", far2: "#1a2132", mid: "#121825", near: ["#0b0f17", "#06080c"], fog: "rgba(70,84,112,0.35)", moon: "#efeadc", flower: "#c9cfdd" }
    : { sky: ["#86a0c6", "#a5b4d3", "#c8c6db", "#e6c7cd", "#f3cbc0"], peak: "#f6cdc4", peakLow: "#b6bdd6", far2: "#a9b4cf", mid: "#97a6c3", near: ["#7f8d7a", "#4a5549"], fog: "rgba(238,233,240,0.8)", moon: "#fbf4e2", flower: "#fbf8ee" };
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${c.sky[0]}"/><stop offset=".25" stop-color="${c.sky[1]}"/>
      <stop offset=".42" stop-color="${c.sky[2]}"/><stop offset=".52" stop-color="${c.sky[3]}"/><stop offset=".6" stop-color="${c.sky[4]}"/>
    </linearGradient>
    <linearGradient id="peak" x1="0" y1="300" x2="0" y2="980" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="${c.peak}"/><stop offset=".45" stop-color="${c.peak}"/><stop offset=".72" stop-color="${c.peakLow}"/>
    </linearGradient>
    <linearGradient id="shade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#2b3550" stop-opacity="${night ? 0.25 : 0.12}"/>
    </linearGradient>
    <linearGradient id="near" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${c.near[0]}"/><stop offset="1" stop-color="${c.near[1]}"/>
    </linearGradient>
    <radialGradient id="glow"><stop offset="0" stop-color="${c.moon}" stop-opacity="${night ? 0.25 : 0.55}"/><stop offset="1" stop-color="${c.moon}" stop-opacity="0"/></radialGradient>
    <radialGradient id="vig" cx=".5" cy=".4" r=".8"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#0a0d16" stop-opacity="${night ? 0.5 : 0.25}"/></radialGradient>
    <filter id="b1"><feGaussianBlur stdDeviation="1.6"/></filter>
    <filter id="b2"><feGaussianBlur stdDeviation="3.5"/></filter>
    <filter id="fog" x="-50%" y="-300%" width="200%" height="700%"><feGaussianBlur stdDeviation="60"/></filter>
    <filter id="dof" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
    <filter id="dof2" x="-10%" y="-50%" width="120%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4"/>
      <feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0.09 0"/>
    </filter>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#sky)"/>
  ${night ? `<g fill="#f4f1e8">${stars(9, 260)}</g>` : ""}
  <circle cx="1560" cy="300" r="260" fill="url(#glow)"/>
  <circle cx="1560" cy="300" r="34" fill="${c.moon}" opacity=".95"/>
  <path d="${FAR}" fill="url(#peak)" filter="url(#b1)"/>
  <path d="${FAR}" fill="url(#shade)" filter="url(#b1)"/>
  <ellipse cx="1200" cy="930" rx="1500" ry="130" fill="${c.fog}" filter="url(#fog)"/>
  <path d="${FAR2}" fill="${c.far2}" opacity=".75" filter="url(#b2)"/>
  <ellipse cx="900" cy="1020" rx="1400" ry="110" fill="${c.fog}" filter="url(#fog)"/>
  <path d="${MID}" fill="${c.mid}" filter="url(#b2)"/>
  <ellipse cx="1400" cy="1110" rx="1300" ry="80" fill="${c.fog}" opacity=".7" filter="url(#fog)"/>
  <path d="${NEAR}" fill="url(#near)" filter="url(#dof2)"/>
  <g fill="${c.flower}" filter="url(#dof2)" opacity="${night ? 0.35 : 0.9}">${flowers(5, 260)}</g>
  <g fill="${c.flower}" filter="url(#dof)" opacity="${night ? 0.3 : 0.7}">${bokeh(12, 26)}</g>
  <rect width="${W}" height="${H}" fill="url(#vig)"/>
  <rect width="${W}" height="${H}" filter="url(#grain)"/>
</svg>`;
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H } });
for (const night of [false, true]) {
  await page.setContent(`<html><body style="margin:0">${scene(night)}</body></html>`);
  await page.waitForTimeout(300);
  const name = night ? "backdrop-night" : "backdrop-dusk";
  await page.screenshot({ path: `public/${name}.jpg`, type: "jpeg", quality: 86 });
  console.log("rendered", name);
}
await browser.close();
