import { cn } from "@/lib/utils";

export default function TopicSection({ title, children, className }) {
  return (
    <section className={cn("rounded-3xl border border-border bg-card p-6 sm:p-8", className)}>
      {title ? (
        <h2 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">{title}</h2>
      ) : null}
      <div className="mt-3 space-y-3 text-base leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}