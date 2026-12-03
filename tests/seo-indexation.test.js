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

test("homepage entity graph and manifest icons match published files", () => {
  const home = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const blocks = [...home.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
  const graph = blocks.find((block) => Array.isArray(block["@graph"]));
  assert.ok(graph, "homepage entity graph");
  const org = graph["@graph"].find((node) => node["@type"] === "Organization");
  const site = graph["@graph"].find((node) => node["@type"] === "WebSite");
  assert.equal(org.telephone, "+40774431127");
  assert.equal(org.email, "contact@solon.agency");
  assert.equal(org.address.addressLocality, "Oradea");
  assert.equal(org.address.addressCountry, "RO");
  assert.equal(site["@id"], "https://solon.agency/#website");
  assert.equal(site.publisher["@id"], "https://solon.agency/#organization");
  assert.match(home, /class="skip-link" href="#main"/);
  assert.match(home, /Oradea, str\. Dimitrie Cantemir nr\. 23/);

  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "assets/img/favicon/site.webmanifest"), "utf8"));
  for (const icon of manifest.icons) {
    assert.equal(icon.src.startsWith("/assets/img/favicon/"), true, icon.src);
    assert.equal(fs.existsSync(path.join(ROOT, icon.src.slice(1))), true, icon.src);
  }
  const browserconfig = fs.readFileSync(path.join(ROOT, "assets/img/favicon/browserconfig.xml"), "utf8");
  assert.match(browserconfig, /\/assets\/img\/favicon\/mstile-150x150\.png/);
  assert.equal(fs.existsSync(path.join(ROOT, "assets/img/favicon/mstile-150x150.png")), true);
});

test("blog posts expose a breadcrumb trail and comma-below diacritics", () => {
  const post = fs.readFileSync(path.join(ROOT, "blog/creare-site-avocati/index.html"), "utf8");
  const blocks = [...post.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
  const crumb = blocks.find((block) => block["@type"] === "BreadcrumbList");
  assert.ok(crumb, "missing BreadcrumbList");
  assert.deepEqual(crumb.itemListElement.map((item) => item.name), [
    "Acasă",
    "Blog LegalTech",
    "Creare site pentru avocați: ghid pas cu pas, de la domeniu la lansare",
  ]);
  assert.match(post, /class="skip-link"/);
  assert.match(post, /property="og:locale" content="ro_RO"/);
  assert.match(post, /property="og:image:width" content="1114"/);
  assert.equal(post.includes(">Home<"), false);

  const cedilla = /[\u015E\u015F\u0162\u0163]/;
  for (const rel of [
    "terms/index.html",
    "cookies/index.html",
    "blog/posts/e-factura-pentru-avocati-ghid-integrare.md",
    "blog/e-factura-pentru-avocati-ghid-integrare/index.html",
  ]) {
    assert.equal(cedilla.test(fs.readFileSync(path.join(ROOT, rel), "utf8")), false, rel);
  }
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
