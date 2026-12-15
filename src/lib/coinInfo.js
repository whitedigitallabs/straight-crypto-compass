// Curated, hand-written explanations for the coins beginners hear about first.
// Keyed by ticker so live market rows can be matched to them.
export const COIN_INFO = [
  {
    slug: "bitcoin",
    symbol: "BTC",
    name: "Bitcoin",
    category: "Store of value",
    launched: "2009",
    oneLiner: "The original cryptocurrency: a fixed-supply asset and the network that started it all.",
    whatItIs: [
      "Bitcoin is a network and an asset at the same time. The network is a global ledger kept by thousands of independent computers. The asset is the 21 million bitcoin those computers keep track of — a number that will never be increased.",
      "It was created in 2009 by someone using the name Satoshi Nakamoto, whose identity has never been established. There is no company behind it, no CEO and no head office, only software that everyone runs and agrees on.",
    ],
    whatItsFor: [
      "Its main use is holding value over the long term and sending it anywhere without a bank. It is slow and expensive for small everyday payments, which is part of why other projects exist.",
    ],
    risks: [
      "It is volatile: drawdowns of 50–80% have happened several times and will probably happen again.",
      "Lost keys mean lost coins. There is no recovery process and no support line.",
      "Anyone promising guaranteed Bitcoin returns is running a scam.",
    ],
  },
  {
    slug: "ethereum",
    symbol: "ETH",
    name: "Ethereum",
    category: "Smart-contract platform",
    launched: "2015",
    oneLiner: "A programmable blockchain: the base layer most apps, tokens and stablecoins are built on.",
    whatItIs: [
      "Ethereum took Bitcoin's idea and added a programming language. Instead of only moving money, it can run small programs called smart contracts: a loan that repays itself, a marketplace with no owner, a token that exists only as code.",
      "It is the second-largest crypto asset and the place where most of the industry actually operates. Ether (ETH) is the asset that pays for using the network.",
    ],
    whatItsFor: [
      "Almost every stablecoin, lending protocol and NFT you read about runs on Ethereum or a chain built to imitate it. When you swap on a decentralized exchange, you are usually using Ethereum and paying its fees, known as gas.",
    ],
    risks: [
      "Gas fees can be high when the network is busy.",
      "Thousands of tokens launch on Ethereum every month, and most are worthless or outright scams.",
      "It is a volatile asset, like every other crypto.",
    ],
  },
  {
    slug: "tether",
    symbol: "USDT",
    name: "Tether",
    category: "Stablecoin",
    launched: "2014",
    oneLiner: "A token designed to stay at $1, used to park money inside crypto markets.",
    whatItIs: [
      "A stablecoin is a token pegged to a real-world currency — in Tether's case the US dollar. One USDT is meant to be worth $1, always, and the company behind it holds reserves it says back every token.",
      "In practice a stablecoin is a promise, not a bank deposit. You are trusting the issuer's reserves and its accounting.",
    ],
    whatItsFor: [
      "Traders use it to move money between exchanges and to sit out of the market without returning to a bank account. For a beginner it mainly explains why some coins barely move in price.",
    ],
    risks: [
      "It is a company's promise, not government-insured money.",
      "Reserve transparency has been questioned repeatedly; read the attestations yourself.",
      "Holding large sums in a stablecoin is not the same as holding cash in a bank.",
    ],
  },
  {
    slug: "bnb",
    symbol: "BNB",
    name: "BNB",
    category: "Exchange token",
    launched: "2017",
    oneLiner: "The token of the Binance exchange and the BNB Chain that runs alongside it.",
    whatItIs: [
      "BNB began as a discount token for fees on Binance, one of the largest exchanges. It has since become the fuel for BNB Chain, a separate network with its own apps and tokens.",
      "Exchange tokens are unusual: their value is tied closely to one company's fortunes and to how much that company is trusted by regulators.",
    ],
    whatItsFor: [
      "Paying fees on BNB Chain and using apps built there. Its price is closely linked to Binance itself.",
    ],
    risks: [
      "Heavily tied to a single company and its regulatory position.",
      "UK retail access to Binance is restricted; do not look for workarounds.",
      "Exchange tokens can fall hard if the exchange runs into trouble.",
    ],
  },
  {
    slug: "xrp",
    symbol: "XRP",
    name: "XRP",
    category: "Payments",
    launched: "2012",
    oneLiner: "A token built for fast, cheap cross-border payments between banks and payment providers.",
    whatItIs: [
      "XRP is designed to move value between currencies in seconds, at a fraction of a penny, and is aimed at financial institutions rather than individuals.",
      "A large share of the supply was originally held by the company behind it, Ripple, which is one reason its ownership and legal history get discussed so often.",
    ],
    whatItsFor: [
      "Cross-border settlement. Whether banks and payment firms actually adopt it is the whole case, and it has been debated for over a decade.",
    ],
    risks: [
      "A concentrated supply held by the founding company.",
      "Years of legal disputes with US regulators have shaped its price.",
      "Its use case depends on institutions choosing it, which is not guaranteed.",
    ],
  },
  {
    slug: "usd-coin",
    symbol: "USDC",
    name: "USD Coin",
    category: "Stablecoin",
    launched: "2018",
    oneLiner: "A dollar stablecoin issued by Circle, with reserves reported monthly.",
    whatItIs: [
      "USDC is a stablecoin pegged to the US dollar, issued by Circle, a regulated US company. Reserve reports are published monthly, which is why many people treat it as the more conservative stablecoin.",
      "Like every stablecoin it is a claim on an issuer, not money in a bank account.",
    ],
    whatItsFor: [
      "Moving dollars around crypto without touching a bank, and holding value between trades.",
    ],
    risks: [
      "Still a company's promise, not insured deposits.",
      "Stablecoin regulation is changing and could affect how it works.",
      "Stablecoins have briefly lost their peg under market stress before.",
    ],
  },
  {
    slug: "solana",
    symbol: "SOL",
    name: "Solana",
    category: "Smart-contract platform",
    launched: "2020",
    oneLiner: "A fast, cheap blockchain known for low fees and a rougher reliability record.",
    whatItIs: [
      "Solana is an alternative to Ethereum built for speed: thousands of transactions a second, with fees that cost a fraction of a penny. That cheapness made it the home of a huge amount of trading activity and consumer apps.",
      "It has also suffered several network outages, and its validator set is more concentrated than Ethereum's.",
    ],
    whatItsFor: [
      "Cheap, fast apps — especially trading and collectibles activity that would be too expensive on Ethereum.",
    ],
    risks: [
      "The network has gone down more than once.",
      "A large share of its activity is speculative trading and memecoins.",
      "Cheap fees make it easy to trade far too often.",
    ],
  },
  {
    slug: "tron",
    symbol: "TRX",
    name: "TRON",
    category: "Smart-contract platform",
    launched: "2017",
    oneLiner: "A high-throughput chain that carries a large share of all stablecoin transfers.",
    whatItIs: [
      "TRON is a blockchain aimed at cheap, high-volume transfers, and a very large share of all Tether transfers happen on it — which is why it ranks highly by market cap despite little attention in the West.",
      "It is run by a foundation with strong central influence over the network.",
    ],
    whatItsFor: [
      "Cheap dollar transfers between exchanges and wallets, especially in markets where banking is expensive.",
    ],
    risks: [
      "More centralised than most major networks.",
      "Its ranking reflects transfer volume, not broad adoption.",
      "Much of its activity is tied to stablecoin flows rather than apps.",
    ],
  },
  {
    slug: "dogecoin",
    symbol: "DOGE",
    name: "Dogecoin",
    category: "Meme coin",
    launched: "2013",
    oneLiner: "A joke coin from 2013 that became one of the best-known assets in crypto.",
    whatItIs: [
      "Dogecoin started as a parody of Bitcoin, using a Shiba Inu meme as its logo. It was never meant to be serious, and that is exactly why people liked it.",
      "Unlike Bitcoin, it has no supply cap: a fixed number of new coins are created every year, forever.",
    ],
    whatItsFor: [
      "Community, tipping and speculation. It has no development roadmap of the kind other projects publish.",
    ],
    risks: [
      "Price is driven almost entirely by attention and celebrity posts.",
      "Unlimited supply works against long-term scarcity.",
      "Meme coins are the most volatile part of an already volatile market.",
    ],
  },
  {
    slug: "cardano",
    symbol: "ADA",
    name: "Cardano",
    category: "Smart-contract platform",
    launched: "2017",
    oneLiner: "A research-led blockchain that builds slowly and deliberately.",
    whatItIs: [
      "Cardano is a smart-contract platform built by a company called IOG, with an emphasis on peer-reviewed research. Development has been deliberately slow compared with rivals.",
      "It uses proof of stake, so holders can stake ADA to help secure the network and earn rewards.",
    ],
    whatItsFor: [
      "Running apps and staking. Its large community is as much the point as the technology.",
    ],
    risks: [
      "Slow delivery has repeatedly disappointed expectations.",
      "A large supply and a heavily marketed story can inflate the price relative to real usage.",
      "Staking rewards do not protect you from the price falling.",
    ],
  },
  {
    slug: "chainlink",
    symbol: "LINK",
    name: "Chainlink",
    category: "Infrastructure",
    launched: "2017",
    oneLiner: "The data layer that feeds real-world prices into smart contracts.",
    whatItIs: [
      "A smart contract cannot see the outside world. Chainlink is a network of independent node operators that deliver prices and other facts to contracts in a way that is expensive to fake.",
      "It is plumbing: unglamorous, widely used, and essential to almost every lending protocol.",
    ],
    whatItsFor: [
      "Feeding reliable data into DeFi. Most large lending and derivatives protocols depend on it.",
    ],
    risks: [
      "Its value depends on how much the DeFi sector grows.",
      "The token price is not directly tied to the volume of data delivered.",
      "Oracle design is technical and easy to misjudge from the outside.",
    ],
  },
  {
    slug: "avalanche",
    symbol: "AVAX",
    name: "Avalanche",
    category: "Smart-contract platform",
    launched: "2020",
    oneLiner: "A fast blockchain that lets projects run their own dedicated sub-networks.",
    whatItIs: [
      "Avalanche is an Ethereum-compatible network built for speed, designed so that projects can run their own sub-networks rather than sharing one busy chain.",
      "Compatibility means apps built for Ethereum can be moved across with little work.",
    ],
    whatItsFor: ["Apps that want Ethereum's tooling without Ethereum's fees."],
    risks: [
      "Competes directly with several larger platforms.",
      "Incentive programmes have driven bursts of activity that fade.",
      "Highly volatile, even by crypto standards.",
    ],
  },
  {
    slug: "litecoin",
    symbol: "LTC",
    name: "Litecoin",
    category: "Payments",
    launched: "2011",
    oneLiner: "An early copy of Bitcoin, tuned for faster and cheaper payments.",
    whatItIs: [
      "Litecoin launched in 2011 as a lighter version of Bitcoin: faster blocks and a larger supply cap. It has been running ever since without much drama.",
      "It is one of the oldest surviving crypto assets, which is a large part of why it still appears near the top of the market-cap table.",
    ],
    whatItsFor: [
      "Cheap transfers and, historically, as a testing ground for changes later adopted by Bitcoin.",
    ],
    risks: [
      "Very little development compared with newer networks.",
      "Its 'silver to Bitcoin's gold' story has not played out in price terms.",
      "Surviving is not the same as thriving.",
    ],
  },
  {
    slug: "polkadot",
    symbol: "DOT",
    name: "Polkadot",
    category: "Interoperability",
    launched: "2020",
    oneLiner: "A network designed to let separate blockchains talk to each other.",
    whatItIs: [
      "Polkadot connects independent blockchains through a shared central chain, so assets and messages can move between them.",
      "Its design is technically ambitious and famously hard to explain, which has not helped it with beginners.",
    ],
    whatItsFor: [
      "Cross-chain communication and projects that want their own dedicated chain.",
    ],
    risks: [
      "Complex design with slower adoption than hoped.",
      "Competing projects solve similar problems.",
      "Staking rewards can mask a falling price.",
    ],
  },
  {
    slug: "shiba-inu",
    symbol: "SHIB",
    name: "Shiba Inu",
    category: "Meme coin",
    launched: "2020",
    oneLiner: "A Dogecoin-inspired meme token with an enormous supply and a loyal community.",
    whatItIs: [
      "Shiba Inu was created in 2020 as a joke successor to Dogecoin, with a supply in the quadrillions so that each token costs a fraction of a penny.",
      "It has since grown a small ecosystem, but its price is still driven by community attention rather than use.",
    ],
    whatItsFor: [
      "Speculation and community. There is no meaningful cash flow or utility behind the price.",
    ],
    risks: [
      "Extremely speculative, with no fundamentals to anchor the price.",
      "The enormous supply makes large percentage gains unlikely without enormous money.",
      "Meme coins attract copycats and fake versions — always check the contract address.",
    ],
  },
];

export const COIN_INFO_BY_SYMBOL = Object.fromEntries(
  COIN_INFO.map((coin) => [coin.symbol, coin]),
);

export function getCoinInfo(slug) {
  return COIN_INFO.find((coin) => coin.slug === slug) || null;
}