import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function missingAuthConfigResponse() {
  const missing: string[] = [];
  if (!process.env.MONGODB_URI) missing.push("MONGODB_URI");
  if (!process.env.BETTER_AUTH_SECRET) missing.push("BETTER_AUTH_SECRET");
  if (missing.length === 0) return null;

  return Response.json(
    {
      message:
        `Authentication is not configured. Missing environment variable(s): ${missing.join(", ")}. ` +
        "Add them to socialserve-client/.env.local (see .env.example), then restart the Next.js dev server.",
      code: "AUTH_NOT_CONFIGURED",
      missing,
    },
    { status: 503 }
  );
}

export async function GET(request: Request) {
  const misconfigured = missingAuthConfigResponse();
  if (misconfigured) return misconfigured;
  return toNextJsHandler(auth).GET(request);
}

export async function POST(request: Request) {
  const misconfigured = missingAuthConfigResponse();
  if (misconfigured) return misconfigured;
  return toNextJsHandler(auth).POST(request);
}
