import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Users } from "lucide-react";
import { getServerSession } from "@/lib/auth-session";
import { getSocialProviders } from "@/lib/auth-providers";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to SocialServe to join and manage community events.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string; registered?: string; error?: string | string[] }>;
}) {
  const session = await getServerSession();
  const params = await searchParams;
  const callbackUrl =
    typeof params.callbackUrl === "string" && params.callbackUrl.startsWith("/")
      ? params.callbackUrl
      : "/";
  // BetterAuth appends its own `error` to errorCallbackURL (/login?error=google),
  // which results in repeated ?error= params parsed by Next.js as string[].
  const errorValues = Array.isArray(params.error) ? params.error : [params.error];
  const oauthError =
    errorValues.filter((value): value is string => typeof value === "string").at(-1) ?? undefined;
  const { google: googleEnabled } = await getSocialProviders();

  if (session) {
    redirect(callbackUrl);
  }

  return (
    <main className="hero-surface grain-overlay relative overflow-hidden">
      <div className="hero-ambient hero-ambient-a" aria-hidden="true" />
      <div className="hero-ambient hero-ambient-b" aria-hidden="true" style={{ top: "10%", right: "-4%" }} />
      <div className="mx-auto flex w-full max-w-7xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8 lg:py-14 relative">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/70 bg-white/70 shadow-[0_28px_70px_-30px_rgba(18,61,50,0.28)] backdrop-blur-md dark:border-border/70 dark:bg-card/75 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative hidden min-h-[560px] flex-col justify-between overflow-hidden bg-[#123D32] px-10 py-12 text-[#F7F5EE] lg:flex">
            <div className="absolute inset-0 opacity-25" aria-hidden="true" style={{ backgroundImage: "radial-gradient(circle at 15% 20%, #D9F36A 0, transparent 28%), radial-gradient(circle at 80% 10%, #ffffff 0, transparent 20%), radial-gradient(circle at 75% 80%, #D9F36A 0, transparent 25%)" }} />
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#D9F36A]/20 blur-3xl soft-pulse" aria-hidden="true" />
            <div className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-primary/40 blur-3xl drift" aria-hidden="true" />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-[#D9F36A]">
                <Users className="h-4 w-4" />
                Welcome back
              </span>
              <h1 className="mt-6 font-display text-4xl font-semibold leading-tight text-balance xl:text-5xl">
                Your community is counting on you.
              </h1>
              <p className="mt-5 max-w-sm text-base leading-8 text-[#F7F5EE]/78">
                Log in to join local events, create your own initiatives, and keep track of the impact you are making with SocialServe.
              </p>
            </div>
            <div className="relative space-y-3 text-sm text-[#F7F5EE]/88">
              <p className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm">Discover upcoming community events near you.</p>
              <p className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm">Create and manage initiatives that matter.</p>
              <p className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm">Keep your volunteer journey in one place.</p>
            </div>
          </div>
          <div className="flex items-center bg-white/50 px-6 py-8 dark:bg-transparent sm:px-10 sm:py-12">
            <LoginForm callbackUrl={callbackUrl} googleEnabled={googleEnabled} oauthError={oauthError} />
          </div>
        </div>
      </div>
    </main>
  );
}
