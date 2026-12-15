import { createFileRoute } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import RiskCheck from "@/components/risk/RiskCheck";

export const Route = createFileRoute("/risk-check")({
  head: () => ({
    meta: [
      { title: "Is this a good idea for me? — Crypto Sapling" },
      {
        name: "description",
        content:
          "A two-minute self-assessment for anyone thinking about buying crypto. Six questions, honest answers, and no email address required.",
      },
    ],
  }),
  component: RiskCheckPage,
});

function RiskCheckPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 pb-20 sm:px-8">
      <PageHeader
        eyebrow="Before you buy"
        title="Is this a good idea for me?"
        intro="Six questions to answer honestly, on your own. There's no score to pass and nothing to sign up for — it just shows you what's worth sorting out before any money moves."
      />
      <RiskCheck />
      <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
        This is a self-reflection tool, not financial advice, and your answers stay in this page — nothing is
        saved or sent anywhere.
      </p>
    </div>
  );
}