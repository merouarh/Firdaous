/**
 * One-off preparation of the stock photos (already applied, not idempotent).
 * 1. Removes another clinic's embroidered logo from the scrubs.
 * 2. Adds plain wall above the hero subject, for the tall mobile crop.
 */
import { readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";
const dir = "src/assets/images/";
const areas = { hero: [950, 385, 1085, 480], about: [520, 525, 680, 605], kinesitherapie: [570, 325, 680, 385], osteopathie: [735, 1005, 940, 1110], sport: [540, 690, 730, 780], "massage-curatif": [580, 930, 750, 1050], "art-dos": [625, 515, 765, 625] };

await Promise.all(Object.entries(areas).map(async ([name, [x0, y0, x1, y1]]) => {
  const file = `${dir}${name}.jpg`;
  const { data, info } = await sharp(readFileSync(file)).raw().toBuffer({ resolveWithObject: true });
  const W = info.width, C = info.channels, w = x1 - x0, h = y1 - y0;
  for (let c = 0; c < C; c++) {
    const g = new Float32Array(w * h), at = (x, y) => data[((y + y0) * W + x + x0) * C + c];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const e = x === 0 || y === 0 || x === w - 1 || y === h - 1, u = x / (w - 1), v = y / (h - 1);
      g[y * w + x] = e ? at(x, y) : ((1 - u) * at(0, y) + u * at(w - 1, y) + (1 - v) * at(x, 0) + v * at(x, h - 1)) / 2;
    }
    // Relax towards a smooth membrane stretched between the untouched borders.
    for (let n = 0; n < 1500; n++) for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; g[i] = (g[i - 1] + g[i + 1] + g[i - w] + g[i + w]) / 4; }
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) data[((y + y0) * W + x + x0) * C + c] = Math.max(0, Math.min(255, g[y * w + x] + Math.sin(x * 12.9898 + y * 78.233) * 1.6));
  }
  let img = sharp(data, { raw: info });
  if (name === "hero") {
    const top = await img.clone().extract({ left: 0, top: 0, width: W, height: 24 }).resize(W, 260, { fit: "fill" }).blur(12).png().toBuffer();
    const body = await img.png().toBuffer();
    img = sharp(await sharp(body).extend({ top: 250, background: "#ddd" }).composite([{ input: top, left: 0, top: 0 }]).png().toBuffer());
  }
  writeFileSync(file, await img.jpeg({ quality: 86, mozjpeg: true }).toBuffer());
}));
