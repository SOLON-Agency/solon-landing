"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const {
  isNetopiaLink,
  roInclusion,
  model,
  render,
  validate,
  validateSnapshot,
  validateLivePayload,
  fetchTab,
  fetchData,
  fetchWithSafeRedirect,
  resolvePricingData,
  ABONAMENTE_SNAPSHOT_KEYS,
  REQUEST_TIMEOUT_MS,
} = require("../scripts/build-pricing");

const root = path.join(__dirname, "..");
const snapshotPath = path.join(root, "data", "abonamente.snapshot.json");
const snapshot = JSON.parse(fs.readFileSync(snapshotPath, "utf8"));
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");

/** @param {number} count */
const makeServicii = (count) =>
  Array.from({ length: count }, (_unused, index) => ({
    id: `service-${index + 1}`,
    Service: `Service ${index + 1}`,
    Activ: true,
  }));

test("only NETOPIA https links are accepted, never Stripe or placeholders", () => {
  assert.ok(isNetopiaLink("https://mpy.ro/99mzfyjht?language=ro"));
  assert.ok(isNetopiaLink("https://secure.mobilpay.ro/ro/buy-product/x"));
  assert.ok(!isNetopiaLink("https://buy.stripe.com/abc"));
  assert.ok(!isNetopiaLink("https://solon.agency/bronze/lunar"));
  assert.ok(!isNetopiaLink("http://mpy.ro/x"));
  assert.ok(!isNetopiaLink("-"));
});

test("inactive packages are not rendered", () => {
  const data = validateSnapshot(JSON.parse(JSON.stringify(snapshot)));
  data.Abonamente.push({ "Nume abonament": "Hidden", Activ: false, "Pret lunar (RON)": 1, "Pret anual (RON)": 2 });
  const names = model(data).plans.map((plan) => plan.name);
  assert.ok(!names.includes("Hidden"));
  assert.ok(!names.includes("Lithium"));
});

test("committed index.html matches the snapshot render", () => {
  assert.strictEqual(render(html, model(validate(snapshot))), html);
});

test("committed snapshot rows only contain allowlisted keys", () => {
  const allowed = new Set(ABONAMENTE_SNAPSHOT_KEYS);
  for (const row of snapshot.Abonamente) {
    for (const key of Object.keys(row)) {
      assert.ok(allowed.has(key), `unexpected snapshot key "${key}"`);
    }
  }
  assert.ok(!("Servicii" in snapshot), "Servicii tab must not be stored in the snapshot file");
  assert.ok(!snapshot.Abonamente.some((row) => "Notes" in row || "Addons disponibile" in row));
});

test("pricing marker references SOLON API sheet (not legacy spreadsheet title)", () => {
  const start = html.match(/<!-- PRICING:START[^>]*>/u);
  assert.ok(start);
  assert.match(start[0], /sheet "SOLON API"/u);
  assert.ok(!/SOLON Data\s*\|\s*Machine-readable/iu.test(html));
});

test("pricing HTML has no Stripe links and prices are in RON", () => {
  const block = html.match(/<!-- PRICING:START[\s\S]*?<!-- PRICING:END -->/u)[0];
  assert.ok(!/stripe/i.test(block));
  assert.ok(!/€/u.test(block));
  for (const plan of model(validate(snapshot)).plans) {
    if (plan.monthly) assert.ok(block.includes("lei/lună"));
    assert.ok(block.includes(plan.name.toUpperCase()));
  }
});

test("pricing block omits notes and add-ons", () => {
  const rendered = render(html, model(validate(snapshot)));
  const block = rendered.match(/<!-- PRICING:START[\s\S]*?<!-- PRICING:END -->/u)[0];
  const absent = [
    "pricing-notes",
    "pricing-addons",
    "addon-list",
    "addon-name",
    "addon-price",
    "Servicii suplimentare",
    "Prețurile sunt în lei",
    "plătitoare de TVA",
    "Sincronizarea social media",
    "abonament mai vechi",
    "Reducere la juridis.ro",
  ];
  for (const phrase of absent) {
    assert.ok(!block.includes(phrase), phrase);
  }
  assert.match(block, /pricing-billing-toggle/);
  for (const plan of model(validate(snapshot)).plans) {
    for (const period of ["monthly", "annual"]) {
      const link = plan.links[period];
      if (typeof link === "string" && isNetopiaLink(link)) {
        const href = link.replace(
          /[&<>"']/g,
          (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char],
        );
        assert.ok(
          block.includes(
            `<a href="${href}" target="_blank" rel="noopener" class="buy-btn" data-plan="${plan.slug}" data-billing="${period}">`,
          ),
          `${plan.slug}/${period}`,
        );
      } else {
        assert.ok(block.includes(`PAYMENT-LINK ${plan.slug}/${period}`), `${plan.slug}/${period}`);
      }
    }
  }
  for (const name of ["BRONZE", "SILVER", "GOLD", "PLATINUM"]) {
    assert.ok(block.includes(name), name);
  }
  const after = rendered.split("<!-- PRICING:END -->")[1];
  assert.match(after, /Pentru o <b>ofertă personalizată<\/b>/);
  const css = fs.readFileSync(path.join(root, "assets/css/style.css"), "utf8");
  assert.ok(!css.includes(".pricing-notes"));
  assert.ok(!css.includes(".pricing-addons"));
  assert.ok(!css.includes(".addon-list"));
  assert.ok(!css.includes(".addon-price"));
});

test("sheet text is HTML-escaped", () => {
  const data = validateSnapshot(JSON.parse(JSON.stringify(snapshot)));
  data.Abonamente[1].Servicii = "<script>x</script>";
  const out = render(html, model(data));
  assert.ok(!out.includes("<script>x</script>"));
});

test("validate rejects payloads without active priced packages", () => {
  assert.throws(() => validateSnapshot({}));
  assert.throws(() =>
    validateSnapshot({
      Abonamente: [{ "Nume abonament": "Bronze", Activ: true, "Pret lunar (RON)": 1, "Pret anual (RON)": 2 }],
    }),
  );
});

test("validate rejects fewer than four active packages (partial sheet)", () => {
  const data = validateSnapshot(JSON.parse(JSON.stringify(snapshot)));
  const active = data.Abonamente.filter((row) => row.Activ === true);
  data.Abonamente = active.slice(0, 3);
  assert.throws(() => validateSnapshot(data), /got 3/);
});

test("validate rejects five active packages", () => {
  const data = validateSnapshot(JSON.parse(JSON.stringify(snapshot)));
  data.Abonamente.push({
    "Nume abonament": "Extra",
    Activ: true,
    "Pret lunar (RON)": 1,
    "Pret anual (RON)": 2,
  });
  assert.throws(() => validateSnapshot(data), /got 5/);
});

test("validate rejects unknown active package name", () => {
  const data = validateSnapshot(JSON.parse(JSON.stringify(snapshot)));
  const bronze = data.Abonamente.find((row) => row.Activ === true && row["Nume abonament"] === "Bronze");
  bronze["Nume abonament"] = "Mystery";
  assert.throws(() => validateSnapshot(data), /unknown active package name: Mystery/);
});

test("validate rejects duplicate active package names", () => {
  const data = validateSnapshot(JSON.parse(JSON.stringify(snapshot)));
  const silver = data.Abonamente.find((row) => row.Activ === true && row["Nume abonament"] === "Silver");
  silver["Nume abonament"] = "Bronze";
  assert.throws(() => validateSnapshot(data), /duplicate active package: Bronze/);
});

test("validateLivePayload rejects empty Servicii tab", () => {
  const data = validateSnapshot(JSON.parse(JSON.stringify(snapshot)));
  assert.throws(() => validateLivePayload({ Abonamente: data.Abonamente, Servicii: [] }), /Servicii tab is empty/);
});

test("validate rejects active package missing monthly price", () => {
  const data = validateSnapshot(JSON.parse(JSON.stringify(snapshot)));
  const bronze = data.Abonamente.find((row) => row["Nume abonament"] === "Bronze");
  bronze["Pret lunar (RON)"] = 0;
  assert.throws(() => validateSnapshot(data), /missing monthly price/);
});

test("validate rejects active package missing annual price", () => {
  const data = validateSnapshot(JSON.parse(JSON.stringify(snapshot)));
  const silver = data.Abonamente.find((row) => row["Nume abonament"] === "Silver");
  silver["Pret anual (RON)"] = 0;
  assert.throws(() => validateSnapshot(data), /missing annual price/);
});

test("model renders canonical package names regardless of sheet casing", () => {
  const data = validateSnapshot(JSON.parse(JSON.stringify(snapshot)));
  const bronze = data.Abonamente.find((row) => row.Activ === true && row["Nume abonament"] === "Bronze");
  bronze["Nume abonament"] = "bRoNzE";
  const names = model(data).plans.map((plan) => plan.name);
  assert.ok(names.includes("Bronze"));
  assert.ok(!names.includes("bRoNzE"));
});

test("known English sheet phrases become Romanian", () => {
  assert.strictEqual(roInclusion("- 2 website updates / month;"), "2 modificări pe website");
  assert.strictEqual(roInclusion("- GoogleMyBusines maintenance, "), "Mentenanță Google My Business");
});

test("current sheet inclusion phrases map to Romanian without '/ lună'", () => {
  const cases = [
    ["- website implementation;", "Implementare website"],
    ["- 1 website update;", "1 modificare pe website"],
    ["- 5 website updates;", "5 modificări pe website"],
    ["- 1 website update / month;", "1 modificare pe website"],
    ["- unlimited website updates;", "Modificări nelimitate pe website"],
    ["- 1 social media post / month;", "1 postare social media"],
    ["- 2 social media posts;", "2 postări social media"],
    ["- unlimited social media posts;", "Postări social media nelimitate"],
    ["- Google Busines management;", "Management Google Business Profile"],
    ["- Google Business management;", "Management Google Business Profile"],
    ["- Google Bussines management;", "Management Google Business Profile"],
    ["- GoogleBusines management", "Management Google Business Profile"],
    ["- Google My Business management;", "Management Google Business Profile"],
    ["- Social Media management;", "Management social media"],
    ["- sync up to 3 social media profiles;", "Sincronizare până la 3 profile social media"],
    ["- 1 technical consulting session;", "1 sesiune de consultanță tehnică"],
    ["- 2 technical consulting sessions;", "2 sesiuni de consultanță tehnică"],
  ];
  for (const [raw, expected] of cases) assert.strictEqual(roInclusion(raw), expected, raw);
});

/** Servicii cells exactly as in sheet "SOLON API" tab Abonamente on 31.10.2026. */
const SHEET_SERVICII_20261031 = {
  Bronze: "- website implementation;\n- 1 website update;\n- 1 social media post / month;",
  Silver: "- website implementation;\n- 2 website updates;\n- Google Busines management;\n- 2 social media posts;",
  Gold: "- website implementation;\n- 5 website updates;\n- Google Busines management;\n- Social Media management;\n- sync up to 3 social media profiles;\n- 5 social media posts;",
  Platinum:
    "- website implementation;\n- unlimited website updates;\n- Google Busines management;\n- Social Media management;\n- sync up to 6 social media profiles;\n- unlimited social media posts;\n- 1 technical consulting session;",
};

const PLATINUM_UNLIMITED_FAQ_SENTENCE =
  "La abonamentul Platinum nu există o limită lunară a numărului de modificări pe website sau a numărului de postări social media.";
const OUT_OF_SCOPE_MODIFICATION_FAQ_SENTENCE =
  "Lucrările care nu se încadrează în definiția unei modificări, de exemplu pagini noi, redesign sau funcționalități noi, nu sunt incluse în abonament și îți facem pentru ele o ofertă separată înainte să începem lucrul.";

test("no rendered pricing bullet stays English or repeats '/ lună' (sheet 31.10.2026)", () => {
  const data = validateSnapshot(JSON.parse(JSON.stringify(snapshot)));
  for (const row of data.Abonamente) {
    if (SHEET_SERVICII_20261031[row["Nume abonament"]]) row.Servicii = SHEET_SERVICII_20261031[row["Nume abonament"]];
  }
  const warnings = [];
  const originalWarn = console.warn;
  console.warn = (message) => warnings.push(String(message));
  let out;
  try {
    out = render(html, model(validate(data)));
  } finally {
    console.warn = originalWarn;
  }
  assert.deepStrictEqual(warnings.filter((w) => /no Romanian mapping/u.test(w)), []);
  const block = out.match(/<!-- PRICING:START[\s\S]*?<!-- PRICING:END -->/u)[0];
  const bullets = [...block.matchAll(/<li><i class="bi bi-check"><\/i> ([^<]*)<\/li>/gu)].map((m) => m[1]);
  assert.strictEqual(bullets.length, 3 + 4 + 6 + 7);
  const english =
    /(?<!\p{L})(?:implementation|updates?|posts?|unlimited|sessions?|consulting|technical|sync|month|domain|included|annual|maintenance|busines)(?!\p{L})/iu;
  for (const line of bullets) {
    assert.ok(!english.test(line), `English left in pricing bullet: "${line}"`);
    assert.ok(!/\/\s*lună/u.test(line), `'/ lună' in pricing bullet: "${line}"`);
  }
  for (const expected of [
    "Implementare website",
    "1 modificare pe website",
    "Modificări nelimitate pe website",
    "Postări social media nelimitate",
    "Management Google Business Profile",
    "Management social media",
    "1 sesiune de consultanță tehnică",
  ]) {
    assert.ok(bullets.includes(expected), `missing bullet "${expected}"`);
  }
  const faq = out.match(/<!-- PRICING-FAQ:START[\s\S]*?<!-- PRICING-FAQ:END -->/u)[0];
  assert.ok(!/un număr de modificări pe website pe lună/u.test(faq));
  assert.match(faq, /<b>Bronze<\/b>, <b>Silver<\/b> și <b>Gold<\/b> includ un număr fix de modificări lunare, iar <b>Platinum<\/b> include modificări nelimitate\./u);
  assert.match(
    faq,
    /Numărul de modificări pe website și de postări social media din fiecare abonament se aplică pentru fiecare lună, atât la plata lunară, cât și la plata anuală\./u,
  );
  assert.ok(faq.includes(PLATINUM_UNLIMITED_FAQ_SENTENCE), "Platinum unlimited FAQ sentence missing");
  assert.ok(faq.includes(OUT_OF_SCOPE_MODIFICATION_FAQ_SENTENCE));
  assert.ok(faq.indexOf(PLATINUM_UNLIMITED_FAQ_SENTENCE) < faq.indexOf(OUT_OF_SCOPE_MODIFICATION_FAQ_SENTENCE));
  const dataAllLimited = validateSnapshot(JSON.parse(JSON.stringify(snapshot)));
  for (const row of dataAllLimited.Abonamente) {
    if (SHEET_SERVICII_20261031[row["Nume abonament"]]) {
      row.Servicii = SHEET_SERVICII_20261031[row["Nume abonament"]].replace(
        /- unlimited website updates;\n/u,
        "- 5 website updates;\n",
      );
    }
  }
  const faqAllLimited = render(html, model(validate(dataAllLimited))).match(
    /<!-- PRICING-FAQ:START[\s\S]*?<!-- PRICING-FAQ:END -->/u,
  )[0];
  assert.ok(!faqAllLimited.includes(PLATINUM_UNLIMITED_FAQ_SENTENCE));
  assert.ok(faqAllLimited.includes(OUT_OF_SCOPE_MODIFICATION_FAQ_SENTENCE));
  assert.match(faqAllLimited, /Fiecare abonament include un număr fix de modificări lunare\./u);
});

/** Fake SOLON API: serves rows in pages and records requested URLs. */
const fakeApi = (tabs, { pageSize = 2, envelope } = {}) => {
  const calls = [];
  const fetchImpl = (url, init) => {
    const requestUrl = new URL(url);
    calls.push({ url: requestUrl, init });
    if (envelope) return { ok: true, json: () => Promise.resolve(envelope) };
    const rows = tabs[requestUrl.searchParams.get("sheet")];
    if (!rows) {
      return {
        ok: true,
        json: () => Promise.resolve({ success: false, error: { code: "NOT_FOUND", message: "Sheet not found." } }),
      };
    }
    const offset = Number(requestUrl.searchParams.get("offset"));
    const pageRows = rows.slice(offset, offset + pageSize);
    return {
      ok: true,
      json: () =>
        Promise.resolve({
          success: true,
          sheet: requestUrl.searchParams.get("sheet"),
          data: pageRows,
          pagination: { total: rows.length, offset, limit: pageSize, hasMore: offset + pageRows.length < rows.length },
        }),
    };
  };
  return { fetchImpl, calls };
};

const withIds = (rows, prefix) => rows.map((row, index) => ({ id: `${prefix}-${index + 1}`, ...row }));

test("SOLON API: paginated tabs render the same homepage as the snapshot", async () => {
  const abRows = withIds(validateSnapshot(snapshot).Abonamente, "ab");
  const { fetchImpl, calls } = fakeApi({ Abonamente: abRows, Servicii: makeServicii(20) });
  const data = await fetchData({ fetchImpl, baseUrl: "https://example.test/exec", apiKey: "test-key" });
  assert.strictEqual(data.Abonamente.length, snapshot.Abonamente.length);
  assert.ok(!("Servicii" in data));
  assert.strictEqual(render(html, model(data)), html);
  assert.ok(calls.every((call) => call.url.searchParams.get("apiKey") === "test-key"));
  assert.deepStrictEqual([...new Set(calls.map((call) => call.url.searchParams.get("sheet")))], ["Abonamente", "Servicii"]);
});

test("SOLON API: success:false is an error and never leaks the key", async () => {
  const { fetchImpl } = fakeApi({}, { envelope: { success: false, error: { code: "UNAUTHORIZED", message: "Invalid or missing API key." } } });
  await assert.rejects(fetchTab("Abonamente", { fetchImpl, baseUrl: "https://example.test/exec", apiKey: "secret-123" }), (err) => {
    assert.match(err.message, /UNAUTHORIZED/);
    assert.ok(!err.message.includes("secret-123"));
    return true;
  });
});

test("SOLON API: missing key fails before any request", async () => {
  const { fetchImpl, calls } = fakeApi({ Abonamente: [] });
  await assert.rejects(fetchTab("Abonamente", { fetchImpl, baseUrl: "https://example.test/exec", apiKey: "" }), /SHEETS_API_KEY/);
  assert.strictEqual(calls.length, 0);
});

test("SOLON API: empty Abonamente fails validation", async () => {
  const { fetchImpl } = fakeApi({ Abonamente: [], Servicii: makeServicii(3) });
  await assert.rejects(fetchData({ fetchImpl, baseUrl: "https://example.test/exec", apiKey: "k" }), /got 0/);
});

test("SOLON API: safe redirect follows script.googleusercontent.com once", async () => {
  const fetchImpl = (url, init) => {
    const requestUrl = new URL(url);
    if (requestUrl.hostname === "example.test") {
      assert.strictEqual(init.redirect, "manual");
      return {
        status: 302,
        ok: false,
        headers: { get: (name) => (name.toLowerCase() === "location" ? "https://script.googleusercontent.com/macros/echo?nocache=1" : null) },
      };
    }
    assert.strictEqual(requestUrl.hostname, "script.googleusercontent.com");
    assert.ok(!requestUrl.searchParams.has("apiKey"));
    return { ok: true, json: () => Promise.resolve({ success: true, data: [{ id: "x" }], pagination: { hasMore: false } }) };
  };
  const rows = await fetchTab("Abonamente", { fetchImpl, baseUrl: "https://example.test/exec", apiKey: "test-key" });
  assert.strictEqual(rows.length, 1);
});

test("SOLON API: rejects redirect to foreign host", async () => {
  const fetchImpl = () => ({
    status: 302,
    ok: false,
    headers: { get: () => "https://evil.example/phish" },
  });
  await assert.rejects(
    fetchWithSafeRedirect(fetchImpl, "https://example.test/exec", {}, "Abonamente"),
    /REDIRECT_HOST/,
  );
});

test("SOLON API: per-request timeout aborts hung fetch", async () => {
  const fetchImpl = (_url, init) =>
    new Promise((_resolve, reject) => {
      if (init?.signal) {
        init.signal.addEventListener("abort", () => {
          reject(init.signal.reason ?? new DOMException("Aborted", "AbortError"));
        });
      }
    });
  const started = Date.now();
  await assert.rejects(fetchTab("Abonamente", { fetchImpl, baseUrl: "https://example.test/exec", apiKey: "k" }), (err) => {
    assert.ok(err.name === "AbortError" || /abort/i.test(String(err)));
    return true;
  });
  assert.ok(Date.now() - started >= REQUEST_TIMEOUT_MS - 500);
});

test("resolvePricingData falls back to snapshot when live data is partial", async () => {
  const partialAb = withIds(validateSnapshot(snapshot).Abonamente.slice(0, 2), "ab");
  const { fetchImpl } = fakeApi({ Abonamente: partialAb, Servicii: makeServicii(5) });
  const resolved = await resolvePricingData({ fetchImpl, baseUrl: "https://example.test/exec", apiKey: "k" });
  assert.strictEqual(resolved.source, "snapshot");
  assert.ok(resolved.errorMessage);
  assert.ok(!resolved.errorMessage.includes("apiKey"));
  assert.ok(!resolved.errorMessage.includes("http"));
  assert.strictEqual(render(html, model(resolved.data)), html);
});

/** Servicii cells committed in data/abonamente.snapshot.json.
 * Gold and Platinum store the corrected sheet spelling "Google Business management".
 * roInclusion still maps the typo "Google Busines management" to the same Romanian line.
 * Platinum posts are "6 social media posts" (sheet, 15.12.2026).
 */
const SHEET_SERVICII_20261215 = {
  Bronze: "- one-page website implementation;\n- 1 website update;\n- 1 social media post / month;",
  Silver:
    "- two-page website implementation;\n- 2 website updates;\n- Social Media management;\n- sync up to 2 social media profiles;\n- 2 social media posts;",
  Gold: "- website implementation;\n- 3 website updates;\n- Google Business management;\n- Social Media management;\n- sync up to 3 social media profiles;\n- 3 social media posts;",
  Platinum:
    "- custom digital platform implementation;\n- 6 platform updates;\n- Google Business management;\n- Social Media management;\n- sync up to 6 social media profiles;\n- 6 social media posts;\n- 1 technical consulting session;",
};

test("15.12.2026 sheet phrases map to the Romanian George asked for", () => {
  const cases = [
    ["- one-page website implementation;", "Implementare one-page website"],
    ["- two-page website implementation;", "Implementare two-page website"],
    ["- custom digital platform implementation;", "Implementare platformă digitală personalizată"],
    ["- 6 platform updates;", "6 modificări pe platformă"],
    ["- unlimited platform updates;", "Modificări nelimitate pe platformă"],
    ["- unlimited platform update / month;", "Modificări nelimitate pe platformă"],
    ["- 10 platform updates;", "10 modificări pe platformă"],
    ["- 1 platform update;", "1 modificare pe platformă"],
    ["- 10 social media posts;", "10 postări social media"],
    ["- 6 social media posts;", "6 postări social media"],
    ["- 3 website updates;", "3 modificări pe website"],
    ["- 3 social media posts;", "3 postări social media"],
    ["- sync up to 2 social media profiles;", "Sincronizare până la 2 profile social media"],
    ["- Google Busines management;", "Management Google Business Profile"],
    ["- Google Business management;", "Management Google Business Profile"],
  ];
  for (const [raw, expected] of cases) assert.strictEqual(roInclusion(raw), expected, raw);
});

test("committed snapshot matches the 15.12.2026 sheet and renders the new plan bullets", () => {
  for (const row of snapshot.Abonamente) {
    if (SHEET_SERVICII_20261215[row["Nume abonament"]]) {
      assert.strictEqual(row.Servicii, SHEET_SERVICII_20261215[row["Nume abonament"]], row["Nume abonament"]);
    }
  }
  const warnings = [];
  const originalWarn = console.warn;
  console.warn = (message) => warnings.push(String(message));
  let out;
  try {
    out = render(html, model(validate(snapshot)));
  } finally {
    console.warn = originalWarn;
  }
  assert.deepStrictEqual(warnings.filter((w) => /no Romanian mapping/u.test(w)), []);
  const block = out.match(/<!-- PRICING:START[\s\S]*?<!-- PRICING:END -->/u)[0];
  /** @param {string} slug */
  const bulletsOf = (slug) => {
    const card = block.slice(block.indexOf("featured " + slug + " "));
    const list = card.match(/<ul>[\s\S]*?<\/ul>/u)[0];
    return [...list.matchAll(/<li><i class="bi bi-check"><\/i> ([^<]*)<\/li>/gu)].map((m) => m[1]);
  };
  assert.deepStrictEqual(bulletsOf("bronze"), [
    "Implementare one-page website",
    "1 modificare pe website",
    "1 postare social media",
  ]);
  assert.deepStrictEqual(bulletsOf("silver"), [
    "Implementare two-page website",
    "2 modificări pe website",
    "Management social media",
    "Sincronizare până la 2 profile social media",
    "2 postări social media",
  ]);
  assert.deepStrictEqual(bulletsOf("gold"), [
    "Implementare website",
    "3 modificări pe website",
    "Management Google Business Profile",
    "Management social media",
    "Sincronizare până la 3 profile social media",
    "3 postări social media",
  ]);
  assert.deepStrictEqual(bulletsOf("platinum"), [
    "Implementare platformă digitală personalizată",
    "6 modificări pe platformă",
    "Management Google Business Profile",
    "Management social media",
    "Sincronizare până la 6 profile social media",
    "6 postări social media",
    "1 sesiune de consultanță tehnică",
  ]);
  assert.ok(bulletsOf("platinum").includes("6 modificări pe platformă"));
  assert.ok(!bulletsOf("platinum").includes("6 modificări platformă"));
  assert.ok(!/nelimitat/iu.test(block), "no pricing bullet says unlimited any more");
  const faq = out.match(/<!-- PRICING-FAQ:START[\s\S]*?<!-- PRICING-FAQ:END -->/u)[0];
  assert.ok(!/nelimitat/iu.test(faq), "FAQ must not promise unlimited changes or posts");
  assert.match(faq, /Fiecare abonament include un număr fix de modificări lunare\./u);
  assert.ok(!faq.includes("modificări pe website în fiecare lună"), "FAQ must not call every plan's changes website changes");
  assert.ok(faq.includes(OUT_OF_SCOPE_MODIFICATION_FAQ_SENTENCE));
  assert.ok(!faq.includes(PLATINUM_UNLIMITED_FAQ_SENTENCE));
  assert.deepStrictEqual(
    ["bronze", "silver", "gold", "platinum"].map((slug) => bulletsOf(slug).find((line) => /^\d+ modific/u.test(line))),
    [
      "1 modificare pe website",
      "2 modificări pe website",
      "3 modificări pe website",
      "6 modificări pe platformă",
    ],
  );
  assert.ok(!/\d+\s*lei|suplimentar/iu.test(faq), "FAQ must not add a price for extra changes");
  assert.ok(bulletsOf("platinum").includes("Sincronizare până la 6 profile social media"));
  assert.ok(bulletsOf("gold").includes("3 postări social media"));
  assert.ok(bulletsOf("platinum").includes("6 postări social media"));
  assert.equal(bulletsOf("platinum").includes("10 postări social media"), false);
});

test("pricing card buttons name the plan and period without Alege", () => {
  const out = render(html, model(validate(snapshot)));
  const block = out.match(/<!-- PRICING:START[\s\S]*?<!-- PRICING:END -->/u)[0];
  const labels = [...block.matchAll(/<a [^>]*class="buy-btn"[^>]*>([^<]*)<\/a>/gu)].map((match) => match[1]);
  assert.deepStrictEqual(labels, [
    "Bronze lunar",
    "Bronze anual",
    "Silver lunar",
    "Silver anual",
    "Gold lunar",
    "Gold anual",
    "Platinum lunar",
    "Platinum anual",
  ]);
  assert.equal(block.includes(">Alege "), false);
  for (const plan of model(validate(snapshot)).plans) {
    for (const period of ["monthly", "annual"]) {
      const href = plan.links[period];
      assert.equal(typeof href, "string");
      assert.ok(block.includes(`href="${href}"`));
    }
  }
});

test("out-of-scope clause always renders and only the Platinum unlimited sentence is conditional", () => {
  const limitedFaq = render(html, model(validate(snapshot))).match(/<!-- PRICING-FAQ:START[\s\S]*?<!-- PRICING-FAQ:END -->/u)[0];
  assert.ok(limitedFaq.includes(OUT_OF_SCOPE_MODIFICATION_FAQ_SENTENCE));
  assert.ok(!limitedFaq.includes(PLATINUM_UNLIMITED_FAQ_SENTENCE));

  const data = validateSnapshot(JSON.parse(JSON.stringify(snapshot)));
  const platinum = data.Abonamente.find((row) => row["Nume abonament"] === "Platinum");
  platinum.Servicii = platinum.Servicii.replace("- 6 platform updates;", "- unlimited platform updates;");
  const unlimitedFaq = render(html, model(validate(data))).match(/<!-- PRICING-FAQ:START[\s\S]*?<!-- PRICING-FAQ:END -->/u)[0];
  assert.ok(unlimitedFaq.includes(OUT_OF_SCOPE_MODIFICATION_FAQ_SENTENCE));
  assert.ok(unlimitedFaq.includes(PLATINUM_UNLIMITED_FAQ_SENTENCE));
  assert.ok(unlimitedFaq.indexOf(PLATINUM_UNLIMITED_FAQ_SENTENCE) < unlimitedFaq.indexOf(OUT_OF_SCOPE_MODIFICATION_FAQ_SENTENCE));
});

test("unlimited platform updates count as unlimited platform modifications", () => {
  assert.strictEqual(roInclusion("- unlimited platform updates;"), "Modificări nelimitate pe platformă");
  const data = validateSnapshot(JSON.parse(JSON.stringify(snapshot)));
  const platinum = data.Abonamente.find((row) => row["Nume abonament"] === "Platinum");
  platinum.Servicii = platinum.Servicii.replace("- 6 platform updates;", "- unlimited platform updates;");
  const out = render(html, model(validate(data)));
  const block = out.match(/<!-- PRICING:START[\s\S]*?<!-- PRICING:END -->/u)[0];
  const card = block.slice(block.indexOf("featured platinum "));
  const list = card.match(/<ul>[\s\S]*?<\/ul>/u)[0];
  const bullets = [...list.matchAll(/<li><i class="bi bi-check"><\/i> ([^<]*)<\/li>/gu)].map((match) => match[1]);
  assert.ok(bullets.includes("Modificări nelimitate pe platformă"));
  assert.ok(bullets.includes("Sincronizare până la 6 profile social media"));
  assert.ok(bullets.includes("6 postări social media"));
  const faq = out.match(/<!-- PRICING-FAQ:START[\s\S]*?<!-- PRICING-FAQ:END -->/u)[0];
  assert.match(faq, /<b>Platinum<\/b> include modificări nelimitate\./u);
  assert.ok(faq.includes(PLATINUM_UNLIMITED_FAQ_SENTENCE));
});
