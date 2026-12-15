import { ArrowUpRight } from "lucide-react";

export default function ResourceCard({ href, eyebrow = "External resource", title, description }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-start justify-between gap-4 rounded-3xl border border-primary/25 bg-secondary/50 p-5 transition hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md sm:p-6"
    >
      <span>
        <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-primary">{eyebrow}</span>
        <span className="mt-1 block font-heading text-lg font-semibold text-foreground">{title}</span>
        <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{description}</span>
      </span>
      <ArrowUpRight
        className="mt-1 h-5 w-5 shrink-0 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </a>
  );
}