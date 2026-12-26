// Run once: node scripts/download-art.mjs
// Saves the invitation artwork into /public so it no longer depends on Framer.
import { mkdir, readFile, writeFile } from "node:fs/promises";

const file = new URL("../src/templates/shared/art.ts", import.meta.url);
const out = new URL("../public/templates/art/", import.meta.url);
const source = await readFile(file, "utf8");
await mkdir(out, { recursive: true });

for (const [, name] of source.matchAll(/cdn\("([^"]+)"/g)) {
  const res = await fetch(`https://framerusercontent.com/images/${name}`);
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}. Nothing was switched over.`);
  await writeFile(new URL(name, out), Buffer.from(await res.arrayBuffer()));
  console.log("saved", name);
}
await writeFile(file, source.replace("const LOCAL = false", "const LOCAL = true"));
console.log("Done. The invitations now use the local copies.");
