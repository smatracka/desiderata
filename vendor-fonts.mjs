/* Jednorazowy skrypt: wendoruje fonty Google (tylko latin + latin-ext) do app/fonts/.
   Uruchom: node vendor-fonts.mjs   (wymaga sieci do fonts.googleapis.com / gstatic).
   Po uruchomieniu app/fonts/ zawiera woff2 + fonts.css z lokalnymi ścieżkami. */
import { mkdir, writeFile, readFile } from "node:fs/promises";

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";
const GF_URL =
  "https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400;1,6..72,500&family=Source+Sans+3:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Spectral:ital,wght@0,400;0,500;0,600;1,400&display=swap";
const KEEP = new Set(["latin", "latin-ext"]);
const OUT = new URL("./app/fonts/", import.meta.url);

const css = await (await fetch(GF_URL, { headers: { "User-Agent": UA } })).text();

// Tnij na bloki: każdy @font-face poprzedza komentarz /* subset */.
const parts = css.split(/\/\*\s*([a-z-]+)\s*\*\//).slice(1); // [subset, block, subset, block, ...]
await mkdir(OUT, { recursive: true });

let outCss = "/* Fonty wendorowane lokalnie (latin + latin-ext). NIE edytować ręcznie — patrz vendor-fonts.mjs. */\n";
let count = 0;

for (let i = 0; i < parts.length; i += 2) {
  const subset = parts[i];
  let block = parts[i + 1];
  if (!KEEP.has(subset) || !/@font-face/.test(block)) continue;

  const fam = (block.match(/font-family:\s*'([^']+)'/) || [])[1].replace(/\s+/g, "");
  const style = (block.match(/font-style:\s*(\w+)/) || [])[1];
  const weight = (block.match(/font-weight:\s*([0-9 ]+)/) || [])[1].trim().replace(/\s+/g, "-");
  const url = (block.match(/url\((https:[^)]+\.woff2)\)/) || [])[1];
  const file = `${fam}-${style}-${weight}-${subset}.woff2`;

  const buf = Buffer.from(await (await fetch(url, { headers: { "User-Agent": UA } })).arrayBuffer());
  await writeFile(new URL(file, OUT), buf);
  count++;

  block = block.replace(url, file); // względna ścieżka (obok fonts.css)
  outCss += `/* ${subset} */\n${block.trim()}\n\n`;
}

await writeFile(new URL("fonts.css", OUT), outCss);
console.log(`OK: ${count} plików woff2 + fonts.css w app/fonts/`);
