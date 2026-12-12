import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const origin = new URL(process.argv[2] ?? "http://127.0.0.1:18080");
const canonicalOrigin = "https://kairoreader.com";
const expectedSitemap = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");

function locations(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
}

function request(path) {
  return fetch(new URL(path, origin), { redirect: "manual", signal: AbortSignal.timeout(8000) });
}

const sitemap = await request("/sitemap.xml");
assert.equal(sitemap.status, 200, "sitemap must be served directly");
assert.match(sitemap.headers.get("content-type") ?? "", /xml/i, "sitemap content type");
const canonicalUrls = locations(expectedSitemap);
assert.ok(canonicalUrls.length > 1, "expected a multi-page sitemap");
assert.deepEqual(locations(await sitemap.text()).sort(), [...canonicalUrls].sort(), "sitemap routes");

const titles = new Set();
const assets = new Set();
for (const canonical of canonicalUrls) {
  const url = new URL(canonical);
  assert.equal(url.origin, canonicalOrigin);
  const path = url.pathname;
  const response = await request(path);
  assert.equal(response.status, 200, path);
  assert.match(response.headers.get("content-type") ?? "", /text\/html/i, path);
  const html = await response.text();
  assert.equal(html.match(/<link rel="canonical" href="([^"]+)"/)?.[1], canonical, `${path} canonical`);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1]?.trim();
  assert.ok(title && !titles.has(title), `${path} must have a unique title`);
  titles.add(title);
  assert.match(html, /<div id="root">\s*<(?:div|main)\b/i, `${path} prerendered app`);
  assert.match(html, /<h1\b[^>]*>\s*\S/i, `${path} prerendered heading`);
  const modulePath = html.match(/<script type="module"[^>]*\bsrc="([^"]+)"/)?.[1];
  assert.ok(modulePath?.startsWith("/assets/"), `${path} shipped JS module`);
  assets.add(modulePath);

  if (path !== "/") {
    const slashless = path.slice(0, -1);
    const moved = await request(`${slashless}?probe=1`);
    assert.ok([301, 308].includes(moved.status), `${slashless} must redirect permanently`);
    const location = moved.headers.get("location");
    assert.ok(location, `${slashless} redirect location`);
    assert.equal(new URL(location, origin).href, new URL(`${path}?probe=1`, origin).href);
  }
}

for (const asset of assets) {
  const response = await request(asset);
  assert.equal(response.status, 200, asset);
  assert.match(response.headers.get("content-type") ?? "", /javascript/i, asset);
  await response.body?.cancel();
}

for (const missing of ["/__seo-smoke-missing-page__/", "/assets/__seo-smoke-missing__.js"]) {
  const response = await request(missing);
  assert.equal(response.status, 404, `${missing} must not fall back to the homepage`);
  await response.body?.cancel();
}

console.log(`Production smoke check passed: ${titles.size} prerendered pages, canonical redirects, JS assets, and real 404s.`);
