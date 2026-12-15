import { createRequire } from "node:module";
import { chromium } from "playwright-core";
import { createStaticServer } from "../server.mjs";

const require = createRequire(import.meta.url);
const axeSourcePath = require.resolve("axe-core");

/**
 * Launch Chromium/Edge via playwright-core using locally installed browsers.
 */
export async function launchLocalBrowser() {
  for (const channel of ["chrome", "msedge"]) {
    try {
      return await chromium.launch({ channel, headless: true });
    } catch {
      // Try next available system browser channel.
    }
  }
  throw new Error("Neither Google Chrome nor Microsoft Edge was found to run axe-core.");
}

/**
 * Start the local server, run axe-core on the page, and return the audit report.
 */
export async function runAxeAudit() {
  const server = createStaticServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  const url = `http://127.0.0.1:${address.port}/`;

  let browser;
  try {
    browser = await launchLocalBrowser();
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: "networkidle" });
    await page.addScriptTag({ path: axeSourcePath });
    const results = await page.evaluate(async () => {
      return await window.axe.run(document);
    });
    return results;
  } finally {
    if (browser) {
      await browser.close();
    }
    await new Promise((resolve) => server.close(resolve));
  }
}

const isMain = process.argv[1] && process.argv[1].endsWith("check-a11y.mjs");
if (isMain) {
  const results = await runAxeAudit();
  console.log("=== axe-core Accessibility Audit ===");
  console.log(`Passes     : ${results.passes.length}`);
  console.log(`Violations : ${results.violations.length}`);
  console.log(`Incomplete : ${results.incomplete.length}\n`);

  for (const violation of results.violations) {
    console.log(`[${violation.impact?.toUpperCase() || "UNKNOWN"}] ${violation.id}: ${violation.help}`);
    console.log(`  WCAG / Help URL: ${violation.helpUrl}`);
    for (const node of violation.nodes) {
      console.log(`  - Target: ${node.target.join(", ")}`);
      console.log(`    Detail: ${node.failureSummary}`);
    }
    console.log();
  }

  if (results.violations.length > 0) {
    process.exitCode = 1;
  }
}
