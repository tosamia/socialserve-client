import { headers } from "next/headers";
import { auth } from "@/lib/auth";

/**
 * Real server-side session check (uses BetterAuth session, not a JWT).
 * Returns null when there is no session. Also returns null if auth is not
 * configured (e.g. missing MONGODB_URI during build) so pages can render;
 * actual auth operations will fail clearly when configuration is missing.
 */
export async function getServerSession() {
  if (!process.env.MONGODB_URI || !process.env.BETTER_AUTH_SECRET) {
    return null;
  }

  try {
    return await auth.api.getSession({
      headers: await headers(),
    });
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

    // If DB isn't reachable/misconfigured, treat as no session rather than crashing the whole page.
    console.error("[auth-session] Failed to read session:", error);
    return null;
  }
}
