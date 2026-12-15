import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Info, TriangleAlert } from "lucide-react";
import NightBand from "@/components/site/NightBand";
import Reveal from "@/components/site/Reveal";
import CoinTable from "@/components/market/CoinTable";
import LogoRain from "@/components/market/LogoRain";
import CoinCard from "@/components/market/CoinCard";
import { Button } from "@/components/ui/button";
import { COIN_INFO } from "@/lib/coinInfo";
import { getTopCoins } from "@/lib/server-fns";
import { CTA_PRIMARY, LESSON_ONE } from "@/lib/site";

export const Route = createFileRoute("/market")({
  loader: () => getTopCoins(),
  head: () => ({
    meta: [
      { title: "Top 100 cryptocurrencies by market cap — Crypto Sapling" },
      {
        name: "description",
        content:
          "The 100 largest crypto assets by market cap, with live prices and 24-hour moves — explained for beginners, with a plain warning about what a market cap does and doesn't tell you.",
      },
    ],
  }),
  component: MarketPage,
});

function MarketPage() {
  return (
    <>
      <NightBand
        eyebrow="Coin reference"
        title="The top 100 by market cap."
        intro="The 100 largest crypto assets right now, in one calm list — sorted by size, which is not the same as sorted by quality."
        action={{ label: CTA_PRIMARY, ...LESSON_ONE }}
      />
      <MarketBody />
    </>
  );
}

// The list and its readings stay in parchment; the band above is the only night here.
function MarketBody() {
  const { coins, updatedAt, available, source } = Route.useLoaderData();

  const updated = updatedAt
    ? new Date(updatedAt).toLocaleString("en-GB", {
        timeZone: "Europe/London",
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  return (
    <div className="mx-auto w-full max-w-5xl px-5 pb-20 pt-10 sm:px-8 sm:pt-12">
      <LogoRain coins={coins} />

      <Reveal>
        <div className="flex items-start gap-3 rounded-3xl border border-primary/20 bg-secondary/60 p-5 sm:p-6">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
          <p className="text-base leading-relaxed text-secondary-foreground/85">
            Market cap is price multiplied by circulating supply. A big number means a big market, and that's
            all it means. Many of the assets below will not exist in five years, and being near the top of this
            list is not a reason to buy one.
          </p>
        </div>
      </Reveal>

      {available ? (
        <>
          <div className="mt-8 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-heading text-lg font-semibold text-foreground">Live prices in US dollars</h2>
            <p className="text-xs text-muted-foreground">
              {updated ? `Updated ${updated} (London)` : "Just updated"}
              {source ? ` · ${source}` : ""}
            </p>
          </div>

          <div className="mt-3">
            <CoinTable coins={coins} />
          </div>
        </>
      ) : (
        <div className="mt-8 flex items-start gap-3 rounded-3xl border border-warning/25 bg-warning/[0.06] p-6">
          <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-warning" aria-hidden="true" />
          <div>
            <h2 className="font-heading text-base font-semibold text-foreground">
              Live prices are unavailable right now
            </h2>
            <p className="mt-1.5 text-base leading-relaxed text-foreground/85">
              Our price source isn't answering. Reload the page in a minute or two — the list will come back on
              its own.
            </p>
          </div>
        </div>
      )}

      {available ? (
        <Reveal className="mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-heading text-lg font-semibold text-foreground">
              The names you'll hear first
            </h2>
            <p className="text-xs text-muted-foreground">
              Plain-English explainers — what it is, what it's for, what could go wrong
            </p>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {COIN_INFO.map((info) => {
              const live = coins.find((coin) => coin.symbol === info.symbol);
              if (!live) return null;
              return <CoinCard key={info.slug} coin={live} info={info} />;
            })}
          </div>
        </Reveal>
      ) : null}

      <Reveal className="mt-10">
        <div className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-night p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-heading text-xl font-semibold text-background">
              A ticker you don't recognise?
            </h2>
            <p className="mt-1.5 text-base text-background/70">
              The glossary explains the words, and the lessons explain what you're actually looking at.
            </p>
          </div>
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-background px-6 text-foreground hover:bg-background/90"
            >
              <Link to="/glossary">
                Open the glossary
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-background/30 bg-transparent px-6 text-background hover:bg-background/10 hover:text-background"
            >
              <Link {...LESSON_ONE}>{CTA_PRIMARY}</Link>
            </Button>
          </div>
        </div>
      </Reveal>

      <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
        Prices are indicative and may lag the market by a few minutes. Nothing on this page is financial advice
        or a recommendation to buy any asset.
      </p>
    </div>
  );
}