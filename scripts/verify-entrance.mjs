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
    if (reducedMotion !== "reduce") await page.addInitScript(() => {
      window.centeringError = Infinity;
      function measure() {
        const mark = document.querySelector(".landing-hero[data-drawing] .hero-symbol");
        const box = mark?.getBoundingClientRect();
        if (box && box.width > Math.min(innerWidth * .54, innerHeight * .54, 390) * .99) {
          window.centeringError = Math.min(window.centeringError, Math.hypot(
            box.x + box.width / 2 - document.documentElement.clientWidth / 2,
            box.y + box.height / 2 - innerHeight / 2,
          ));
        }
        if (!document.querySelector(".landing-hero[data-entrance-ready]:not([data-drawing])")) requestAnimationFrame(measure);
      }
      requestAnimationFrame(measure);
    });
    await page.goto("https://landing.test/");
    const hero = page.locator(".landing-hero");
    await page.waitForSelector(".landing-hero[data-entrance-ready]");
    await page.waitForSelector(".landing-hero:not([data-drawing])");
    if (reducedMotion !== "reduce") assert.ok(await page.evaluate(() => window.centeringError < 2), "large logo centered");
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
    const journey = page.locator(".amber-apps-copy");
    assert.equal(await journey.locator("h2").textContent(), "Du devis à la facture.");
    assert.deepEqual(await journey.locator("li").allTextContents(), ["Chiffrer un devis", "Enregistrer la commande", "Facturer le client"]);
    assert.equal(await page.locator(".amber-apps-crest, .card-tide").count(), 0);
    await journey.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => [...document.querySelectorAll(".sale-label")].every(el =>
      Math.abs(el.getBoundingClientRect().top - el.parentElement.getBoundingClientRect().top) < 1));
    await page.locator(".demo-logo-strip").scrollIntoViewIfNeeded();
    const logos = page.locator(".demo-logo-strip img");
    assert.equal(await logos.count(), 16);
    await page.waitForFunction(() => [...document.querySelectorAll(".demo-logo-strip img")].every(img => img.naturalWidth > 0));
    if (reducedMotion !== "reduce") {
      const pause = page.locator(".demo-logo-toggle");
      await pause.click();
      assert.equal(await pause.getAttribute("aria-pressed"), "true");
      await pause.click();
    }
    assert.ok((await page.locator(".demo-logo-strip").boundingBox()).width >= width - 1);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    for (const selector of [".landing-night", ".accounting-scroll-story", ".site-footer"]) {
      assert.equal(await page.locator(selector).evaluate(el => getComputedStyle(el).backgroundColor), "rgb(12, 12, 16)");
    }
    await page.locator(".site-footer").scrollIntoViewIfNeeded();
    assert.ok(await page.locator(".site-footer").isVisible());
    assert.deepEqual(errors, []);
    console.log(width, reducedMotion, "OK");
    await page.close();
  }
} finally {
  await browser.close();
}
