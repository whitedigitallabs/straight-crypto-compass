import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import CoinLogo from "@/components/market/CoinLogo";
import { formatMarketCap, formatPrice } from "@/lib/coinFormat";

export default function CoinCard({ coin, info }) {
  return (
    <Link
      to="/coins/$coinId"
      params={{ coinId: info.slug }}
      className="group flex h-full flex-col rounded-3xl border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
    >
      <div className="flex items-center gap-3">
        <CoinLogo image={coin?.image} symbol={info.symbol} />
        <div className="min-w-0">
          <p className="truncate font-heading text-base font-semibold text-foreground">{info.name}</p>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {info.symbol} · {info.category}
          </p>
        </div>
      </div>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{info.oneLiner}</p>

      <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
        <span>
          {coin ? formatPrice(coin.price) : "—"}
          {coin ? <span className="ml-2">cap {formatMarketCap(coin.marketCap)}</span> : null}
        </span>
        <span className="flex items-center gap-1 font-semibold text-primary">
          Explainer
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}