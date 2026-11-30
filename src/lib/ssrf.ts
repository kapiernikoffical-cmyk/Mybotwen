import dns from "node:dns/promises";
import net from "node:net";
import { URL } from "node:url";

/** Returns true when the address is not safe for outbound fetch from the renderer. */
export function isBlockedIp(ip: string): boolean {
  const version = net.isIP(ip);
  if (!version) return true;

  if (version === 4) {
    const parts = ip.split(".").map(Number);
    const [a, b] = parts;
    if (a === 0) return true; // 0.0.0.0/8
    if (a === 10) return true; // 10.0.0.0/8
    if (a === 127) return true; // loopback
    if (a === 169 && b === 254) return true; // link-local / metadata
    if (a === 172 && b >= 16 && b <= 31) return true; // 172.16/12
    if (a === 192 && b === 168) return true; // 192.168/16
    if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT
    if (a >= 224) return true; // multicast / reserved
    return false;
  }

  const normalized = ip.toLowerCase();
  if (normalized === "::" || normalized === "::1") return true;
  if (normalized.startsWith("fc") || normalized.startsWith("fd")) return true; // ULA
  if (normalized.startsWith("fe80")) return true; // link-local
  if (normalized.startsWith("ff")) return true; // multicast
  // IPv4-mapped IPv6
  if (normalized.includes(".")) {
    const mapped = normalized.split(":").pop();
    if (mapped && net.isIPv4(mapped)) return isBlockedIp(mapped);
  }
  return false;
}

export function assertPublicHttpUrl(raw: string): URL {
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    throw Object.assign(new Error("URL ပုံစံ မမှန်ပါ။ http:// သို့မဟုတ် https:// ဖြင့် စတင်ပါ။"), {
      code: "INVALID_URL" as const,
    });
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw Object.assign(new Error("Public HTTP နှင့် HTTPS စာမျက်နှာများသာ လက်ခံသည်။"), {
      code: "INVALID_URL" as const,
    });
  }

  if (!parsed.hostname) {
    throw Object.assign(new Error("Hostname မပါရှိပါ။"), {
      code: "INVALID_URL" as const,
    });
  }

  if (parsed.username || parsed.password) {
    throw Object.assign(new Error("URL ထဲတွင် credentials မထည့်ရ။"), {
      code: "INVALID_URL" as const,
    });
  }

  const host = parsed.hostname.replace(/^\[|\]$/g, "");
  if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local")) {
    throw Object.assign(new Error("Local / private destinations ကို ပိတ်ထားသည်။"), {
      code: "BLOCKED_DESTINATION" as const,
    });
  }

  if (net.isIP(host) && isBlockedIp(host)) {
    throw Object.assign(new Error("Private, loopback, link-local, သို့မဟုတ် metadata IP ကို ပိတ်ထားသည်။"), {
      code: "BLOCKED_DESTINATION" as const,
    });
  }

  return parsed;
}

export async function resolveAndAssertPublicHost(hostname: string): Promise<{
  ipv4: string[];
  ipv6: string[];
}> {
  const host = hostname.replace(/^\[|\]$/g, "");

  if (net.isIP(host)) {
    if (isBlockedIp(host)) {
      throw Object.assign(new Error(`Blocked destination IP: ${host}`), {
        code: "BLOCKED_DESTINATION" as const,
      });
    }
    return net.isIPv4(host)
      ? { ipv4: [host], ipv6: [] }
      : { ipv4: [], ipv6: [host] };
  }

  let ipv4: string[] = [];
  let ipv6: string[] = [];

  try {
    ipv4 = await dns.resolve4(host);
  } catch {
    ipv4 = [];
  }

  try {
    ipv6 = await dns.resolve6(host);
  } catch {
    ipv6 = [];
  }

  if (ipv4.length === 0 && ipv6.length === 0) {
    try {
      const looked = await dns.lookup(host, { all: true, verbatim: true });
      ipv4 = looked.filter((r) => r.family === 4).map((r) => r.address);
      ipv6 = looked.filter((r) => r.family === 6).map((r) => r.address);
    } catch {
      throw Object.assign(new Error(`DNS lookup မအောင်မြင်ပါ: ${host}`), {
        code: "BLOCKED_DESTINATION" as const,
      });
    }
  }

  const all = [...ipv4, ...ipv6];
  if (all.length === 0) {
    throw Object.assign(new Error(`Hostname ကို resolve မရပါ: ${host}`), {
      code: "BLOCKED_DESTINATION" as const,
    });
  }

  for (const ip of all) {
    if (isBlockedIp(ip)) {
      throw Object.assign(
        new Error(`Hostname ${host} သည် private/metadata address (${ip}) သို့ resolve ဖြစ်သည်။`),
        { code: "BLOCKED_DESTINATION" as const },
      );
    }
  }

  return { ipv4, ipv6 };
}

export function isBlockedUrlString(raw: string): boolean {
  try {
    const u = new URL(raw);
    if (u.protocol !== "http:" && u.protocol !== "https:") return true;
    const host = u.hostname.replace(/^\[|\]$/g, "");
    if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local")) {
      return true;
    }
    if (net.isIP(host) && isBlockedIp(host)) return true;
    return false;
  } catch {
    return true;
  }
}
