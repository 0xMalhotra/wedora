/* Draws the pieces and saves them for the site.
   node scripts/madhuban/render.mjs [names]   (needs playwright-core and Chrome) */
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { pieces } from "./art.mjs";
import { filters } from "./kit.mjs";
const { chromium } = createRequire(process.env.PW ?? import.meta.url)("playwright-core");
const out = new URL("../../public/templates/radha-krishna/", import.meta.url).pathname;
mkdirSync(out, { recursive: true });
const only = process.argv.slice(2);
const b = await chromium.launch({ executablePath: process.env.CHROME ?? "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const small = { matki: 2, mandap: 2, boat: 2.4, cow: 2, peacock: 2, hills: 2, cloud: 1.6, moon: 1.8 };
for (const [name, draw] of Object.entries(pieces)) {
  if (only.length && !only.includes(name)) continue;
  const [w, h, defs, ...body] = draw();
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: small[name] ?? 2.4 });
  // {side} is drawn once, then flipped as pixels: a flipped filter would lose its light
  const layers = [[]];
  for (const part of body) { if (part?.side) layers.push(part, []); else layers.at(-1).push(part); }
  const files = [];
  for (const [i, layer] of layers.entries()) {
    const file = `/tmp/${name}-${i}.png`;
    await p.setContent(`<style>*{margin:0}svg{display:block}</style><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs>${filters}${defs}</defs>${[layer.side ?? layer].flat(9).join("")}</svg>`);
    await p.screenshot({ path: file, omitBackground: true });
    files.push(file + (layer.side ? "|flip" : ""));
  }
  execFileSync("python3", ["-I", "-c", `
import sys
from PIL import Image, ImageOps
im = None
for a in sys.argv[2:]:
    path, _, flip = a.partition("|")
    l = Image.open(path).convert("RGBA")
    if flip: l = Image.alpha_composite(l, ImageOps.mirror(l))
    im = l if im is None else Image.alpha_composite(im, l)
im.save("/tmp/${name}.png"); im.save(sys.argv[1], quality=84, method=6)`, `${out}${name}.webp`, ...files]);
  await p.close();
}
await b.close();
