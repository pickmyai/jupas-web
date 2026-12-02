import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  copyFileSync,
  existsSync,
  readdirSync,
} from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve, join, dirname } from "node:path";
import { createHash } from "node:crypto";
import { termFiles, readEpisodes } from "../campus-game/engine.mjs";

const base = dirname(dirname(fileURLToPath(import.meta.url)));
const src = join(base, "campus-game"),
  dest = join(base, "public/campus-life");
const version = 2;
const read = (name) => readFileSync(join(src, name), "utf8");
const stories = readEpisodes(
  termFiles.map((name) => read(name + ".txt")),
  read("decisions.txt"),
);
const sideStories = read("side-stories.txt").trim().split(/\r?\n/);
if (sideStories.length !== 24) throw Error("Missing alternative story");
const art = Object.fromEntries(
  readdirSync(join(src, "art"))
    .filter((f) => f.endsWith(".webp"))
    .sort()
    .map((f) => [
      f.slice(0, -5),
      "data:image/webp;base64," +
        readFileSync(join(src, "art", f)).toString("base64"),
    ]),
);
const literal = (v) => JSON.stringify(v).replaceAll("<", "\\u003c");
const watch = read("watch-shop.mjs").replace(/^export /gm, "");
const engine = read("engine.mjs")
  .replace(/^import [^\n]+ from "\.\/watch-shop\.mjs";\n/m, "")
  .replace(/^export /gm, "");
const js =
  "const EDITION=" +
  version +
  ",STORIES=" +
  literal(stories) +
  ",SIDE_STORIES=" +
  literal(sideStories) +
  ",ART=" +
  literal(art) +
  ",HANS=" +
  read("hans.json") +
  ";\n" +
  watch +
  "\n" +
  engine +
  "\n" +
  read("watch-view.js") +
  "\n" +
  read("view.js");
const pack =
  '<!doctype html><html lang="zh-HK"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; img-src data:; style-src \'unsafe-inline\'; script-src \'unsafe-inline\'; base-uri \'none\'; form-action \'none\'"><title>大學人生 · Campus Life</title><style>' +
  read("game.css") +
  "\n" +
  read("watch.css") +
  '</style></head><body><main></main><div id="message" role="status"></div><script>' +
  js +
  "</script></body></html>";
const sha256 = createHash("sha256").update(pack).digest("hex");
const manifest = JSON.stringify({ schema: 1, version, sha256 }) + "\n";
mkdirSync(dest, { recursive: true });
const old = join(dest, "v" + version + ".json");
// Once an edition ships, keep its immutable bytes for existing saves.
if (
  existsSync(old) &&
  readFileSync(old, "utf8") !== manifest &&
  !process.argv.includes("--draft")
)
  throw Error(
    "Changed published edition: bump version or use --draft for an unreleased build.",
  );
writeFileSync(join(dest, "v" + version + ".pack"), pack);
writeFileSync(old, manifest);
writeFileSync(join(dest, "manifest.json"), manifest);
copyFileSync(join(src, "shell.html"), join(dest, "index.html"));
copyFileSync(join(src, "sw.js"), join(dest, "sw.js"));
const index = process.argv.indexOf("--app");
if (index >= 0) {
  const bundled = resolve(process.argv[index + 1]);
  mkdirSync(bundled, { recursive: true });
  for (const f of [
    "index.html",
    "manifest.json",
    "v" + version + ".json",
    "v" + version + ".pack",
  ])
    copyFileSync(join(dest, f), join(bundled, f));
}
console.log(
  "Campus Life v" +
    version +
    ": " +
    stories.flat().length +
    " episodes, " +
    Buffer.byteLength(pack) +
    " bytes, " +
    sha256,
);
