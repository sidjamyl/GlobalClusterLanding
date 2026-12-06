import assert from "node:assert/strict";
import path from "node:path";
import { chromium } from "@playwright/test";

// Run against a static export: node scripts/verify-entrance.mjs out
const exported = path.resolve(process.argv[2] || "public");
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const [width, height, reducedMotion] of [[1440, 900, "no-preference"], [390, 844, "no-preference"], [320, 640, "reduce"]]) {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.route("https://landing.test/**", async route => {
      const url = new URL(route.request().url());
      const file = path.join(exported, url.pathname.endsWith("/") ? url.pathname + "index.html" : url.pathname);
      try { await route.fulfill({ path: file }); }
      catch { await route.fulfill({ status: 404 }); }
    });
    await page.goto("https://landing.test/");
    const hero = page.locator(".landing-hero");
    await page.waitForSelector(".landing-hero[data-entrance-ready]");
    await page.waitForSelector(".landing-hero:not([data-drawing])");
    const symbol = await hero.locator(".hero-symbol").boundingBox();
    assert.equal(await hero.locator("svg g[stroke]").evaluate(el => getComputedStyle(el).stroke), "rgb(17, 17, 17)");
    assert.ok((await hero.locator(".hero-tide").boundingBox()).y >= height * .60);
    assert.ok((await hero.locator('input[type="email"]').boundingBox()).width > 95);
    const slot = await hero.locator(".hero-symbol-slot").boundingBox();
    assert.ok(Math.abs(symbol.x - slot.x) < 1 && Math.abs(symbol.width - slot.width) < 1);
    assert.ok(await hero.locator(".hero-word").first().evaluate(el => el.getBoundingClientRect().top >= el.parentElement.getBoundingClientRect().top - 1));
    await page.evaluate(h => scrollTo({top: h * .5, behavior: "instant"}), height);
    await page.waitForTimeout(100);
    const midway = await hero.boundingBox();
    assert.ok(reducedMotion === "reduce" ? midway.y < -100 : Math.abs(midway.y) < 2);
    await page.locator(".dh-hub").scrollIntoViewIfNeeded();
    await page.waitForSelector(".dh-hub-wire");
    assert.equal(await page.locator(".dh-hub-wire").count(), 6);
    await page.waitForFunction(() => !document.querySelector(".hub-char"));
    await page.locator(".demo-logo-strip").scrollIntoViewIfNeeded();
    assert.ok((await page.locator(".demo-logo-strip").boundingBox()).width >= width - 1);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    assert.deepEqual(errors, []);
    console.log(width, reducedMotion, "OK");
    await page.close();
  }
} finally {
  await browser.close();
}
