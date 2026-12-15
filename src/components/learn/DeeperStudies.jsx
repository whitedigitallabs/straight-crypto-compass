import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

// The garden, written out. Same ten subjects, as quiet links for anyone who would
// rather read a list than wander a scene.
const TOPICS = [
  { to: "/safety", title: "Safety & seed phrases" },
  { to: "/learn/bitcoin", title: "Bitcoin & whitepapers" },
  { to: "/learn/keys", title: "Not your keys" },
  { to: "/learn/choosing-cryptos", title: "Choosing cryptos" },
  { to: "/learn/stablecoins", title: "Stablecoins" },
  { to: "/learn/defi", title: "DeFi" },
  { to: "/learn/uk-tax", title: "UK crypto tax" },
  { to: "/learn/selling", title: "Selling & cycles" },
  { to: "/learn/bitcoin-vs-ethereum", title: "Bitcoin vs Ethereum" },
  { to: "/glossary", title: "Glossary" },
];

export default function DeeperStudies() {
  return (
    <section aria-labelledby="deeper-title" className="mx-auto mt-14 w-full max-w-5xl px-5 sm:mt-16 sm:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Deeper studies</p>
      <h2
        id="deeper-title"
        className="mt-3 font-heading text-[clamp(1.5rem,3vw,2rem)] font-semibold leading-tight tracking-[-0.02em] text-foreground"
      >
        Branch out when you're ready.
      </h2>
      <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted-foreground">
        Each of these is one topic from the garden, on its own page. None of them need the lessons finished first —
        they're here for when a question starts to itch.
      </p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {TOPICS.map((topic) => (
          <li key={topic.to}>
            <Link
              to={topic.to}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-secondary"
            >
              {topic.title}
              <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}