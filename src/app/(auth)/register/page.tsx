import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { HeartHandshake, CheckCircle2 } from "lucide-react";
import { getServerSession } from "@/lib/auth-session";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Create account",
  description: "Create your SocialServe account and start joining community events.",
};

export default async function RegisterPage() {
  const session = await getServerSession();
  if (session) {
    redirect("/");
  }

  return (
    <main className="hero-surface grain-overlay relative overflow-hidden">
      <div className="hero-ambient hero-ambient-a" aria-hidden="true" />
      <div className="hero-ambient hero-ambient-b" aria-hidden="true" style={{ top: "10%", right: "-4%" }} />
      <div className="mx-auto flex w-full max-w-7xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8 lg:py-14 relative">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/70 bg-white/70 shadow-[0_28px_70px_-30px_rgba(18,61,50,0.28)] backdrop-blur-md dark:border-border/70 dark:bg-card/75 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative hidden min-h-[620px] flex-col justify-between overflow-hidden bg-[#F0F6F2] px-10 py-12 dark:bg-[#162320] lg:flex">
            <div className="absolute inset-0 opacity-60 dark:opacity-30" aria-hidden="true" style={{ backgroundImage: "radial-gradient(circle at 12% 18%, rgba(217,243,106,0.75) 0, transparent 22%), radial-gradient(circle at 85% 75%, rgba(33,134,90,0.18) 0, transparent 28%)" }} />
            <div className="absolute -right-10 top-16 h-40 w-40 rounded-full bg-primary/10 blur-2xl drift" aria-hidden="true" />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-background/70 px-4 py-1.5 text-sm font-medium text-primary shadow-sm">
                <HeartHandshake className="h-4 w-4" />
                Join SocialServe
              </span>
              <h1 className="mt-6 font-display text-4xl font-semibold leading-tight text-foreground text-balance xl:text-5xl">
                Turn care into action, right where you live.
              </h1>
              <p className="mt-5 max-w-sm text-base leading-8 text-muted-foreground">
                Create an account to join social development events, connect with organizers, and help your community grow stronger.
              </p>
            </div>
            <div className="relative rounded-2xl border border-border/70 bg-background/75 p-6 backdrop-blur-sm shadow-sm">
              <p className="text-sm font-semibold text-foreground">What you can do with an account</p>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                {["Join upcoming community events", "Create and manage your own events", "Track the events you have joined"].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="flex items-center bg-white/50 px-6 py-8 dark:bg-transparent sm:px-10 sm:py-12">
            <RegisterForm />
          </div>
        </div>
      </div>
    </main>
  );
}
