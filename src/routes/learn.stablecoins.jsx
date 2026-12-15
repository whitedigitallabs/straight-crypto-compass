import { createFileRoute } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import TopicSection from "@/components/learn/TopicSection";
import TopicFooter from "@/components/learn/TopicFooter";
import SpecTable from "@/components/learn/SpecTable";

export const Route = createFileRoute("/learn/stablecoins")({
  head: () => ({
    meta: [
      { title: "Stablecoins explained — Crypto Sapling" },
      {
        name: "description",
        content:
          "What a stablecoin is, how fiat-backed, crypto-backed and algorithmic designs try to hold a dollar peg, what a depeg looks like, and where the risks really sit.",
      },
    ],
  }),
  component: StablecoinsTopic,
});

const TYPES = {
  columns: ["Type", "How it tries to hold $1", "Examples", "Main weakness"],
  rows: [
    [
      "Fiat-backed",
      "The issuer holds cash and short-term government bonds, roughly one dollar of reserves per token.",
      "USDT, USDC",
      "You are trusting the issuer and the banks it uses.",
    ],
    [
      "Crypto-backed",
      "Crypto worth more than the tokens issued is locked up as collateral — for example $1.50 of ETH per $1 of stablecoin.",
      "DAI",
      "Collateral can fall fast, and positions get liquidated.",
    ],
    [
      "Algorithmic",
      "Code and incentives try to hold the price with little or no collateral behind it.",
      "UST (Terra), 2022",
      "When confidence goes, there is nothing underneath.",
    ],
  ],
};

function StablecoinsTopic() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 pb-20 sm:px-8">
      <PageHeader
        eyebrow="Topic · Stablecoins"
        title="Crypto that tries to stay still"
        intro="A stablecoin is a token designed to hold a steady value, usually one US dollar. It is the least exciting corner of crypto and one of the most used — so it is worth understanding what is actually holding the price up."
      />

      <div className="space-y-6">
        <TopicSection title="What a stablecoin actually is">
          <p>
            Almost everything in crypto moves around in price. A stablecoin is the exception: a token built
            to track something steady, nearly always the US dollar, so that one coin is meant to be worth
            about a dollar.
          </p>
          <p>
            That makes it the bridge between a bank account and the crypto market. You deposit pounds, buy a
            stablecoin, and you are "in crypto" without being exposed to Bitcoin's price for a single hour.
            When you want out, you sell back to pounds or withdraw it.
          </p>
          <p>
            The two largest are USDT (Tether) and USDC (Circle). Most people hold them without ever asking
            the important question: what is on the other side of that promise?
          </p>
        </TopicSection>

        <TopicSection title="Why people use them">
          <p>
            <span className="font-medium text-foreground">Moving money between exchanges.</span> Sending
            Bitcoin means waiting for confirmations and watching the price move. Sending a stablecoin is
            usually faster and cheaper.
          </p>
          <p>
            <span className="font-medium text-foreground">Holding dollars.</span> In countries where the
            local currency is unstable, dollar stablecoins are a genuinely practical way to protect savings.
            This is one of the clearest real uses the space has produced.
          </p>
          <p>
            <span className="font-medium text-foreground">Settling trades.</span> Traders keep a balance in
            stablecoins so they can buy dips without moving money through a bank each time.
          </p>
          <p>
            <span className="font-medium text-foreground">Earning interest.</span> This is the one to be
            careful with, and it gets its own section below.
          </p>
        </TopicSection>

        <TopicSection title="The three ways they try to hold the peg">
          <p>
            All stablecoins make the same promise. They differ in what is standing behind it.
          </p>
          <SpecTable table={TYPES} />
          <p className="mt-4">
            The pattern is worth noticing: the more a design relies on confidence rather than collateral,
            the faster it unravels when confidence slips.
          </p>
        </TopicSection>

        <TopicSection title="What a “depeg” looks like">
          <p>
            A depeg is when a stablecoin slips away from its target. Small wobbles happen. In March 2023,
            USDC briefly traded near 87 cents after part of its reserves were held at a bank that had just
            failed; it recovered within days once the reserves were confirmed.
          </p>
          <p>
            That was a scare, not a collapse. UST was the collapse. It was an algorithmic stablecoin whose
            savings app advertised around 20% returns, and in May 2022 it lost its peg and went to almost
            nothing in a matter of days, taking roughly $40 billion of value with it.
          </p>
          <p>
            The lesson is not "stablecoins fail". It is that the price can only stay at a dollar while
            enough people believe it will — and belief is the first thing to go.
          </p>
        </TopicSection>

        <TopicSection title="The risks that don't get advertised">
          <p>
            <span className="font-medium text-foreground">You hold a claim, not a coin.</span> A
            fiat-backed stablecoin is a promise from a company. If its reserves are wrong, frozen or
            invested badly, your token is worth whatever people think the promise is worth.
          </p>
          <p>
            <span className="font-medium text-foreground">Reserves are not always what they seem.</span>{" "}
            "Attested" means an accountant checked a snapshot. "Audited" means a fuller examination. They
            are not the same word, and some issuers publish neither.
          </p>
          <p>
            <span className="font-medium text-foreground">Issuers can freeze addresses.</span> The big
            fiat-backed issuers can blacklist a wallet, often in response to a court order. Your money is
            only censorship-resistant up to that layer.
          </p>
          <p>
            <span className="font-medium text-foreground">Rules change.</span> Stablecoins are the part of
            crypto regulators think about most. New rules can change which ones your exchange is allowed to
            offer, or how they must be backed.
          </p>
          <p>
            <span className="font-medium text-foreground">Yield is a separate product.</span> A stablecoin
            does not pay interest by itself. When a platform offers a rate on your dollars, it is lending
            them out — Celsius and BlockFi did exactly this and froze withdrawals in 2022.
          </p>
        </TopicSection>

        <TopicSection title="A rule of thumb" className="border-primary/30 bg-secondary/60">
          <p className="font-medium text-foreground">
            A stablecoin is a promise, and every promise has a promiser.
          </p>
          <p>
            Ask who holds the reserves, how they are verified, and what happens if that party fails. And if
            a site offers double-digit returns on dollars, ask where the money comes from. If nobody can
            answer that clearly, the honest answer is usually that the money is coming from the next person
            in.
          </p>
        </TopicSection>
      </div>

      <TopicFooter />
    </div>
  );
}