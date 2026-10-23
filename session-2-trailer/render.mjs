// Renders index.html frame-by-frame with Playwright and encodes an MP4 via ffmpeg.
//
//   node render.mjs                      -> out/session2-trailer-30s.mp4 (silent)
//   node render.mjs --bgm path/to/bgm.m4a [--bgm-start 12]
//                                        -> also out/session2-trailer-30s-music.mp4
//   node render.mjs --session "SESSION 2 · THU 29 OCT"   (end-card label)
//   node render.mjs --stills             -> out/stills/*.png at key moments only
//   node render.mjs --mux-only --bgm bgm.mp3 [--bgm-gain -2]
//                                        -> reuse the existing silent MP4, only add music
import { createRequire } from "node:module";
import { spawn, execFileSync } from "node:child_process";
import { mkdirSync, existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require("playwright"));
} catch {
  ({ chromium } = require(path.join(execFileSync("npm", ["root", "-g"]).toString().trim(), "playwright")));
}

const args = process.argv.slice(2);
const opt = (name, def) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : def;
};
const FPS = 30;
const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(here, "out");
mkdirSync(outDir, { recursive: true });

const url = new URL(pathToFileURL(path.join(here, "index.html")));
url.searchParams.set("static", "1");
if (opt("--session")) url.searchParams.set("session", opt("--session"));

const browser = await chromium.launch(
  existsSync("/opt/pw-browsers/chromium") ? { executablePath: "/opt/pw-browsers/chromium" } : {}
);
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
await page.goto(url.href);
await page.evaluate(() => document.fonts.ready);
const duration = await page.evaluate(() => window.DURATION);

async function frameAt(t) {
  await page.evaluate((t) => window.render(t), t);
  return page.screenshot({ type: "png" });
}

if (args.includes("--stills")) {
  const dir = path.join(outDir, "stills");
  mkdirSync(dir, { recursive: true });
  const times = opt("--at") ? opt("--at").split(",").map(Number) : [4.8, 9.8, 14.4, 18.9, 22.9, 26.9, 31.0, 35.5, 39.5, 44.5, 15.0, 2.0];
  for (const t of times) {
    await page.evaluate((t) => window.render(t), t);
    await page.screenshot({ path: path.join(dir, `t${t.toFixed(1).padStart(4, "0")}.png`) });
  }
  await browser.close();
  process.exit(0);
}

const silent = path.join(outDir, "session2-trailer-30s.mp4");
if (!args.includes("--mux-only")) {
const ff = spawn("ffmpeg", [
  "-y", "-v", "error", "-f", "image2pipe", "-framerate", String(FPS), "-i", "-",
  "-c:v", "libx264", "-preset", "slow", "-crf", "18", "-pix_fmt", "yuv420p", "-movflags", "+faststart", silent,
], { stdio: ["pipe", "inherit", "inherit"] });

const total = Math.round(duration * FPS);
for (let f = 0; f < total; f++) {
  const buf = await frameAt(f / FPS);
  if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
  if (f % 60 === 0) process.stdout.write(`frame ${f}/${total}\n`);
}
ff.stdin.end();
await new Promise((r) => ff.on("close", r));
console.log("wrote", silent);
}
await browser.close();

const bgm = opt("--bgm");
if (bgm) {
  const start = opt("--bgm-start", "0");
  const gain = opt("--bgm-gain", "0");
  const withMusic = path.join(outDir, "session2-trailer-30s-music.mp4");
  execFileSync("ffmpeg", [
    "-y", "-v", "error", "-i", silent, "-ss", start, "-i", bgm,
    "-filter_complex", `[1:a]atrim=0:${duration},asetpts=N/SR/TB,volume=${gain}dB,afade=t=in:d=0.6,afade=t=out:st=${duration - 2}:d=2,aresample=48000[a]`,
    "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", withMusic,
  ]);
  console.log("wrote", withMusic);
}
