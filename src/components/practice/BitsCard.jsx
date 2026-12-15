const BLOCKS = Array.from({ length: 12 }, (_, index) => index);

export default function BitsCard() {
  return (
    <section className="rounded-3xl border border-border bg-card p-6 sm:p-8">
      <h2 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
        What the words actually represent
      </h2>
      <p className="mt-3 text-base leading-relaxed text-muted-foreground">
        A seed phrase is not a password, and the words are not chosen for their meaning. It is a long
        random number written down in a form a human can copy by hand without mistakes.
      </p>

      <div className="mt-5 grid grid-cols-4 gap-2 sm:grid-cols-6">
        {BLOCKS.map((index) => (
          <div
            key={index}
            className={
              index === BLOCKS.length - 1
                ? "rounded-xl border border-primary/40 bg-secondary px-2 py-3 text-center"
                : "rounded-xl border border-border bg-background px-2 py-3 text-center"
            }
          >
            <span className="block text-xs font-semibold text-foreground">{index + 1}</span>
            <span className="mt-0.5 block text-[0.65rem] uppercase tracking-[0.08em] text-muted-foreground">
              {index === BLOCKS.length - 1 ? "11 bits*" : "11 bits"}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">* four of those bits are a checksum, not randomness.</p>

      <div className="mt-4 space-y-3 text-base leading-relaxed text-muted-foreground">
        <p>
          Real wallets draw from a fixed list of 2,048 words, and 2<sup>11</sup> is 2,048 — which is why
          each word carries exactly 11 bits. Twelve words make 132 bits; the last four are the checksum,
          leaving 128 bits of genuine randomness. That is enough that nobody will ever land on the same
          phrase as you by accident.
        </p>
        <p>
          Our practice words are hyphenated on purpose. No real wallet's list contains them, so a phrase
          made on this page can never be restored anywhere — it is a sandbox, not a backup.
        </p>
      </div>
    </section>
  );
}