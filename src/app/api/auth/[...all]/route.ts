import type { NextRequest } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Only forward headers BetterAuth and CSRF/origin checks need. Forwarding raw
// incoming headers can include hop-by-hop or forbidden fetch headers (e.g.
// `Expect: 100-continue`), which makes undici throw `NotSupportedError`.
const FORWARD_HEADERS = new Set([
  "accept",
  "accept-language",
  "content-type",
  "cookie",
  "origin",
  "referer",
  "user-agent",
  "x-forwarded-for",
  "x-requested-with",
  "sec-fetch-site",
  "sec-fetch-mode",
  "sec-fetch-dest",
  "sec-fetch-user",
  "sec-ch-ua",
  "sec-ch-ua-mobile",
  "sec-ch-ua-platform",
]);

const HOP_BY_HOP_HEADERS = new Set([
  "connection",
  "content-encoding",
  "content-length",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "te",
  "trailer",
  "transfer-encoding",
  "upgrade",
]);

type RouteParams = { params: Promise<{ all: string[] }> };

/**
 * Proxies /api/auth/* to the Express service that hosts BetterAuth and holds the
 * verified MongoDB Atlas connection. Keeping the browser on this same origin
 * preserves cookies (SameSite=Lax), the Google OAuth callback URL, and JWT
 * issuer/audience without exposing the database to Vercel.
 */
async function proxyAuthRequest(request: NextRequest, context: RouteParams) {
  const upstream = process.env.AUTH_UPSTREAM_URL?.replace(/\/$/, "");
  if (!upstream) {
    return Response.json(
      {
        message:
          "Authentication upstream is not configured. Set AUTH_UPSTREAM_URL in Vercel (or socialserve-client/.env.local) to the Express API URL.",
        code: "AUTH_UPSTREAM_MISSING",
      },
      { status: 503 }
    );
  }

  const { all } = await context.params;
  const incomingUrl = new URL(request.url);
  const targetUrl = new URL(
    `/api/auth/${all.map((segment) => encodeURIComponent(segment)).join("/")}${incomingUrl.search}`,
    upstream
  );

  const forwardHeaders = new Headers();
  request.headers.forEach((value, key) => {
    if (FORWARD_HEADERS.has(key.toLowerCase())) {
      forwardHeaders.set(key, value);
    }
  });
  // Let BetterAuth see the browser's public origin (used for Secure cookies,
  // CSRF/Origin checks, and OAuth redirects).
  forwardHeaders.set("x-forwarded-proto", incomingUrl.protocol.replace(":", ""));
  forwardHeaders.set("x-forwarded-host", incomingUrl.host);

  try {
    const hasBody = request.method !== "GET" && request.method !== "HEAD";
    const upstreamResponse = await fetch(targetUrl, {
      method: request.method,
      headers: forwardHeaders,
      body: hasBody ? await request.arrayBuffer() : undefined,
      redirect: "manual",
      cache: "no-store",
    });

    const responseHeaders = new Headers();
    upstreamResponse.headers.forEach((value, key) => {
      const lower = key.toLowerCase();
      if (HOP_BY_HOP_HEADERS.has(lower) || lower === "set-cookie") return;
      responseHeaders.append(key, value);
    });

    // Preserve every Set-Cookie header (BetterAuth may issue multiple cookies).
    const getSetCookie = (
      upstreamResponse.headers as Headers & { getSetCookie?: () => string[] }
    ).getSetCookie;
    for (const cookie of getSetCookie?.call(upstreamResponse.headers) ?? []) {
      responseHeaders.append("set-cookie", cookie);
    }

    return new Response(upstreamResponse.body, {
      status: upstreamResponse.status,
      statusText: upstreamResponse.statusText,
      headers: responseHeaders,
    });
  } catch (error) {
    console.error("[auth-proxy] Upstream request failed:", error);
    return Response.json(
      {
        message: "Authentication service is temporarily unavailable. Please try again.",
        code: "AUTH_UPSTREAM_ERROR",
      },
      { status: 502 }
    );
  }
}

export const GET = proxyAuthRequest;
export const POST = proxyAuthRequest;
export const PUT = proxyAuthRequest;
export const PATCH = proxyAuthRequest;
export const DELETE = proxyAuthRequest;
export const HEAD = proxyAuthRequest;
export const OPTIONS = proxyAuthRequest;
