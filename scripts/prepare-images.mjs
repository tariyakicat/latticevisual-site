import { readFile, readdir, stat, rename } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = fileURLToPath(new URL("../", import.meta.url));
const images = join(root, "public", "images");
const large = /C1-life-table|C3-life-ingredients|C1_cafe_facade|04-product-01-washi|11-lifestyle-fog|11-lifestyle-vessel|B4_ooh_transit_format|07-packaging-set|C4-life-kv|11-lifestyle-studio|15-brand-collection|11-lifestyle-01|13-card|C4_key_visual_dark_garden|B2-pkg-collection/;

// Generate the same derivatives as the approved offline edition from the
// original artwork. Keep logos and the hand-picked cover files untouched.
export async function prepareImages() {
  const requested = new Set();
  const src = join(root, "src");
  for (const file of await readdir(src)) {
    if (!/\.jsx?$/.test(file)) continue;
    const code = await readFile(join(src, file), "utf8");
    for (const [,name] of code.matchAll(/\/images\/((?!cover\/)[\w-]+\/[\w.-]+\.webp)/g)) requested.add(name);
  }
  const folders = new Map();
  const scriptTime = (await stat(fileURLToPath(import.meta.url))).mtimeMs;
  sharp.concurrency(2);
  for (const name of requested) {
    const [folder, destination] = name.split("/");
    if (!folders.has(folder)) folders.set(folder, await readdir(join(images, folder)));
    const files = folders.get(folder);
    const base = destination.slice(0, -5);
    const original = [".jpg", ".png", ".jpeg"].map(ext => base+ext).find(f => files.includes(f));
    if (!original) throw new Error("Missing original artwork for " + name);
    const source = join(images, folder, original);
    const output = join(images, name);
    const current = await stat(output).catch(() => null);
    if (current?.size && current.mtimeMs >= Math.max(scriptTime,(await stat(source)).mtimeMs)) continue;
    const hero = large.test(name);
    const options = { width: hero ? 1780 : 1240, height: hero ? 1810 : 1390, fit: "inside", withoutEnlargement: true };
    await sharp(source).rotate().resize(options)
      .webp({quality:hero ? 86 : 79, effort:4, smartSubsample:true}).toFile(output + ".tmp");
    await rename(output + ".tmp", output);
  }
  console.log("Portfolio images ready:", requested.size);
}
