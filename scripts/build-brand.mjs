/** Cuts the supplied logo out of its background and derives the site icons. */
import sharp from "sharp";
const src = "src/assets/logo-original.jpg";
const mask = Buffer.from('<svg width="960" height="960"><circle cx="480.5" cy="480" r="412" fill="#fff"/></svg>');
const round = await sharp(src).ensureAlpha().composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
const logo = await sharp(round).extract({ left: 67, top: 67, width: 827, height: 827 }).png().toBuffer();
// The pictogram alone stays legible at favicon size.
const mark = await sharp(src).extract({ left: 166, top: 166, width: 628, height: 628 }).composite([{ input: Buffer.from('<svg width="628" height="628"><circle cx="314" cy="314" r="312" fill="#fff"/></svg>'), blend: "dest-in" }]).png().toBuffer();
await Promise.all([
  sharp(logo).resize(640).png({ palette: true, quality: 90 }).toFile("src/assets/logo.png"),
  sharp(mark).resize(96).png().toFile("src/app/icon.png"),
  sharp(mark).resize(180).flatten({ background: "#fff" }).png().toFile("src/app/apple-icon.png"),
  sharp(mark).resize(512).flatten({ background: "#fff" }).png().toFile("public/icon-512.png"),
]);
