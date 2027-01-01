/**
 * Generates the contour figure used by the body map.
 * A human volume is modelled with smooth-blended primitives, cut into
 * horizontal slices, then projected with hidden lines removed.
 * Output: src/assets/body-map.svg (used as a CSS mask) and src/data/body-points.json
 */
import { writeFileSync } from "node:fs";

const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - (h * h * k) / 4; };
const ell = (c, r) => (p) => {
  const x = (p[0] - c[0]) / r[0], y = (p[1] - c[1]) / r[1], z = (p[2] - c[2]) / r[2];
  const k0 = Math.hypot(x, y, z), k1 = Math.hypot(x / r[0], y / r[1], z / r[2]);
  return k1 < 1e-6 ? -Math.min(...r) : (k0 * (k0 - 1)) / k1;
};
const cone = (a, b, ra, rb, fz = 1) => (p) => {
  const ba = [b[0] - a[0], b[1] - a[1], (b[2] - a[2]) / fz], pa = [p[0] - a[0], p[1] - a[1], (p[2] - a[2]) / fz];
  const t = Math.max(0, Math.min(1, (pa[0] * ba[0] + pa[1] * ba[1] + pa[2] * ba[2]) / (ba[0] ** 2 + ba[1] ** 2 + ba[2] ** 2)));
  return Math.hypot(pa[0] - ba[0] * t, pa[1] - ba[1] * t, pa[2] - ba[2] * t) - (ra + (rb - ra) * t);
};
const both = (f) => [f(1), f(-1)];

const parts = [
  [ell([0, 168, 1.5], [7.3, 9.6, 9]), 1],
  [ell([0, 160.5, 3.6], [5.3, 6.4, 6.2]), 4],
  [cone([0, 145, -1.5], [0, 159, 0], 5.3, 4.8), 4],
  [cone([-14, 142, -2], [14, 142, -2], 4.6, 4.6), 6],
  [ell([0, 130, -0.5], [16.4, 17, 10.4]), 6],
  [ell([0, 110, 0], [13, 17, 8.8]), 6],
  [ell([0, 95, -0.5], [16, 11.5, 10.2]), 6],
  ...both((s) => [ell([7.2 * s, 132, 5.5], [8, 6, 5.5]), 5]),
  ...both((s) => [ell([6.5 * s, 92, -6], [8, 8, 7]), 5]),
  ...both((s) => [ell([19 * s, 139, -1.5], [6, 7, 6.2]), 5]),
  ...both((s) => [cone([20.5 * s, 137, -1.5], [26.5 * s, 112, -2], 5.1, 3.9), 3]),
  ...both((s) => [cone([26.5 * s, 112, -2], [28.5 * s, 104, -0.5], 4, 4.3), 2]),
  ...both((s) => [cone([28.5 * s, 104, -0.5], [33.5 * s, 86, 4], 4.2, 2.6), 2]),
  ...both((s) => [cone([33.7 * s, 84, 4.5], [35.5 * s, 75, 6.5], 2.9, 3.1, 1.3), 2]),
  ...both((s) => [cone([35.5 * s, 75, 6.5], [35.3 * s, 66, 8.5], 2.9, 1.7, 1.4), 2]),
  ...both((s) => [cone([9 * s, 88, -0.5], [10.4 * s, 54, 0.5], 9, 5.7), 3]),
  ...both((s) => [ell([10.5 * s, 50, 1.3], [5.3, 6, 5.5]), 3]),
  ...both((s) => [cone([10.6 * s, 46, -1], [11 * s, 34, -2.6], 4.6, 5.7), 3]),
  ...both((s) => [cone([11 * s, 34, -2.6], [11.3 * s, 10, -2], 5.5, 3.1), 3]),
  ...both((s) => [cone([11.3 * s, 4.2, -4], [13.8 * s, 2.6, 13], 4, 2.7), 3]),
];
const sdf = (p) => parts.reduce((d, [f, k]) => smin(d, f(p), k), 1e3);

const YAW = (-24 * Math.PI) / 180, TILT = (15 * Math.PI) / 180;
const project = ([x, y, z]) => {
  const X = x * Math.cos(YAW) + z * Math.sin(YAW), Z = -x * Math.sin(YAW) + z * Math.cos(YAW);
  return [X, -y * Math.cos(TILT) + Z * Math.sin(TILT)];
};

// Marching squares on one horizontal slice, chained into closed loops.
function slice(y, s = 0.8) {
  const x0 = -42, z0 = -20, nx = Math.ceil(84 / s), nz = Math.ceil(42 / s), v = [];
  for (let j = 0; j <= nz; j++) { v.push([]); for (let i = 0; i <= nx; i++) v[j].push(sdf([x0 + i * s, y, z0 + j * s])); }
  const next = new Map(), pos = new Map();
  const hx = (i, j) => { const a = v[j][i], b = v[j][i + 1], k = `h${i},${j}`; pos.set(k, [x0 + (i + a / (a - b)) * s, z0 + j * s]); return k; };
  const vz = (i, j) => { const a = v[j][i], b = v[j + 1][i], k = `v${i},${j}`; pos.set(k, [x0 + i * s, z0 + (j + a / (a - b)) * s]); return k; };
  const link = (a, b) => { for (const [p, q] of [[a, b], [b, a]]) next.set(p, [...(next.get(p) ?? []), q]); };
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const c = [v[j][i], v[j][i + 1], v[j + 1][i + 1], v[j + 1][i]].map((d) => d < 0), e = [];
    if (c[0] !== c[1]) e.push(hx(i, j));
    if (c[1] !== c[2]) e.push(vz(i + 1, j));
    if (c[2] !== c[3]) e.push(hx(i, j + 1));
    if (c[3] !== c[0]) e.push(vz(i, j));
    if (e.length === 2) link(e[0], e[1]);
    if (e.length === 4) { link(e[0], e[1]); link(e[2], e[3]); }
  }
  const loops = [], seen = new Set();
  for (const start of next.keys()) {
    if (seen.has(start)) continue;
    const loop = []; let cur = start;
    while (cur && !seen.has(cur)) { seen.add(cur); loop.push(pos.get(cur)); cur = next.get(cur).find((n) => !seen.has(n)); }
    if (loop.length > 4) loops.push(loop.map(([x, z]) => project([x, y, z])));
  }
  return loops;
}
const inside = ([x, y], poly) => {
  let r = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) r = !r;
  }
  return r;
};

const STEP = 1.45, slices = [];
for (let y = 0.6; y < 178; y += STEP) slices.push(slice(y));
const S = 4, W = 400, H = 760, ox = 200, oy = 727;
const fx = ([x, y]) => [x * S + ox, y * S + oy];
let d = "";
slices.forEach((loops, k) => {
  const above = slices.slice(k + 1, k + 16).flat();
  for (const loop of loops) {
    const vis = loop.map((p) => !above.some((q) => inside(p, q)));
    const n = loop.length, first = vis.indexOf(false), base = first < 0 ? 0 : first;
    let run = [];
    const flush = () => {
      if (run.length > 2) {
        const pts = run.filter((_, i) => i % 3 === 0 || i === run.length - 1).map(fx);
        let s = `M${pts[0].map((v) => v.toFixed(1))}`;
        for (let i = 1; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1]; s += `Q${a.map((v) => v.toFixed(1))} ${((a[0] + b[0]) / 2).toFixed(1)},${((a[1] + b[1]) / 2).toFixed(1)}`; }
        d += s + `L${pts.at(-1).map((v) => v.toFixed(1))}`;
      }
      run = [];
    };
    for (let i = 0; i <= n; i++) { const q = (base + i) % n; if (vis[q]) run.push(loop[q]); else flush(); }
    flush();
  }
});
writeFileSync(new URL("../src/assets/body-map.svg", import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><path fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="${d}"/></svg>`);

const joints = { neck: [0, 150, 5], shoulder: [-20, 139, 5], back: [0, 113, 9], elbow: [28.5, 105, 4], wrist: [-33.5, 86, 7], hip: [14, 92, 7], knee: [-10.5, 50, 7], ankle: [11.3, 11, 2], foot: [-13, 4, 10] };
const points = Object.fromEntries(Object.entries(joints).map(([k, p]) => { const [x, y] = fx(project(p)); return [k, { x: +((x / W) * 100).toFixed(1), y: +((y / H) * 100).toFixed(1) }]; }));
writeFileSync(new URL("../src/data/body-points.json", import.meta.url), JSON.stringify(points, null, 2) + "\n");
console.log((d.length / 1024).toFixed(0) + " KB", points);
