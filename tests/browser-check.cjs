const { chromium } = require("playwright");
const assert = require("node:assert/strict"),
  path = require("node:path"),
  fs = require("node:fs");
const root = path.resolve(".");
const errors = [];
async function run() {
  const b = await chromium.launch({
    headless: true,
    args: ["--enable-unsafe-swiftshader"],
  });
  async function page(
    f = "index.html",
    width = 860,
    initial = {},
    tz = "Asia/Shanghai",
  ) {
    let p = await b.newPage({
      viewport: { width, height: 800 },
      timezoneId: tz,
      reducedMotion: "reduce",
    });
    p.setDefaultTimeout(15000);
    p.on("pageerror", (e) => errors.push(e.message));
    // Serve only repository files. Block external scripts and network calls.
    await p.route("**/*", (route) => {
      let url = new URL(route.request().url());
      let file = path.resolve(root, "." + decodeURIComponent(url.pathname));
      if (
        url.hostname !== "localhost" ||
        !file.startsWith(root + path.sep) ||
        !fs.existsSync(file) ||
        !fs.statSync(file).isFile()
      )
        return route.abort();
      return route.fulfill({ path: file });
    });
    await p.addInitScript((values) => {
      for (const [k, v] of Object.entries(values)) localStorage.setItem(k, v);
    }, initial);
    await p.goto("http://localhost/" + f);
    return p;
  }
  try {
    for (const width of [390, 860, 1280]) {
      let p = await page("docs/index.html", width);
      let state = await p.evaluate(() => {
        const a = [...document.querySelectorAll('.toc-panel a[href^="#"]')];
        return [
          a.length,
          a.every(
            (l) =>
              !!document.getElementById(decodeURIComponent(l.hash.slice(1))),
          ),
        ];
      });
      assert.deepEqual(state, [47, true]);
      await p.evaluate(() => {
        document.querySelector(".toc-panel").open = false;
        document.querySelector('a[href="#toc"]').click();
      });
      assert.equal(await p.locator(".toc-panel").evaluate((x) => x.open), true);
      await p.close();
    }
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
}
run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
