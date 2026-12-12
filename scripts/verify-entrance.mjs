import assert from "node:assert/strict";
import path from "node:path";
import { chromium } from "@playwright/test";

// Run against a static export: node scripts/verify-entrance.mjs out
const exported = path.resolve(process.argv[2] || "public");
async function serveExport(route) {
  const pathname = decodeURIComponent(new URL(route.request().url()).pathname);
  const file = path.join(
    exported,
    pathname.endsWith("/") ? pathname + "index.html" : pathname,
  );
  try {
    await route.fulfill({ path: file });
  } catch (error) {
    if (!["ENOENT", "EISDIR"].includes(error.code)) throw error;
    await route.fulfill({ status: 404 });
  }
}

const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const [width, height, reducedMotion] of [
    [1440, 900, "no-preference"],
    [390, 844, "no-preference"],
    [320, 640, "reduce"],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      reducedMotion,
    });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.route("https://landing.test/**", serveExport);
    if (reducedMotion !== "reduce")
      await page.addInitScript(() => {
        window.centeringError = Infinity;
        function measure() {
          const mark = document.querySelector(
            ".landing-hero[data-drawing] .hero-symbol",
          );
          const box = mark?.getBoundingClientRect();
          if (
            box &&
            box.width >
              Math.min(innerWidth * 0.54, innerHeight * 0.54, 390) * 0.99
          ) {
            window.centeringError = Math.min(
              window.centeringError,
              Math.hypot(
                box.x +
                  box.width / 2 -
                  document.documentElement.clientWidth / 2,
                box.y + box.height / 2 - innerHeight / 2,
              ),
            );
          }
          if (
            !document.querySelector(
              ".landing-hero[data-entrance-ready]:not([data-drawing])",
            )
          )
            requestAnimationFrame(measure);
        }
        requestAnimationFrame(measure);
      });
    await page.goto("https://landing.test/");
    const hero = page.locator(".landing-hero");
    await page.waitForSelector(".landing-hero[data-entrance-ready]");
    await page.waitForSelector(".landing-hero:not([data-drawing])");
    if (reducedMotion !== "reduce")
      assert.ok(
        await page.evaluate(() => window.centeringError < 2),
        "large logo centered",
      );
    const symbol = await hero.locator(".hero-symbol").boundingBox();
    assert.equal(
      await hero
        .locator("svg g[stroke]")
        .evaluate((el) => getComputedStyle(el).stroke),
      "rgb(17, 17, 17)",
    );
    assert.equal(
      (await hero.locator("canvas.hero-tide").boundingBox()).height,
      height,
    );
    assert.equal(await hero.locator(".hero-actions a").count(), 2);
    assert.ok(
      (await page.locator('#demo input[type="email"]').boundingBox()).width >
        95,
    );
    const slot = await hero.locator(".hero-symbol-slot").boundingBox();
    assert.ok(
      Math.abs(symbol.x - slot.x) < 1 &&
        Math.abs(symbol.width - slot.width) < 1,
    );
    assert.ok(
      await hero
        .locator(".hero-word")
        .first()
        .evaluate(
          (el) =>
            el.getBoundingClientRect().top >=
            el.parentElement.getBoundingClientRect().top - 1,
        ),
    );
    await page.evaluate(
      (h) => scrollTo({ top: h * 0.5, behavior: "instant" }),
      height,
    );
    await page.waitForTimeout(100);
    const midway = await hero.boundingBox();
    assert.ok(
      reducedMotion === "reduce" ? midway.y < -100 : Math.abs(midway.y) < 2,
    );
    const folder = page.locator("#applications");
    await folder.scrollIntoViewIfNeeded();
    assert.equal(await folder.locator(".insert").count(), 3);
    assert.equal(
      await folder.locator("h2").textContent(),
      "Un dossier par société.",
    );
    assert.equal(
      await page.locator(".sale-ruler,.dh-hub,.suite-toolbar").count(),
      0,
    );
    await page.locator(".customer-band").scrollIntoViewIfNeeded();
    assert.equal(
      await page.locator(".client-track ul").first().locator("img").count(),
      7,
    );
    if (reducedMotion !== "reduce") {
      const pause = page.getByRole("checkbox", { name: /pause le défilement/ });
      await pause.check();
      assert.equal(
        await page
          .locator(".client-track")
          .evaluate((el) => getComputedStyle(el).animationPlayState),
        "paused",
      );
    }
    const sale = page.locator("#suite .sale-art");
    await page
      .locator("#suite")
      .evaluate((s) =>
        s.scrollIntoView({ block: "start", behavior: "instant" }),
      );
    await page.waitForTimeout(300);
    for (const name of [
      "Le devis.",
      "La commande.",
      "La facture.",
      "Le règlement.",
      "L’écriture.",
    ]) {
      await page.waitForFunction(
        (t) => document.querySelector(".sale-name")?.textContent === t,
        name,
        { timeout: 3500 },
      );
      if (name !== "L’écriture.") await sale.click({ timeout: 4000 });
    }
    assert.equal(await page.locator(".ledgerbook .legnum").count(), 2);
    await sale.press("ArrowLeft");
    await page.waitForFunction(
      () =>
        document.querySelector(".sale-name")?.textContent === "Le règlement.",
      undefined,
      { timeout: 3500 },
    );
    const steps = page.locator(".sale-timeline button");
    assert.equal(await steps.count(), 5);
    await steps.nth(1).click();
    assert.equal(
      await page.locator(".sale-name").textContent(),
      "La commande.",
    );
    assert.equal(await steps.nth(1).getAttribute("aria-current"), "step");
    await page.locator(".suite-screen").scrollIntoViewIfNeeded();
    await page.locator(".suite-screen").click();
    assert.ok(await page.locator(".screen-modal").isVisible());
    await page.keyboard.press("Escape");
    const ticket = page.locator(".extraction");
    await page.locator("#connect").scrollIntoViewIfNeeded();
    await ticket.waitFor({ state: "visible", timeout: 7500 });
    assert.match(await ticket.locator("strong").innerText(), /121.867,90.DA/);
    if (reducedMotion !== "reduce") {
      await ticket.locator("button").click({ timeout: 6500 });
      await page.waitForFunction(
        () => getComputedStyle(document.querySelector(".scan")).opacity === "1",
      );
    } else assert.ok(await ticket.locator("button").isHidden());
    assert.equal(
      await page.locator(".receipt img").getAttribute("src"),
      "/assets/studio/FA2026-008.png",
    );
    assert.equal(await page.locator(".customer-band header").count(), 0);
    assert.ok(
      await page
        .locator(".landing-flow .page-grain")
        .evaluateAll(
          (els) =>
            els.length >= 3 &&
            els.every((el) => getComputedStyle(el).position === "relative"),
        ),
    );
    assert.equal(await page.locator("#tax .counter").count(), 0);
    assert.ok(
      await page.evaluate(
        () => document.querySelector("#tax").nextElementSibling.id === "assets",
      ),
    );
    const tax = page.locator("#tax");
    await tax.scrollIntoViewIfNeeded();
    assert.equal(await tax.locator(".leaf:not(.cover)").count(), 19);
    await tax.locator(".taxart").click();
    assert.equal(await tax.locator(".leaf:not(.cover)").count(), 7);
    assert.equal(
      await tax.locator(".tax-name").textContent(),
      "Les états financiers.",
    );
    const items = page.locator(".asset-list button");
    const values = [
      "360000DA",
      "60000DA",
      "39000DA",
      "1920000DA",
      "28800000DA",
    ];
    for (const i of [0, 1, 2, 3, 4, 3]) {
      if (reducedMotion === "reduce") await items.nth(i).click();
      else
        await page.locator("#assets").evaluate((root, index) => {
          const travel =
            root.offsetHeight - root.querySelector(".asset-stage").offsetHeight;
          scrollTo({
            top:
              scrollY + root.getBoundingClientRect().top + (travel * index) / 4,
            behavior: "instant",
          });
        }, i);
      await page.waitForFunction(
        (index) =>
          document
            .querySelectorAll(".asset-list button")
            [index].getAttribute("aria-pressed") === "true",
        i,
        { timeout: 3500 },
      );
      assert.equal(
        (await page.locator(".asset-total strong").textContent()).replace(
          /\s/g,
          "",
        ),
        values[i],
      );
    }
    await items.nth(1).click();
    assert.equal(await items.nth(1).getAttribute("aria-pressed"), "true");
    await items.nth(1).press("ArrowRight");
    assert.equal(await items.nth(2).getAttribute("aria-pressed"), "true");
    await page.waitForFunction(
      () =>
        [...document.querySelectorAll(".asset-model")].filter(
          (el) => getComputedStyle(el).visibility === "visible",
        ).length === 1 &&
        getComputedStyle(
          document.querySelector(".asset-model[data-selected=true]"),
        ).opacity === "1",
      undefined,
      { timeout: 3500 },
    );
    assert.equal(await page.locator(".city svg").count(), 1);
    assert.equal(
      await page
        .locator(".year i b:last-child")
        .allTextContents()
        .then((s) => s.join("")),
      "2027",
    );
    assert.deepEqual(
      await page
        .locator(".asset-scene img")
        .evaluateAll((images) =>
          images.map((image) => image.getAttribute("src")),
        ),
      values.map((_, i) => `/assets/studio/${i + 1}.webp`),
    );
    await page.locator("#payroll").scrollIntoViewIfNeeded();
    assert.equal(await page.locator(".days g").count(), 5);
    assert.equal(await page.locator(".slip .hours").textContent(), "40 h");
    if (reducedMotion !== "reduce") {
      assert.equal(await page.locator("#payroll button").count(), 0);
      await page.waitForFunction(
        () => getComputedStyle(document.querySelector(".slip")).opacity === "1",
        undefined,
        { timeout: 8500 },
      );
    }
    await page.locator("#atelier").scrollIntoViewIfNeeded();
    assert.equal(
      await page.locator(".bearing figcaption, .bearing button").count(),
      0,
    );
    assert.equal(await page.locator(".bearing-ring").count(), 3);
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await page.locator(".year").scrollIntoViewIfNeeded();
    if (reducedMotion !== "reduce") await page.waitForTimeout(2450);
    const digits = page.locator(
      reducedMotion === "reduce"
        ? ".year i b:first-child"
        : ".year i b:last-child",
    );
    assert.equal(
      await digits.evaluateAll((nodes) =>
        nodes
          .filter((el) => {
            const a = el.getBoundingClientRect(),
              b = el.closest(".year").getBoundingClientRect();
            return Math.abs(a.top - b.top) < 2;
          })
          .map((el) => el.textContent)
          .join(""),
      ),
      "2027",
    );
    await page.locator(".proof-read").click();
    const reader = page.locator(".proof-reader");
    assert.ok(await reader.isVisible());
    const sheet = reader.locator(".reading-page");
    assert.ok(await sheet.evaluate((el) => el.scrollWidth === el.clientWidth));
    await reader.getByRole("button", { name: "Agrandir la page" }).click();
    assert.ok(await sheet.evaluate((el) => el.scrollWidth > el.clientWidth));
    await reader.getByRole("button", { name: "Réduire la page" }).click();
    await reader.getByRole("button", { name: "Page suivante" }).click();
    assert.equal(
      await reader.locator("img").getAttribute("src"),
      "/assets/studio/engagement-2.png",
    );
    assert.ok(
      await reader.evaluate((el) => el.contains(document.activeElement)),
    );
    await page.keyboard.press("ArrowLeft");
    assert.equal(
      await reader.locator("img").getAttribute("src"),
      "/assets/studio/engagement-1.png",
    );
    await page.keyboard.press("Escape");
    assert.ok(await reader.isHidden());
    await page.locator(".site-footer").scrollIntoViewIfNeeded();
    assert.ok(await page.locator(".site-footer").isVisible());
    assert.deepEqual(errors, []);
    console.log(width, reducedMotion, "OK");
    await page.close();
  }

  // With late hydration the fallback title must not be hidden a second time.
  const slow = await browser.newPage({
    viewport: { width: 1280, height: 800 },
  });
  let release;
  const scriptsReady = new Promise((resolve) => {
    release = resolve;
  });
  await slow.route("https://landing.test/**", async (route) => {
    const url = new URL(route.request().url());
    if (url.pathname.endsWith(".js")) await scriptsReady;
    await serveExport(route);
  });
  await slow.goto("https://landing.test/", { waitUntil: "commit" });
  await slow.waitForFunction(() => {
    const title = document.querySelector(".hero-word");
    return (
      title &&
      document.fonts.status === "loaded" &&
      performance.now() > 3200 &&
      getComputedStyle(title).opacity === "1"
    );
  });
  await slow.evaluate(() => {
    window.restarted = false;
    const hero = document.querySelector(".landing-hero");
    const observer = new MutationObserver(() => {
      if (hero.hasAttribute("data-drawing")) window.restarted = true;
    });
    observer.observe(hero, { attributes: true });
  });
  release();
  await slow.waitForSelector(".landing-hero[data-entrance-ready]");
  assert.equal(await slow.evaluate(() => window.restarted), false);
  console.log("Late hydration OK");
  await slow.close();
} finally {
  await browser.close();
}
