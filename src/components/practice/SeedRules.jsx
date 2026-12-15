import { CameraOff, CloudOff, EyeOff, KeyRound, PenLine, RotateCcw } from "lucide-react";

const RULES = [
  {
    icon: EyeOff,
    title: "Never type it into anything",
    detail:
      "No website, no chat, no email, no “wallet verification” page. Nothing legitimate will ever ask for the words.",
  },
  {
    icon: CameraOff,
    title: "Never photograph it",
    detail:
      "A photo puts your phrase in a camera roll, a cloud backup and a chat thread. That is three ways to lose everything.",
  },
  {
    icon: CloudOff,
    title: "Keep it out of notes and cloud storage",
    detail:
      "Notes apps, email drafts and password managers sync to servers. A seed phrase belongs somewhere that does not.",
  },
  {
    icon: PenLine,
    title: "Write it by hand, twice",
    detail:
      "Paper, ideally stamped into metal, kept in two separate places you physically control. Ink fades; metal does not.",
  },
  {
    icon: RotateCcw,
    title: "Test the restore before you fund it",
    detail:
      "Set the wallet up, wipe it, and restore it from your written copy. Better to find a mistake with nothing in it.",
  },
  {
    icon: KeyRound,
    title: "Whoever has the words has the money",
    detail:
      "It is not a password you can change — it is the money itself. There is no reset, no support line, no undo.",
  },
];

export default function SeedRules() {
  return (
    <section className="rounded-3xl border border-border bg-card p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Step 3</p>
      <h2 className="mt-1 font-heading text-xl font-semibold text-foreground sm:text-2xl">
        The rules that actually keep you safe
      </h2>
      <p className="mt-3 text-base leading-relaxed text-muted-foreground">
        Six habits. The first three are how people get robbed; the last three are how people lose the
        words themselves.
      </p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {RULES.map((rule) => (
          <div key={rule.title} className="rounded-2xl border border-border bg-background p-4">
            <rule.icon className="h-5 w-5 text-primary" aria-hidden="true" />
            <h3 className="mt-2 font-heading text-base font-semibold text-foreground">{rule.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{rule.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}