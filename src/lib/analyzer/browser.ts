import type { Browser, BrowserContext, Page, Route } from "playwright-core";
import { assertPublicHttpUrl, isBlockedIp, isBlockedUrlString, resolveAndAssertPublicHost } from "../ssrf";
import { buildHostInfo } from "../dns";
import { getExtractFunction } from "./extract-script";
import { buildPrompt } from "../prompt";
import { VIEWPORTS, type AnalysisResult, type ButtonStateStyles, type ResponsiveDiff, type SectionInfo, type ViewportCapture } from "../types";

const NAV_TIMEOUT_MS = 25_000;
const ANALYSIS_BUDGET_MS = 90_000;
const MAX_BYTES = 40 * 1024 * 1024; // 40MB resource budget across requests
const FONT_WAIT_MS = 8_000;

/**
 * Prefer Lambda signals. Also treat VERCEL_REGION as serverless (set in Vercel
 * functions, not by a typical local `vercel env pull`).
 */
function isServerlessRuntime(): boolean {
  if (process.env.SXL_BROWSER === "serverless") return true;
  if (process.env.SXL_BROWSER === "local") return false;
  return Boolean(
    process.env.AWS_LAMBDA_FUNCTION_NAME ||
      process.env.LAMBDA_TASK_ROOT ||
      process.env.VERCEL_REGION,
  );
}

let browserPromise: Promise<Browser> | null = null;

async function getBrowser(): Promise<Browser> {
  const { chromium } = await import("playwright-core");

  if (isServerlessRuntime()) {
    const { default: serverlessChromium } = await import("@sparticuz/chromium");
    const executablePath = await serverlessChromium.executablePath();
    if (!executablePath) {
      throw Object.assign(new Error("Serverless Chromium unpack မအောင်မြင်ပါ။"), {
        code: "RENDER_FAILED" as const,
      });
    }
    return chromium.launch({
      args: [...serverlessChromium.args, "--disable-dev-shm-usage", "--single-process"],
      executablePath,
    });
  }

  if (!browserPromise) {
    // Prefer Playwright-managed Chromium when the full package is available.
    let executablePath: string | undefined;
    try {
      const pw = await import("playwright");
      executablePath = pw.chromium.executablePath();
    } catch {
      executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined;
    }
    browserPromise = chromium.launch({
      headless: true,
      executablePath,
      args: [
        "--disable-dev-shm-usage",
        "--no-sandbox",
        "--disable-gpu",
        "--disable-extensions",
      ],
    });
  }
  return browserPromise;
}

async function assertUrlAllowed(url: string): Promise<URL> {
  const parsed = assertPublicHttpUrl(url);
  await resolveAndAssertPublicHost(parsed.hostname);
  return parsed;
}

async function installNetworkGuard(context: BrowserContext, bytesRef: { used: number }): Promise<void> {
  await context.route("**/*", async (route: Route) => {
    const req = route.request();
    const url = req.url();

    if (url.startsWith("data:") || url.startsWith("blob:")) {
      return route.continue();
    }

    if (isBlockedUrlString(url)) {
      return route.abort("blockedbyclient");
    }

    try {
      const hostname = new URL(url).hostname;
      // Resolve and block private targets for subresources & redirects
      const resolved = await resolveAndAssertPublicHost(hostname);
      for (const ip of [...resolved.ipv4, ...resolved.ipv6]) {
        if (isBlockedIp(ip)) {
          return route.abort("blockedbyclient");
        }
      }
    } catch {
      return route.abort("blockedbyclient");
    }

    // Approximate size budget via Content-Length when present after response — pre-check request only
    if (bytesRef.used > MAX_BYTES) {
      return route.abort("blockedbyclient");
    }

    return route.continue();
  });

  context.on("response", async (response) => {
    try {
      const headers = response.headers();
      const len = Number(headers["content-length"] || 0);
      if (!Number.isNaN(len) && len > 0) bytesRef.used += len;
    } catch {
      // ignore
    }
  });
}

async function waitForFontsAndSettle(page: Page): Promise<void> {
  try {
    await page.evaluate(async (timeoutMs) => {
      const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
      if (fonts?.ready) {
        await Promise.race([
          fonts.ready,
          new Promise((resolve) => setTimeout(resolve, timeoutMs)),
        ]);
      }
    }, FONT_WAIT_MS);
  } catch {
    // ignore font wait failures
  }

  // Bounded settle: wait for network idle briefly, then fixed paint delay
  try {
    await page.waitForLoadState("networkidle", { timeout: 5_000 });
  } catch {
    // pages with long polling may never idle
  }
  await page.waitForTimeout(400);
}

async function captureButtonStates(
  page: Page,
  buttonPaths: string[],
): Promise<Array<{ hover: ButtonStateStyles | "Unavailable"; focusVisible: ButtonStateStyles | "Unavailable" }>> {
  const results: Array<{
    hover: ButtonStateStyles | "Unavailable";
    focusVisible: ButtonStateStyles | "Unavailable";
  }> = [];

  for (const path of buttonPaths) {
    let hover: ButtonStateStyles | "Unavailable" = "Unavailable";
    let focusVisible: ButtonStateStyles | "Unavailable" = "Unavailable";

    try {
      const locator = page.locator(path).first();
      if ((await locator.count()) === 0) {
        results.push({ hover, focusVisible });
        continue;
      }

      // Hover without click/navigation
      await locator.scrollIntoViewIfNeeded({ timeout: 1_500 }).catch(() => undefined);
      await locator.hover({ timeout: 1_500, force: true }).catch(() => undefined);
      hover = await locator
        .evaluate((el) => {
          const s = window.getComputedStyle(el);
          return {
            background: s.backgroundColor,
            color: s.color,
            border: `${s.borderTopWidth} ${s.borderTopStyle} ${s.borderTopColor}`,
            boxShadow: s.boxShadow,
            outline: s.outline,
            transform: s.transform,
          };
        })
        .catch(() => "Unavailable" as const);

      // Keyboard focus without activating
      await locator
        .evaluate((el) => {
          if (el instanceof HTMLElement) el.focus({ preventScroll: true });
        })
        .catch(() => undefined);

      focusVisible = await locator
        .evaluate((el) => {
          const s = window.getComputedStyle(el);
          return {
            background: s.backgroundColor,
            color: s.color,
            border: `${s.borderTopWidth} ${s.borderTopStyle} ${s.borderTopColor}`,
            boxShadow: s.boxShadow,
            outline: `${s.outlineWidth} ${s.outlineStyle} ${s.outlineColor}`,
            transform: s.transform,
          };
        })
        .catch(() => "Unavailable" as const);

      // Blur to reset
      await page.evaluate(() => {
        const active = document.activeElement;
        if (active instanceof HTMLElement) active.blur();
      });
      await page.mouse.move(0, 0);
    } catch {
      // leave Unavailable
    }

    results.push({ hover, focusVisible });
  }

  return results;
}

function buildResponsiveDiffs(
  desktop: ViewportCapture,
  mobile: ViewportCapture,
): ResponsiveDiff[] {
  const diffs: ResponsiveDiff[] = [];
  const mobileByLabel = new Map(mobile.sections.map((s) => [s.label + "|" + s.role, s]));

  for (const d of desktop.sections) {
    const m = mobileByLabel.get(d.label + "|" + d.role) || mobile.sections.find((s) => s.role === d.role && s.label === d.label);
    // Match by role+order index if needed
    const mAlt =
      m ||
      mobile.sections.find(
        (s, i) =>
          s.role === d.role &&
          Math.abs(i - desktop.sections.findIndex((x) => x.id === d.id)) <= 1,
      );
    if (!mAlt) continue;

    const changes: string[] = [];
    if (Math.abs(d.bounds.width - mAlt.bounds.width) > 24) {
      changes.push(
        `Width ${d.bounds.width}px (desktop) → ${mAlt.bounds.width}px (mobile).`,
      );
    }
    if (Math.abs(d.bounds.height - mAlt.bounds.height) > 40) {
      changes.push(
        `Height ${d.bounds.height}px (desktop) → ${mAlt.bounds.height}px (mobile).`,
      );
    }
    if (d.columns !== mAlt.columns) {
      changes.push(`Columns ${d.columns} → ${mAlt.columns}.`);
    }
    if (d.typography.fontSize !== mAlt.typography.fontSize) {
      changes.push(
        `Font size ${d.typography.fontSize} → ${mAlt.typography.fontSize}.`,
      );
    }
    if (d.padding.left !== mAlt.padding.left || d.padding.right !== mAlt.padding.right) {
      changes.push(
        `Horizontal padding ${d.padding.left}/${d.padding.right}px → ${mAlt.padding.left}/${mAlt.padding.right}px.`,
      );
    }
    if (d.background.color !== mAlt.background.color) {
      changes.push(`Background color ${d.background.color} → ${mAlt.background.color}.`);
    }

    // Exact breakpoint claimed only when an accessible CSS media rule supports it.
    // Stylesheet media matching is not asserted here, so keep null.
    const claimedBreakpoint: string | null = null;

    if (changes.length) {
      diffs.push({ sectionId: d.id, changes, claimedBreakpoint });
    }
  }

  return diffs;
}

async function analyzeViewport(
  context: BrowserContext,
  targetUrl: string,
  viewport: (typeof VIEWPORTS)[number],
): Promise<ViewportCapture> {
  const page = await context.newPage();
  await page.setViewportSize({ width: viewport.width, height: viewport.height });

  let response;
  try {
    response = await page.goto(targetUrl, {
      waitUntil: "domcontentloaded",
      timeout: NAV_TIMEOUT_MS,
    });
  } catch (err) {
    await page.close().catch(() => undefined);
    const message = err instanceof Error ? err.message : "Navigation failed";
    if (/Timeout/i.test(message)) {
      throw Object.assign(new Error("စာမျက်နှာ တင်ရန် အချိန်ကျော်လွန်သွားသည် (timeout)။"), {
        code: "TIMEOUT" as const,
        details: message,
      });
    }
    throw Object.assign(new Error("စာမျက်နှာသို့ သွားရောက်၍ မရပါ။"), {
      code: "NAVIGATION_FAILED" as const,
      details: message,
    });
  }

  // Followed redirects — re-check final URL
  const finalUrl = page.url();
  try {
    await assertUrlAllowed(finalUrl);
  } catch (err) {
    await page.close().catch(() => undefined);
    throw err;
  }

  if (response && response.status() >= 400) {
    const status = response.status();
    await page.close().catch(() => undefined);
    throw Object.assign(new Error(`HTTP ${status} — စာမျက်နှာကို ဖတ်၍ မရပါ။`), {
      code: "NAVIGATION_FAILED" as const,
      details: `status ${status}`,
    });
  }

  await waitForFontsAndSettle(page);

  const capturedAt = new Date().toISOString();
  let extracted;
  try {
    extracted = await page.evaluate(getExtractFunction());
  } catch (err) {
    await page.close().catch(() => undefined);
    throw Object.assign(new Error("DOM/CSS ထုတ်ယူမှု မအောင်မြင်ပါ။"), {
      code: "RENDER_FAILED" as const,
      details: err instanceof Error ? err.message : String(err),
    });
  }

  if (extracted.loginWallHeuristic) {
    await page.close().catch(() => undefined);
    throw Object.assign(
      new Error(
        "Login wall / authentication စာမျက်နှာ ဖြစ်နိုင်သည်။ Public content မရရှိပါ။",
      ),
      { code: "LOGIN_WALL" as const },
    );
  }

  const states = await captureButtonStates(page, extracted.buttonPaths || []);
  const buttons = extracted.buttons.map((b, i) => ({
    ...b,
    hover: states[i]?.hover ?? ("Unavailable" as const),
    focusVisible: states[i]?.focusVisible ?? ("Unavailable" as const),
  }));

  // Prefer full-page locally; on serverless use viewport capture to limit memory/payload.
  const screenshot = await page.screenshot({
    type: "jpeg",
    quality: isServerlessRuntime() ? 45 : 62,
    fullPage: !isServerlessRuntime(),
  });

  await page.close().catch(() => undefined);

  return {
    viewport,
    finalUrl,
    capturedAt,
    screenshotBase64: screenshot.toString("base64"),
    pageWidth: extracted.pageWidth,
    pageHeight: extracted.pageHeight,
    sections: extracted.sections as SectionInfo[],
    buttons,
    pageRules: extracted.pageRules,
  };
}

export async function analyzeUrl(rawUrl: string): Promise<AnalysisResult> {
  const started = Date.now();
  let requested: URL;

  try {
    requested = await assertUrlAllowed(rawUrl.trim());
  } catch (err) {
    const code =
      err && typeof err === "object" && "code" in err
        ? (err as { code: AnalysisResult extends { ok: false } ? never : string }).code
        : "INVALID_URL";
    return {
      ok: false,
      error: {
        code: (code as AnalysisFailureCode) || "INVALID_URL",
        message: err instanceof Error ? err.message : "Invalid URL",
        details: undefined,
      },
    };
  }

  const browser = await getBrowser();
  const closeBrowserAfter = isServerlessRuntime();
  const context = await browser.newContext({
    userAgent:
      "SxlabauraAnalyzer/1.0 (+https://localhost; public-page UI analysis; Playwright)",
    javaScriptEnabled: true,
    bypassCSP: false,
    ignoreHTTPSErrors: false,
    serviceWorkers: "block",
  });

  const bytesRef = { used: 0 };
  await installNetworkGuard(context, bytesRef);

  try {
    if (Date.now() - started > ANALYSIS_BUDGET_MS) {
      throw Object.assign(new Error("Analysis budget exceeded before start."), {
        code: "RESOURCE_LIMIT" as const,
      });
    }

    const desktop = await analyzeViewport(context, requested.toString(), VIEWPORTS[0]);

    if (bytesRef.used > MAX_BYTES) {
      throw Object.assign(new Error("Resource download budget ကျော်သွားသည်။"), {
        code: "RESOURCE_LIMIT" as const,
      });
    }

    if (Date.now() - started > ANALYSIS_BUDGET_MS) {
      throw Object.assign(new Error("Analysis time budget ကျော်သွားသည်။"), {
        code: "TIMEOUT" as const,
      });
    }

    const mobile = await analyzeViewport(context, desktop.finalUrl, VIEWPORTS[1]);

    const host = await buildHostInfo(requested.toString(), desktop.finalUrl);
    const responsiveDiffs = buildResponsiveDiffs(desktop, mobile);
    const analyzedAt = new Date().toISOString();

    const partial = {
      ok: true as const,
      requestedUrl: requested.toString(),
      finalUrl: desktop.finalUrl,
      analyzedAt,
      desktop,
      mobile,
      responsiveDiffs,
      host,
      warnings: [] as string[],
      prompt: "",
    };

    partial.prompt = buildPrompt(partial);

    return partial;
  } catch (err) {
    const code =
      err && typeof err === "object" && "code" in err
        ? String((err as { code: string }).code)
        : "RENDER_FAILED";
    const details =
      err && typeof err === "object" && "details" in err
        ? String((err as { details: string }).details)
        : err instanceof Error
          ? err.message
          : undefined;

    return {
      ok: false,
      error: {
        code: normalizeErrorCode(code),
        message: err instanceof Error ? err.message : "Analysis failed",
        details,
      },
    };
  } finally {
    await context.close().catch(() => undefined);
    if (closeBrowserAfter) {
      await browser.close().catch(() => undefined);
    }
  }
}

type AnalysisFailureCode =
  | "INVALID_URL"
  | "BLOCKED_DESTINATION"
  | "TIMEOUT"
  | "LOGIN_WALL"
  | "NAVIGATION_FAILED"
  | "RENDER_FAILED"
  | "RESOURCE_LIMIT";

function normalizeErrorCode(code: string): AnalysisFailureCode {
  const allowed: AnalysisFailureCode[] = [
    "INVALID_URL",
    "BLOCKED_DESTINATION",
    "TIMEOUT",
    "LOGIN_WALL",
    "NAVIGATION_FAILED",
    "RENDER_FAILED",
    "RESOURCE_LIMIT",
  ];
  return (allowed.includes(code as AnalysisFailureCode)
    ? code
    : "RENDER_FAILED") as AnalysisFailureCode;
}
