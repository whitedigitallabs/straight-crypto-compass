import { Link } from "@tanstack/react-router";
import { ADVANCED_TOPICS } from "@/lib/advancedLessons";

export default function AdvancedProgression() {
  return (
    <nav className="no-scrollbar mb-8 overflow-x-auto" aria-label="Advanced modules in order">
      <ol className="flex items-stretch gap-1.5">
        {ADVANCED_TOPICS.map((topic) => (
          <li key={topic.slug} className="min-w-0 flex-1">
            <Link
              to="/learn/advanced/$topicId"
              params={{ topicId: topic.slug }}
              className="group flex h-full flex-col items-center gap-2 rounded-2xl border border-border bg-card px-2 py-3 text-center transition-colors hover:border-primary/40"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-background font-heading text-xs font-semibold text-primary">
                {topic.number}
              </span>
              <span className="text-[0.68rem] font-medium leading-tight text-muted-foreground transition-colors group-hover:text-foreground">
                {topic.title}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}