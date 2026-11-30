import type { NextConfig } from "next";

const chromiumBin = "./node_modules/@sparticuz/chromium/bin/**";

const nextConfig: NextConfig = {
  // Keep Chromium out of the webpack bundle; include its bin assets in the function trace.
  serverExternalPackages: ["playwright-core", "@sparticuz/chromium", "playwright"],
  outputFileTracingIncludes: {
    "/api/analyze": [chromiumBin],
    "/src/app/api/analyze/route": [chromiumBin],
    "src/app/api/analyze/route": [chromiumBin],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "4mb",
    },
  },
};

export default nextConfig;
