import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, TriangleAlert } from "lucide-react";
import { getCoinInfo } from "@/lib/coinInfo";

export const Route = createFileRoute("/coins/$coinId")({
  loader: ({ params }) => {
    const coin = getCoinInfo(params.coinId);
    if (!coin) throw notFound();
    return coin;
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData ? `What is ${loaderData.name} (${loaderData.symbol})? — Crypto Sapling` : "Coin explainer",
      },
      {
        name: "description",
        content: loaderData
          ? `${loaderData.oneLiner} A plain-English explainer for beginners: what it is, what it's for, and what could go wrong.`
          : "Plain-English crypto explainers for beginners.",
      },
    ],
  }),
  component: CoinPage,
});

function CoinPage() {
  const coin = Route.useLoaderData();

  return (
    <article className="mx-auto w-full max-w-3xl px-5 pb-20 pt-8 sm:px-8 sm:pt-12">
      <Link
        to="/market"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        The top 100
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-2.5 text-sm">
        <span className="rounded-full bg-secondary px-3 py-1 font-medium text-secondary-foreground">
          {coin.category}
        </span>
        <span className="rounded-full border border-border px-3 py-1 text-muted-foreground">
          Launched {coin.launched}
        </span>
      </div>

      <h1 className="mt-4 font-heading text-[2.1rem] font-medium leading-[1.12] tracking-tight text-foreground sm:text-4xl">
        What is {coin.name}?
      </h1>
      <p className="mt-3 text-lg leading-relaxed text-muted-foreground sm:text-xl">{coin.oneLiner}</p>

      <div className="mt-10 space-y-8">
        <section>
          <h2 className="font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            What it actually is
          </h2>
          <div className="mt-3 space-y-4">
            {coin.whatItIs.map((paragraph) => (
              <p key={paragraph} className="text-lg leading-[1.65] text-foreground/85">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            What it's used for
          </h2>
          <div className="mt-3 space-y-4">
            {coin.whatItsFor.map((paragraph) => (
              <p key={paragraph} className="text-lg leading-[1.65] text-foreground/85">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-warning/25 bg-warning/[0.06] p-6 sm:p-7">
          <h2 className="flex items-center gap-2 font-heading text-lg font-semibold text-foreground">
            <TriangleAlert className="h-5 w-5 text-warning" aria-hidden="true" />
            What could go wrong
          </h2>
          <ul className="mt-3 space-y-2.5 text-base leading-relaxed text-foreground/85">
            {coin.risks.map((risk) => (
              <li key={risk} className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-warning" aria-hidden="true" />
                {risk}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-8 rounded-3xl border border-border bg-secondary/60 p-6">
        <p className="text-base leading-relaxed text-foreground">
          This is an explanation, not a recommendation. We don't tell you what to buy, and nothing here is
          financial advice.
        </p>
        <Link
          to="/learn/choosing-cryptos"
          className="mt-3 inline-flex text-sm font-semibold text-primary hover:underline"
        >
          How to judge a cryptocurrency for yourself
        </Link>
      </div>
    </article>
  );
}