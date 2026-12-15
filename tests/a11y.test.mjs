import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { createStaticServer } from "../server.mjs";
import { launchLocalBrowser } from "./check-a11y.mjs";

const require = createRequire(import.meta.url);
const axeSourcePath = require.resolve("axe-core");

async function withPage(viewport, callback) {
  const server = createStaticServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const url = `http://127.0.0.1:${port}/`;

  const browser = await launchLocalBrowser();
  try {
    const page = await browser.newPage({ viewport });
    await page.goto(url, { waitUntil: "networkidle" });
    await page.addScriptTag({ path: axeSourcePath });
    return await callback(page);
  } finally {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }
}

test("desktop view passes axe-core with zero violations", async () => {
  await withPage({ width: 1280, height: 800 }, async (page) => {
    const results = await page.evaluate(() => window.axe.run(document));
    assert.equal(results.violations.length, 0, JSON.stringify(results.violations, null, 2));
  });
});

test("all inputs, images, and buttons expose accessible names and semantics", async () => {
  await withPage({ width: 1280, height: 800 }, async (page) => {
    const audit = await page.evaluate(() => {
      const inputs = Array.from(document.querySelectorAll("input, select"));
      const missingLabels = inputs
        .filter((el) => !el.labels || el.labels.length === 0)
        .map((el) => el.id);

      const img = document.querySelector("img.portal-banner");
      const infoBtn = document.getElementById("infoBtn");
      const mainEl = document.querySelector("main");
      const h1El = document.querySelector("h1");

      return {
        missingLabels,
        imgAlt: img ? img.getAttribute("alt") : "",
        imgLoaded: Boolean(img && img.complete && img.naturalWidth > 0),
        infoAriaLabel: infoBtn ? infoBtn.getAttribute("aria-label") : "",
        infoExpanded: infoBtn ? infoBtn.getAttribute("aria-expanded") : "",
        hasMain: Boolean(mainEl),
        hasH1: Boolean(h1El),
      };
    });

    assert.deepEqual(audit.missingLabels, []);
    assert.ok(audit.imgAlt && audit.imgAlt.length > 10);
    assert.equal(audit.imgLoaded, true);
    assert.equal(audit.infoAriaLabel, "Registration help");
    assert.equal(audit.infoExpanded, "false");
    assert.equal(audit.hasMain, true);
    assert.equal(audit.hasH1, true);
  });
});

test("keyboard tab order shows visible focus and help button toggles aria-expanded", async () => {
  await withPage({ width: 1280, height: 800 }, async (page) => {
    await page.keyboard.press("Tab");
    const firstFocused = await page.evaluate(() => {
      const el = document.activeElement;
      const styles = window.getComputedStyle(el);
      return {
        id: el?.id,
        outlineStyle: styles.outlineStyle,
        outlineWidth: styles.outlineWidth,
      };
    });

    assert.equal(firstFocused.id, "infoBtn");
    assert.notEqual(firstFocused.outlineStyle, "none");
    assert.notEqual(firstFocused.outlineWidth, "0px");

    await page.keyboard.press("Enter");
    assert.equal(await page.getAttribute("#infoBtn", "aria-expanded"), "true");
    assert.equal(await page.isVisible("#helpText"), true);
  });
});

test("form validation announces errors, remains axe-clean, and submits valid data", async () => {
  await withPage({ width: 1280, height: 800 }, async (page) => {
    await page.click("button[type='submit']");

    const focusedId = await page.evaluate(() => document.activeElement?.id);
    assert.equal(focusedId, "fullName");
    assert.equal(await page.getAttribute("#fullName", "aria-invalid"), "true");
    assert.match(await page.textContent("#formFeedback"), /Please fix 4 highlighted fields/);

    const errorStateAxe = await page.evaluate(() => window.axe.run(document));
    assert.equal(errorStateAxe.violations.length, 0);

    await page.fill("#fullName", "Ananya Raman");
    await page.fill("#email", "ananya@college.edu");
    await page.selectOption("#department", "CSE");
    await page.fill("#registerNumber", "CS202601");
    await page.click("button[type='submit']");

    assert.match(
      await page.textContent("#formFeedback"),
      /Registration submitted for Ananya Raman \(CS202601, CSE\)\./
    );
    assert.equal(await page.getAttribute("#formFeedback", "role"), "status");
  });
});

test("mobile viewport (375px) has no horizontal overflow and passes axe-core", async () => {
  await withPage({ width: 375, height: 812 }, async (page) => {
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    assert.equal(overflow, false);

    const results = await page.evaluate(() => window.axe.run(document));
    assert.equal(results.violations.length, 0);
  });
});
