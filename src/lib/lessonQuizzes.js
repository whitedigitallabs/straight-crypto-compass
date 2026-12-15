// Three knowledge checks per lesson, keyed by lesson slug.
export const LESSON_QUIZZES = {
  "what-is-crypto": [
    {
      question: "What actually makes Bitcoin different from money in a bank account?",
      options: [
        "It is backed by a government guarantee",
        "No single company or government controls it",
        "It is always worth more over time",
      ],
      answer: 1,
      explain:
        "Bitcoin is kept by thousands of independent computers following the same rules. No bank, company or government can decide to issue more of it.",
    },
    {
      question: "What is a blockchain, in plain terms?",
      options: [
        "A public list of transactions that anyone can read",
        "A type of bank account",
        "A password that protects your crypto",
      ],
      answer: 0,
      explain:
        "It is a ledger of transactions, copied across many computers. Anyone can read it, but nobody can quietly change what is already written.",
    },
    {
      question: "Which of these is a reason to be cautious?",
      options: [
        "The project publishes its code",
        "Nobody knows who runs the project, and there is no product",
        "The project has been running for years without drama",
      ],
      answer: 1,
      explain:
        "Anonymous teams with no working product are a classic warning sign. Longevity and open code are the reassuring signals.",
    },
  ],
  "wallets-and-seed-phrases": [
    {
      question: "What does your seed phrase actually control?",
      options: [
        "Only the wallet app on your phone",
        "Every coin in that wallet, on every device",
        "Just the ability to view your balance",
      ],
      answer: 1,
      explain:
        "The seed phrase is the master key to the wallet. Anyone who has it can move everything, on any device, with no undo.",
    },
    {
      question: "Someone from \"support\" asks you to confirm your seed phrase. What is happening?",
      options: [
        "A routine security check",
        "You are being robbed",
        "They need it to unlock a stuck withdrawal",
      ],
      answer: 1,
      explain:
        "No legitimate support desk, exchange or wallet maker ever needs your seed phrase. There is no valid reason to ask for it.",
    },
    {
      question: "What is the difference between a hot and a cold wallet?",
      options: [
        "Hot wallets hold more money",
        "Cold wallets keep the key offline",
        "Hot wallets are only for Bitcoin",
      ],
      answer: 1,
      explain:
        "A cold (hardware) wallet keeps the key on a device that never touches the internet. Hot wallets are connected, and better suited to small amounts.",
    },
  ],
  "buying-your-first-crypto": [
    {
      question: "Where should almost everyone make their first purchase?",
      options: [
        "A decentralized exchange",
        "A long-established centralized exchange",
        "A stranger on social media offering a better rate",
      ],
      answer: 1,
      explain:
        "A centralized exchange lets you buy with a bank transfer or card and gives you an account, a support route and a paper trail.",
    },
    {
      question: "What should you do straight after signing up?",
      options: [
        "Turn on app-based two-factor authentication",
        "Deposit a large amount to test it works",
        "Share your referral link to earn bonuses",
      ],
      answer: 0,
      explain:
        "App-based 2FA and a withdrawal address allow-list are the two settings that stop most account takeovers. Do both on day one.",
    },
    {
      question: "A \"manager\" offers to trade your money for guaranteed monthly returns. That is:",
      options: [
        "Worth a small test amount",
        "A scam",
        "Normal for larger accounts",
      ],
      answer: 1,
      explain:
        "Guaranteed returns do not exist in a market that moves like this. Anyone offering them is running a scam, usually a fake platform showing invented profits.",
    },
  ],
  "biggest-mistakes": [
    {
      question: "What is the most common way beginners lose money?",
      options: [
        "Buying at the top, then selling in a panic",
        "Holding for too long without checking prices",
        "Buying too small an amount",
      ],
      answer: 0,
      explain:
        "Buying in excitement and selling in fear is the pattern behind most losses. It is also the one thing a written plan protects you from.",
    },
    {
      question: "Why is borrowing money to buy crypto especially dangerous?",
      options: [
        "It is harder to withdraw",
        "You can lose more than you put in, and still owe the debt",
        "Exchanges block borrowed funds",
      ],
      answer: 1,
      explain:
        "Leverage magnifies losses as well as gains. A normal 60% drop becomes a wiped-out position plus a debt you still have to repay.",
    },
    {
      question: "What does a 50% fall require to get back to where it was?",
      options: ["A 50% rise", "A 100% rise", "Nothing, it recovers on its own"],
      answer: 1,
      explain:
        "Half of something needs to double to return to the start. This is why big drawdowns take far longer to recover from than they took to happen.",
    },
  ],
  "spotting-scams": [
    {
      question: "Which detail most reliably gives a scam away?",
      options: [
        "It uses a lot of technical language",
        "It needs an answer right now, tonight",
        "It is promoted by a large account",
      ],
      answer: 1,
      explain:
        "Urgency is the tell. Every scam needs you to act before you think, which is why deadlines, expiring bonuses and panic are everywhere in them.",
    },
    {
      question: "You get an email saying your exchange account is locked. What do you do?",
      options: [
        "Click the link and log in quickly",
        "Open the exchange yourself by typing its address",
        "Reply asking them to confirm it's genuine",
      ],
      answer: 1,
      explain:
        "Never arrive at a login page from a link in a message. Type the address yourself, or use your own bookmark, and check the account there.",
    },
    {
      question: "A friend's account messages you with a sure-thing investment. Most likely:",
      options: [
        "They've found something good",
        "Their account has been taken over",
        "It's a special offer for friends only",
      ],
      answer: 1,
      explain:
        "Account takeovers are common, and the message is written to look like it comes from someone you trust. Verify by another route before doing anything.",
    },
  ],
  "first-careful-steps": [
    {
      question: "What is the right size for a first purchase?",
      options: [
        "As much as you can afford, to make it worthwhile",
        "Small enough that losing it entirely would not matter",
        "Whatever the minimum deposit is",
      ],
      answer: 1,
      explain:
        "The first purchase is about learning the mechanics — deposit, buy, withdraw, check — not about returns.",
    },
    {
      question: "Why send a small test amount to a new wallet first?",
      options: [
        "It proves the address and the route work before larger sums move",
        "Exchanges require it",
        "It reduces the network fee",
      ],
      answer: 0,
      explain:
        "Crypto transfers are final. A small test costs a few pounds and catches a wrong address or wrong network before it becomes expensive.",
    },
    {
      question: "After your first purchase, what should you do next?",
      options: [
        "Keep reading and decide deliberately what, if anything, comes next",
        "Buy more while the price is moving",
        "Tell people online what you bought",
      ],
      answer: 0,
      explain:
        "The first purchase is a test of the mechanics. Nothing about it should create pressure to buy more quickly.",
    },
  ],
};