import { createFileRoute } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import TopicSection from "@/components/learn/TopicSection";
import ResourceCard from "@/components/learn/ResourceCard";
import TopicFooter from "@/components/learn/TopicFooter";

export const Route = createFileRoute("/learn/choosing-cryptos")({
  head: () => ({
    meta: [
      { title: "How to choose a cryptocurrency — Crypto Sapling" },
      {
        name: "description",
        content:
          "What market cap tells you, why holder distribution matters, and how to use Bubblemaps to see who actually owns a token before you buy it.",
      },
    ],
  }),
  component: ChoosingTopic,
});

function ChoosingTopic() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 pb-20 sm:px-8">
      <PageHeader
        eyebrow="Topic · Choosing"
        title="How to choose a cryptocurrency"
        intro="There are tens of thousands of tokens and nobody needs most of them. These are the questions worth asking before you put money into any of them."
      />

      <div className="space-y-6">
        <TopicSection title="Start with size: market cap">
          <p>
            Market cap is the price multiplied by the number of coins in circulation. It is the quickest
            way to see how big a project is, and it's the number shown in the rank column of every market
            table.
          </p>
          <p>
            Size tells you how a coin tends to behave, not whether it's any good. A large coin moves less
            violently, because it takes a great deal of money to shift the price. A small one can double in
            a week and lose ninety percent in a month, because a modest amount of buying or selling is
            enough to swing it.
          </p>
          <p>
            Small caps are also easier to manipulate. A small group holding most of the supply can push the
            price up on thin trading, sell into the excitement, and leave everyone else holding the bag.
            That is why size is a starting filter, not a reason to buy.
          </p>
        </TopicSection>

        <TopicSection title="Then look at who holds it">
          <p>
            Every token sits in a set of wallets. If a handful of wallets control most of the supply, those
            wallets can sell at any moment — and the price will follow them down.
          </p>
          <p>
            Read the numbers with care, though. Exchange wallets hold huge amounts on behalf of customers.
            Locked contracts, project treasuries and bridges hold supply that can't be sold freely. The
            question isn't only how concentrated the holdings are, but who the holders are and whether
            their coins are actually movable.
          </p>
          <p>
            What you want to see is supply spread across many independent holders, with no single wallet
            able to move the market on its own.
          </p>
        </TopicSection>

        <ResourceCard
          eyebrow="See it for yourself"
          href="https://bubblemaps.io"
          title="Bubblemaps"
          description="Holder distribution as a picture: each bubble is a wallet or a cluster of connected wallets, sized by how much it holds, with lines showing transfers between them. Look up a token and see whether a few connected wallets own most of it."
        />

        <TopicSection title="Other things worth checking">
          <ul className="list-disc space-y-2 pl-5 marker:text-primary">
            <li>What does it actually do, and who uses it? A token with no users is a story.</li>
            <li>Is the team findable outside the project? Real names, real history, real code commits.</li>
            <li>
              When do locked tokens unlock? A large unlock can flood the market with new supply
              overnight.
            </li>
            <li>
              Can you sell it? Check that there's real liquidity on more than one exchange. A token you
              can't sell isn't an asset.
            </li>
            <li>Does it need a token at all? Some of the most useful projects don't have one.</li>
            <li>
              Who is telling you to buy it? If the answer is an influencer with a referral link, keep
              walking.
            </li>
          </ul>
        </TopicSection>

        <TopicSection title="What this page is not" className="border-primary/30 bg-secondary/60">
          <p>
            None of this is a recommendation. We don't tell you which coins to buy, we don't rank them as
            advice, and this site will never sell you a "next 100x".
          </p>
          <p>
            Use these checks to rule things out. That alone will keep you out of most of the trouble.
          </p>
        </TopicSection>
      </div>

      <TopicFooter />
    </div>
  );
}