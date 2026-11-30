import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    ok: true,
    app: "sxlabaura",
    version: "vercel-chromium-3",
    vercel: Boolean(process.env.VERCEL),
    region: process.env.VERCEL_REGION || null,
    hasLambda: Boolean(process.env.AWS_LAMBDA_FUNCTION_NAME || process.env.LAMBDA_TASK_ROOT),
    time: new Date().toISOString(),
  });
}
