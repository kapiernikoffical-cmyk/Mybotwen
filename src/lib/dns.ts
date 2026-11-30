import { resolveAndAssertPublicHost } from "./ssrf";
import type { DnsRecordSet, HostInfo } from "./types";

function hostingHintFromNotes(hostname: string, ipv4: string[]): string | null {
  // Only name a provider when reverse evidence is reasonably clear from well-known patterns.
  // We avoid guessing from CDN edge IPs alone.
  const h = hostname.toLowerCase();
  if (h.endsWith(".vercel.app") || h === "vercel.app") return "Vercel";
  if (h.endsWith(".netlify.app") || h.endsWith(".netlify.com")) return "Netlify";
  if (h.endsWith(".github.io")) return "GitHub Pages";
  if (h.endsWith(".pages.dev")) return "Cloudflare Pages";
  if (h.endsWith(".web.app") || h.endsWith(".firebaseapp.com")) return "Firebase Hosting";
  if (h.endsWith(".herokuapp.com")) return "Heroku";
  if (h.endsWith(".amazonaws.com") || h.endsWith(".cloudfront.net")) {
    return ipv4.length ? "AWS (hostname evidence)" : "AWS (hostname evidence)";
  }
  if (h.endsWith(".azurewebsites.net") || h.endsWith(".azureedge.net")) return "Azure (hostname evidence)";
  if (h.endsWith(".googleusercontent.com") || h.endsWith(".appspot.com")) return "Google Cloud (hostname evidence)";
  return null;
}

export async function lookupPublicDns(hostname: string): Promise<DnsRecordSet> {
  const lookupAt = new Date().toISOString();
  const notes: string[] = [
    "Public DNS A/AAAA lookup from the analysis server.",
    "A CDN address can belong to the edge network rather than the origin host.",
  ];

  try {
    const { ipv4, ipv6 } = await resolveAndAssertPublicHost(hostname);
    const hostingHint = hostingHintFromNotes(hostname, ipv4);
    if (!hostingHint) {
      notes.push("Hosting provider not named — no reliable hostname evidence.");
    }
    if (ipv4.length === 0) notes.push("No public IPv4 (A) records returned.");
    if (ipv6.length === 0) notes.push("No public IPv6 (AAAA) records returned.");
    return {
      hostname,
      ipv4,
      ipv6,
      lookupAt,
      notes,
      hostingHint,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "DNS lookup failed";
    return {
      hostname,
      ipv4: [],
      ipv6: [],
      lookupAt,
      notes: [...notes, message],
      hostingHint: null,
    };
  }
}

export async function buildHostInfo(
  requestedUrl: string,
  finalUrl: string,
): Promise<HostInfo> {
  const requestedHostname = new URL(requestedUrl).hostname;
  const finalHostname = new URL(finalUrl).hostname;
  const redirected = requestedHostname.toLowerCase() !== finalHostname.toLowerCase();

  const requested = await lookupPublicDns(requestedHostname);
  const final =
    redirected ? await lookupPublicDns(finalHostname) : { ...requested, hostname: finalHostname };

  return {
    requestedHostname,
    finalHostname,
    redirected,
    requested,
    final,
    label: "public DNS results",
  };
}
