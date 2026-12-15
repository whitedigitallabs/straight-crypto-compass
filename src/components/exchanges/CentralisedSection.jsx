import Reveal from "@/components/site/Reveal";
import ExchangeCard from "@/components/exchanges/ExchangeCard";
import ExchangeTable from "@/components/exchanges/ExchangeTable";
import SectionHeading from "@/components/exchanges/SectionHeading";
import { CENTRALIZED_EXCHANGES, EXCHANGE_CHECKS } from "@/lib/exchanges";

// The first landing point from the gateway: a company holds the crypto, you log
// in with an account. The comparison table and the four checks belong here,
// because both are about signing up with a company.
export default function CentralisedSection() {
  return (
    <section id="centralised" className="scroll-mt-44">
      <Reveal>
        <SectionHeading
          eyebrow="Option one"
          title="Centralised exchanges"
          intro="A company holds your crypto and you log in with an account. Simplest for a first purchase, and the only place to buy with a bank card or transfer. This is where almost everyone should start."
        />
      </Reveal>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CENTRALIZED_EXCHANGES.map((exchange, index) => (
          <Reveal key={exchange.name} delay={index * 60}>
            <ExchangeCard exchange={exchange} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-6">
        <p className="text-sm leading-relaxed text-muted-foreground">
          Order on this page is alphabetical within each group, not a ranking. Fees, availability and rules change
          constantly — check the current terms yourself before you deposit anything.
        </p>
      </Reveal>

      <Reveal className="mt-14">
        <SectionHeading
          sub
          eyebrow="At a glance"
          title="Compare them on what matters to a beginner."
          intro="Regulation, cost, how you fund the account, and whether you can move coins out to a wallet you control. Everything else is detail you can learn later."
        />
      </Reveal>

      <Reveal className="mt-6">
        <ExchangeTable />
      </Reveal>

      <Reveal className="mt-4">
        <p className="text-xs leading-relaxed text-muted-foreground">
          Checked November 2026. Fees, regulation and country availability change often — confirm on the
          exchange's own site before you deposit anything. Nothing here is a ranking.
        </p>
      </Reveal>

      <Reveal className="mt-14">
        <SectionHeading
          sub
          eyebrow="Before you sign up"
          title="Four checks that take ten minutes."
          intro="Do these before your first deposit, not after your first problem."
        />
      </Reveal>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {EXCHANGE_CHECKS.map((check, index) => (
          <Reveal key={check.title} delay={index * 60}>
            <div className="h-full rounded-3xl border border-border bg-card p-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  {index + 1}
                </span>
                <h4 className="font-heading text-base font-semibold text-foreground">{check.title}</h4>
              </div>
              <p className="mt-2.5 text-base leading-relaxed text-muted-foreground">{check.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}