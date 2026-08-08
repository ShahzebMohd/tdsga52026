const { chromium } = require("playwright");

const seeds = [54, 55, 56, 57, 58, 59, 60, 61, 62, 63];

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  let total = 0;

  for (const seed of seeds) {
    const url = `https://sanand0.github.io/tdsdata/js_table/?seed=${seed}`;

    await page.goto(url, { waitUntil: "networkidle" });

    const values = await page.locator("table").evaluateAll((tables) =>
      tables.flatMap((table) =>
        Array.from(table.querySelectorAll("td"))
          .map((td) => Number(td.textContent.trim()))
          .filter((n) => !Number.isNaN(n))
      )
    );

    total += values.reduce((a, b) => a + b, 0);
  }

  console.log(`TOTAL: ${total}`);

  await browser.close();
})();
