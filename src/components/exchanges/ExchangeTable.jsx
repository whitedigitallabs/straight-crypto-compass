import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import ExchangeLogo from "@/components/exchanges/ExchangeLogo";
import { CENTRALIZED_EXCHANGES } from "@/lib/exchanges";
import { cn } from "@/lib/utils";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "uk", label: "UK regulated" },
  { id: "fees", label: "Lower fees" },
  { id: "simple", label: "Simplest apps" },
];

const matches = (exchange, filter) => {
  if (filter === "uk") return exchange.ukRegulated;
  if (filter === "fees") return exchange.feeLevel === "Low";
  if (filter === "simple") return exchange.beginnerFriendly;
  return true;
};

export default function ExchangeTable() {
  const [filter, setFilter] = useState("all");
  const rows = CENTRALIZED_EXCHANGES.filter((exchange) => matches(exchange, filter));

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFilter(item.id)}
            aria-pressed={filter === item.id}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
              filter === item.id
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-4 overflow-hidden rounded-3xl border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[54rem] border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-muted/60 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                <th scope="col" className="py-3 pl-5 pr-3 font-semibold">Exchange</th>
                <th scope="col" className="py-3 pr-3 font-semibold">Regulation</th>
                <th scope="col" className="py-3 pr-3 font-semibold">Fees</th>
                <th scope="col" className="py-3 pr-3 font-semibold">Deposits</th>
                <th scope="col" className="py-3 pr-3 font-semibold">Withdraw to own wallet</th>
                <th scope="col" className="py-3 pr-5 font-semibold">Good for</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((exchange) => (
                <tr key={exchange.name} className="border-b border-border/60 align-top last:border-0 hover:bg-muted/40">
                  <th scope="row" className="py-4 pl-5 pr-3 text-left font-normal">
                    <span className="flex items-center gap-2.5">
                      <ExchangeLogo name={exchange.name} url={exchange.url} />
                      <a
                        href={exchange.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-heading text-sm font-semibold text-foreground hover:text-primary"
                      >
                        {exchange.name}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </span>
                  </th>
                  <td className="py-4 pr-3 text-sm leading-relaxed text-muted-foreground">{exchange.regulation}</td>
                  <td className="py-4 pr-3 text-sm leading-relaxed text-muted-foreground">
                    <span className="font-medium text-foreground">{exchange.feeLevel}</span>
                    <span className="mt-0.5 block text-xs">{exchange.feeNote}</span>
                  </td>
                  <td className="py-4 pr-3 text-sm leading-relaxed text-muted-foreground">
                    {exchange.deposits.join(", ")}
                  </td>
                  <td className="py-4 pr-3 text-sm leading-relaxed text-muted-foreground">{exchange.withdrawNote}</td>
                  <td className="py-4 pr-5 text-sm leading-relaxed text-foreground">{exchange.goodFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {rows.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">Nothing matches that filter. Try “All”.</p>
      ) : null}
    </div>
  );
}