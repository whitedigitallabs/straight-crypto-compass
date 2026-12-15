// One short, protective tip per major section, in section order.
// Kept separate from the lesson copy so the Sapling stays quiet and practical.
export const SECTION_TIPS = {
  "what-is-crypto": [
    "You don’t need to buy anything to understand this. Reading counts.",
    "You don't have to trust the record — anyone can check it.",
    "Bitcoin and Ethereum are the two worth understanding first. The rest can wait.",
    "No insurance, no fraud department, no undo. That's the part to remember.",
  ],
  "wallets-and-seed-phrases": [
    "Those recovery words are the key to the funds. Never type them into a website — including this one. We will never ask.",
    "Custodial is fine while you learn — just know who is holding the keys.",
    "No support team, ever, needs those twelve words. Not one.",
    "Paper, by hand, two places. Never a photo, never a cloud note.",
  ],
  "buying-your-first-crypto": [
    "If a site rushes you with timers or ‘last chance’, leave. Calm choices beat fast ones.",
    "Pick an amount you'd be fine losing entirely. That number is your size.",
    "Find the fee page first. If it's hard to find, that's your answer.",
    "Send a small test amount before any real transfer. Every time.",
  ],
  "biggest-mistakes": [
    "Most expensive mistakes are ordinary: wrong address, phishing links, FOMO buys. Slow is safe.",
    "There is no first step that involves borrowing money.",
    "For joke coins, the only sensible budget is money already spent.",
    "Anyone who messages you first about crypto is not helping you.",
    "Download the transaction history now, not in three years.",
  ],
  "spotting-scams": [
    "Anyone asking for your seed phrase is not us. That’s your cue to close the tab.",
    "Real support never slides into your messages first.",
    "The word \"guaranteed\" is the confession. Walk away calmly.",
    "Type the address yourself, or use a bookmark you made.",
    "If it's already happened, don't pay anyone to \"recover\" it.",
  ],
  "first-careful-steps": [
    "A good first step can be doing nothing yet — except finishing this path with a clear head.",
    "Write your limits down while you're calm, before any price.",
    "Two-factor with an app, not a text message.",
    "If the first wobble keeps you awake, the position is too big.",
  ],
};

export const QUIZ_TIP = "No score is kept here. Getting one wrong is the useful part.";

export const FALLBACK_TIP = "Take this at your own pace. Nothing here expires.";

export function sectionTip(slug, index) {
  const tips = SECTION_TIPS[slug];
  return (tips && tips[index]) || FALLBACK_TIP;
}