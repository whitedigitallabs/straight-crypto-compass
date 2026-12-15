export const RED_FLAGS = [
  "Someone messages you first with an opportunity",
  "You're told to act in the next few minutes",
  "They ask you to keep it quiet, even from family",
  "\"Guaranteed\", \"risk-free\" or fixed daily returns",
  "A request for your seed phrase or private key",
  "A link to a wallet or exchange you didn't bookmark",
  "\"Support\" asking you to share your screen",
  "A request to send crypto to \"unlock\" a bigger payout",
];

export const SAFE_PRACTICES = [
  "You reached the site by typing the address or using your bookmark",
  "Nobody is rushing you, and nothing expires in ten minutes",
  "Your seed phrase stays on paper, offline, never typed into a website",
  "Two-factor authentication is on, using an app rather than SMS",
  "You send a small test amount before any larger transfer",
  "Anyone offering help found you through official channels you chose",
  "You can explain the risk in one sentence before you buy",
  "You keep a written record of every purchase",
];

export const SCAM_TYPES = [
  {
    title: "Fake support",
    looksLike:
      "You ask a question in a forum or chat, and a \"support agent\" messages you within minutes with a link to fix or validate your wallet.",
    doThis:
      "Ignore every direct message. Real support never contacts you first and never needs your seed phrase or a screen share.",
  },
  {
    title: "\"Guaranteed returns\" investments",
    looksLike:
      "A polished dashboard showing your balance growing steadily, a friendly \"account manager\", and a fee or delay when you try to withdraw.",
    doThis:
      "Nobody can guarantee a return on a volatile asset. Stop sending money and report it — this is the classic Ponzi pattern.",
  },
  {
    title: "Phishing sites and fake apps",
    looksLike:
      "A website one letter different from the real one, a sponsored ad at the top of search results, or an app that looks exactly like your wallet.",
    doThis:
      "Type the address yourself or use your own bookmark. Install apps only from a link on the official site, never from a search result.",
  },
  {
    title: "\"Recovery\" agents",
    looksLike:
      "After you've lost money, someone offers to get it back for an upfront fee, or asks for your seed phrase to \"trace\" the funds.",
    doThis:
      "These target people who have already lost money. There is no legitimate service that can reverse a crypto transaction.",
  },
  {
    title: "Giveaway and celebrity scams",
    looksLike:
      "\"Send 1 coin, get 2 back\" from an account pretending to be a famous person or a well-known project, usually with a livestream.",
    doThis:
      "No legitimate giveaway ever asks you to send funds first. Not one. Close the page.",
  },
];

export const GOLDEN_RULES = [
  {
    title: "Nobody needs your seed phrase",
    body: "Not support, not a giveaway, not a \"validation\" page, not family. There is no exception to this rule.",
  },
  {
    title: "Urgency is the tell",
    body: "Real opportunities survive a night's sleep. If you're being rushed, you're being worked on.",
  },
  {
    title: "Reach sites yourself",
    body: "Type the address or use your own bookmark. Never log in through a link someone sent you.",
  },
];