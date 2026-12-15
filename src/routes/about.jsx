import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Heart, Info } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import Reveal from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { CTA_PRIMARY, LESSON_ONE } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Crypto Sapling" },
      {
        name: "description",
        content:
          "A new, independent project built by one person with years of hands-on crypto experience — to give beginners the explanation they couldn't find.",
      },
    ],
  }),
  component: AboutPage,
});

const principles = [
  {
    title: "Plain English first",
    body: "If a sentence needs another definition to make sense, it gets rewritten. No jargon used to look clever.",
  },
  {
    title: "No hype, ever",
    body: "No price targets, no \"next big thing\", no urgency. The lessons would read the same in a bear market or a bull market.",
  },
  {
    title: "Safety before opportunity",
    body: "Understanding how you could lose money comes before understanding how you could make any.",
  },
  {
    title: "Free, and no account",
    body: "Nothing on this site asks for your email, your wallet or your money. You can read all of it today.",
  },
];

function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 pb-20 sm:px-8">
      <PageHeader
        eyebrow="About"
        title="One person, one very specific goal."
        intro="Help people who are new to crypto understand it without being sold something."
      />

      <div className="space-y-5 text-lg leading-[1.65] text-foreground/85">
        <p>
          Crypto Sapling is a new, independent project — not part of an exchange, a fund or a media brand. It's
          just me. I've spent years using crypto hands-on: setting up wallets, moving funds, learning the
          hard way which mistakes are expensive and which are only embarrassing.
        </p>
        <p>
          The problem I kept seeing wasn't that beginners couldn't find information. It was that everything
          they found was trying to sell them something — a coin, a course, a subscription, a "signal group".
          Even the genuinely useful explanations were buried under price predictions and flashing charts.
        </p>
        <p>
          So this is the site I wish existed when I started: the same explanation I'd give a friend over
          coffee, in the order that actually makes sense, with the safety parts left in rather than skipped.
        </p>
      </div>

      <Reveal className="mt-12">
        <div className="rounded-[2rem] border border-border bg-card p-6 sm:p-8">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            <Heart className="h-4 w-4" aria-hidden="true" />
            How it's written
          </p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {principles.map((item) => (
              <div key={item.title}>
                <h2 className="font-heading text-base font-semibold text-foreground">{item.title}</h2>
                <p className="mt-1.5 text-base leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal className="mt-8">
        <div className="rounded-[2rem] border border-border bg-secondary/50 p-6 sm:p-8">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            <Info className="h-4 w-4" aria-hidden="true" />
            What this isn't
          </p>
          <ul className="mt-4 space-y-3 text-base leading-relaxed text-foreground/85">
            <li>It isn't financial advice, and I'm not your adviser. I don't know your situation.</li>
            <li>It isn't a place to buy, sell or store crypto — nothing here can touch your money.</li>
            <li>It isn't finished. It's a living project, and it gets better with feedback.</li>
          </ul>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            If you spot something unclear, out of date or wrong, that's worth knowing. It'll be fixed.
          </p>
        </div>
      </Reveal>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Button asChild className="rounded-full px-6">
          <Link {...LESSON_ONE}>
            {CTA_PRIMARY}
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
        <Button asChild variant="outline" className="rounded-full px-6">
          <Link to="/how-we-make-money">How we make money</Link>
        </Button>
      </div>
    </div>
  );
}