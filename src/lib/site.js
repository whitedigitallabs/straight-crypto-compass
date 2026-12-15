export const SITE_LOGO =
  "https://base44.app/api/apps/6b06f2390fc592feef1d39e1/files/mp/public/6b06f2390fc592feef1d39e1/ecdd639966082d13e464dbe87debf2d6_cryptosapling-logo-clean.png";

// The one primary action sitewide: the first lesson of the beginner path.
export const LESSON_ONE = { to: "/learn/$lessonId", params: { lessonId: "what-is-crypto" } };

// The whole six-lesson path, for the nav's "Start learning" action.
export const LESSONS_PATH = { to: "/learn/lessons" };

export const CTA_PRIMARY = "Start lesson 1 — 5 min";
export const CTA_START = "Start learning";
export const CTA_SAFETY = "Take the safety tour";

export const NAV_LINKS = [
  { label: "Education hub", to: "/learn" },
  { label: "Safety", to: "/safety" },
  { label: "Exchange guide", to: "/exchanges" },
  { label: "Coin reference", to: "/market" },
  { label: "Glossary", to: "/glossary" },
  { label: "FAQ", to: "/faq" },
  { label: "About", to: "/about" },
];

export const TRUST_SIGNALS = [
  "No account needed to learn",
  "We never ask for your seed phrase",
  "Educational only — not financial advice",
];

export const RIGHT_PLACE = [
  {
    icon: "Compass",
    title: "You've heard of Bitcoin but don't know where to start",
    body: "You want the basics explained once, properly, in order — without a hundred tabs open.",
  },
  {
    icon: "ShieldAlert",
    title: "You're worried about scams",
    body: "You've seen the horror stories and want to know what to look out for before you touch anything.",
  },
  {
    icon: "BookOpen",
    title: "You want to understand before you buy",
    body: "No rush, no pressure. You'd rather feel clear-headed than early.",
  },
];

export const SAFETY_PILLARS = [
  {
    icon: "Eye",
    title: "We teach you to spot scams",
    body: "The patterns behind almost every crypto scam, explained plainly — so you recognise them before they cost you.",
  },
  {
    icon: "Wallet",
    title: "We never hold your funds",
    body: "We're not an exchange, a broker or a wallet. We can't touch your money, because we never see it.",
  },
  {
    icon: "Unlock",
    title: "We never ask for your seed phrase",
    body: "Not in an email, not in a chat, not ever. If any site asks, that's your cue to leave.",
  },
  {
    icon: "GraduationCap",
    title: "Everything here is free to learn",
    body: "No paywall, no sign-up, no upsell. The lessons are the whole product.",
  },
];

export const STATS = [
  { value: "6", label: "short lessons" },
  { value: "~35", label: "minutes in total" },
  { value: "Free", label: "to learn here" },
  { value: "0", label: "accounts needed" },
];

// Illustrative, not quotes from named customers: composite notes showing the kind of
// progress the lessons are built for. Never present these as real testimonials.
export const LEARNER_NOTES = [
  {
    quote:
      "Every crypto site I'd opened felt like it was shouting at me. This one didn't. I read the first two lessons on a train and finally understood what a wallet actually is.",
    detail: "Starting from zero knowledge",
  },
  {
    quote:
      "The seed phrase lesson is the first explanation that stuck. I now know exactly why I should never type those words into anything.",
    detail: "Reading the path before buying anything",
  },
  {
    quote:
      "I finished the whole path and still hadn't bought a thing. That felt like the point — I stopped feeling like I was missing out.",
    detail: "Working through the lessons at a slow pace",
  },
];

export const NEVER_SEE = [
  "Price predictions, targets or \"next 100x\" coins",
  "Countdown timers, urgency or pressure to act today",
  "Promises of guaranteed or \"risk-free\" returns",
  "Requests for your seed phrase or private keys",
  "Paid coin rankings dressed up as advice",
  "Anyone offering to trade or invest on your behalf",
];

export const DISCLAIMER =
  "Crypto Sapling is an educational resource. We are not a financial adviser, an exchange, a broker or a wallet provider. Nothing on this site is financial, investment or tax advice. Crypto assets are volatile and you can lose everything you put in. If you're unsure, speak to a regulated financial adviser.";