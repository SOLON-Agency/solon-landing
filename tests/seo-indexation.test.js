"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const ROOT = path.join(__dirname, "..");
const SITEMAP = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");

const NOINDEX_PAGES = [
  "client-nou/index.html",
  "oferta/index.html",
  "oferta-mobile/index.html",
  "abonament/bronze/index.html",
  "abonament/silver/index.html",
  "abonament/gold/index.html",
  "mesaj-trimis/index.html",
  "unsubscribe/index.html",
  "unsubscribe/success/index.html",
  "feedback/index.html",
  "confirmare-abonare/index.html",
];

/**
 * @param {string} html
 * @param {string} property
 * @returns {string}
 */
const meta = (html, property) => {
  const match = html.match(new RegExp(`<meta[^>]*(?:name|property)="${property}"[^>]*content="([^"]*)"`, "i"))
    || html.match(new RegExp(`<meta[^>]*content="([^"]*)"[^>]*(?:name|property)="${property}"`, "i"));
  return match ? match[1] : "";
};

/**
 * @param {string} html
 * @returns {string}
 */
const canonical = (html) => {
  const match = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/i);
  return match ? match[1] : "";
};

test("utility and off-site pages are noindex and stay out of the sitemap", () => {
  for (const rel of NOINDEX_PAGES) {
    const html = fs.readFileSync(path.join(ROOT, rel), "utf8");
    const robots = meta(html, "robots");
    assert.match(robots, /noindex/i, rel);
    const canon = canonical(html);
    assert.ok(canon.startsWith("https://solon.agency/"), rel);
    assert.equal(meta(html, "og:url"), canon, rel);
    assert.equal(meta(html, "twitter:url"), canon, rel);
    assert.equal(SITEMAP.includes(`<loc>${canon}</loc>`), false, rel);
  }
});

test("confirmation page canonical is its own URL", () => {
  const html = fs.readFileSync(path.join(ROOT, "confirmare-abonare/index.html"), "utf8");
  assert.equal(canonical(html), "https://solon.agency/confirmare-abonare/");
  assert.equal(html.includes("https://solon.agency/abonare"), false);
});

test("newsletter and callback URLs in the sitemap match their canonicals", () => {
  const newsletter = fs.readFileSync(path.join(ROOT, "newsletter.html"), "utf8");
  const telefon = fs.readFileSync(path.join(ROOT, "telefon/index.html"), "utf8");
  assert.equal(canonical(newsletter), "https://solon.agency/newsletter.html");
  assert.equal(meta(newsletter, "robots"), "index,follow");
  assert.match(newsletter, /<h1>Newsletter<\/h1>/);
  assert.equal(canonical(telefon), "https://solon.agency/telefon/");
  assert.ok(SITEMAP.includes("<loc>https://solon.agency/newsletter.html</loc>"));
  assert.ok(SITEMAP.includes("<loc>https://solon.agency/telefon/</loc>"));
  assert.equal(SITEMAP.includes("<loc>https://solon.agency/programare/</loc>"), false);
});
