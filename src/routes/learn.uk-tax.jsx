import { createFileRoute } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import TopicSection from "@/components/learn/TopicSection";
import ResourceCard from "@/components/learn/ResourceCard";
import TopicFooter from "@/components/learn/TopicFooter";

export const Route = createFileRoute("/learn/uk-tax")({
  head: () => ({
    meta: [
      { title: "Crypto tax for UK investors — Crypto Sapling" },
      {
        name: "description",
        content:
          "How HMRC treats cryptoassets, what counts as a disposal (including swapping one coin for another), what records to keep, and where to get help with UK crypto tax.",
      },
    ],
  }),
  component: TaxTopic,
});

function TaxTopic() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 pb-20 sm:px-8">
      <PageHeader
        eyebrow="Topic · Tax"
        title="Crypto tax for UK investors"
        intro="Rules differ from country to country. This page covers the UK picture in plain English — enough to know what's coming and what to keep track of."
      />

      <div className="space-y-6">
        <TopicSection title="How HMRC treats crypto">
          <p>
            HMRC treats cryptoassets as property, not as money. That single distinction drives everything
            else: when you dispose of property, any gain above the annual allowance may be subject to
            Capital Gains Tax.
          </p>
          <p>
            A disposal is much wider than "selling for pounds". Swapping one crypto for another counts.
            Spending crypto on goods or services counts. Giving it away counts, with some exceptions such
            as gifts to a spouse or a charity. Each of those can create a taxable gain at that moment, even
            if no money ever reached your bank account.
          </p>
          <p>
            The crypto-to-crypto swap catches almost everyone out the first time. Buying more of the same
            coin, or moving coins between your own wallets, is not a disposal.
          </p>
        </TopicSection>

        <TopicSection title="Keep records from the first day">
          <p>
            Record every buy, sale, swap, gift and fee, with dates, amounts and the value in pounds at the
            time. Once coins have moved between wallets and exchanges, statements alone rarely add up.
          </p>
          <p>
            HMRC uses pooling rules: identical coins held at the same time are treated as one pool with an
            average cost, alongside special rules for purchases on the same day or within thirty days. This
            is why the calculation gets complicated quickly, and why software exists for it.
          </p>
        </TopicSection>

        <TopicSection title="Income is taxed differently">
          <p>
            Being paid in crypto, staking rewards, airdrops and mining are usually treated as income at
            the value you receive them — and then as a capital gain or loss when you later dispose of them.
          </p>
          <p>
            That means a tax bill can arrive on something you never sold. Plan for it before you spend the
            gains.
          </p>
        </TopicSection>

        <div className="space-y-3">
          <ResourceCard
            eyebrow="Official guidance"
            href="https://www.gov.uk/government/publications/tax-on-cryptoassets"
            title="HMRC: cryptoassets for individuals"
            description="The source itself — what counts as a disposal, how pooling works, and which records to keep."
          />
          <ResourceCard
            eyebrow="Tax software"
            href="https://koinly.io"
            title="Koinly"
            description="Imports your exchange and wallet history and works out your gains in HMRC's format. Free to preview, and you only pay when you're ready to file."
          />
        </div>

        <TopicSection title="This is not tax advice" className="border-primary/30 bg-secondary/60">
          <p>
            Rules change, and personal circumstances differ enormously. If your amounts are meaningful, or
            you're unsure how something should be treated, speak to a qualified accountant before you file.
          </p>
          <p>
            The point of this page is to make that conversation a short one — and to stop you being
            surprised by a bill you didn't know was coming.
          </p>
        </TopicSection>
      </div>

      <TopicFooter />
    </div>
  );
}