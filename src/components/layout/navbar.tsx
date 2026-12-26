import Link from "next/link";
import { Menu, ArrowRight } from "lucide-react";
import { getServerSession } from "@/lib/auth-session";
import { Brand } from "@/components/shared/brand";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { UserMenu } from "@/components/layout/user-menu";
import { ThemeToggle } from "@/components/layout/theme-toggle";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/upcoming-events", label: "Upcoming Events" },
];

export async function Navbar() {
  const session = await getServerSession();
  const user = session?.user;

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/72 shadow-[0_1px_0_rgba(18,61,50,0.04),0_10px_30px_-20px_rgba(18,61,50,0.18)]">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Brand />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>{link.label}</span>
              <span className="absolute inset-x-3 -bottom-[1.1rem] h-0.5 origin-left scale-x-0 rounded-full bg-primary transition-transform duration-200 group-hover:scale-x-100" aria-hidden="true" />
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          {user ? (
            <div className="ml-1 flex items-center gap-3">
              <Button asChild variant="outline" size="sm" className="hidden lg:inline-flex">
                <Link href="/create-event">Create Event</Link>
              </Button>
              <UserMenu user={user} />
            </div>
          ) : (
            <>
              <Button asChild variant="ghost">
                <Link href="/login">Log in</Link>
              </Button>
              <Button asChild>
                <Link href="/register">
                  Join SocialServe <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          {user ? <UserMenu user={user} /> : null}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent className="bg-background">
              <SheetTitle className="sr-only">Navigation menu</SheetTitle>
              <div className="mt-8 flex flex-col gap-2">
                <Brand className="mb-4" />
                <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Explore</p>
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <Link
                      href={link.href}
                      className="rounded-xl px-3 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
                <div className="my-3 h-px bg-border" />
                {user ? (
                  <>
                    <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Your space</p>
                    <SheetClose asChild>
                      <Link href="/create-event" className="rounded-xl px-3 py-3 text-sm font-medium hover:bg-secondary">Create Event</Link>
                    </SheetClose>
                    <SheetClose asChild>
                      <Link href="/manage-events" className="rounded-xl px-3 py-3 text-sm font-medium hover:bg-secondary">Manage Events</Link>
                    </SheetClose>
                    <SheetClose asChild>
                      <Link href="/joined-events" className="rounded-xl px-3 py-3 text-sm font-medium hover:bg-secondary">Joined Events</Link>
                    </SheetClose>
                    <SheetClose asChild>
                      <Link href="/profile" className="rounded-xl px-3 py-3 text-sm font-medium hover:bg-secondary">Profile</Link>
                    </SheetClose>
                  </>
                ) : (
                  <div className="mt-2 flex flex-col gap-3">
                    <SheetClose asChild>
                      <Button asChild variant="outline" className="w-full">
                        <Link href="/login">Log in</Link>
                      </Button>
                    </SheetClose>
                    <SheetClose asChild>
                      <Button asChild className="w-full">
                        <Link href="/register">Join SocialServe</Link>
                      </Button>
                    </SheetClose>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
