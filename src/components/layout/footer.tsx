import Link from "next/link";
import { Mail, MapPin, Heart, ArrowUpRight } from "lucide-react";
import { Brand } from "@/components/shared/brand";

const platformLinks = [
  { href: "/upcoming-events", label: "Upcoming Events" },
  { href: "/create-event", label: "Create an Event" },
  { href: "/manage-events", label: "Manage Events" },
];

const accountLinks = [
  { href: "/login", label: "Log in" },
  { href: "/register", label: "Create account" },
  { href: "/profile", label: "Your profile" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border/70 bg-gradient-to-b from-[#EDF4EF] to-[#E7EFEB] dark:from-[#121C19] dark:to-[#0F1917]">
      <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#D9F36A]/20 blur-3xl" aria-hidden="true" />
      <div className="absolute left-10 bottom-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16 relative">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.6fr_0.6fr_0.9fr] lg:gap-12">
          <div className="space-y-5">
            <Brand />
            <p className="max-w-sm text-sm leading-7 text-muted-foreground">
              SocialServe helps people discover local social development events and turn good intentions into real community impact.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-white/70 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur-sm dark:bg-card/60">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              <span>Built for communities everywhere</span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Platform</h3>
            <ul className="mt-4 space-y-3">
              {platformLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary">
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Account</h3>
            <ul className="mt-4 space-y-3">
              {accountLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary">
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">A small act matters</h3>
            <p className="mt-4 max-w-sm text-sm leading-7 text-muted-foreground">
              Join neighbors, volunteers, and organizers making cities cleaner, kinder, and healthier.
            </p>
            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-border/70 bg-white/70 p-4 shadow-sm backdrop-blur-sm dark:bg-card/60">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Mail className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Say hello</p>
                <a href="mailto:samiasamian2003@gmail.com" className="text-sm text-foreground transition-colors hover:text-primary">samiasamian2003@gmail.com</a>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <a
                href="https://x.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SocialServe on X"
                title="Follow us on X"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border/70 bg-white/70 text-foreground transition-colors hover:bg-primary/10 hover:text-primary dark:bg-card/60"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border/80 pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p>&copy; {new Date().getFullYear()} SocialServe. All rights reserved.</p>
            <Link href="/privacy" className="transition-colors hover:text-primary">Privacy Policy</Link>
            <Link href="/terms" className="transition-colors hover:text-primary">Terms of Service</Link>
          </div>
          <p className="flex items-center gap-1.5">
            Made with <Heart className="h-3.5 w-3.5 fill-primary text-primary" aria-hidden="true" /> for community impact
          </p>
        </div>
      </div>
    </footer>
  );
}
