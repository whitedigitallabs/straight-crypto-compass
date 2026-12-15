export const FAQS = [
  {
    q: "Is crypto safe?",
    a: [
      "There is no single answer. The networks themselves have mostly held up for over a decade, but the market is volatile, and the space around it is full of people trying to take your money.",
      "The honest version: the technology is fairly robust, the price is not, and the scams are everywhere. Safety here is mostly about what you do, not what you buy.",
    ],
    link: { label: "Take the safety tour", to: "/safety" },
  },
  {
    q: "How much should I invest?",
    a: [
      "Only money you could lose entirely and still be fine. Not your emergency fund, not next month's rent, and never borrowed money.",
      "We won't give you a percentage. If the amount keeps you awake, or if you'd need it within a few years, it's too much.",
    ],
    link: { label: "Take the two-minute readiness check", to: "/risk-check" },
  },
  {
    q: "What happens if I lose my seed phrase?",
    a: [
      "The funds are gone. There is no reset, no support line and no company that can restore access — that is the trade for nobody being able to freeze your money.",
      "Write the phrase on paper or metal, keep it offline, and never type it into a website or a chat. If you still have access to the wallet, move the funds to a new one with a fresh phrase.",
    ],
    link: { label: "Read about keys and self-custody", to: "/learn/keys" },
  },
  {
    q: "Do I have to buy a whole bitcoin?",
    a: [
      "No. Bitcoin divides into 100 million units, so you can buy £10 of it. Every major asset on this site works the same way.",
      "The price of one whole coin is a headline number, not a minimum.",
    ],
  },
  {
    q: "Can I make money quickly?",
    a: [
      "Some people do, and you'll hear from all of them. You will not hear from the far larger number who bought near a top and sold in a panic.",
      "Crypto can move fast in both directions. Treating it as a shortcut is the most reliable way to lose money here.",
    ],
    link: { label: "Read about greed and cycles", to: "/learn/selling" },
  },
  {
    q: "Is crypto itself a scam?",
    a: [
      "No — but a great deal of what happens around it is. Fake support desks, phishing sites, giveaway scams and \"investment managers\" account for most of the money beginners lose.",
      "The pattern is almost always the same: urgency, a private channel, and a request for money or your seed phrase.",
    ],
    link: { label: "See the scam patterns", to: "/safety" },
  },
  {
    q: "Do I need an account or a wallet to start learning?",
    a: [
      "No. Nothing on this site requires an account, an email address or a wallet, and progress is saved in your own browser.",
      "When you do decide to buy, you'll need an account with an exchange. A wallet of your own comes later, when you move coins off the exchange.",
    ],
    link: { label: "Where people actually buy", to: "/exchanges" },
  },
  {
    q: "What's the difference between a coin and a token?",
    a: [
      "A coin has its own blockchain — Bitcoin, Ethereum, Solana. A token is built on top of someone else's blockchain, which is why there are hundreds of thousands of them.",
      "Tokens are cheaper to create, which is exactly why so many exist and why most are worthless.",
    ],
    link: { label: "Browse the glossary", to: "/glossary" },
  },
  {
    q: "Will I owe tax on crypto in the UK?",
    a: [
      "Probably, if you sell at a gain. HMRC treats crypto as property, and disposals include swapping one coin for another — not just selling for pounds.",
      "Keep records from the first purchase, because reconstructing them later is painful. This site is not tax advice.",
    ],
    link: { label: "Read the UK tax topic", to: "/learn/uk-tax" },
  },
  {
    q: "What if an exchange goes bust?",
    a: [
      "If the exchange held your coins, you become a creditor in a queue — not the owner of your crypto. Customers have waited years and received fractions of what they held.",
      "That is the whole argument for moving what you're not actively trading into a wallet you control.",
    ],
    link: { label: "Not your keys, not your crypto", to: "/learn/keys" },
  },
  {
    q: "Which cryptocurrency should I buy?",
    a: [
      "We won't tell you, and you should be suspicious of anyone who does — especially if they have a referral link.",
      "What we can do is teach you how to judge one: what it's for, how big it is, who holds it, and whether you can sell it later.",
    ],
    link: { label: "How to choose a cryptocurrency", to: "/learn/choosing-cryptos" },
  },
  {
    q: "Is it too late to start?",
    a: [
      "The point of this site is understanding, not timing. If you understand what you're doing, you can decide to start at any point — or decide not to, which is a perfectly good outcome.",
      "Feeling like you've missed out is exactly the emotion that gets people to buy at the wrong moment.",
    ],
    link: { label: "Start with lesson one", to: "/learn/$lessonId", params: { lessonId: "what-is-crypto" } },
  },
];