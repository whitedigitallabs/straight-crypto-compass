import { createFileRoute } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import TopicSection from "@/components/learn/TopicSection";
import ResourceCard from "@/components/learn/ResourceCard";
import TopicFooter from "@/components/learn/TopicFooter";

export const Route = createFileRoute("/learn/bitcoin")({
  head: () => ({
    meta: [
      { title: "Bitcoin and whitepapers — Crypto Sapling" },
      {
        name: "description",
        content:
          "What Bitcoin is, what a whitepaper actually is, and how to read Bitcoin's original 2008 paper without being fooled by marketing dressed up as research.",
      },
    ],
  }),
  component: BitcoinTopic,
});

function BitcoinTopic() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 pb-20 sm:px-8">
      <PageHeader
        eyebrow="Topic · Bitcoin"
        title="Bitcoin, and the paper that started it"
        intro="Every other crypto project exists in Bitcoin's shadow. Here's what it actually is, and how to read the document that launched it."
      />

      <div className="space-y-6">
        <TopicSection title="What Bitcoin actually is">
          <p>
            Bitcoin began in 2009 as an experiment: money that two people can send each other directly,
            online, without a bank, a company or a government sitting in the middle.
          </p>
          <p>
            There is no Bitcoin company. No CEO, no head office, no customer service line. The network is
            kept running by thousands of independent computers that all follow the same rules, and any of
            them can leave or join without asking permission.
          </p>
          <p>
            There will only ever be 21 million bitcoin. Nobody can decide to print more — which is the
            main reason people treat it as a long-term store of value rather than a currency for coffee.
          </p>
          <p>
            Every transfer is written into a public ledger, the blockchain, that anyone can read but
            nobody can quietly rewrite. That ledger is the whole trick: it replaces the bank's word with
            something anyone can check.
          </p>
        </TopicSection>

        <TopicSection title="What a whitepaper is">
          <p>
            A whitepaper is the document a crypto project publishes to explain itself. In technical and
            academic fields it means a short paper that sets out a problem, a proposed solution and the
            evidence for it. In crypto it usually covers the idea, how the system is designed, how the
            token works, and how the tokens will be distributed.
          </p>
          <p>
            Think of it as a technical plan rather than a sales brochure — although plenty of projects
            treat it as the latter, which is the first thing worth checking.
          </p>
          <p>
            Most importantly: a whitepaper is a set of claims, not proof. Anyone can write one in an
            afternoon. A beautiful PDF tells you nothing about whether the code works, whether anyone
            uses it, or whether the people behind it will still be there in two years.
          </p>
        </TopicSection>

        <TopicSection title="Bitcoin's own whitepaper">
          <p>
            It was published on 31 October 2008 by someone using the name Satoshi Nakamoto — a person or
            group nobody has ever conclusively identified. It is nine pages long, and it remains the
            clearest explanation of why any of this exists.
          </p>
          <p>
            It describes a way for two people to pay each other online without a bank confirming the
            payment and without having to trust each other. The clever part is the ordering of
            transactions — the chain of blocks — so that nobody can spend the same coin twice.
          </p>
          <p>
            It is written for someone with patience, not a maths degree. If you read one crypto document
            in your life, read this one.
          </p>
        </TopicSection>

        <ResourceCard
          eyebrow="The original paper"
          href="https://bitcoin.org/bitcoin.pdf"
          title="Bitcoin: A Peer-to-Peer Electronic Cash System"
          description="Satoshi Nakamoto, 2008. Nine pages, plain language, no hype."
        />

        <TopicSection title="How to judge any other whitepaper">
          <p>When a project sends you its paper, ask these six questions before anything else:</p>
          <ul className="list-disc space-y-2 pl-5 marker:text-primary">
            <li>Who wrote it, and can you find them somewhere other than the project's own website?</li>
            <li>Does it name a real problem, or does it invent one in order to justify a token?</li>
            <li>Is there a technical section you could hand to an engineer to review?</li>
            <li>How are tokens distributed, and how much goes to the team and early insiders?</li>
            <li>What would have to be true for the idea to fail? If nothing, it's marketing.</li>
            <li>Does it promise a price or a return? That's a red flag, not a feature.</li>
          </ul>
        </TopicSection>
      </div>

      <TopicFooter />
    </div>
  );
}