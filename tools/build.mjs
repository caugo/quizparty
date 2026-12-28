// Turns src/ into the files GitHub Pages serves from the repository root: node tools/build.mjs
// index.html contains the whole game, so the menu needs a single download. Questions and landscape follow in the background.
import { createHash } from "node:crypto";
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { minify as minifyCss } from "csso";
import { optimize } from "svgo";
import { minify } from "terser";
import { buildScenery } from "./scenery.mjs";

const root = new URL("../", import.meta.url), read = f => readFileSync(new URL("src/" + f, root), "utf8");
const hash = s => createHash("sha256").update(s).digest("hex").slice(0, 8);
const write = (f, s) => { writeFileSync(new URL(f, root), s); console.log(f.padEnd(14), (s.length / 1024).toFixed(1), "KB,", (gzipSync(s).length / 1024).toFixed(1), "KB compressed"); };

const rules = new Function(read("cards.js") + "; return { GOAL, GATE, SHOPS, BLUE_COINS, RED_COINS, fieldKind };")();
const { land, motion, ...layout } = buildScenery(rules);

const shrinkSvg = inner => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1500 -1500 4300 3700">${inner}</svg>`;
  const plugins = [{ name: "preset-default", params: { overrides: { cleanupIds: false, mergePaths: false, removeHiddenElems: false } } }];
  return optimize(svg, { multipass: true, floatPrecision: 2, plugins }).data.replace(/^<svg[^>]*>|<\/svg>$/g, "");
};
const scenery = `const SCENERY=${JSON.stringify({ land: shrinkSvg(land), motion })};`;
const questions = read("questions.js");

const parts = ["cards", "figures", "board", "relay", "network", "game"].map(f => read(f + ".js")).join("\n");
const { code } = await minify(`(()=>{const LAYOUT=${JSON.stringify(layout)};${parts}})()`, { ecma: 2020, compress: { passes: 2 }, mangle: true });

const fill = { style: minifyCss(read("style.css")).css, questions: hash(questions), scenery: hash(scenery), app: code.replaceAll("</script", "<\\/script") };
write("questions.js", questions);
write("scenery.js", scenery);
write("index.html", read("index.html").replace(/\{\{(\w+)\}\}/g, (_, k) => fill[k]));
