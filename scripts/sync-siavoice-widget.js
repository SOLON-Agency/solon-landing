"use strict";

/**
 * Keep the SiaVoice widget tag immediately before </body> on every production
 * HTML page, including the blog layout and short-link stubs. Skips tests/ and
 * template fragments that have no </body>.
 *
 * Usage: node scripts/sync-siavoice-widget.js [--check]
 */

const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");

const SIAVOICE_WIDGET_TAG =
  '<script src="https://app.siavoice.ai/widget/w.js" data-key="pk_CqzLO7pj__1fmsyyHfD-jKUD" async></script>';

const SIAVOICE_WIDGET_RE =
  /[ \t]*<script\s+src=["']https:\/\/app\.siavoice\.ai\/widget\/w\.js["']\s+data-key=["']pk_CqzLO7pj__1fmsyyHfD-jKUD["']\s+async(?:="")?\s*><\/script>[ \t]*\n?/giu;

const SKIP_DIR_NAMES = new Set([".git", "node_modules", "tests"]);

/**
 * @param {string} relPath Repo-relative path using forward slashes.
 * @returns {boolean}
 */
const shouldSkipSiavoiceSync = (relPath) => {
  const rel = String(relPath).replace(/\\/gu, "/");
  return (
    rel === "tests" ||
    rel.startsWith("tests/") ||
    rel.startsWith("node_modules/") ||
    rel === "templates/list.html" ||
    rel === "templates/post.html"
  );
};

/**
 * @param {string} html
 * @returns {number}
 */
const countWidgetTags = (html) => {
  const matches = String(html).match(SIAVOICE_WIDGET_RE);
  return matches ? matches.length : 0;
};

/**
 * True when the exact widget tag is the last element before </body>.
 * @param {string} html
 * @returns {boolean}
 */
const widgetIsImmediatelyBeforeBodyClose = (html) => {
  const close = String(html).search(/<\/body>/iu);
  if (close === -1) return false;
  const before = String(html).slice(0, close).replace(/\s+$/u, "");
  return before.endsWith(SIAVOICE_WIDGET_TAG);
};

/**
 * Insert the widget tag once, immediately before </body>.
 * @param {string} html
 * @returns {string}
 */
const ensureSiavoiceWidget = (html) => {
  const source = String(html);
  if (!/<\/body>/iu.test(source)) {
    return source;
  }
  if (countWidgetTags(source) === 1 && widgetIsImmediatelyBeforeBodyClose(source)) {
    return source;
  }
  const stripped = source.replace(SIAVOICE_WIDGET_RE, "");
  return stripped.replace(/<\/body>/iu, `${SIAVOICE_WIDGET_TAG}\n</body>`);
};

/**
 * @returns {string[]}
 */
const listHtmlFiles = () => {
  const out = [];
  /**
   * @param {string} dir
   */
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory() && SKIP_DIR_NAMES.has(entry.name)) {
        continue;
      }
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (entry.isFile() && entry.name.endsWith(".html")) {
        out.push(full);
      }
    }
  };
  walk(ROOT);
  return out.sort();
};

/**
 * @param {{ check?: boolean }} [options]
 * @returns {{ changed: string[], missing: string[] }}
 */
const syncSiavoiceWidget = (options = {}) => {
  const check = options.check === true;
  /** @type {string[]} */
  const changed = [];
  /** @type {string[]} */
  const missing = [];

  for (const file of listHtmlFiles()) {
    const rel = path.relative(ROOT, file).replace(/\\/gu, "/");
    if (shouldSkipSiavoiceSync(rel)) {
      continue;
    }
    const html = fs.readFileSync(file, "utf8");
    if (!/<\/body>/iu.test(html)) {
      continue;
    }
    const next = ensureSiavoiceWidget(html);
    if (next !== html) {
      missing.push(rel);
      if (!check) {
        fs.writeFileSync(file, next);
        changed.push(rel);
      }
    }
  }

  return { changed, missing };
};

const main = () => {
  const check = process.argv.includes("--check");
  const result = syncSiavoiceWidget({ check });
  if (check) {
    if (result.missing.length > 0) {
      console.error(
        `sync-siavoice-widget: ${result.missing.length} page(s) missing the widget tag:\n${result.missing.join("\n")}`,
      );
      process.exitCode = 1;
      return;
    }
    console.log("sync-siavoice-widget: every production page already has the widget tag");
    return;
  }
  if (process.argv.includes("--print-changed")) {
    for (const rel of result.changed) {
      console.log(rel);
    }
    console.error(`sync-siavoice-widget: updated ${result.changed.length} file(s)`);
    return;
  }
  console.log(`sync-siavoice-widget: updated ${result.changed.length} file(s)`);
};

if (require.main === module) {
  main();
}

module.exports = {
  SIAVOICE_WIDGET_TAG,
  SIAVOICE_WIDGET_RE,
  countWidgetTags,
  ensureSiavoiceWidget,
  listHtmlFiles,
  shouldSkipSiavoiceSync,
  syncSiavoiceWidget,
  widgetIsImmediatelyBeforeBodyClose,
};
