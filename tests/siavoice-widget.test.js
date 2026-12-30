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

const root = path.join(__dirname, "..");
const SKIP_SCAN_DIRS = new Set([".git", "node_modules", "assets", "scripts", "tests", "docs"]);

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
  assert.equal(countWidgetTags(next), 1);
  assert.equal(widgetIsImmediatelyBeforeBodyClose(next), true);
  assert.equal(ensureSiavoiceWidget(next), next);
  const duplicated = `${SIAVOICE_WIDGET_TAG}\n${next}`;
  const cleaned = ensureSiavoiceWidget(duplicated);
  assert.equal(countWidgetTags(cleaned), 1);
  assert.equal(widgetIsImmediatelyBeforeBodyClose(cleaned), true);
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
    if (shouldSkipSiavoiceSync(rel)) continue;
    const html = fs.readFileSync(file, "utf8");
    if (!/<\/body>/iu.test(html)) {
      failures.push(`${rel}: missing </body>`);
      continue;
    }
    scanned += 1;
    const count = countWidgetTags(html);
    if (count !== 1) {
      failures.push(`${rel}: widget count ${count}, expected 1`);
    }
    const hostLoads = html.match(/<script\b[^>]*\bsrc=["']https:\/\/app\.siavoice\.ai\/widget\/w\.js["'][^>]*>/giu) || [];
    if (hostLoads.length !== 1) {
      failures.push(`${rel}: SiaVoice script loads ${hostLoads.length}, expected 1`);
    }
    if (!widgetIsImmediatelyBeforeBodyClose(html)) {
      failures.push(`${rel}: widget is not immediately before </body>`);
    }
    if (!html.includes(SIAVOICE_WIDGET_TAG)) {
      failures.push(`${rel}: missing exact widget tag`);
    }
  }

  assert.equal(failures.length, 0, failures.join("\n"));
  assert.ok(scanned >= 100, `scanned too few production pages: ${scanned}`);
});

test("blog layout and short-link generator emit the widget tag", () => {
  const layout = fs.readFileSync(path.join(root, "templates/layout.html"), "utf8");
  assert.equal(countWidgetTags(layout), 1);
  assert.equal(widgetIsImmediatelyBeforeBodyClose(layout), true);

  const page = renderPage(
    { id: "one", destination: "https://example.com/one", path: "one" },
    "",
  );
  assert.equal(countWidgetTags(page), 1);
  assert.equal(widgetIsImmediatelyBeforeBodyClose(page), true);
  assert.match(page, /async><\/script>\n<\/body>/);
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
