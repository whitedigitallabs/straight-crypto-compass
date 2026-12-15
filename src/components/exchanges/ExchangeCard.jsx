import { ArrowUpRight } from "lucide-react";
import ExchangeLogo from "@/components/exchanges/ExchangeLogo";

export default function ExchangeCard({ exchange }) {
  return (
    <div className="flex h-full flex-col rounded-3xl border border-border bg-card p-6 transition-shadow hover:shadow-[0_20px_50px_-32px_rgba(26,28,25,0.5)]">
      <div className="flex items-start gap-3">
        <ExchangeLogo name={exchange.name} url={exchange.url} />
        <div className="min-w-0">
          <h3 className="font-heading text-lg font-semibold leading-tight text-foreground">{exchange.name}</h3>
          <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.1em] text-muted-foreground">
            {exchange.meta}
          </p>
        </div>
      </div>

      <p className="mt-4 flex-1 text-base leading-relaxed text-foreground/85">{exchange.body}</p>

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {exchange.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-border bg-muted/60 px-2.5 py-1 text-[0.7rem] font-medium text-muted-foreground"
          >
            {tag}
          </li>
        ))}
      </ul>

      <a
        href={exchange.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center gap-1.5 border-t border-border pt-4 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
      >
        Visit {exchange.name}
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </div>
  );
}