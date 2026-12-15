export const LESSONS = [
  {
    slug: "what-is-crypto",
    number: 1,
    title: "What is crypto, really?",
    minutes: 5,
    level: "Start here",
    outcome: "why crypto exists, and what a blockchain actually is.",
    summary:
      "Money that lives on the internet — and the simple idea underneath all the noise.",
    sections: [
      {
        heading: "First, forget the price charts",
        body: [
          "Almost everything you see about crypto online is about price. Green candles, red candles, people yelling about a coin going up. That noise is the least useful part of it, and it's the part that makes beginners feel stupid.",
          "Underneath the noise there is one fairly simple idea: a way for a lot of strangers to agree on who owns what, without a bank sitting in the middle keeping the list.",
        ],
      },
      {
        heading: "Money is really just a shared record",
        body: [
          "When you pay for coffee with a card, your bank edits a record. Your balance goes down, the café's goes up. You trust the bank to keep that record honest, because it's their job and they're regulated.",
          "A blockchain is the same idea, except thousands of computers keep an identical copy of the record and constantly compare notes. If someone tries to rewrite their copy, the others reject it. That's all a blockchain is: a record-keeping method with no single owner.",
        ],
      },
      {
        heading: "Bitcoin, Ethereum, and the rest",
        body: [
          "Bitcoin was the first use of this idea: digital money with a fixed supply of 21 million coins and no company in charge. Nobody can print more.",
          "Ethereum uses the same record-keeping method but adds the ability to run small programs on top of it — which is how most of the more complicated crypto projects exist.",
          "Stablecoins are tokens designed to hold a steady value, usually tracking the US dollar. They're mostly used for moving money between things rather than as an investment.",
          "Beyond those, there are thousands of tokens. Most will not last. You do not need to understand any of them to understand crypto.",
        ],
      },
      {
        heading: "What crypto is not",
        body: [
          "It is not anonymous. Every transaction is written on a public record forever. It is private in the sense that your name isn't attached, but it is not hidden.",
          "It is not guaranteed. There's no insurance, no fraud department and no one to call if you send funds to the wrong place.",
          "And it is not a shortcut. The people who treat it as one are the people the scams are built for.",
        ],
      },
    ],
    takeaways: [
      "A blockchain is a shared record kept by many computers — not a bank, not a magic asset.",
      "Bitcoin is one use of that idea. There are thousands of others, most of them risky.",
      "You can understand all of this without owning a single coin.",
    ],
  },
  {
    slug: "wallets-and-seed-phrases",
    number: 2,
    title: "How wallets work",
    minutes: 6,
    level: "Essentials",
    outcome: "what a wallet really holds, and why those twelve words are everything.",
    summary:
      "What a wallet actually stores, and why those twelve words matter more than anything else you'll learn.",
    sections: [
      {
        heading: "A wallet holds keys, not coins",
        body: [
          "This is the part most beginners get wrong. Your coins never sit inside an app. They sit on the blockchain, recorded against an address.",
          "A wallet stores the keys that prove the address is yours and let you move what's there. So the coins are always \"on the blockchain\". The wallet is the keyring.",
          "That means losing a wallet app is annoying, but recoverable. Losing the keys is permanent — and no company can undo it.",
        ],
      },
      {
        heading: "The two kinds of wallet",
        body: [
          "A custodial wallet is one where someone else holds the keys for you. An exchange account is the common example. It's simple, familiar and fine for small amounts while you learn — but you're trusting that company to hold your funds and let you withdraw them.",
          "A self-custody wallet is one where you hold the keys. You get full control and full responsibility. Nothing can be frozen, reversed or recovered for you.",
          "Neither is \"correct\". The point is to know which one you're using and why.",
        ],
      },
      {
        heading: "The seed phrase is the master key",
        body: [
          "When you set up a self-custody wallet, it gives you a recovery phrase — usually 12 or 24 words. Those words are the wallet. Anyone who has them can restore your wallet and take everything in it.",
          "That is why no legitimate service will ever ask for them. Not support, not a wallet \"validation\" page, not a giveaway, not someone you met online. There is no situation where sharing them is safe.",
          "Treat those words like the deed to a house, except there's no lawyer and no undo.",
        ],
      },
      {
        heading: "A calm setup",
        body: [
          "Write the words on paper by hand. Make a second copy and keep it somewhere separate.",
          "Don't photograph them, don't put them in cloud notes, don't email them to yourself, and don't type them into anything except the wallet's own restore screen.",
          "If you can't store them safely yet, that's a good reason to keep your first steps small and custodial.",
        ],
      },
    ],
    takeaways: [
      "Wallets store keys, not coins — the coins stay on the blockchain.",
      "Your seed phrase is the wallet. Anyone with it owns everything in it.",
      "Choose custodial for simplicity or self-custody for control, and know which you picked.",
    ],
  },
  {
    slug: "buying-your-first-crypto",
    number: 3,
    title: "Buying your first crypto, carefully",
    minutes: 6,
    level: "Essentials",
    outcome: "how to buy a small amount without being overcharged or rushed.",
    summary:
      "How to pick a place to buy, how much is sensible for a first step, and what the fees actually mean.",
    sections: [
      {
        heading: "Choose an established exchange",
        body: [
          "An exchange is where most people buy their first crypto. Look for one that is registered with the financial regulator where you live, publishes its fees clearly, and has real human support.",
          "One question matters more than the rest: can you withdraw to your own wallet? If an exchange only lets you put money in, that's a red flag.",
          "Ignore anyone who messages you recommending a specific platform. Recommendations by DM are how a lot of people lose money.",
        ],
      },
      {
        heading: "Start smaller than feels exciting",
        body: [
          "A sensible first purchase is an amount you would be genuinely fine losing entirely — because that is a real possibility.",
          "Starting small isn't timid. It's how you learn the mechanics of buying, checking a balance and withdrawing, while the stakes are low enough to think clearly.",
        ],
      },
      {
        heading: "Understand the fees before you buy",
        body: [
          "There are usually three: a spread (a small markup on the price), a trading fee, and a withdrawal fee.",
          "Small, frequent purchases can be eaten alive by fixed fees. One slightly larger buy costs less than ten tiny ones.",
          "Check the fee page before you start. If you can't find it, that's information too.",
        ],
      },
      {
        heading: "Then decide: leave it or move it",
        body: [
          "Leaving crypto on the exchange is simpler and keeps it recoverable if you lose a password — but you're relying on that company.",
          "Moving it to your own wallet is a real lesson in self-custody, and costs a network fee to do. Send a small test amount first, always.",
          "Either choice is a fine first step. The mistake is not knowing which one you made.",
        ],
      },
    ],
    takeaways: [
      "Use an established, regulated exchange and check it allows withdrawals.",
      "First purchases should be amounts you can lose without it changing anything.",
      "Know your fees, and know whether your crypto is on an exchange or in your own wallet.",
    ],
  },
  {
    slug: "biggest-mistakes",
    number: 4,
    title: "The mistakes that cost beginners most",
    minutes: 6,
    level: "Protect yourself",
    outcome: "which five ordinary mistakes cost beginners the most money.",
    summary:
      "Five ordinary, human mistakes — none of them exotic, all of them expensive.",
    sections: [
      {
        heading: "Buying because it's going up",
        body: [
          "FOMO — fear of missing out — is the most expensive emotion in crypto. By the time a coin is in every headline, the easy part of the move is over.",
          "Decide what you're doing while you're calm, and write it down. A plan made during a green candle is not a plan, it's an impulse.",
        ],
      },
      {
        heading: "Borrowing to buy",
        body: [
          "Leverage means trading with money you don't have. It magnifies gains and losses equally, and it can close your position automatically at the worst moment.",
          "There is no version of a first step that involves borrowing. If you feel tempted, that's a signal to stop and re-read this lesson tomorrow.",
        ],
      },
      {
        heading: "Treating a joke coin as a strategy",
        body: [
          "Memecoins exist to be fun and volatile. Some go up enormously; most go to near zero, and the people left holding them are usually the newest buyers.",
          "If you want to play with a small amount as entertainment, treat it as exactly that — money you've already spent.",
        ],
      },
      {
        heading: "Trusting strangers who message you",
        body: [
          "No legitimate person, platform or support team needs your seed phrase, your password, or a remote connection to your device.",
          "If someone messages you first with an opportunity, a fix, or an offer to trade for you, it is a scam. Every time.",
        ],
      },
      {
        heading: "Ignoring the paperwork",
        body: [
          "Depending on where you live, selling or swapping crypto can create a tax liability. Exchanges usually provide a transaction history — download it now, not in three years.",
          "Keep a simple record: what you bought, when, for how much. Future you will be grateful.",
        ],
      },
    ],
    takeaways: [
      "FOMO, leverage and joke coins are the three fastest ways to lose money.",
      "Anyone who messages you first about crypto is trying to take something.",
      "Keep a record of every purchase from day one.",
    ],
  },
  {
    slug: "spotting-scams",
    number: 5,
    title: "Spotting scams before they cost you",
    minutes: 5,
    level: "Protect yourself",
    outcome: "how to recognise the pattern behind almost every crypto scam.",
    summary:
      "Almost every crypto scam runs the same playbook. Learn the pattern and it stops working.",
    sections: [
      {
        heading: "The pattern behind almost every scam",
        body: [
          "Urgency, secrecy, and you sending something first. That's it. A real opportunity doesn't need you to decide in ten minutes, and it doesn't need you to keep it quiet.",
          "If a message makes you feel rushed, flattered or slightly afraid of missing out, slow down. That feeling is the product.",
        ],
      },
      {
        heading: "Fake support",
        body: [
          "You post a question in a forum or chat, and within minutes a helpful \"support agent\" messages you directly with a link to fix your wallet.",
          "Real support never contacts you first, and never needs your seed phrase or a screen-share to help. This is the single most common way beginners lose funds.",
        ],
      },
      {
        heading: "\"Guaranteed\" returns",
        body: [
          "Nobody can guarantee a return on a volatile asset. Anyone who does is either lying or running a Ponzi scheme — paying earlier people with later people's money, until it stops.",
          "The tell is always the same: steady \"profits\", a dashboard showing your balance growing, and a fee or delay when you try to withdraw.",
        ],
      },
      {
        heading: "Phishing links and fake apps",
        body: [
          "Lookalike websites with one different letter, ads at the top of search results, and fake apps in app stores all exist to capture your login.",
          "Type the address yourself or use a bookmark you made. Never reach a wallet or exchange through a link someone sent you.",
        ],
      },
      {
        heading: "If it's already happened",
        body: [
          "Stop. Don't pay anyone who offers to \"recover\" your funds — recovery scams target people who have already lost money.",
          "Move anything remaining to a wallet you control, change your passwords, and report it to your bank and to your local police or financial regulator.",
        ],
      },
    ],
    takeaways: [
      "Urgency plus secrecy plus you sending first is the scam pattern.",
      "Support never DMs you first, and never needs your seed phrase.",
      "Guaranteed returns do not exist. Steady profit dashboards are a lie.",
    ],
  },
  {
    slug: "first-careful-steps",
    number: 6,
    title: "Your first careful steps",
    minutes: 5,
    level: "Put it together",
    outcome: "a calm, written plan for your very first step.",
    summary:
      "A short checklist to turn everything you've read into a calm, deliberate first move.",
    sections: [
      {
        heading: "Write down your reason",
        body: [
          "One sentence: why are you here? \"I want to understand it\" is a complete answer. \"I don't want to miss out\" is a reason to wait a week and come back.",
          "Writing it down makes it much harder to talk yourself into something you didn't plan.",
        ],
      },
      {
        heading: "Set your limits before you look at prices",
        body: [
          "Decide three things in advance: the total amount you're willing to put in, the most you'll add in a month, and the rule that you will never borrow to buy.",
          "Make them numbers you'd be comfortable explaining to someone you respect.",
        ],
      },
      {
        heading: "Learn the four habits that protect you",
        body: [
          "Your seed phrase stays offline, on paper, in two places.",
          "Your exchange is reached through a bookmark you made yourself, never a link.",
          "Two-factor authentication is on, using an authenticator app rather than text messages.",
          "Every purchase goes into a simple written record.",
        ],
      },
      {
        heading: "Take the slow route",
        body: [
          "Start with a small purchase. Notice how it feels to watch the value move — if the first wobble keeps you awake, you've bought too much.",
          "Come back to these lessons when something doesn't make sense. Confidence comes from repetition, not from a big bet.",
        ],
      },
    ],
    takeaways: [
      "Decide your limits while you're calm, before you look at a price.",
      "Four habits protect almost everyone: offline seed phrase, bookmarked exchange, app-based 2FA, written records.",
      "Small and slow is the whole strategy for a first step.",
    ],
  },
];

export function getLesson(slug) {
  return LESSONS.find((lesson) => lesson.slug === slug);
}

export function getLessonNeighbours(slug) {
  const index = LESSONS.findIndex((lesson) => lesson.slug === slug);
  return {
    previous: index > 0 ? LESSONS[index - 1] : null,
    next: index >= 0 && index < LESSONS.length - 1 ? LESSONS[index + 1] : null,
  };
}