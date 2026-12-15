import { Link } from "@tanstack/react-router";
import { formatMarketCap, formatPrice } from "@/lib/coinFormat";
import CoinLogo from "@/components/market/CoinLogo";
import { COIN_INFO_BY_SYMBOL } from "@/lib/coinInfo";

export default function CoinRow({ coin }) {
  const change = coin.change24h;
  const rising = change != null && change >= 0;
  const info = COIN_INFO_BY_SYMBOL[coin.symbol];

  return (
    <tr className="border-b border-border/60 transition-colors last:border-0 hover:bg-muted/50">
      <td className="w-12 py-3 pl-4 pr-2 text-sm tabular-nums text-muted-foreground sm:pl-5">{coin.rank}</td>
      <td className="py-3 pr-3">
        <div className="flex items-center gap-3">
          <CoinLogo image={coin.image} symbol={coin.symbol} />
          <span className="min-w-0">
            {info ? (
              <Link
                to="/coins/$coinId"
                params={{ coinId: info.slug }}
                className="block truncate font-medium text-foreground hover:text-primary hover:underline"
              >
                {coin.name}
              </Link>
            ) : (
              <span className="block truncate font-medium text-foreground">{coin.name}</span>
            )}
            <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {coin.symbol}
            </span>
          </span>
        </div>
      </td>
      <td className="hidden py-3 pr-3 lg:table-cell">
        {info ? (
          <span className="whitespace-nowrap rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
            {info.category}
          </span>
        ) : (
          <span className="text-sm text-muted-foreground">—</span>
        )}
      </td>
      <td className="whitespace-nowrap py-3 pr-3 text-right font-medium tabular-nums text-foreground">
        {formatPrice(coin.price)}
      </td>
      <td
        className={`whitespace-nowrap py-3 pr-3 text-right text-sm font-semibold tabular-nums ${
          change == null ? "text-muted-foreground" : rising ? "text-primary" : "text-destructive"
        }`}
      >
        {change == null ? "—" : `${rising ? "+" : ""}${change.toFixed(2)}%`}
      </td>
      <td className="hidden whitespace-nowrap py-3 pr-4 text-right tabular-nums text-muted-foreground sm:table-cell sm:pr-5">
        {formatMarketCap(coin.marketCap)}
      </td>
    </tr>
  );
}