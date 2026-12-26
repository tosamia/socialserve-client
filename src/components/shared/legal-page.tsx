import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

type LegalPageProps = {
  title: string;
  description: string;
  updated: string;
  sections: LegalSection[];
};

export function LegalPage({ title, description, updated, sections }: LegalPageProps) {
  return (
    <main className="hero-surface grain-overlay relative overflow-hidden">
      <div className="hero-ambient hero-ambient-a" aria-hidden="true" />
      <div className="hero-ambient hero-ambient-b" aria-hidden="true" style={{ top: "12%", right: "-6%" }} />
      <div className="relative mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to SocialServe
        </Link>

        <div className="mt-8 rounded-[2rem] border border-white/70 bg-white/75 p-6 shadow-[0_28px_70px_-30px_rgba(18,61,50,0.28)] backdrop-blur-md dark:border-border/70 dark:bg-card/80 sm:p-10 lg:p-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary dark:bg-card/60">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            SocialServe legal
          </span>
          <h1 className="mt-5 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-base leading-7 text-muted-foreground">{description}</p>
          <p className="mt-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Last updated: {updated}
          </p>

          <div className="mt-10 space-y-9">
            {sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="font-display text-xl font-semibold text-foreground">{section.heading}</h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-7 text-muted-foreground">
                    {paragraph}
                  </p>
                ))}
                {section.bullets ? (
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-muted-foreground">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-border/70 pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>Questions about this document? Contact the address listed in the site footer.</p>
            <div className="flex gap-4">
              <Link href="/privacy" className="font-medium text-primary hover:underline">Privacy Policy</Link>
              <Link href="/terms" className="font-medium text-primary hover:underline">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
