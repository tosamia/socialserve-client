import Link from "next/link";
import { cn } from "@/lib/utils";

function SocialServeMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      role="img"
    >
      <defs>
        <linearGradient id="ss-mark-bg" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1F7A53" />
          <stop offset="1" stopColor="#123D32" />
        </linearGradient>
      </defs>
      {/* Base */}
      <rect x="2" y="2" width="44" height="44" rx="14" fill="url(#ss-mark-bg)" />
      <rect x="2.5" y="2.5" width="43" height="43" rx="13.5" stroke="#F7F5EE" strokeOpacity="0.12" />

      {/* Community connection symbol: three nodes linked by a continuous bridge */}
      <path
        d="M15.5 30.5C15.5 26.8 18.2 24.2 21.6 22.8C24.2 21.8 26.2 20.2 26.2 17.8C26.2 15.8 24.7 14.4 22.5 14.4C20.1 14.4 18.4 16 17.8 18.5"
        stroke="#D9F36A"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24.2 25.8C26.2 24.9 28.4 24.2 30.8 24.2C33.8 24.2 36 25.7 36 28.5C36 31.6 33.2 33.8 29.2 33.8C26.4 33.8 24.1 32.8 22.6 31.2"
        stroke="#F7F5EE"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.92"
      />

      {/* Nodes */}
      <circle cx="16.2" cy="31.2" r="4.1" fill="#F7F5EE" />
      <circle cx="16.2" cy="31.2" r="1.7" fill="#2A8A61" />
      <circle cx="31.8" cy="16.8" r="3.8" fill="#D9F36A" />
      <circle cx="31.8" cy="16.8" r="1.5" fill="#123D32" />
      <circle cx="33.2" cy="31.4" r="3.2" fill="#BFE7CF" />
      <circle cx="33.2" cy="31.4" r="1.2" fill="#123D32" />

      {/* Subtle spark (action) */}
      <path d="M11.8 15.5H15.2M13.5 13.8V17.2" stroke="#D9F36A" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function Brand({
  className,
  showTagline = true,
  tone = "default",
  markClassName = "h-11 w-11",
}: {
  className?: string;
  showTagline?: boolean;
  tone?: "default" | "light";
  markClassName?: string;
}) {
  const light = tone === "light";
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-3", className)} aria-label="SocialServe home">
      <span className="relative shrink-0 transition-transform duration-300 group-hover:scale-[1.02] group-active:scale-[0.99]">
        <SocialServeMark className={cn(markClassName, "rounded-[14px] shadow-[0_10px_24px_-12px_rgba(18,61,50,0.6)]")} />
      </span>
      <span className="leading-none">
        <span
          className={cn(
            "font-display text-[1.35rem] font-semibold tracking-tight sm:text-[1.45rem]",
            light ? "text-[#F7F5EE]" : "text-foreground"
          )}
        >
          Social
          <span className={cn(light ? "text-[#D9F36A]" : "text-primary")}>Serve</span>
        </span>
        {showTagline ? (
          <span
            className={cn(
              "mt-1 block text-[10px] font-semibold uppercase tracking-[0.22em]",
              light ? "text-[#F7F5EE]/68" : "text-muted-foreground"
            )}
          >
            Together for good
          </span>
        ) : null}
      </span>
    </Link>
  );
}
