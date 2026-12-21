// Browser smoke and accessibility checks for the static toolkit demo.
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const axeModule = require("@axe-core/playwright");
const AxeBuilder = axeModule.default || axeModule;

async function checkAccessibility(page, label) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  const blocking = results.violations.filter((item) =>
    ["critical", "serious"].includes(item.impact),
  );
  if (blocking.length) {
    const details = blocking.flatMap((item) => item.nodes.map((node) => `${item.id}: ${item.help} | ${node.target.join(", ")} | ${node.failureSummary || node.html}`)).join("\n");
    throw new Error(`${label}: axe found serious or critical accessibility issues:\n${details}`);
  }
  console.log(`Accessibility check passed: ${label} (${results.violations.length} non-blocking violation(s)).`);
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const context = await browser.newContext();
    const page = await context.newPage();
    const pageErrors = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));
    const baseUrl = process.env.BASE_URL || "http://127.0.0.1:4173/";

    await page.goto(baseUrl, { waitUntil: "networkidle" });
    assert.match(await page.title(), /Access & Subtitle QA Toolkit/);
    await checkAccessibility(page, "toolkit demo");

    await page.locator("#html-example").click();
    await page.locator("#run-html").click();
    await page.locator("#html-report").waitFor({ state: "visible" });
    assert.ok((await page.locator("#html-report").innerText()).trim().length > 0);

    await page.locator("#tab-subtitles").click();
    await page.locator("#subtitle-example").click();
    await page.locator("#run-subtitles").click();
    await page.waitForTimeout(250);
    if (await page.locator("#subtitle-report").isHidden()) {
      throw new Error(`Subtitle check did not render a report. State: ${await page.locator("#subtitle-state").innerText()}; input length: ${(await page.locator("#subtitle-input").inputValue()).length}; page errors: ${pageErrors.join(" | ") || "none"}`);
    }
    await page.locator("#subtitle-report").waitFor({ state: "visible" });
    assert.ok((await page.locator("#subtitle-report").innerText()).trim().length > 0);
    console.log("Toolkit interactions passed: HTML audit and subtitle validation.");

    await page.locator("#language-toggle").click();
    assert.equal(await page.locator("html").getAttribute("lang"), "fi");

    await page.goto(new URL("legal.html", baseUrl).toString(), { waitUntil: "networkidle" });
    assert.match(await page.locator("h1").first().innerText(), /Tietosuoja|Privacy/i);
    await checkAccessibility(page, "legal page");
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
