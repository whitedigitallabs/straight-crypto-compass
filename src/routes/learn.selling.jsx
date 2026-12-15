import { createFileRoute } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import TopicSection from "@/components/learn/TopicSection";
import TopicFooter from "@/components/learn/TopicFooter";

export const Route = createFileRoute("/learn/selling")({
  head: () => ({
    meta: [
      { title: "Selling, profit and market cycles — Crypto Sapling" },
      {
        name: "description",
        content:
          "Why you need an exit plan before you buy, how greed costs beginners their gains, and what bull and bear markets actually feel like from the inside.",
      },
    ],
  }),
  component: SellingTopic,
});

function SellingTopic() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 pb-20 sm:px-8">
      <PageHeader
        eyebrow="Topic · Selling"
        title="Selling, profit and market cycles"
        intro="Crypto can move fast enough to make a small amount of money feel like a lot, very quickly. That is exactly when people stop thinking clearly."
      />

      <div className="space-y-6">
        <TopicSection title="Decide your exit before you buy">
          <p>
            Most losses in crypto don't come from picking the wrong coin. They come from having no plan
            for the moment it goes right.
          </p>
          <p>
            Before you buy anything, write down four things: why you're buying it, the price at which
            you'd be happy to sell some, the price at which you'd admit you were wrong, and the amount you
            can afford to lose entirely.
          </p>
          <p>
            If you can't write those in one sentence each, you don't have a plan. You have a hope.
          </p>
        </TopicSection>

        <TopicSection title="Greed is the expensive part">
          <p>
            A small position that doubles is intoxicating. The instinct is to believe you saw something
            nobody else did, and that it will keep going. That feeling is not information.
          </p>
          <p>
            The moment people stop asking "what could go wrong" is usually the moment the top forms.
            Taking profit feels like admitting the party is over, so people hold on for "one more leg" —
            and give back the entire gain on the way down.
          </p>
          <p>
            The practical fix is mechanical: sell in portions, at levels you chose calmly in advance. You
            will never catch the exact top, and you don't need to. A gain you actually banked is worth more
            than a perfect exit you missed.
          </p>
        </TopicSection>

        <TopicSection title="Cycles: bull markets and bear markets">
          <p>
            Crypto moves in long waves. A bull market is the rising part: prices climb, attention arrives,
            every project looks clever, and your feed fills with people who bought early and will not stop
            mentioning it.
          </p>
          <p>
            A bear market is the other part: prices fall fifty to eighty percent from the highs, sometimes
            over months, sometimes over years. This has happened repeatedly, not once. Projects quietly
            disappear and most of the people who arrived at the top leave.
          </p>
          <p>
            Nothing goes up forever. Understanding that one sentence in advance is the difference between
            a cycle being painful and a cycle being ruinous.
          </p>
        </TopicSection>

        <TopicSection title="The mistake almost everyone makes">
          <p>
            People buy when it feels exciting and sell when it feels frightening — the exact opposite of
            buying low and selling high.
          </p>
          <p>
            Buying during a bear market feels wrong: nothing is going up, nobody is talking about it, and
            there's no evidence yet that it will recover. Reducing during a bull market also feels wrong,
            for the opposite reason.
          </p>
          <p>
            That discomfort is the price of doing it the other way round. You don't have to be brave. You
            just have to decide the rules in the quiet part and follow them in the loud part.
          </p>
        </TopicSection>

        <TopicSection title="A short checklist to keep" className="border-primary/30 bg-secondary/60">
          <ul className="list-disc space-y-2 pl-5 marker:text-primary">
            <li>Money you'll need within a few years doesn't belong in crypto.</li>
            <li>Never borrow to buy.</li>
            <li>Set your sell levels while the market is calm, not while it's moving.</li>
            <li>Take some profit on the way up. Nobody sells the top.</li>
            <li>Expect drawdowns of fifty percent or more, and decide now that you'll survive them.</li>
          </ul>
        </TopicSection>
      </div>

      <TopicFooter />
    </div>
  );
}