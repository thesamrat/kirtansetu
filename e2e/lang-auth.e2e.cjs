// Header language toggle persists across reloads and the auth page follows it.
const { chromium } = require("playwright");
const BASE = process.env.KS_BASE || "http://127.0.0.1:8080/";
let fail = 0;
const ok = (c, m) => { console.log(`${c ? "PASS" : "FAIL"}  ${m}`); if (!c) fail++; };
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ locale: "en-US" });
  const p = await ctx.newPage();
  await p.route(/supabase\.co|arcgisonline|fonts\.g/, (r) => r.fulfill({ status: 404, contentType: "application/json", body: "{}" }));
  await p.goto(BASE);
  const hiBtn = p.getByRole("button", { name: "हिंदी", exact: true });
  ok((await p.getByRole("button", { name: "EN", exact: true }).getAttribute("aria-pressed")) === "true", "English by default for an en-US browser");
  await hiBtn.click();
  ok((await hiBtn.getAttribute("aria-pressed")) === "true", "Hindi selected from the header");
  ok((await p.evaluate(() => document.documentElement.lang)) === "hi", "html lang follows the toggle");
  await p.reload();
  ok((await p.getByRole("button", { name: "हिंदी", exact: true }).getAttribute("aria-pressed")) === "true", "Hindi persists after reload");
  await p.goto(BASE + "auth?next=%2F%2Fevil.example.com");
  ok(await p.getByRole("heading", { name: "साइन इन" }).count() > 0, "auth page opens in the chosen language");
  await p.screenshot({ path: process.env.KS_SHOT || "/tmp/ks_auth.png" });
  await b.close();
  process.exit(fail ? 1 : 0);
})();
