import { ShieldAlert } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import ExchangeCard from "@/components/exchanges/ExchangeCard";
import SectionHeading from "@/components/exchanges/SectionHeading";
import { DECENTRALIZED_EXCHANGES, FIRST_SWAP_STEPS } from "@/lib/exchanges";

// The second landing point from the gateway: software, not a company. The swap
// steps sit here because this is the only place they apply.
export default function DecentralisedSection() {
  return (
    <section id="decentralised" className="mt-16 scroll-mt-44 sm:mt-24">
      <Reveal>
        <SectionHeading
          eyebrow="Option two"
          title="Decentralised exchanges"
          intro="A DEX is software, not a company. You connect your own wallet, swap directly with other people, and keep custody the whole time. No account, no support line, and nothing can be undone."
        />
      </Reveal>

      <Reveal className="mt-6">
        <div className="flex items-start gap-3 rounded-3xl border border-warning/25 bg-warning/[0.06] p-5 sm:p-6">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-warning" aria-hidden="true" />
          <p className="text-base leading-relaxed text-foreground">
            <span className="font-semibold">Not for day one.</span> A DEX assumes you already understand wallets,
            gas fees, slippage and contract addresses. Learn those first — the lessons on this site cover all
            four — and practise with an amount you'd be relaxed about losing.
          </p>
        </div>
      </Reveal>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {DECENTRALIZED_EXCHANGES.map((exchange, index) => (
          <Reveal key={exchange.name} delay={index * 60}>
            <ExchangeCard exchange={exchange} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-14">
        <SectionHeading
          sub
          eyebrow="Your first swap"
          title="Five steps, in this order."
          intro="If you do decide to use a DEX, this is the order that keeps you out of trouble."
        />
      </Reveal>

      <ol className="mt-6 space-y-2.5">
        {FIRST_SWAP_STEPS.map((step, index) => (
          <Reveal key={step} delay={index * 50}>
            <li className="flex gap-3.5 rounded-2xl border border-border bg-card p-4 sm:p-5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                {index + 1}
              </span>
              <span className="text-base leading-relaxed text-foreground">{step}</span>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}