#!/usr/bin/env node
// Checks the JavaScript editions of the two books: every listing can be read,
// and the projects do what the text says, in a real browser without a window.
//
//     node tools/check_books.mjs [builder|magicdeck]
//
// Needs Playwright with its headless Chromium; set PLAYWRIGHT to the package's
// folder if it isn't found.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url)), DOCS = path.join(HERE, "../../docs"), only = process.argv[2], PORT = only === "magicdeck" ? 8138 : 8137;

async function playwright() {
  const npx = path.join(os.homedir(), ".npm/_npx"), places = [process.env.PLAYWRIGHT, ...(fs.existsSync(npx) ? fs.readdirSync(npx).map((d) => path.join(npx, d, "node_modules/playwright")) : [])];
  const found = places.find((p) => p && fs.existsSync(path.join(p, "index.mjs")));
  return found ? import(pathToFileURL(path.join(found, "index.mjs"))) : import("playwright");
}

// {id: code} of the marked listings, and the unmarked ones
function listings(book) {
  const ids = {}, loose = [];
  for (const f of fs.readdirSync(path.join(DOCS, book)).filter((n) => /^\d.*\.md$/.test(n)).sort()) {
    for (const [, info, code] of fs.readFileSync(path.join(DOCS, book, f), "utf8").matchAll(/^```(\{[^}]*\}|\w*)\n(.*?)^```/gms)) {
      const id = /#([\w-]+)/.exec(info)?.[1];
      if (id) {
        if (id in ids) bad(`${book}: two listings are called #${id}`);
        ids[id] = code;
      } else if (/javascript/.test(info)) loose.push(code);
    }
  }
  return { ids, loose };
}

let failed = 0, passed = 0;
const bad = (msg) => (failed++, console.log("FAIL:", msg));
const eq = (got, want, what) => (JSON.stringify(got) === JSON.stringify(want) ? passed++ : bad(`${what}: ${JSON.stringify(got)}, not ${JSON.stringify(want)}`));
const like = (got, re, what) => (re.test(String(got)) ? passed++ : bad(`${what}: ${JSON.stringify(got)} doesn't match ${re}`));

const server = spawn("python3", [path.join(HERE, "../serve.py"), String(PORT)], { stdio: "ignore" });
const { chromium } = await playwright();
const browser = await chromium.launch();
try {
  const context = await browser.newContext({ viewport: { width: 1300, height: 900 }, serviceWorkers: "block" }), page = await context.newPage();
  page.on("pageerror", (e) => bad("page error: " + e.message));
  for (let i = 0; ; i++) {
    try {
      await page.goto(`http://localhost:${PORT}/`);
      break;
    } catch (e) {
      if (i > 40) throw e;
      await new Promise((r) => setTimeout(r, 100));
    }
  }
  await page.waitForFunction(() => document.querySelector(".window, .desk-icon, canvas"));
  const tools = { page, eq, like, sleep: (ms) => page.waitForTimeout(ms) };
  for (const [name, book] of [["builder", "builder_js_book"], ["magicdeck", "magicdeck_js_book"]]) {
    if (only && only !== name) continue;
    const L = listings(book);
    const wrong = await page.evaluate(async ({ ids, loose }) => {
      const { checkSyntax } = await import("/js/script.js");
      return [...Object.entries(ids), ...loose.map((c, i) => [`unmarked ${i + 1}`, c])].map(([k, c]) => [k, checkSyntax(c)]).filter(([, w]) => w).map(([k, w]) => `${k}, line ${w.line}: ${w.message}`);
    }, L);
    wrong.forEach((w) => bad(`${name}: #${w}`));
    await (await import(`./check_books_${name}.mjs`)).default({ ...tools, L: L.ids });
  }
} finally {
  await browser.close();
  server.kill();
}
console.log(`${passed} checks passed, ${failed} failed.`);
process.exit(failed ? 1 : 0);
