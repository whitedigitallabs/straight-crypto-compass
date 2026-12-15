import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import Reveal from "@/components/site/Reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQS } from "@/lib/faq";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Beginner questions, answered — Crypto Sapling" },
      {
        name: "description",
        content:
          "Is crypto safe? How much should I invest? What if I lose my seed phrase? Plain answers to the questions beginners actually search for.",
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 pb-20 sm:px-8">
      <PageHeader
        eyebrow="Questions"
        title="The questions beginners actually ask."
        intro="Short, honest answers — including the ones where the honest answer is 'it depends', or 'don't'."
      />

      <Reveal>
        <Accordion type="single" collapsible className="space-y-3">
          {FAQS.map((item, index) => (
            <AccordionItem
              key={item.q}
              value={`faq-${index}`}
              className="rounded-3xl border border-border bg-card px-5 sm:px-6"
            >
              <AccordionTrigger className="py-5 text-left font-heading text-base font-semibold text-foreground hover:no-underline sm:text-lg">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5">
                <div className="space-y-3 text-base leading-relaxed text-muted-foreground">
                  {item.a.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {item.link ? (
                  <Link
                    to={item.link.to}
                    params={item.link.params}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    {item.link.label}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ) : null}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>

      <Reveal className="mt-10">
        <div className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-night p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-heading text-xl font-semibold text-background">Still not sure whether to start?</h2>
            <p className="mt-1.5 text-base text-background/70">
              Six questions, two minutes, no email address. It only tells you what to sort out first.
            </p>
          </div>
          <Link
            to="/risk-check"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-background/90 sm:w-auto"
          >
            Take the readiness check
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Reveal>
    </div>
  );
}