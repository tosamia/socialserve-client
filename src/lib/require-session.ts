import { redirect } from "next/navigation";
import { getServerSession } from "@/lib/auth-session";

export async function requireSession(callbackPath: string) {
  const session = await getServerSession();
  if (!session) {
    redirect(`/login?callbackUrl=${encodeURIComponent(callbackPath)}`);
  }
  return session;
}
