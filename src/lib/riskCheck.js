export const RISK_QUESTIONS = [
  {
    id: "afford",
    question: "This is money I could lose entirely and still be fine.",
    caution:
      "Crypto can fall 80% and stay there for years. Only use money you would not need for a long time, and never borrowed money.",
    link: { label: "Read about volatility and cycles", to: "/learn/selling" },
  },
  {
    id: "timeframe",
    question: "I could leave this alone for at least three to five years.",
    caution:
      "Short timeframes and volatile assets are a bad combination. If you might need the money soon, you can be forced to sell at the worst possible moment.",
    link: { label: "Read about volatility and cycles", to: "/learn/selling" },
  },
  {
    id: "understand",
    question: "I can explain in one sentence what this asset does and why it might be worth something.",
    caution:
      "If the honest answer is \"someone online said it would go up\", that's a reason to wait, not to buy.",
    link: { label: "How to choose a cryptocurrency", to: "/learn/choosing-cryptos" },
  },
  {
    id: "exit",
    question: "I know the price I'd sell at if it goes up, and what I'd do if it goes wrong.",
    caution:
      "An exit plan written down before you buy is the difference between investing and gambling. Decide it while you're calm.",
    link: { label: "Exit plans and taking profit", to: "/learn/selling" },
  },
  {
    id: "storage",
    question: "I know where I'd store it, and I've read how to keep the keys safe.",
    caution:
      "Leaving everything on an exchange means trusting a company with it. Read the self-custody topic before you deposit anything you'd miss.",
    link: { label: "Not your keys, not your crypto", to: "/learn/keys" },
  },
  {
    id: "pressure",
    question: "Nobody is pushing me — no message, no deadline, no \"opportunity\" that expires tonight.",
    caution:
      "Urgency is the single most reliable sign of a scam. Real opportunities do not need a countdown or a private group chat.",
    link: { label: "See the scam patterns", to: "/safety" },
  },
];

export function readinessFor(answers) {
  const answered = RISK_QUESTIONS.filter((item) => answers[item.id]);
  const score = answered.reduce((total, item) => {
    const value = answers[item.id];
    return total + (value === "yes" ? 2 : value === "unsure" ? 1 : 0);
  }, 0);

  const max = RISK_QUESTIONS.length * 2;
  const band =
    score >= max - 2
      ? {
          tone: "steady",
          title: "You've done the thinking.",
          body: "Nothing here is a green light to buy — but you've covered the questions that catch most beginners out. Keep the answers written down somewhere you'll see them when the market gets loud.",
        }
      : score >= max / 2
        ? {
            tone: "gaps",
            title: "Some gaps worth closing first.",
            body: "You're part-way there. The items below are the ones to sort out before any money moves — most of them take an afternoon, not a month.",
          }
        : {
            tone: "pause",
            title: "Pause, and keep learning.",
            body: "That's a genuinely useful result. Nothing about crypto rewards rushing, and the safest move right now is to read the lessons and come back to this check later.",
          };

  return { score, max, band, answeredCount: answered.length };
}