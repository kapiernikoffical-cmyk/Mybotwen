#!/usr/bin/env node
/**
 * Acceptance verification for Sxlabaura analyzer.
 * Runs two public page analyses + failure cases against a local server.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const BASE = process.env.SXL_BASE || "http://127.0.0.1:3000";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, "..", "docs");

async function analyze(url) {
  const res = await fetch(`${BASE}/api/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url }),
  });
  const json = await res.json();
  return { status: res.status, json };
}

function summarize(name, result) {
  if (!result.ok) {
    return { name, ok: false, error: result.error };
  }
  const buttons = result.desktop.buttons.slice(0, 5).map((b) => ({
    label: b.label,
    fill: b.fill,
    radius: b.radius,
    size: `${b.bounds.width}x${b.bounds.height}`,
  }));
  const sections = result.desktop.sections.map((s) => ({
    id: s.id,
    role: s.role,
    label: s.label,
    bg: `${s.background.kind}:${s.background.color}`,
    size: `${s.bounds.width}x${s.bounds.height}`,
  }));
  return {
    name,
    ok: true,
    finalUrl: result.finalUrl,
    sectionCount: result.desktop.sections.length,
    buttonCount: result.desktop.buttons.length,
    sections,
    buttons,
    promptHead: result.prompt.split("\n").slice(0, 12).join("\n"),
    promptLen: result.prompt.length,
    host: {
      requested: result.host.requestedHostname,
      final: result.host.finalHostname,
      redirected: result.host.redirected,
      ipv4: result.host.final.ipv4,
      ipv6: result.host.final.ipv6,
      lookupAt: result.host.final.lookupAt,
      hostingHint: result.host.final.hostingHint,
    },
    mobileViewport: result.mobile.viewport,
    desktopViewport: result.desktop.viewport,
  };
}

function promptsDiffer(a, b) {
  return a.prompt !== b.prompt;
}

const report = {
  ranAt: new Date().toISOString(),
  base: BASE,
  cases: [],
  comparisons: {},
  failures: [],
};

console.log("Verifying against", BASE);

// Failure: private IP
{
  const { status, json } = await analyze("http://127.0.0.1/");
  report.failures.push({ case: "loopback", status, json });
  console.log("loopback →", status, json.ok === false ? json.error.code : "UNEXPECTED OK");
}

// Failure: invalid scheme
{
  const { status, json } = await analyze("file:///etc/passwd");
  report.failures.push({ case: "file-scheme", status, json });
  console.log("file-scheme →", status, json.ok === false ? json.error.code : "UNEXPECTED OK");
}

const pageA = "https://example.com";
const pageB = "https://www.wikipedia.org";

console.log("Analyzing", pageA, "…");
const a = await analyze(pageA);
report.cases.push(summarize("example.com", a.json));
if (!a.json.ok) {
  console.error("example.com failed", a.json);
  process.exit(1);
}
console.log(
  "example.com OK — sections",
  a.json.desktop.sections.length,
  "buttons",
  a.json.desktop.buttons.length,
);

console.log("Analyzing", pageB, "…");
const b = await analyze(pageB);
report.cases.push(summarize("wikipedia.org", b.json));
if (!b.json.ok) {
  console.error("wikipedia.org failed", b.json);
  process.exit(1);
}
console.log(
  "wikipedia.org OK — sections",
  b.json.desktop.sections.length,
  "buttons",
  b.json.desktop.buttons.length,
);

report.comparisons = {
  promptsDiffer: promptsDiffer(a.json, b.json),
  sectionMapsDiffer:
    JSON.stringify(a.json.desktop.sections.map((s) => s.role + ":" + s.label)) !==
    JSON.stringify(b.json.desktop.sections.map((s) => s.role + ":" + s.label)),
  buttonStylesDiffer:
    JSON.stringify(
      a.json.desktop.buttons.map((x) => [x.label, x.fill, x.radius, x.typography.fontSize]),
    ) !==
    JSON.stringify(
      b.json.desktop.buttons.map((x) => [x.label, x.fill, x.radius, x.typography.fontSize]),
    ),
  dnsHasIpv4: a.json.host.final.ipv4.length > 0 || a.json.host.final.ipv6.length > 0,
  mobileViewportOk:
    a.json.mobile.viewport.width === 390 && a.json.mobile.viewport.height === 844,
  desktopViewportOk:
    a.json.desktop.viewport.width === 1440 && a.json.desktop.viewport.height === 900,
};

// Persist trimmed artifacts (no huge screenshots in markdown)
const examplePrompt = a.json.prompt;
const wikiPrompt = b.json.prompt;

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "verify-report.json"), JSON.stringify(report, null, 2));
fs.writeFileSync(path.join(outDir, "example-com.prompt.txt"), examplePrompt);
fs.writeFileSync(path.join(outDir, "wikipedia.prompt.txt"), wikiPrompt);

// Drop screenshots for a lighter verified doc sample
const lightA = {
  ...a.json,
  desktop: { ...a.json.desktop, screenshotBase64: `[${a.json.desktop.screenshotBase64.length} bytes jpeg base64 omitted]` },
  mobile: { ...a.json.mobile, screenshotBase64: `[${a.json.mobile.screenshotBase64.length} bytes jpeg base64 omitted]` },
};

fs.writeFileSync(
  path.join(outDir, "example-com.analysis.light.json"),
  JSON.stringify(lightA, null, 2),
);

console.log("\nComparisons:", report.comparisons);
console.log("Wrote docs/verify-report.json and prompt samples");

if (!report.comparisons.promptsDiffer || !report.comparisons.sectionMapsDiffer) {
  console.warn("WARNING: analyses look too similar — check pages");
  process.exitCode = 2;
}
