import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Clock, GraduationCap, Lightbulb, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import SpecTable from "@/components/learn/SpecTable";
import { ADVANCED_TOPICS, getAdvancedNeighbours, getAdvancedTopic } from "@/lib/advancedLessons";

export const Route = createFileRoute("/learn/advanced/$topicId")({
  head: ({ params }) => {
    const topic = getAdvancedTopic(params?.topicId);
    return {
      meta: [
        { title: topic ? `${topic.title} — Crypto Sapling` : "Advanced learning — Crypto Sapling" },
        {
          name: "description",
          content: topic ? topic.summary : "Deeper crypto topics: blockchains, mining and consensus.",
        },
      ],
    };
  },
  component: AdvancedTopicPage,
});

function AdvancedTopicPage() {
  const { topicId } = Route.useParams();
  const topic = getAdvancedTopic(topicId);

  if (!topic) {
    return (
      <div className="mx-auto w-full max-w-2xl px-5 py-24 text-center sm:px-8">
        <h1 className="font-heading text-3xl font-medium tracking-tight">We couldn't find that module</h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Advanced learning has {ADVANCED_TOPICS.length} modules — pick one from the list.
        </p>
        <Button asChild className="mt-6 rounded-full px-6">
          <Link to="/learn/advanced">Back to advanced learning</Link>
        </Button>
      </div>
    );
  }

  const { previous, next } = getAdvancedNeighbours(topic.slug);

  return (
    <article className="mx-auto w-full max-w-3xl px-5 pb-20 pt-8 sm:px-8 sm:pt-12">
      <Link
        to="/learn/advanced"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Advanced learning
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-2.5 text-sm">
        <span className="rounded-full bg-secondary px-3 py-1 font-medium text-secondary-foreground">
          Module {topic.number} of {ADVANCED_TOPICS.length}
        </span>
        <span className="rounded-full border border-border px-3 py-1 text-muted-foreground">{topic.level}</span>
        <span className="flex items-center gap-1.5 text-muted-foreground">
          <Clock className="h-4 w-4" aria-hidden="true" />
          {topic.minutes} min read
        </span>
      </div>

      <h1 className="mt-4 font-heading text-[2.1rem] font-medium leading-[1.12] tracking-tight text-foreground sm:text-4xl">
        {topic.title}
      </h1>
      <p className="mt-3 text-lg leading-relaxed text-muted-foreground sm:text-xl">{topic.summary}</p>

      <div className="mt-8 rounded-3xl border border-primary/20 bg-secondary/50 p-5 sm:p-6">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          <GraduationCap className="h-4 w-4" aria-hidden="true" />
          What you'll learn
        </p>
        <ul className="mt-3 space-y-2">
          {topic.learn.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-base leading-relaxed text-foreground/85">
              <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-4 border-t border-primary/15 pt-3 text-sm leading-relaxed text-muted-foreground">
          <span className="font-semibold text-foreground">Prerequisites:</span> {topic.prerequisites}
        </p>
      </div>

      <div className="mt-10 space-y-9">
        {topic.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {section.heading}
            </h2>
            <div className="mt-3 space-y-4">
              {(section.body || []).map((paragraph) => (
                <p key={paragraph} className="text-lg leading-[1.65] text-foreground/85">
                  {paragraph}
                </p>
              ))}
            </div>
            {section.bullets ? (
              <ul className="mt-4 space-y-2.5">
                {section.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-base leading-relaxed text-foreground/85">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    {bullet}
                  </li>
                ))}
              </ul>
            ) : null}
            {section.table ? <SpecTable table={section.table} /> : null}
          </section>
        ))}
      </div>

      <div className="mt-10 rounded-3xl border border-border bg-secondary/60 p-6 sm:p-7">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          <Lightbulb className="h-4 w-4" aria-hidden="true" />
          What to remember
        </p>
        <ul className="mt-4 space-y-3">
          {topic.takeaways.map((takeaway) => (
            <li key={takeaway} className="flex items-start gap-3 text-base leading-relaxed text-foreground">
              <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              {takeaway}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 flex items-start gap-3 rounded-3xl border border-border bg-card p-5 sm:p-6">
        <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
        <div>
          <p className="font-heading text-base font-semibold text-foreground">Explain it back</p>
          <p className="mt-1 text-base leading-relaxed text-muted-foreground">{topic.explainBack}</p>
        </div>
      </div>

      <nav className="mt-10 grid gap-3 border-t border-border pt-8 sm:grid-cols-2" aria-label="Module navigation">
        {previous ? (
          <Link
            to="/learn/advanced/$topicId"
            params={{ topicId: previous.slug }}
            className="group rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
          >
            <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Previous
            </span>
            <span className="mt-1.5 block font-heading text-base font-semibold text-foreground">
              {previous.title}
            </span>
          </Link>
        ) : (
          <div />
        )}
        {next ? (
          <Link
            to="/learn/advanced/$topicId"
            params={{ topicId: next.slug }}
            className="group rounded-2xl border border-border bg-card p-5 text-right transition-colors hover:border-primary/40"
          >
            <span className="flex items-center justify-end gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Next
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="mt-1.5 block font-heading text-base font-semibold text-foreground">{next.title}</span>
          </Link>
        ) : (
          <Link
            to="/learn/advanced"
            className="rounded-2xl border border-primary/25 bg-secondary/60 p-5 text-right transition-colors hover:border-primary/50"
          >
            <span className="flex items-center justify-end gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              You've reached the end
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="mt-1.5 block font-heading text-base font-semibold text-foreground">
              Back to advanced learning
            </span>
          </Link>
        )}
      </nav>
    </article>
  );
}