import { NextRequest, NextResponse } from "next/server";
import { analyzeUrl } from "@/lib/analyzer/browser";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 120;

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: {
          code: "INVALID_URL",
          message: "JSON body လိုအပ်သည်။ { \"url\": \"https://...\" }",
        },
      },
      { status: 400 },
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
    return NextResponse.json(
      {
        ok: false,
        error: {
          code: "INVALID_URL",
          message: "URL ထည့်သွင်းရန် လိုအပ်သည်။",
        },
      },
      { status: 400 },
    );
  }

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
}
