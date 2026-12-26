/**
 * Reads social-provider availability from the Express service that hosts
 * BetterAuth. No OAuth secrets are stored on or sent to Vercel.
 */
export async function getSocialProviders(): Promise<{ google: boolean }> {
  const upstream = process.env.AUTH_UPSTREAM_URL?.replace(/\/$/, "");
  if (!upstream) return { google: false };

  try {
    const response = await fetch(`${upstream}/api/auth/providers`, {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return { google: false };
    const data = (await response.json()) as { google?: unknown };
    return { google: Boolean(data?.google) };
  } catch {
    return { google: false };
  }
}
