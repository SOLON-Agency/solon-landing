"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const {
  SIAVOICE_WIDGET_TAG,
  countWidgetTags,
  ensureSiavoiceWidget,
  shouldSkipSiavoiceSync,
  widgetIsImmediatelyBeforeBodyClose,
} = require("../scripts/sync-siavoice-widget");
const { renderPage } = require("../scripts/build-shortlinks");

/** George's exact tag. Kept here so the page check does not trust the sync script. */
const EXPECTED_SIAVOICE_TAG =
  '<script src="https://app.siavoice.ai/widget/w.js" data-key="pk_CqzLO7pj__1fmsyyHfD-jKUD" async></script>';

const root = path.join(__dirname, "..");
const SKIP_SCAN_DIRS = new Set([".git", "node_modules", "assets", "scripts", "tests", "docs"]);

/**
 * @param {string} rel
 * @returns {boolean}
 */
const skipProductionScan = (rel) =>
  rel === "templates/list.html" || rel === "templates/post.html" || rel.startsWith("tests/");

/**
 * @param {string} html
 * @returns {number}
 */
const countExactTags = (html) => html.split(EXPECTED_SIAVOICE_TAG).length - 1;

/**
 * @param {string} html
 * @returns {number}
 */
const countWidgetLoads = (html) => {
  const matches = html.match(
    /<script\b[^>]*\bsrc\s*=\s*["']https:\/\/app\.siavoice\.ai\/widget\/w\.js["'][^>]*>/giu,
  );
  return matches ? matches.length : 0;
};

/**
 * @param {string} html
 * @returns {boolean}
 */
const exactTagIsImmediatelyBeforeBodyClose = (html) => {
  const close = html.search(/<\/body>/iu);
  if (close === -1) return false;
  return html.slice(0, close).replace(/\s+$/u, "").endsWith(EXPECTED_SIAVOICE_TAG);
};

/**
 * @returns {string[]}
 */
const productionHtmlFiles = () => {
  const files = [];
  /**
   * @param {string} dir
   */
  const walk = (dir) => {
    for (const name of fs.readdirSync(dir)) {
      if (SKIP_SCAN_DIRS.has(name)) continue;
      const full = path.join(dir, name);
      const stat = fs.statSync(full);
      if (stat.isDirectory()) {
        walk(full);
      } else if (name.endsWith(".html")) {
        files.push(full);
      }
    }
  };
  walk(root);
  return files.sort();
};

test("ensureSiavoiceWidget inserts the exact tag once before </body>", () => {
  const html = "<html><body>\n  <p>Hi</p>\n</body>\n</html>\n";
  const next = ensureSiavoiceWidget(html);
  assert.equal(SIAVOICE_WIDGET_TAG, EXPECTED_SIAVOICE_TAG);
  assert.equal(countExactTags(next), 1);
  assert.equal(exactTagIsImmediatelyBeforeBodyClose(next), true);
  assert.equal(ensureSiavoiceWidget(next), next);
  const duplicated = `${EXPECTED_SIAVOICE_TAG}\n${next}`;
  const cleaned = ensureSiavoiceWidget(duplicated);
  assert.equal(countExactTags(cleaned), 1);
  assert.equal(countWidgetLoads(cleaned), 1);
  assert.equal(exactTagIsImmediatelyBeforeBodyClose(cleaned), true);
});

test("sync skips tests and blog body fragments", () => {
  assert.equal(shouldSkipSiavoiceSync("tests/fixtures/gtag-withdrawal/index.html"), true);
  assert.equal(shouldSkipSiavoiceSync("templates/list.html"), true);
  assert.equal(shouldSkipSiavoiceSync("templates/post.html"), true);
  assert.equal(shouldSkipSiavoiceSync("templates/layout.html"), false);
  assert.equal(shouldSkipSiavoiceSync("r/api/index.html"), false);
  assert.equal(shouldSkipSiavoiceSync("index.html"), false);
});

test("every production HTML page includes the SiaVoice widget once before </body>", () => {
  const files = productionHtmlFiles();
  assert.ok(files.length >= 100, `expected at least 100 HTML files, found ${files.length}`);

  const failures = [];
  let scanned = 0;
  for (const file of files) {
    const rel = path.relative(root, file).replace(/\\/gu, "/");
    if (skipProductionScan(rel)) continue;
    const html = fs.readFileSync(file, "utf8");
    if (!/<\/body>/iu.test(html)) {
      failures.push(`${rel}: missing </body>`);
      continue;
    }
    scanned += 1;
    const exactCount = countExactTags(html);
    if (exactCount !== 1) {
      failures.push(`${rel}: exact widget tag count ${exactCount}, expected 1`);
    }
    const loadCount = countWidgetLoads(html);
    if (loadCount !== 1) {
      failures.push(`${rel}: SiaVoice script loads ${loadCount}, expected 1`);
    }
    if (!exactTagIsImmediatelyBeforeBodyClose(html)) {
      failures.push(`${rel}: exact widget tag is not immediately before </body>`);
    }
  }

  assert.equal(failures.length, 0, failures.join("\n"));
  assert.ok(scanned >= 100, `scanned too few production pages: ${scanned}`);
});

test("blog layout and short-link generator emit the widget tag", () => {
  const layout = fs.readFileSync(path.join(root, "templates/layout.html"), "utf8");
  assert.equal(countExactTags(layout), 1);
  assert.equal(countWidgetLoads(layout), 1);
  assert.equal(exactTagIsImmediatelyBeforeBodyClose(layout), true);

  const page = renderPage(
    { id: "one", destination: "https://example.com/one", path: "one" },
    "",
  );
  assert.equal(countExactTags(page), 1);
  assert.equal(countWidgetLoads(page), 1);
  assert.equal(exactTagIsImmediatelyBeforeBodyClose(page), true);
  assert.equal(page.includes(`${EXPECTED_SIAVOICE_TAG}\n</body>`), true);
});

test("report-only CSP and Permissions-Policy allow the SiaVoice widget", () => {
  const htaccess = fs.readFileSync(path.join(root, ".htaccess"), "utf8");
  const cspLine = htaccess.split("\n").find((line) => line.includes("Content-Security-Policy-Report-Only"));
  assert.ok(cspLine, "missing CSP Report-Only header");
  assert.match(cspLine, /script-src[^"]*https:\/\/app\.siavoice\.ai/);
  assert.match(cspLine, /connect-src[^"]*https:\/\/app\.siavoice\.ai/);
  assert.match(cspLine, /frame-src[^"]*https:\/\/app\.siavoice\.ai/);

  const permissions = htaccess
    .split("\n")
    .find((line) => line.includes("Permissions-Policy"));
  assert.ok(permissions, "missing Permissions-Policy header");
  assert.match(permissions, /microphone=\(\\?"https:\/\/app\.siavoice\.ai\\?"\)/);
  assert.match(permissions, /camera=\(\)/);
});
