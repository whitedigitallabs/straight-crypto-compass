import { Link } from "@tanstack/react-router";
import { ArrowDown, Building2, ShieldCheck, Wallet } from "lucide-react";
import GatewaySky from "@/components/exchanges/GatewaySky";

const CHOICES = [
  {
    id: "centralised",
    label: "Centralised",
    hint: "A company holds it. Buy with a card or bank transfer.",
    Icon: Building2,
  },
  {
    id: "decentralised",
    label: "Decentralised",
    hint: "Connect your own wallet. Swap directly, keep custody.",
    Icon: Wallet,
  },
];

// The first screen of the exchange guide: the page names itself, then offers the
// two ways in. Each choice is a landing point further down the page, so nothing
// here is a temporary overlay — the page simply continues below it.
export default function ExchangeGateway() {
  return (
    <section
      id="exchanges-gateway"
      aria-labelledby="exchanges-gateway-title"
      className="relative isolate overflow-hidden bg-night"
    >
      <GatewaySky />

      {/* The sky keeps to the edges: a soft pool of night sits behind the title
          and the two choices, so no star ever reads through their text. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_52%_at_50%_52%,rgba(5,14,10,0.82)_0%,rgba(5,14,10,0.5)_58%,transparent_82%)]"
      />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="gw-drift absolute -left-28 top-[-12%] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(63,107,79,0.45),transparent_68%)] blur-2xl"
          style={{ "--gx": "42px", "--gy": "26px", "--gd": "28s" }}
        />
        <div
          className="gw-drift absolute -right-24 top-1/4 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(194,161,90,0.2),transparent_70%)] blur-2xl"
          style={{ "--gx": "-34px", "--gy": "-24px", "--gd": "34s", "--gdelay": "-9s" }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,transparent_18%,rgba(4,12,8,0.74)_100%)]" />
      </div>

      {/* The night lets go into the parchment below, never a hard edge. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background sm:h-28"
      />

      <div className="relative mx-auto flex min-h-[calc(100svh_-_5.5rem)] w-full max-w-4xl flex-col items-center justify-center px-5 pb-28 pt-16 text-center sm:px-8 sm:pb-32 sm:pt-20">
        <p
          className="gw-rise text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-gold"
          style={{ "--d": "120ms" }}
        >
          Exchange guide
        </p>

        <div className="gw-rise mt-4" style={{ "--d": "220ms" }}>
          <h1
            id="exchanges-gateway-title"
            className="font-heading text-[clamp(3rem,12vw,7.5rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-parchment"
          >
            <span className="shimmer-text">Exchanges</span>
          </h1>
        </div>

        <div
          className="gw-rise mt-10 grid w-full max-w-xl gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4"
          style={{ "--d": "900ms" }}
        >
          {CHOICES.map(({ id, label, hint, Icon }) => (
            <a
              key={id}
              href={`#${id}`}
              className="group flex items-center gap-3.5 rounded-[1.6rem] border border-parchment/15 bg-parchment/[0.06] px-5 py-5 text-left shadow-[0_18px_40px_-24px_rgba(0,0,0,0.9)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/45 hover:bg-parchment/[0.1] hover:shadow-[0_26px_52px_-24px_rgba(0,0,0,0.95)] focus-visible:-translate-y-1 sm:px-6"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold transition-colors group-hover:bg-gold/25">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-1.5 font-heading text-lg font-semibold text-parchment">
                  <span className="shimmer-text shimmer-soft">{label}</span>
                  <ArrowDown
                    className="h-4 w-4 text-parchment/40 transition-transform duration-300 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-1 block text-[0.8rem] leading-snug text-parchment/60">{hint}</span>
              </span>
            </a>
          ))}
        </div>

        <p
          className="gw-rise mt-7 max-w-lg text-sm leading-relaxed text-parchment/65 sm:text-base"
          style={{ "--d": "1200ms" }}
        >
          Two ways crypto is bought and swapped. Start with the one that matches where you are.
        </p>

        <div
          className="gw-rise mt-8 flex max-w-xl items-start gap-3 rounded-2xl border border-parchment/15 bg-parchment/[0.04] p-4 text-left sm:p-5"
          style={{ "--d": "1450ms" }}
        >
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
          <p className="text-sm leading-relaxed text-parchment/75">
            We're not affiliated with any of these and we earn nothing if you sign up. Nobody paid to be on this
            page.{" "}
            <Link to="/how-we-make-money" className="font-medium text-gold underline underline-offset-4">
              How we make money
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}