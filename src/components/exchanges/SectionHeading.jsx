import { cn } from "@/lib/utils";

// One heading style for the exchange guide: the two destinations read large, the
// blocks inside each of them step down a level.
export default function SectionHeading({ eyebrow, title, intro, sub = false }) {
  const Tag = sub ? "h3" : "h2";

  return (
    <div className="max-w-2xl">
      <p
        className={cn(
          "text-xs font-semibold uppercase tracking-[0.16em]",
          sub ? "text-muted-foreground" : "text-primary"
        )}
      >
        {eyebrow}
      </p>
      <Tag
        className={cn(
          "mt-2 font-heading font-medium tracking-tight text-foreground",
          sub ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"
        )}
      >
        {title}
      </Tag>
      {intro ? (
        <p className={cn("mt-3 leading-relaxed text-muted-foreground", sub ? "text-base" : "text-lg")}>
          {intro}
        </p>
      ) : null}
    </div>
  );
}