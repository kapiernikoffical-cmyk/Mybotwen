import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

function jsonError(
  code: string,
  message: string,
  status: number,
  details?: string,
) {
  return NextResponse.json(
    {
      ok: false,
      error: { code, message, details },
    },
    { status },
  );
}

export async function POST(req: NextRequest) {
  try {
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return jsonError(
        "INVALID_URL",
        'JSON body လိုအပ်သည်။ { "url": "https://..." }',
        400,
      );
    }

    const url =
      typeof body === "object" &&
      body !== null &&
      "url" in body &&
      typeof (body as { url: unknown }).url === "string"
        ? (body as { url: string }).url
        : "";

    if (!url.trim()) {
      return jsonError("INVALID_URL", "URL ထည့်သွင်းရန် လိုအပ်သည်။", 400);
    }

    // Dynamic import so module-load failures still return JSON.
    const { analyzeUrl } = await import("@/lib/analyzer/browser");
    const result = await analyzeUrl(url);

    if (!result.ok) {
      const status =
        result.error.code === "INVALID_URL" || result.error.code === "BLOCKED_DESTINATION"
          ? 400
          : result.error.code === "TIMEOUT" || result.error.code === "RESOURCE_LIMIT"
            ? 504
            : 422;
      return NextResponse.json(result, { status });
    }

    return NextResponse.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Server error";
    console.error("[api/analyze]", message, err instanceof Error ? err.stack : err);
    return jsonError(
      "RENDER_FAILED",
      "Analysis server error — Chromium launch မအောင်မြင်နိုင်သည်။",
      500,
      message,
    );
  }
}
