export default function PageHeader({ eyebrow, title, intro, children }) {
  return (
    <section className="mx-auto w-full max-w-3xl px-5 pb-10 pt-12 sm:px-8 sm:pb-14 sm:pt-16">
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{eyebrow}</p>
      ) : null}
      <h1 className="mt-3 font-heading text-[2.15rem] font-medium leading-[1.12] tracking-tight text-foreground sm:text-4xl lg:text-[2.9rem]">
        {title}
      </h1>
      {intro ? <p className="mt-4 text-lg leading-relaxed text-muted-foreground sm:text-xl">{intro}</p> : null}
      {children}
    </section>
  );
}