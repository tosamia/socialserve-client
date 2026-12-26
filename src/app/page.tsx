import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CalendarHeart,
  HandHeart,
  MapPinned,
  Users,
  Leaf,
  Heart,
  Droplets,
  ArrowUpRight,
  Sparkles,
  BadgeCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { LatestEventsSection } from "@/components/events/latest-events-section";
import { NewsletterForm } from "@/components/home/newsletter-form";
import { Reveal } from "@/components/shared/reveal";

const features = [
  {
    icon: CalendarHeart,
    title: "Discover what matters nearby",
    description:
      "Browse real community events by place and purpose, from cleanups to donation drives, and find a way to help that fits your day.",
    accent: "bg-[#EAF4EE] text-[#1E6A4A] dark:bg-[#1A332C] dark:text-[#A7E3C7]",
    line: "from-[#21865A] to-[#D9F36A]",
  },
  {
    icon: HandHeart,
    title: "Turn care into a plan",
    description:
      "Organizers can create clear, welcoming events in minutes, so good intentions become something people can actually show up for.",
    accent: "bg-[#FBF6E7] text-[#8A6A1F] dark:bg-[#2A271B] dark:text-[#F0D98A]",
    line: "from-[#D9B86A] to-[#D9F36A]",
  },
  {
    icon: Users,
    title: "Show up, together",
    description:
      "Join an event, keep track of what you signed up for, and be part of a community that makes local impact feel human and doable.",
    accent: "bg-[#EEF5F0] text-[#2A6B57] dark:bg-[#172A26] dark:text-[#9FD6BF]",
    line: "from-[#5FAF8C] to-[#D9F36A]",
  },
];

const gallery = [
  {
    src: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1400&q=80",
    alt: "Volunteers smiling and working together outdoors",
    title: "Hands together",
    note: "The best kind of neighborhood energy.",
    size: "lg",
  },
  {
    src: "https://images.unsplash.com/photo-1593113630400-ea4288922497?auto=format&fit=crop&w=900&q=80",
    alt: "Volunteers sorting donated food and supplies",
    title: "Care, organized",
    note: "Small efforts, real support.",
    size: "sm",
  },
  {
    src: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=900&q=80",
    alt: "Volunteers picking up litter in a park",
    title: "Cleaner streets",
    note: "A few hours can change a place.",
    size: "sm",
  },
  {
    src: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1400&q=80",
    alt: "Hands planting a small green seedling in soil",
    title: "Growing hope",
    note: "Planting something that lasts.",
    size: "wide",
  },
];

export default function HomePage() {
  return (
    <main className="overflow-x-hidden">
      {/* HERO */}
      <section className="hero-surface grain-overlay relative overflow-hidden">
        <div className="hero-ambient hero-ambient-a" aria-hidden="true" />
        <div className="hero-ambient hero-ambient-b" aria-hidden="true" />
        <div className="absolute left-[38%] top-24 hidden h-40 w-40 rounded-full border border-primary/10 lg:block" aria-hidden="true" />
        <div className="absolute left-[40%] top-28 hidden h-32 w-32 rounded-full border border-[#D9F36A]/50 lg:block" aria-hidden="true" />

        <div className="mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 sm:pb-20 sm:pt-12 lg:px-8 lg:pb-24 lg:pt-16">
          <div className="grid items-end gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
            {/* Left: editorial copy */}
            <Reveal className="relative z-10 max-w-2xl pb-2 lg:pb-10" y={20}>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/72 px-4 py-1.5 text-sm font-medium text-primary shadow-sm backdrop-blur-sm dark:bg-card/60">
                  <span className="inline-block h-2 w-2 rounded-full bg-[#CBE85A] shadow-[0_0_0_4px_rgba(217,243,106,0.25)]" />
                  The community action platform
                </span>
                <span className="hidden text-sm text-muted-foreground sm:inline-flex items-center gap-2">
                  <MapPinned className="h-4 w-4 text-primary/70" />
                  Local. Human. Real.
                </span>
              </div>

              <p className="mt-8 font-display text-[clamp(2.6rem,6vw,4.8rem)] font-semibold leading-[0.96] tracking-[-0.035em] text-foreground text-balance">
                Show up for
                <span className="block">your{" "}
                  <span className="relative inline-block text-primary">
                    <span className="relative z-10">neighborhood</span>
                    <svg className="absolute -bottom-1 left-0 z-0 h-[0.55em] w-full text-[#D9F36A]/80" viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M2 14C35 8 70 6 110 9C145 12 175 10 198 6" fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
                    </svg>
                  </span>
                  .
                </span>
              </p>

              <p className="mt-7 max-w-xl text-[1.05rem] leading-8 text-muted-foreground sm:text-lg">
                SocialServe brings people together around the causes that make life better close to home&mdash;cleaner parks, shared food, planted trees, and neighbors helping neighbors.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button asChild size="lg" className="min-w-[190px]">
                  <Link href="/upcoming-events">
                    Explore events
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="min-w-[190px] bg-white/55 dark:bg-card/40">
                  <Link href="/create-event">Host an event</Link>
                </Button>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-border/70 pt-7">
                <div className="flex -space-x-3">
                  {[
                    "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=100&h=100&q=70",
                    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=70",
                    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=70",
                    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=100&h=100&q=70",
                  ].map((src, i) => (
                    <div key={i} className="relative h-11 w-11 overflow-hidden rounded-full border-[3px] border-[#F7F5EE] bg-muted shadow-sm dark:border-[#111A17]">
                      <Image src={src} alt="" fill className="object-cover" sizes="44px" />
                    </div>
                  ))}
                </div>
                <p className="max-w-[220px] text-sm leading-6 text-muted-foreground">
                  <span className="font-semibold text-foreground">People-powered</span> events that feel welcoming from the start.
                </p>
                <div className="hidden h-10 w-px bg-border/80 sm:block" aria-hidden="true" />
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <BadgeCheck className="h-4 w-4 text-primary" />
                  <span>Free to join &amp; organize</span>
                </div>
              </div>
            </Reveal>

            {/* Right: layered photo composition */}
            <Reveal className="relative" delay={120} y={28}>
              <div className="absolute -inset-8 -z-10 rounded-[3rem] bg-gradient-to-br from-[#D9F36A]/25 via-primary/10 to-transparent blur-2xl" aria-hidden="true" />
              <div className="blob blob-green drift absolute -left-8 top-16 h-28 w-28 opacity-70" aria-hidden="true" />
              <div className="blob blob-lime float-y-slow absolute -right-3 top-6 h-16 w-16 opacity-90" aria-hidden="true" />

              <div className="relative mx-auto max-w-[620px] lg:max-w-none">
                {/* main photo */}
                <div className="group relative ml-auto w-[86%] overflow-hidden rounded-[2.2rem] border border-white/70 bg-muted shadow-[0_32px_70px_-28px_rgba(18,61,50,0.42)] dark:border-border/70">
                  <div className="relative aspect-[4/5] sm:aspect-[5/5.6]">
                    <Image
                      src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=80"
                      alt="Community volunteers gathered together outdoors, smiling"
                      fill
                      priority
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                      sizes="(max-width: 1024px) 90vw, 44vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#123D32]/55 via-[#123D32]/5 to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6">
                      <p className="font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">
                        Real people.
                        <br />
                        Real good.
                      </p>
                      <p className="mt-2 text-sm text-white/80">One afternoon can mean a lot.</p>
                    </div>
                  </div>
                </div>

                {/* overlapping small photo */}
                <div className="absolute -left-2 bottom-16 w-[42%] sm:left-0 sm:bottom-20 sm:w-[40%]">
                  <div className="float-y group relative overflow-hidden rounded-[1.6rem] border-[5px] border-[#F7F5EE] bg-muted shadow-[0_24px_50px_-20px_rgba(18,61,50,0.45)] dark:border-[#111A17]">
                    <div className="relative aspect-[4/5]">
                      {/* Public Domain Mark 1.0: "20231104 volunteers plant trees" by BLMUtah (Flickr) */}
                      <Image
                        src="/images/community-tree-planting.jpg"
                        alt="Community volunteers planting trees together in a park"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        sizes="(max-width: 1024px) 40vw, 18vw"
                      />
                    </div>
                  </div>
                </div>

                {/* floating note card */}
                <div className="absolute -top-2 left-2 sm:left-6 sm:top-4">
                  <div className="float-y-slow rounded-2xl border border-white/80 bg-white/88 px-4 py-3 shadow-[0_18px_40px_-18px_rgba(18,61,50,0.35)] backdrop-blur-md dark:border-border/70 dark:bg-card/92">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1F8F3] text-primary dark:bg-primary/15">
                        <HandHeart className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">Find your cause</p>
                        <p className="text-xs text-muted-foreground">Join an event near you</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* floating lime badge */}
                <div className="absolute -right-1 bottom-8 sm:right-2 sm:bottom-10">
                  <div className="float-y rounded-[1.5rem] bg-[#D9F36A] px-5 py-4 text-[#123D32] shadow-[0_20px_40px_-18px_rgba(18,61,50,0.35)]">
                    <p className="font-display text-2xl font-semibold leading-none">Do good.</p>
                    <p className="mt-1 text-xs font-semibold tracking-wide uppercase opacity-75">Feel good.</p>
                  </div>
                </div>
              </div>

              {/* bottom info strip */}
              <div className="mt-6 ml-auto grid max-w-[86%] grid-cols-3 gap-3">
                {[
                  { icon: CalendarHeart, label: "Easy to join" },
                  { icon: MapPinned, label: "Local impact" },
                  { icon: Users, label: "Made together" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2.5 rounded-2xl border border-white/70 bg-white/70 px-3 py-3 shadow-sm backdrop-blur-sm dark:border-border/60 dark:bg-card/65">
                    <item.icon className="h-4 w-4 shrink-0 text-primary" />
                    <span className="text-xs font-semibold leading-tight text-foreground sm:text-sm">{item.label}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" aria-hidden="true" />
      </section>

            {/* MANIFESTO STRIP */}
      <section className="border-b border-border/60 bg-[#FBFAF6] dark:bg-[#141D1A]">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 md:grid-cols-3 lg:px-8">
          {[
            { icon: Leaf, title: "For the place you live", text: "Small local actions add up to visible change." },
            { icon: Heart, title: "Built on kindness", text: "A welcoming space for volunteers and organizers." },
            { icon: Sparkles, title: "Simple by design", text: "Find an event, show up, make a difference." },
          ].map((item, i) => (
            <Reveal key={item.title} delay={i * 70}>
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/8 text-primary ring-1 ring-primary/10">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{item.title}</p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{item.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* LATEST EVENTS */}
      <section className="section-sage relative overflow-hidden border-b border-border/50">
        <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#D9F36A]/18 blur-3xl" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <LatestEventsSection embedded />
        </div>
      </section>

      {/* WHY SOCIALSERVE */}
      <section className="section-cream relative overflow-hidden">
        <div className="blob blob-lime absolute -right-10 top-16 h-40 w-40 opacity-25 blur-2xl" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <Reveal className="max-w-xl">
              <p className="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                <span className="h-px w-8 bg-primary/50" aria-hidden="true" />
                Why SocialServe
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-foreground text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
                More than a list of events.
                <span className="block text-primary">A place to belong.</span>
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="max-w-xl text-base leading-8 text-muted-foreground lg:ml-auto">
                SocialServe makes community action feel approachable. Discover what is happening nearby, organize something meaningful, and keep showing up for the people and places around you.
              </p>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-12">
            <Reveal className="lg:col-span-5" delay={0}>
              <Card className="card-3d group relative h-full overflow-hidden border-border/60 bg-[#123D32] text-[#F7F5EE] shadow-[0_24px_55px_-24px_rgba(18,61,50,0.45)]">
                <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#D9F36A]/15 blur-2xl" aria-hidden="true" />
                <CardContent className="relative flex h-full flex-col p-7 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D9F36A] text-[#123D32] shadow-sm">
                      <CalendarHeart className="h-7 w-7" />
                    </div>
                    <span className="font-display text-5xl font-semibold leading-none text-white/10">01</span>
                  </div>
                  <p className="mt-10 text-sm font-semibold uppercase tracking-[0.18em] text-[#D9F36A]">Discover</p>
                  <h3 className="mt-3 font-display text-2xl font-semibold leading-tight sm:text-3xl">Find the good happening around you.</h3>
                  <p className="mt-4 max-w-sm text-sm leading-7 text-[#F7F5EE]/75">See real opportunities to volunteer, help, and connect&mdash;all in one place, right where you live.</p>
                  <div className="mt-8 flex items-center gap-2 text-sm font-medium text-[#D9F36A]">
                    <span>Browse events</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </CardContent>
              </Card>
            </Reveal>
            <div className="grid gap-5 lg:col-span-7">
              {features.slice(1).map((feature, index) => (
                <Reveal key={feature.title} delay={(index + 1) * 100}>
                  <Card className="card-3d group h-full border-border/60 bg-white/75 shadow-[0_10px_30px_-18px_rgba(18,61,50,0.18)] backdrop-blur-sm dark:bg-card/70">
                    <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-start sm:p-7">
                      <div className={"flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl " + feature.accent + " shadow-sm ring-1 ring-black/5"}>
                        <feature.icon className="h-6 w-6" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-4">
                          <h3 className="text-xl font-semibold tracking-tight text-foreground">{feature.title}</h3>
                          <span className="font-display text-sm text-muted-foreground/50">0{index + 2}</span>
                        </div>
                        <p className="mt-2 max-w-xl text-sm leading-7 text-muted-foreground">{feature.description}</p>
                        <div className={"mt-5 h-1 w-12 rounded-full bg-gradient-to-r " + feature.line + " transition-all duration-300 group-hover:w-24"} />
                      </div>
                    </CardContent>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT BAND */}
      <section className="impact-surface text-[#F7F5EE]">
        <div className="impact-ring -left-16 top-10 h-56 w-56" aria-hidden="true" />
        <div className="impact-ring right-10 -bottom-16 h-72 w-72" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <Reveal>
              <p className="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#D9F36A]">
                <span className="h-px w-8 bg-[#D9F36A]/60" aria-hidden="true" />
                Community in action
              </p>
              <h2 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
                When neighbors show up,
                <span className="block text-[#D9F36A]">good things grow.</span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-[#F7F5EE]/75">From planting trees to supporting families, SocialServe makes it simple to find your place in the work that matters most close to home.</p>
            </Reveal>
            <Reveal delay={120} className="lg:justify-self-end">
              <div className="grid gap-4 sm:grid-cols-2 lg:max-w-md">
                {[
                  { icon: Leaf, title: "Greener spaces", text: "Plant, clean, and care for the places you share." },
                  { icon: Droplets, title: "Cleaner streets", text: "Simple actions that make neighborhoods feel loved." },
                  { icon: Heart, title: "Kinder communities", text: "Support people through real, local acts of care." },
                  { icon: HandHeart, title: "Hands-on help", text: "Show up where it counts, alongside others." },
                ].map((item) => (
                  <div key={item.title} className="rounded-2xl border border-white/12 bg-white/6 p-4 backdrop-blur-sm">
                    <item.icon className="h-5 w-5 text-[#D9F36A]" />
                    <p className="mt-3 text-sm font-semibold text-[#F7F5EE]">{item.title}</p>
                    <p className="mt-1 text-xs leading-5 text-[#F7F5EE]/65">{item.text}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="section-mint relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="mb-12 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <Reveal className="max-w-2xl">
              <p className="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                <span className="h-px w-8 bg-primary/50" aria-hidden="true" />
                Moments of impact
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
                The feeling of <span className="text-primary">showing up.</span>
              </h2>
              <p className="mt-4 max-w-xl text-base leading-8 text-muted-foreground">Every helping hand tells a story. These are the kinds of moments SocialServe is built to bring to life.</p>
            </Reveal>
            <Reveal delay={80}>
              <Link href="/upcoming-events" className="group inline-flex items-center gap-2 text-sm font-semibold text-primary">
                See what&apos;s happening
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>
          <div className="grid gap-5 md:grid-cols-12 md:grid-rows-2">
            {gallery.map((item, i) => {
              const span = item.size === "lg" ? "md:col-span-7 md:row-span-2 min-h-[340px] md:min-h-[560px]" : item.size === "wide" ? "md:col-span-7 min-h-[260px]" : "md:col-span-5 min-h-[260px]";
              return (
                <Reveal key={item.title} delay={i * 90} className={span}>
                  <figure className={"group relative h-full overflow-hidden rounded-[1.75rem] border border-white/70 bg-muted shadow-[0_20px_45px_-22px_rgba(18,61,50,0.28)] dark:border-border/70 " + span}>
                    <Image src={item.src} alt={item.alt} fill className="object-cover transition-transform duration-700 group-hover:scale-[1.035]" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 50vw" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#123D32]/75 via-[#123D32]/10 to-transparent" />
                    <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <p className={"font-display font-semibold text-white " + (item.size === "lg" ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl")}>{item.title}</p>
                      <p className="mt-1.5 text-sm text-white/80">{item.note}</p>
                    </figcaption>
                  </figure>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* NEWSLETTER + CLOSING CTA */}
      <section className="section-cream relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">
            <Reveal>
              <div className="relative h-full overflow-hidden rounded-[2rem] border border-border/60 bg-white/78 p-8 shadow-[0_20px_50px_-24px_rgba(18,61,50,0.2)] backdrop-blur-sm dark:bg-card/75 sm:p-10">
                <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#D9F36A]/30 blur-2xl" aria-hidden="true" />
                <p className="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                  <span className="h-px w-8 bg-primary/50" aria-hidden="true" />
                  Stay inspired
                </p>
                <h2 className="mt-4 max-w-lg font-display text-3xl font-semibold tracking-tight text-foreground text-balance sm:text-4xl">Good things are happening nearby.</h2>
                <p className="mt-4 max-w-lg text-base leading-8 text-muted-foreground">Get community stories and event ideas in your inbox. No spam, just a little nudge to do some good.</p>
                <NewsletterForm />
                <div className="mt-8 flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary"><Heart className="h-4 w-4" /></div>
                  <span>Built for people who care about where they live.</span>
                </div>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="impact-surface relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border border-[#123D32]/20 p-8 text-[#F7F5EE] shadow-[0_24px_55px_-24px_rgba(18,61,50,0.45)] sm:p-10">
                <div className="impact-ring -right-8 -top-8 h-40 w-40" aria-hidden="true" />
                <div className="relative">
                  <p className="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#D9F36A]">
                    <span className="h-px w-8 bg-[#D9F36A]/60" aria-hidden="true" />
                    Ready when you are
                  </p>
                  <h2 className="mt-4 max-w-md font-display text-3xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-4xl">Be the reason someone feels supported.</h2>
                  <p className="mt-5 max-w-md text-base leading-8 text-[#F7F5EE]/78">Create an event, join a cause, or bring a friend. Small steps add up when we take them together.</p>
                </div>
                <div className="relative mt-10">
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Button asChild size="lg" className="bg-[#D9F36A] text-[#123D32] hover:bg-[#cbe85a] shadow-[0_14px_28px_-14px_rgba(217,243,106,0.7)]">
                      <Link href="/register">Get started <ArrowRight className="h-4 w-4" /></Link>
                    </Button>
                    <Button asChild size="lg" variant="outline" className="border-white/25 bg-white/5 text-[#F7F5EE] hover:bg-white/12 hover:text-[#F7F5EE] backdrop-blur-sm">
                      <Link href="/upcoming-events">Browse events</Link>
                    </Button>
                  </div>
                  <p className="mt-5 flex items-center gap-2 text-sm text-[#F7F5EE]/60">
                    <Sparkles className="h-4 w-4 text-[#D9F36A]" />
                    Free to use. Made for community.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
