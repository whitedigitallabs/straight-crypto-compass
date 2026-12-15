import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import SaplingWordmark from "@/components/site/SaplingWordmark";
import { CTA_PRIMARY, LESSON_ONE, NAV_LINKS, SITE_LOGO } from "@/lib/site";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="flex items-center justify-center gap-2 bg-secondary/70 px-4 py-1.5 text-center text-[0.7rem] font-medium tracking-wide text-secondary-foreground sm:text-xs">
        <ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
        <span>You're in the Learning Zone — no funds required, ever.</span>
      </div>

      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:h-[4.5rem] sm:px-8">
        <Link to="/" className="flex items-center gap-[5px]" aria-label="Crypto Sapling home">
          <img
            src={SITE_LOGO}
            alt=""
            width={50}
            height={50}
            className="h-[3.125rem] w-[3.125rem] shrink-0 object-contain"
          />
          <SaplingWordmark />
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              activeProps={{ className: "bg-muted text-foreground" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            {...LESSON_ONE}
            className="hidden h-10 items-center justify-center whitespace-nowrap rounded-full bg-primary px-5 text-center text-sm font-semibold leading-none text-primary-foreground shadow-[0_12px_30px_-16px_hsl(var(--primary)/0.85)] transition-colors hover:bg-primary/90 sm:inline-flex"
          >
            {CTA_PRIMARY}
          </Link>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full lg:hidden" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85%] max-w-xs border-border bg-background">
              <SheetHeader>
                <SheetTitle className="text-left font-heading">Menu</SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-1" aria-label="Mobile">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <Button asChild className="mt-6 w-full rounded-full py-6 text-base">
                <Link {...LESSON_ONE} onClick={() => setOpen(false)}>
                  {CTA_PRIMARY}
                </Link>
              </Button>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}