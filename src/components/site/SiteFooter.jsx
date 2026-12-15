import { Link } from "@tanstack/react-router";
import { Lock } from "lucide-react";
import { DISCLAIMER, SITE_LOGO } from "@/lib/site";

const columns = [
  {
    title: "Lessons & guides",
    links: [
      { label: "Education hub", to: "/learn" },
      { label: "What is crypto, really?", to: "/learn/$lessonId", params: { lessonId: "what-is-crypto" } },
      { label: "Glossary", to: "/glossary" },
      { label: "Beginner questions", to: "/faq" },
    ],
  },
  {
    title: "Stay safe",
    links: [
      { label: "Is this for me?", to: "/risk-check" },
      { label: "Scam red flags", to: "/safety" },
      { label: "Wallet basics", to: "/learn/$lessonId", params: { lessonId: "wallets-and-seed-phrases" } },
      { label: "Your first steps", to: "/learn/$lessonId", params: { lessonId: "first-careful-steps" } },
    ],
  },
  {
    title: "About us",
    links: [
      { label: "Who we are", to: "/about" },
      { label: "How we make money", to: "/how-we-make-money" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/60">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="flex items-center gap-2.5" aria-label="Crypto Sapling home">
              <img
                src={SITE_LOGO}
                alt=""
                width={50}
                height={50}
                className="h-[3.125rem] w-[3.125rem] shrink-0 object-contain"
              />
              <span className="font-heading text-lg font-semibold tracking-tight">
                Crypto <span className="text-primary">Sapling</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A calm, free starting point for anyone curious about crypto. Plain English, no hype, no pressure.
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Written and maintained by one independent person. No sponsors, no affiliates.{" "}
              <Link
                to="/how-we-make-money"
                className="font-medium text-primary underline decoration-gold/60 underline-offset-4 hover:text-pine"
              >
                How we make money
              </Link>
            </p>
            <p className="mt-4 flex items-center gap-2 text-sm font-medium text-primary">
              <Lock className="h-4 w-4" aria-hidden="true" />
              We never ask for your seed phrase.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold text-foreground">{column.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      params={link.params}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-border bg-card/70 p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Please read
          </p>
          <p className="mt-2 max-w-4xl text-sm leading-relaxed text-muted-foreground">{DISCLAIMER}</p>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} Crypto Sapling. Made for people starting from zero.
          </p>
          <p>Independent, ad-free education. Not affiliated with any exchange.</p>
        </div>
      </div>
    </footer>
  );
}