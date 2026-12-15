import { createFileRoute } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import TopicSection from "@/components/learn/TopicSection";
import TopicFooter from "@/components/learn/TopicFooter";

export const Route = createFileRoute("/learn/bitcoin-vs-ethereum")({
  head: () => ({
    meta: [
      { title: "Bitcoin vs Ethereum vs the rest — Crypto Sapling" },
      {
        name: "description",
        content:
          "The difference between Bitcoin, Ethereum and the thousands of other crypto assets, explained for beginners without the tribal arguments.",
      },
    ],
  }),
  component: VersusTopic,
});

const COMPARISON = [
  {
    label: "The idea",
    bitcoin: "Digital money with a fixed supply",
    ethereum: "A computer anyone can build on",
    rest: "Usually a single feature of one of the above",
  },
  {
    label: "Launched",
    bitcoin: "2009",
    ethereum: "2015",
    rest: "Mostly 2017 onwards",
  },
  {
    label: "Supply",
    bitcoin: "Capped at 21 million, forever",
    ethereum: "No hard cap; issuance is small and rules-based",
    rest: "Varies wildly — read the schedule",
  },
  {
    label: "What you can do with it",
    bitcoin: "Hold it, send it, save it",
    ethereum: "Pay fees to run apps, tokens and contracts",
    rest: "Depends entirely on the project",
  },
  {
    label: "Main risk",
    bitcoin: "Volatility, and lost keys",
    ethereum: "Complexity, and thousands of bad tokens built on it",
    rest: "Often no real users at all",
  },
];

function VersusTopic() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 pb-20 sm:px-8">
      <PageHeader
        eyebrow="Topic · The big picture"
        title="Bitcoin vs Ethereum vs the rest"
        intro="Almost every argument in crypto comes back to this: what is each thing actually for? Here's the honest difference, without the tribal loyalty."
      />

      <div className="space-y-6">
        <TopicSection title="Bitcoin: money with a fixed supply">
          <p>
            Bitcoin does one thing and does it deliberately: it moves and stores value without a bank, with a
            supply that can never be expanded. No apps, no tokens, no upgrades that change the money itself.
          </p>
          <p>
            That narrowness is the feature. There is very little to argue about, and nothing to switch off. Its
            weakness is the same as its strength: it is slow and inflexible by design.
          </p>
        </TopicSection>

        <TopicSection title="Ethereum: a computer, not just a coin">
          <p>
            Ethereum added a programming language to the idea. That makes it a platform: tokens, stablecoins,
            lending, exchanges and collectibles all run as programs on it, and ether is the fuel that pays for
            running them.
          </p>
          <p>
            The trade-off is complexity. Because anyone can deploy anything, most of what launches on Ethereum
            is worthless or hostile. Its own asset also has no fixed cap, which is a genuine difference worth
            understanding rather than arguing about.
          </p>
        </TopicSection>

        <TopicSection title="Everything else, in one honest sentence">
          <p>
            Beyond those two, the thousands of other assets are usually one of four things: a cheaper copy of
            Ethereum, a token that powers one specific application, a stablecoin pegged to a real currency, or a
            meme with no product behind it.
          </p>
          <p>
            None of those categories is automatically bad or good. But the question for every one of them is
            the same: what does it do, who uses it, and would it still matter if the price stopped going up?
          </p>
        </TopicSection>

        <div className="overflow-hidden rounded-3xl border border-border bg-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[38rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/60 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  <th scope="col" className="py-3 pl-5 pr-3 font-semibold"> </th>
                  <th scope="col" className="py-3 pr-3 font-semibold">Bitcoin</th>
                  <th scope="col" className="py-3 pr-3 font-semibold">Ethereum</th>
                  <th scope="col" className="py-3 pr-5 font-semibold">The rest</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row) => (
                  <tr key={row.label} className="border-b border-border/60 align-top last:border-0">
                    <th scope="row" className="py-4 pl-5 pr-3 text-left font-heading text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                      {row.label}
                    </th>
                    <td className="py-4 pr-3 leading-relaxed text-foreground/85">{row.bitcoin}</td>
                    <td className="py-4 pr-3 leading-relaxed text-foreground/85">{row.ethereum}</td>
                    <td className="py-4 pr-5 leading-relaxed text-foreground/85">{row.rest}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <TopicSection title="The part that actually matters for beginners" className="border-primary/30 bg-secondary/60">
          <p>
            You do not need to pick a side, and nobody needs a portfolio of forty assets. Most beginners are
            better served by understanding two things well than by owning twenty they can't explain.
          </p>
          <p>
            Anyone insisting one project will replace all others is selling something — usually the thing they
            already own.
          </p>
        </TopicSection>
      </div>

      <TopicFooter />
    </div>
  );
}