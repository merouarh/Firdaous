// Static build for GitHub Pages, written to out/. Usage: npm run build:pages
import { spawnSync } from "node:child_process";
import { cpSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "/Firdaous";
const env = {
  ...process.env,
  STATIC_EXPORT: "1",
  NEXT_PUBLIC_BASE_PATH: base,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || `https://merouarh.github.io${base}`,
};
rmSync("out", { recursive: true, force: true });
const { status } = spawnSync(process.execPath, ["node_modules/next/dist/bin/next", "build"], { stdio: "inherit", env });
if (status !== 0) process.exit(status ?? 1);

// On Windows, Next nests the prefetch files in folders; browsers ask for them with dots (a.b.__PAGE__.txt).
for (const dir of readdirSync("out", { recursive: true, withFileTypes: true }).filter((d) => d.isDirectory() && d.name.startsWith("__next."))) {
  const folder = join(dir.parentPath, dir.name);
  for (const file of readdirSync(folder, { recursive: true, withFileTypes: true }).filter((d) => d.isFile())) {
    const path = join(file.parentPath, file.name);
    renameSync(path, join(dir.parentPath, relative(dir.parentPath, path).split(sep).join(".")));
  }
  rmSync(folder, { recursive: true });
}

// The language proxy does not run on a static host, so French is copied from /fr to the root.
cpSync("out/fr/not-found/index.html", "out/404.html");
for (const locale of ["fr", "ar", "en"]) rmSync(`out/${locale}/not-found`, { recursive: true, force: true });
cpSync("out/fr", "out", { recursive: true });
rmSync("out/fr", { recursive: true });
// Keeps GitHub from dropping the _next folder.
writeFileSync("out/.nojekyll", "");
