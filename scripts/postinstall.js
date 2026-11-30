/**
 * Install Playwright Chromium for local/dev only.
 * On Vercel we use @sparticuz/chromium instead — never download browsers there.
 */
if (process.env.VERCEL) {
  console.log("Skipping Playwright browser download on Vercel.");
  process.exit(0);
}

const { execSync } = require("node:child_process");
try {
  // Uses the playwright package from devDependencies when present.
  execSync("npx playwright install chromium", { stdio: "inherit" });
} catch (err) {
  console.warn(
    "Playwright Chromium install failed:",
    err instanceof Error ? err.message : err,
  );
  process.exit(0);
}
