import { createFileRoute } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import TopicSection from "@/components/learn/TopicSection";
import TopicFooter from "@/components/learn/TopicFooter";
import SpecTable from "@/components/learn/SpecTable";

export const Route = createFileRoute("/learn/defi")({
  head: () => ({
    meta: [
      { title: "DeFi explained — Crypto Sapling" },
      {
        name: "description",
        content:
          "What DeFi is, how wallets, smart contracts, liquidity pools, lending markets and oracles fit together, what it is genuinely good at, and where people lose money.",
      },
    ],
  }),
  component: DefiTopic,
});

const ACTIVITIES = {
  columns: ["Activity", "What actually happens", "Where the risk sits"],
  rows: [
    [
      "Swapping",
      "You trade one token for another against a pool of funds instead of an exchange account.",
      "Bad prices, slippage, and fake tokens with copied names.",
    ],
    [
      "Supplying liquidity",
      "You deposit both tokens in a pair and earn a share of the fees traders pay.",
      "Impermanent loss if the two tokens drift apart in price.",
    ],
    [
      "Lending",
      "You supply a token and earn interest paid by borrowers.",
      "Contract bugs, bad debt, and the stablecoin's own issuer risk.",
    ],
    [
      "Borrowing",
      "You lock crypto as collateral and borrow against it.",
      "Liquidation if your collateral falls below the threshold.",
    ],
    [
      "Yield farming",
      "You chase extra rewards paid in a protocol's own token.",
      "The reward token can lose most of its value while you hold it.",
    ],
  ],
};

function DefiTopic() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 pb-20 sm:px-8">
      <PageHeader
        eyebrow="Topic · DeFi"
        title="DeFi, without the hype"
        intro="DeFi means lending, borrowing and trading run by code rather than a company. The ideas are genuinely interesting. The yields are where people get hurt, so we will spend as much time on the risks as the mechanics."
      />

      <div className="space-y-6">
        <TopicSection title="What DeFi actually is">
          <p>
            DeFi stands for decentralised finance: financial services built from smart contracts on a
            blockchain instead of run by a company with a login page. Nobody approves your account, nothing
            closes at 5pm, and no intermediary is holding your money — the contract holds it, and the rules
            are public code.
          </p>
          <p>
            You use it through your own wallet. Every action is a transaction you sign and pay a small fee
            for, and every one of those transactions is final. There is no chargeback and no support desk.
          </p>
          <p>
            That is the whole promise and the whole problem in two sentences: no gatekeeper, and no safety
            net.
          </p>
        </TopicSection>

        <TopicSection title="The building blocks">
          <p>
            <span className="font-medium text-foreground">Wallets.</span> Your keys are your access. No
            wallet, no account, no recovery email.
          </p>
          <p>
            <span className="font-medium text-foreground">Smart contracts.</span> Programs that hold funds
            and enforce the rules — the actual "bank" in DeFi is a few hundred lines of code.
          </p>
          <p>
            <span className="font-medium text-foreground">Liquidity pools.</span> Pairs of tokens that
            anyone can deposit into so others can trade against them. Instead of buyers and sellers meeting
            in an order book, a formula sets the price as the pool's balances shift.
          </p>
          <p>
            <span className="font-medium text-foreground">Lending markets.</span> Supply a token, earn
            interest. Borrow by locking collateral worth more than the loan — usually well over 100% of it,
            because nobody is checking your credit.
          </p>
          <p>
            <span className="font-medium text-foreground">Oracles.</span> A contract cannot see the outside
            world, so an oracle feeds it prices. A great deal of DeFi risk lives in that one connection.
          </p>
        </TopicSection>

        <TopicSection title="What people actually do with it">
          <SpecTable table={ACTIVITIES} />
          <p className="mt-4">
            Notice that every row pairs an activity with a specific way to lose money. That is not
            pessimism — it is the design. DeFi hands you the full instrument panel and no seatbelt.
          </p>
        </TopicSection>

        <TopicSection title="What it is genuinely good at">
          <p>
            <span className="font-medium text-foreground">Open access.</span> Anyone with a wallet and an
            internet connection can use it. No paperwork, no minimum balance, no country restrictions at the
            protocol level.
          </p>
          <p>
            <span className="font-medium text-foreground">Transparency.</span> Balances and rules sit on a
            public ledger. In principle you can check a protocol's health yourself rather than trusting a
            quarterly report.
          </p>
          <p>
            <span className="font-medium text-foreground">Settlement.</span> A trade settles in seconds,
            not days, with no custodian in the middle.
          </p>
          <p>
            <span className="font-medium text-foreground">Composability.</span> Protocols can plug into each
            other, so a token deposited in one place can be used as collateral somewhere else. This is the
            "money lego" idea, and it is both the most creative and the most fragile part of the space.
          </p>
        </TopicSection>

        <TopicSection title="Where the money actually goes">
          <p>
            <span className="font-medium text-foreground">Smart contract bugs.</span> A single flaw can
            drain a protocol in one transaction. Audits reduce this risk; they do not remove it, and plenty
            of exploited protocols had been audited.
          </p>
          <p>
            <span className="font-medium text-foreground">Liquidation.</span> Borrow against collateral and
            a sharp fall can sell it automatically, at the worst possible moment. This is how leveraged
            beginners lose most of their money in a single day.
          </p>
          <p>
            <span className="font-medium text-foreground">Impermanent loss.</span> Provide liquidity in a
            pair and you can end up holding more of whichever token fell. You earned fees, and still ended
            up worse off than simply holding.
          </p>
          <p>
            <span className="font-medium text-foreground">Manipulated prices.</span> If an attacker can
            move the price an oracle reports, they can borrow against nothing. Some also profit by
            reordering your transaction before it lands.
          </p>
          <p>
            <span className="font-medium text-foreground">Fake tokens and rug pulls.</span> Anyone can
            create a token and a pool in minutes, name it after something popular, and disappear with the
            deposits. Always check the contract address, never just the ticker.
          </p>
          <p>
            <span className="font-medium text-foreground">Approval phishing.</span> Signing an unlimited
            approval lets a contract move that token forever. Revoke approvals you are no longer using — it
            is one of the cheapest safety habits in crypto.
          </p>
          <p>
            <span className="font-medium text-foreground">Bridges.</span> Moving assets between blockchains
            has been the single most hacked activity in the space, by a wide margin.
          </p>
          <p>
            <span className="font-medium text-foreground">Governance and admin keys.</span> Someone,
            somewhere, can often change the rules. Check who.
          </p>
        </TopicSection>

        <TopicSection title="DeFi versus the centralised version">
          <p>
            Before DeFi, "earn interest on your crypto" usually meant lending it to a company — Celsius,
            BlockFi, and others. They looked like savings accounts, and in 2022 several froze withdrawals
            and went bankrupt.
          </p>
          <p>
            DeFi removes that counterparty: the contract holds your funds, not a balance sheet. But it
            replaces them with code risk and market risk, and nobody is accountable when something breaks.
            Centralised finance gives you convenience and a support line, in exchange for trusting a
            balance sheet you cannot see.
          </p>
          <p>
            Neither is "safe". They fail in different ways, and it is worth knowing which failure you are
            accepting.
          </p>
        </TopicSection>

        <TopicSection title="If you want to look around safely">
          <p>Treat this as an experiment you could afford to lose entirely, not as an investment plan.</p>
          <p>
            Stick to protocols that have run for years, hold real deposits and publish their audits. Read
            the audit summary rather than the badge. Understand the liquidation threshold before you borrow
            anything. Check contract addresses. Revoke old approvals.
          </p>
          <p>
            And assume nothing is insured: there is no compensation scheme for a smart contract exploit, and
            the transactions cannot be reversed by anyone.
          </p>
        </TopicSection>

        <TopicSection title="The honest summary" className="border-primary/30 bg-secondary/60">
          <p className="font-medium text-foreground">
            Most DeFi yield is compensation for a risk somebody is taking — and often that somebody is you.
          </p>
          <p>
            High, steady returns on a dollar-pegged asset do not come from nowhere. They come from borrowers
            paying for leverage, from a token being printed to attract deposits, or from new money arriving.
            If you cannot explain where a yield comes from, you are probably the one funding it.
          </p>
        </TopicSection>
      </div>

      <TopicFooter />
    </div>
  );
}