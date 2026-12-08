// UI test for the KirtanSetu Supabase wiring. All *.supabase.co traffic is answered by an
// in-memory mock that mimics PostgREST + the migration's triggers; nothing reaches production.
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const SP = __dirname;
const BASE = process.env.KS_BASE || "http://127.0.0.1:8080/";
// Must match the host in VITE_SUPABASE_URL the dev server was started with (see e2e/README).
const ref = process.env.KS_REF || "testproj";
const STORAGE_KEY = `sb-${ref}-auth-token`;
const SEED = JSON.parse(fs.readFileSync(path.join(SP, "seed_rows.json"), "utf8"));

const USER = "11111111-1111-1111-1111-111111111111";
const ADMIN = "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa";
const OTHER = "22222222-2222-2222-2222-222222222222";

const uuid = () => "xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx".replace(/x/g, () => ((Math.random() * 16) | 0).toString(16));
const now = () => new Date().toISOString();

function makeDb() {
  return { temples: SEED.map((r) => ({ ...r })), events: [], guru: [], rsvps: [], reports: [], ledger: [], writes: [] };
}

function eqFilters(url) {
  const out = {};
  for (const [k, v] of url.searchParams) if (v.startsWith("eq.")) out[k] = v.slice(3);
  return out;
}
const matches = (row, f) => Object.entries(f).every(([k, v]) => String(row[k]) === v);

function applyReport(db, r) {
  const col = r.event_id ? "event_id" : "guru_visit_id";
  const table = r.event_id ? db.events : db.guru;
  const n = db.reports.filter((x) => x[col] === r[col]).length;
  if (n >= 2) {
    const row = table.find((x) => x.id === r[col]);
    if (row && !row.removed_at) Object.assign(row, { removed_at: now(), removed_reason: r.reason, removed_note: r.note || null });
  }
}

async function installMock(page, db, { userId = null, offline = false } = {}) {
  await page.route(/supabase\.co\//, async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    const p = url.pathname;
    const method = req.method();
    const body = req.postData() ? JSON.parse(req.postData()) : null;
    const json = (status, data, headers = {}) => route.fulfill({ status, contentType: "application/json", headers: { "access-control-allow-origin": "*", ...headers }, body: data === undefined ? "" : JSON.stringify(data) });
    const wantsObject = (req.headers()["accept"] || "").includes("vnd.pgrst.object");

    if (method === "OPTIONS") return route.fulfill({ status: 200, headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "*", "access-control-allow-methods": "*" } });
    if (p === "/auth/v1/user") return userId ? json(200, { id: userId, aud: "authenticated", role: "authenticated", email: "t@example.com" }) : json(401, { message: "no session" });
    if (p.startsWith("/auth/")) return json(200, {});
    if (offline && p.includes("kirtansetu")) return json(404, { code: "PGRST205", message: "Could not find the table" });

    const table = p.replace("/rest/v1/", "");
    if (table === "user_roles") {
      const isAdmin = userId === ADMIN;
      return wantsObject ? (isAdmin ? json(200, { role: "admin" }) : json(406, { code: "PGRST116" })) : json(200, isAdmin ? [{ role: "admin" }] : []);
    }
    if (table === "rpc/kirtansetu_rsvp_counts") {
      const m = new Map();
      for (const r of db.rsvps) {
        const k = `${r.event_id}|${r.guru_visit_id}`;
        m.set(k, (m.get(k) || 0) + 1);
      }
      return json(200, [...m].map(([k, n]) => ({ event_id: k.split("|")[0] === "undefined" || k.split("|")[0] === "null" ? null : k.split("|")[0], guru_visit_id: ["undefined", "null"].includes(k.split("|")[1]) ? null : k.split("|")[1], n })));
    }
    if (table === "rpc/kirtansetu_restore") {
      if (!userId) return json(401, { code: "42501", message: "Sign in" });
      const rows = body._kind === "event" ? db.events : db.guru;
      const row = rows.find((x) => x.id === body._id);
      if (row) Object.assign(row, { removed_at: null, removed_reason: null, removed_note: null });
      db.reports = db.reports.filter((r) => r.event_id !== body._id && r.guru_visit_id !== body._id);
      db.writes.push({ restore: body });
      return json(204);
    }

    const map = { kirtansetu_temples: "temples", kirtansetu_events: "events", kirtansetu_guru_visits: "guru", kirtansetu_rsvps: "rsvps", kirtansetu_reports: "reports", kirtansetu_seva_ledger: "ledger" };
    const key = map[table];
    if (!key) return json(404, { message: `unmocked ${p}` });
    const f = eqFilters(url);

    if (method === "GET") {
      let rows = db[key];
      if (key === "rsvps") rows = rows.filter((r) => r.user_id === userId);
      rows = rows.filter((r) => matches(r, f));
      return json(200, rows);
    }
    if (!userId) return json(401, { code: "42501", message: "permission denied" });
    if (method === "POST") {
      const items = Array.isArray(body) ? body : [body];
      for (const it of items) {
        if (key === "ledger") return json(403, { code: "42501", message: "permission denied" });
        if (key === "rsvps" || key === "reports") {
          const col = it.event_id ? "event_id" : "guru_visit_id";
          if (db[key].some((x) => x[col] === it[col] && x.user_id === userId)) return json(409, { code: "23505", message: "duplicate" });
        }
        const row = { id: key === "temples" ? uuid() : uuid(), created_at: now(), created_by: userId, user_id: userId, removed_at: null, removed_reason: null, removed_note: null, equip_raised: 0, updated_at: now(), note: "", ...it };
        db[key].unshift(row);
        db.writes.push({ insert: key, body: it });
        if (key === "reports") applyReport(db, row);
        if (wantsObject) return json(201, { id: row.id });
      }
      return json(201, undefined);
    }
    if (method === "PATCH") {
      const rows = db[key].filter((r) => matches(r, f));
      for (const r of rows) Object.assign(r, body, { updated_at: now(), updated_by: userId });
      db.writes.push({ update: key, filter: f, body });
      return json(204);
    }
    if (method === "DELETE") {
      const allowed = key === "rsvps" ? (r) => r.user_id === userId : () => userId === ADMIN;
      const hit = db[key].filter((r) => matches(r, f) && allowed(r));
      db[key] = db[key].filter((r) => !hit.includes(r));
      if (key === "temples") db.events = db.events.filter((e) => !hit.some((h) => h.id === e.temple_id));
      db.writes.push({ delete: key, filter: f, n: hit.length });
      return json(204, undefined, { "content-range": `*/${hit.length}` });
    }
    return json(405, {});
  });
}

async function newPage(browser, db, opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => { errors.push(String(e)); console.log("PAGEERROR", e.stack.split("\n").slice(0, 9).join("\n")); });
  page.on("console", (m) => m.type() === "error" && !/KirtanSetu write failed|Failed to load resource/.test(m.text()) && errors.push(m.text()));
  await installMock(page, db, opts);
  await page.route(/arcgisonline|fonts\.g/, (r) => r.abort());
  await page.addInitScript(
    ([k, uid]) => {
      localStorage.setItem("i18nextLng", "en");
      if (uid) {
        const exp = Math.floor(Date.now() / 1000) + 3600;
        localStorage.setItem(k, JSON.stringify({ access_token: "test", refresh_token: "test", token_type: "bearer", expires_in: 3600, expires_at: exp, user: { id: uid, aud: "authenticated", role: "authenticated", email: "t@example.com", app_metadata: {}, user_metadata: {} } }));
      }
    },
    [STORAGE_KEY, opts.userId || null],
  );
  await page.goto(BASE);
  await page.waitForSelector("article", { timeout: 15000 }).catch(() => {});
  return { page, ctx, errors };
}

const tab = (page, name) => page.locator("nav").getByRole("button", { name }).first().click();
const cards = (page) => page.locator("article").count();
const toastText = async (page) => (await page.locator("[data-sonner-toast]").allInnerTexts()).join(" | ");
const ok = (cond, msg) => {
  console.log(`${cond ? "PASS" : "FAIL"}  ${msg}`);
  if (!cond) process.exitCode = 1;
};

(async () => {
  const browser = await chromium.launch();

  // ── 1. Anonymous visitor ──
  {
    const db = makeDb();
    const { page, ctx, errors } = await newPage(browser, db);
    ok((await cards(page)) === 21, `anon sees 21 seeded temples (got ${await cards(page)})`);
    await page.locator("article").first().getByRole("button").first().click();
    await page.getByRole("dialog").waitFor();
    ok((await page.getByRole("dialog").getByRole("button", { name: /^Delete$/ }).count()) === 0, "anon: no delete button on temple");
    await page.getByRole("dialog").getByRole("button", { name: /Edit/ }).first().click();
    await page.waitForTimeout(300);
    ok(/sign in/i.test(await toastText(page)), `anon edit → sign-in toast ("${await toastText(page)}")`);
    ok((await page.getByRole("dialog").locator("form").count()) === 0, "anon: edit form did not open");
    // Demo donation stays local
    await page.getByRole("dialog").getByRole("button", { name: /UPI Seva/ }).click();
    await page.waitForTimeout(300);
    ok(db.writes.length === 0 && db.ledger.length === 0, "demo seva wrote nothing to the database");
    await page.keyboard.press("Escape");
    await tab(page, /Open Ledger/);
    await page.waitForTimeout(300);
    const ledgerText = await page.locator("main").innerText();
    ok(/Demo · this device/.test(ledgerText), "ledger lists the demo row with a Demo tag");
    const stored = await page.evaluate(() => localStorage.getItem("kirtansetu_demo_seva_v1"));
    ok(!!stored && JSON.parse(stored).length === 1, "demo seva kept in this browser's storage");
    await tab(page, /Special Events/);
    await page.waitForTimeout(200);
    ok(/Anyone can browse/.test(await page.locator("main").innerText()), "events tab shows sign-in notice");
    await tab(page, /Add Temple/);
    ok((await page.getByRole("button", { name: /^Sign in$/ }).count()) >= 1, "register tab shows sign-in button");
    await page.getByRole("button", { name: /^Sign in$/ }).first().click();
    await page.waitForURL(/\/auth\?next=%2F/);
    console.log("STEP"); ok(true, "sign-in button goes to /auth?next=/");
    ok(errors.length === 0, `anon: no console errors ${errors.join(" ; ")}`);
    await ctx.close();
  }

  // ── 2. Signed-in devotee ──
  const db = makeDb();
  {
    const { page, ctx, errors } = await newPage(browser, db, { userId: USER });
    ok((await cards(page)) === 21, "user sees 21 temples");

    // Register a temple
    await tab(page, /Add Temple/);
    const reg = page.locator("main form");
    await reg.locator("input").nth(0).fill("Test Mandir");
    await reg.locator("input").nth(1).fill("Shiva");
    await reg.locator("select").first().selectOption("2");
    await reg.locator("input[required]").filter({ hasNot: page.locator("[type=number]") }).last().fill("6 AM – 9 PM").catch(() => {});
    const timings = reg.getByPlaceholder(/AM/).first();
    if (await timings.count()) await timings.fill("6 AM – 9 PM");
    await reg.locator("textarea").fill("A test temple.");
    await reg.locator('button[type="submit"]').click();
    await page.waitForTimeout(800);
    const ins = db.writes.find((w) => w.insert === "temples");
    ok(!!ins && ins.body.name_en === "Test Mandir" && ins.body.spiritual_city === "ujjain" && !("equip_raised" in ins.body) && !("created_by" in ins.body), `register → insert with granted columns only (${ins && ins.body.spiritual_city})`);
    ok((await cards(page)) === 22, `new temple listed (cards=${await cards(page)})`);

    // Edit a temple
    await page.locator("article").first().getByRole("button").first().click();
    const dlg = page.getByRole("dialog");
    await dlg.waitFor();
    await dlg.getByRole("button", { name: /Edit/ }).first().click();
    const form = dlg.locator("form");
    await form.locator("input").first().fill("Test Mandir Renamed");
    await form.getByRole("button", { name: /Save/ }).click();
    await page.waitForTimeout(600);
    const upd = db.writes.find((w) => w.update === "temples");
    ok(!!upd && upd.body.name_en === "Test Mandir Renamed" && !("name_hi" in upd.body) && typeof upd.body.updated_by_label === "string", "edit → PATCH of English fields + updater label");
    ok((await dlg.locator("form").count()) === 0, "edit form closed after save");
    ok((await dlg.getByRole("button", { name: /^Delete$/ }).count()) === 0, "non-admin: no delete button");
    await page.keyboard.press("Escape");

    // Add an event, RSVP, report
    await tab(page, /Special Events/);
    await page.getByRole("button", { name: /Post New Event/ }).click();
    const ef = page.locator("main form");
    await ef.locator("input").nth(0).fill("Sundarkand Path");
    await ef.locator("input").nth(1).fill("Sat, Dec 12, 2026 • 7 PM");
    await ef.locator('button[type="submit"]').click();
    await page.waitForTimeout(800);
    ok(db.events.length === 1 && db.events[0].title_en === "Sundarkand Path", "event inserted");
    ok((await page.locator("main form").count()) === 0, "event form closed after save");
    const evCard = page.locator("article").filter({ hasText: "Sundarkand Path" });
    await evCard.getByRole("button", { name: /RSVP|Going/ }).click();
    await page.waitForTimeout(700);
    ok(db.rsvps.length === 1 && /\(1\)/.test(await evCard.innerText()), "RSVP stored and count shows 1");
    ok((await evCard.locator("button[aria-label]").count()) === 0, "non-admin: no event delete button");
    // Another devotee already reported it; this report hides it.
    db.reports.push({ id: uuid(), event_id: db.events[0].id, guru_visit_id: null, user_id: OTHER, reason: "ended", note: "over", created_at: now() });
    await page.reload();
    await page.waitForSelector("article", { timeout: 15000 });
    await tab(page, /Special Events/);
    const ev2 = page.locator("article").filter({ hasText: "Sundarkand Path" });
    ok(/1\/2/.test(await ev2.innerText()), "card shows 1/2 reports from the other user");
    await ev2.getByRole("button", { name: /Report|1\/2/ }).click();
    const rd = page.getByRole("dialog");
    await rd.waitFor();
    ok(/over/.test(await rd.innerText()), "report dialog shows the previous report note");
    await rd.locator('button[type="submit"]').click();
    await page.waitForTimeout(800);
    ok(!!db.events[0].removed_at, "second report hid the event (trigger mirror)");
    ok((await page.locator("article").filter({ hasText: "Sundarkand Path" }).count()) === 0, "event left the active list");
    await page.getByRole("button", { name: /Restore/ }).first().click();
    await page.waitForTimeout(800);
    ok(!db.events[0].removed_at && (await page.locator("article").filter({ hasText: "Sundarkand Path" }).count()) === 1, "restore brought the event back");

    // Dharmaguru visit
    await tab(page, /Dharmaguru Visits/);
    await page.getByRole("button", { name: /Add Pravas Notice/ }).click();
    const gf = page.locator("main form");
    const gi = gf.locator("input[required]");
    await gi.nth(0).fill("Swami Test");
    await gi.nth(1).fill("Test Peeth");
    await gi.nth(2).fill("Kashi Ghat");
    await gi.nth(3).fill("Dec 20, 2026");
    await gf.locator('button[type="submit"]').click();
    await page.waitForTimeout(800);
    ok(db.guru.length === 1 && db.guru[0].guru_en === "Swami Test", "Dharmaguru visit inserted");
    ok((await page.locator("article").filter({ hasText: "Swami Test" }).count()) === 1, "visit listed");

    ok(errors.length === 0, `user: no console errors ${errors.join(" ; ")}`);
    await page.screenshot({ path: path.join(SP, "db_user_guru.png") });
    await ctx.close();
  }

  // ── 3. Admin ──
  {
    const { page, ctx, errors } = await newPage(browser, db, { userId: ADMIN });
    await tab(page, /Special Events/);
    const evCard = page.locator("article").filter({ hasText: "Sundarkand Path" });
    await evCard.locator("button[aria-label]").click();
    await page.getByRole("dialog").getByRole("button", { name: /Yes|Delete/ }).last().click();
    await page.waitForTimeout(800);
    ok(db.events.length === 0, "admin deleted the event");
    await tab(page, /Discover/);
    await page.locator("article").first().getByRole("button").first().click();
    ok((await page.getByRole("dialog").getByRole("button", { name: /^Delete$/ }).count()) === 1, "admin sees temple delete button");
    ok(errors.length === 0, `admin: no console errors ${errors.join(" ; ")}`);
    await ctx.close();
  }

  // ── 4. Tables not deployed yet ──
  {
    const { page, ctx } = await newPage(browser, makeDb(), { userId: USER, offline: true });
    await page.waitForSelector("text=isn't reachable", { timeout: 15000 });
    ok((await cards(page)) === 21, "offline: curated 21 temples shown read-only");
    await page.locator("article").first().getByRole("button").first().click();
    await page.getByRole("dialog").getByRole("button", { name: /Edit/ }).first().click();
    await page.waitForTimeout(300);
    ok(/live directory/.test(await toastText(page)), "offline: edit explains the live directory is needed");
    await page.keyboard.press("Escape");
    await page.screenshot({ path: path.join(SP, "db_offline.png") });
    await ctx.close();
  }

  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
