import { headers } from "next/headers";

export type ServerSession = {
  session: {
    id: string;
    userId: string;
    expiresAt: string;
    createdAt: string;
    updatedAt: string;
    token?: string;
  };
  user: {
    id: string;
    name: string;
    email: string;
    emailVerified: boolean;
    image?: string | null;
    createdAt?: string;
    updatedAt?: string;
  };
} | null;

/**
 * Real server-side session check through the same-origin /api/auth/get-session
 * endpoint (proxied to the Express service hosting BetterAuth). Returns null
 * when there is no session or auth is not configured.
 */
export async function getServerSession(): Promise<ServerSession> {
  if (!process.env.AUTH_UPSTREAM_URL) return null;

  try {
    const requestHeaders = await headers();
    const cookie = requestHeaders.get("cookie");
    if (!cookie) return null;

    const host =
      requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
    if (!host) return null;

    const proto =
      requestHeaders.get("x-forwarded-proto") ??
      (host.startsWith("localhost") || host.startsWith("127.0.0.1")
        ? "http"
        : "https");

    const response = await fetch(`${proto}://${host}/api/auth/get-session`, {
      headers: {
        cookie,
        "user-agent": requestHeaders.get("user-agent") ?? "",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("[auth-session] Session check failed:", response.status);
      return null;
    }

    const data = (await response.json()) as ServerSession;
    if (!data?.session || !data?.user) return null;
    return data;
  } catch (error) {
    // Let Next.js handle its dynamic-rendering signal instead of logging a false error.
    if (
      error &&
      typeof error === "object" &&
      "digest" in error &&
      (error as { digest?: unknown }).digest === "DYNAMIC_SERVER_USAGE"
    ) {
      throw error;
    }

    console.error("[auth-session] Failed to read session:", error);
    return null;
  }
}
