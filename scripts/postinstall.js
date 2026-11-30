/**
 * Install Playwright Chromium for local/dev only.
 * On Vercel we use @sparticuz/chromium instead.
 */
if (process.env.VERCEL) {
  console.log("Skipping Playwright browser download on Vercel.");
  process.exit(0);
}

const { execSync } = require("node:child_process");
try {
  execSync("npx playwright install chromium", { stdio: "inherit" });
} catch (err) {
  console.warn(
    "Playwright Chromium install failed:",
    err instanceof Error ? err.message : err,
  );
  // Do not fail npm install — run `npx playwright install chromium` manually if needed.
  process.exit(0);
}
