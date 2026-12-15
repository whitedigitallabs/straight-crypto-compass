export const ADVANCED_TOPICS = [
  {
    slug: "cryptographic-foundations",
    number: 1,
    title: "Cryptographic Foundations",
    short: "Hashes, keys and Merkle trees",
    minutes: 8,
    level: "Advanced",
    summary: "The three cryptographic tools that everything else in a blockchain is built on.",
    prerequisites: "The beginner lessons, or at least a rough idea of what a block and a wallet are.",
    learn: [
      "What a hash function does, and why it detects tampering",
      "How a private key signs and a public key verifies",
      "How one Merkle root summarises thousands of transactions",
    ],
    sections: [
      {
        heading: "Hash functions: a fingerprint, not encryption",
        body: [
          "A hash function takes any input and produces a fixed-length output. Bitcoin uses SHA-256, which always returns 64 characters, whether the input was one word or an entire block.",
          "The same input always produces the same hash, but change a single character and the output changes completely and unpredictably. There is also no way to work backwards from a hash to the data that produced it.",
          "Nothing is encrypted: the input stays readable. What a hash gives you is a way to detect change instantly.",
        ],
        bullets: [
          "Same input, same output — so a hash can act as a unique identifier.",
          "A one-character change produces a completely different hash, so tampering cannot hide.",
          "It is one-way: you cannot reverse a hash to recover the original data.",
          "The output length never changes, so a hash reveals nothing about the size of the input.",
        ],
      },
      {
        heading: "Public-key cryptography and digital signatures",
        body: [
          "Every user has a pair of keys: a private key, which is kept secret, and a public key derived from it, which can be shared. To spend funds or authorise a transaction, you sign it with your private key.",
          "Anyone can then verify that signature using your public key, without ever learning the private key. The signature proves the transaction was authorised by the key's owner; it does not reveal the key itself.",
          "Bitcoin uses ECDSA, and Schnorr signatures since the Taproot upgrade. Ethereum uses similar elliptic-curve signing. Your seed phrase matters so much because those words regenerate exactly these private keys.",
        ],
      },
      {
        heading: "Merkle trees: one hash for thousands of transactions",
        body: [
          "The transactions in a block are hashed in pairs, then those results are hashed in pairs again, repeating until only one value is left. That value is the Merkle root, and it is stored in the block header.",
          "Because everything rolls up into that single root, a wallet can prove a specific transaction was included in a block by checking a handful of hashes along one branch — it never needs the whole block. Change any transaction in the block and the root changes with it.",
        ],
      },
    ],
    takeaways: [
      "A hash is a one-way fingerprint: it proves data hasn't changed, without hiding it.",
      "A private key signs, a public key verifies — and the private key is never revealed.",
      "A Merkle root summarises a whole block's transactions in one short value.",
    ],
    explainBack:
      "Try explaining why nobody can quietly edit a single transaction in an old block, using only the words hash, header and Merkle root.",
  },
  {
    slug: "blockchain-structure",
    number: 2,
    title: "How a Blockchain Is Structured",
    short: "Blocks, headers and the chain",
    minutes: 7,
    level: "Advanced",
    summary: "What is actually inside a block, and what holds the blocks together in order.",
    prerequisites: "Cryptographic foundations — the hash section at least.",
    learn: [
      "What a block header contains",
      "How each block references the one before it",
      "Why the ledger is append-only",
    ],
    sections: [
      {
        heading: "An ordered chain of blocks",
        body: [
          "A blockchain is a list of blocks in a fixed order. Each block has two parts: a header, which describes the block, and the list of transactions it contains.",
        ],
        bullets: [
          "The hash of the previous block's header — the link backwards.",
          "The Merkle root of this block's transactions.",
          "A timestamp, plus protocol details such as the version.",
          "On proof-of-work chains, the nonce and target the miner worked against.",
        ],
      },
      {
        heading: "The links are the chain",
        body: [
          "Each header contains the hash of the block before it. Change anything in a past block and its hash changes, which no longer matches the reference stored in the next block — which breaks that block, and every block after it.",
          "That is what makes history tamper-evident. It is worth being precise: evident, not magically impossible. The cost of rewriting grows with every block that follows, which is why deep history is effectively settled.",
        ],
      },
      {
        heading: "Append-only, with one honest caveat",
        body: [
          "New transactions go into new blocks; old blocks are not rewritten. That is the normal, designed behaviour, and it is why a transaction you can see in a block stays there.",
          "The caveat: before a block is final, a short reorganisation can occasionally replace the most recent blocks if the network converges on a different chain. Confirmations exist precisely to cover that window.",
        ],
      },
    ],
    takeaways: [
      "A block is a header plus a list of transactions.",
      "The header's reference to the previous block is what forms the chain.",
      "The ledger is append-only, and confirmations cover the brief window before finality.",
    ],
    explainBack:
      "Draw three blocks in a row and explain what happens to blocks two and three if you change block one.",
  },
  {
    slug: "consensus-mechanisms",
    number: 3,
    title: "Consensus Mechanisms",
    short: "How nodes agree on one history",
    minutes: 11,
    level: "Advanced",
    summary:
      "How thousands of independent computers settle on the same version of events, with no referee.",
    prerequisites: "Block structure — you need to know what a block is before asking who gets to make one.",
    learn: [
      "How proof of work and proof of stake differ",
      "What finality actually means",
      "Why forks happen, and how they resolve",
    ],
    sections: [
      {
        heading: "The problem: there is no referee",
        body: [
          "Thousands of computers hold a copy of the ledger, and some of them are faulty, slow or actively dishonest. Consensus is the rule set that lets the honest majority agree on one history anyway.",
          "It has to do two jobs: decide who proposes the next block, and decide which of several competing histories is the real one.",
        ],
      },
      {
        heading: "Four common approaches",
        table: {
          columns: ["Mechanism", "How it works", "Key example", "Main trade-off"],
          rows: [
            [
              "Proof of work (PoW)",
              "Miners compete to solve a computational puzzle; the winner proposes the next block",
              "Bitcoin",
              "High energy use; security comes from real economic cost",
            ],
            [
              "Proof of stake (PoS)",
              "Validators are selected to propose and attest blocks in proportion to the stake they lock up, which they lose if they misbehave",
              "Ethereum",
              "Far lower energy; relies on incentives and slashing",
            ],
            [
              "Delegated proof of stake (DPoS)",
              "Token holders vote for a smaller set of delegates who produce the blocks",
              "Several Cosmos-based chains",
              "Faster, but more centralised among the delegates",
            ],
            [
              "BFT variants (PBFT, Tendermint/CometBFT)",
              "A known set of validators explicitly votes; tolerates a fraction of faulty or malicious nodes",
              "Cosmos ecosystem, many permissioned chains",
              "Fast finality, but needs a more restricted validator set",
            ],
          ],
        },
      },
      {
        heading: "Proof of work: guessing on purpose",
        body: [
          "A miner gathers pending transactions into a candidate block, then hashes the header. For the block to be valid, that hash must be numerically below a target set by the network. If it isn't, the miner changes the nonce and tries again — billions of times a second, with no shortcut.",
          "The target adjusts so blocks keep arriving at a steady pace: in Bitcoin, every 2,016 blocks, aiming for one block every ten minutes. Adding more mining power therefore raises the difficulty rather than producing more blocks.",
          "All those failed guesses produce nothing useful, and that is the point. A valid block provably cost hardware and electricity, which makes rewriting history expensive. The expense is the security.",
        ],
      },
      {
        heading: "Mining in the real world",
        body: [
          "Mining now runs on ASICs — chips built only for hashing — in places with cheap power. Most miners join a pool, which shares out work and splits any reward, trading the chance of a windfall for a steadier income.",
          "Miners are paid a block subsidy of new coins plus the fees attached to the transactions they include. The subsidy halves every 210,000 blocks, roughly every four years: 50, then 25, 12.5, 6.25, and 3.125 since 2024.",
          "When the reward falls or the price drops, the least efficient operations switch off, difficulty falls, and the survivors earn more. That automatic stabiliser is why mining companies fail in downturns while the network keeps running.",
        ],
      },
      {
        heading: "Proof of stake: skin in the game",
        body: [
          "Ethereum switched from mining to proof of stake in September 2022. Validators lock up 32 ETH, and the network picks block proposers at random, weighted by how much is staked. Other validators attest that they have seen each block.",
          "Once two-thirds of the stake has agreed on a checkpoint, that block is finalised. A validator caught signing two conflicting blocks is slashed: part of its deposit is burned and it is ejected.",
          "Where proof of work makes cheating expensive in hardware and power, proof of stake makes it expensive in capital — with an automatic penalty attached to a visible identity.",
        ],
      },
      {
        heading: "Finality, forks and confirmations",
        body: [
          "Two miners can occasionally produce valid blocks at the same moment. Nodes keep both briefly, then settle on one: the chain with the most accumulated work in proof-of-work systems, or the finalised chain in proof-of-stake systems.",
          "This is why a transaction gets safer over time. One confirmation means it is in a block; six means five more blocks were built on top, and rewriting it would mean redoing all six.",
          "Finality itself varies: proof-of-work chains offer probabilistic finality that deepens with each block, while BFT-style chains give explicit finality once enough validators have voted.",
        ],
      },
    ],
    takeaways: [
      "Consensus decides who proposes blocks and which competing history is real.",
      "Proof of work pays in energy, proof of stake in locked capital — both make cheating cost more than honesty.",
      "A transaction becomes harder to reverse with every confirmation built on top of it.",
      "Difficulty and staking rewards adjust automatically, which keeps the network running through downturns.",
    ],
    explainBack:
      "Explain why a miner's wasted guesses are not really waste, and what they buy the network.",
  },
  {
    slug: "nodes-and-validation",
    number: 4,
    title: "Nodes, Networks, and Validation",
    short: "Who checks the checks",
    minutes: 8,
    level: "Advanced",
    summary: "Why nobody has to be trusted: every full node checks everything for itself.",
    prerequisites: "Block structure and consensus mechanisms.",
    learn: [
      "What a full node does that a wallet app doesn't",
      "How light clients stay cheap",
      "Exactly what validation checks",
    ],
    sections: [
      {
        heading: "Full nodes verify, they don't trust",
        body: [
          "A full node downloads every transaction and every block, and checks each one against the network's rules. It does not take another node's word for anything: if a block breaks the rules, the node rejects it, no matter how much mining power produced it.",
          "Running a full node means you never have to believe a claim about your balance. It also means you enforce the rules you care about — including the supply cap.",
        ],
      },
      {
        heading: "Light clients",
        body: [
          "A phone can't hold the whole chain, so light clients download only block headers and ask for Merkle proofs when they need to confirm a specific transaction.",
          "This is cheap and fast, and it's how most mobile wallets work. The trade-off is that a light client trusts that the chain it is following is the right one, rather than verifying everything itself.",
        ],
      },
      {
        heading: "A peer-to-peer network",
        body: [
          "There is no central server. Nodes gossip transactions and blocks to their peers, and those peers pass them on, so news spreads across the network in seconds.",
          "Unconfirmed transactions wait in each node's mempool. Blocks propagate the same way. Nodes are free to join and leave, and the network routes around them.",
        ],
      },
      {
        heading: "What validation actually checks",
        body: ["Every node runs the same checks on every block it receives:"],
        bullets: [
          "Signatures are valid, and each transaction was authorised by the right key.",
          "The funds exist and have not already been spent — this is double-spend protection.",
          "The block follows consensus rules on size, rewards, timestamps and structure.",
          "The proof of work is valid, or the proposer and attesters had legitimate stake.",
          "State transitions are correct: balances add up, and contract execution matches its code.",
        ],
      },
    ],
    takeaways: [
      "Full nodes independently verify every transaction and block — that's what removes the need for trust.",
      "Light clients trade some verification for convenience, using headers and Merkle proofs.",
      "Validation is a fixed checklist, applied identically by every node.",
    ],
    explainBack:
      "Explain the difference between running a full node and using a wallet that trusts someone else's server.",
  },
  {
    slug: "smart-contracts",
    number: 5,
    title: "Smart Contracts and Programmable Blockchains",
    short: "Programs that live on-chain",
    minutes: 8,
    level: "Advanced",
    summary: "How a ledger becomes a computer, what it costs to run code on one, and why bugs are permanent.",
    prerequisites: "Block structure, and a little consensus helps.",
    learn: [
      "What a smart contract is and when it runs",
      "Why gas exists and what it pays for",
      "Why deployed code is hard to change — and why that matters",
    ],
    sections: [
      {
        heading: "Programs stored on the chain",
        body: [
          "A smart contract is a program stored and executed by the blockchain itself. When predefined conditions are met, it runs automatically according to its code, and the outcome is recorded on-chain like any other transaction.",
          "No one can interrupt it halfway, quietly change the terms, or refuse to honour the result. That is genuinely useful for things like tokens, lending markets and exchanges that nobody has to operate.",
        ],
      },
      {
        heading: "Ethereum and the EVM",
        body: [
          "Ethereum introduced a Turing-complete virtual machine, the EVM, which lets developers write arbitrarily complex applications. Most of what people call \"DeFi\" and \"NFTs\" is code running on it.",
          "Other chains use different execution environments: Solana has its own runtime, and some newer chains use languages like Move. Each brings different performance and safety trade-offs.",
        ],
      },
      {
        heading: "Gas, state and immutability",
        body: ["Three ideas explain most of what surprises newcomers:"],
        bullets: [
          "Gas pays for computation and prevents spam. Every operation has a price, and a transaction that runs out of gas reverts — you pay for the work done, not the outcome.",
          "State is the data a contract holds: balances, ownership, records. Transactions change state, and the current state is what the next transaction reads.",
          "Deployed code cannot be edited — unless the developers built an upgrade mechanism in. An upgradeable contract is a trust assumption, so check who holds the keys.",
          "Bugs are permanent and exploitable. Audits reduce the risk but do not remove it.",
        ],
      },
      {
        heading: "What this changes for a beginner",
        body: [
          "Smart contracts make real applications possible, but they also mean you can approve things you don't understand. A token approval or a signature request can grant lasting permission over your funds.",
          "Treat those prompts with the same care as sending money: read what is being asked, and if you can't tell, stop.",
        ],
      },
    ],
    takeaways: [
      "A smart contract is code executed by the network, with the result recorded on-chain.",
      "Gas prices computation and makes spam expensive.",
      "Deployed code is usually permanent — and permanent bugs are permanent risks.",
    ],
    explainBack:
      "Explain to a friend why a smart contract can't be quietly patched, and what developers do instead.",
  },
  {
    slug: "scalability-and-limits",
    number: 6,
    title: "Scalability, Trade-offs, and Limitations",
    short: "The trilemma, honestly",
    minutes: 9,
    level: "Advanced",
    summary: "Why blockchains are slow, what is being done about it, and what still isn't solved.",
    prerequisites: "Consensus and validation.",
    learn: [
      "What the blockchain trilemma describes",
      "How layer 2s and sharding try to help",
      "The limitations that remain, stated plainly",
    ],
    sections: [
      {
        heading: "The trilemma",
        body: [
          "Blockchains are often described as balancing three things: decentralisation, security and scalability. Push hard on all three at once and something gives.",
          "Every design is a set of choices about which of the three to favour. That is not a flaw to be fixed; it is the shape of the problem.",
        ],
      },
      {
        heading: "Common approaches to going faster",
        body: ["Most scaling work falls into one of these buckets:"],
        bullets: [
          "Layer 2 solutions — rollups batch transactions off the main chain and post compressed data or proofs back to it; state channels handle repeated interactions between the same parties; sidechains run separately with their own security.",
          "Sharding — splitting the network's state and processing across parallel shards so no single node has to handle everything.",
          "Consensus and block design — larger blocks, shorter block times or fewer validators, which raises throughput at some cost to decentralisation.",
        ],
      },
      {
        heading: "The limitations worth being honest about",
        body: ["Even with all of this, some things remain true:"],
        bullets: [
          "Throughput is still far lower than centralised payment systems, and headline comparisons often compare unlike things.",
          "Finality times vary widely — from near-instant to several minutes — and that affects what a transaction is worth to a merchant.",
          "Storage and bandwidth requirements grow over time, which pushes everyday users toward lighter clients.",
          "User error is still a leading cause of loss: a lost key or a wrong address cannot be undone by any protocol.",
          "Smart-contract bugs and bridge failures remain major risks even when the base protocol is perfectly sound.",
        ],
      },
      {
        heading: "What to take from this",
        body: [
          "A chain advertising the highest speed is almost always giving something up to get it — often validator count, or the ability for ordinary people to run a node.",
          "Faster is not automatically better for you. What matters is whether the trade-offs match what you're actually using it for.",
        ],
      },
    ],
    takeaways: [
      "Decentralisation, security and scalability pull against each other.",
      "Layer 2s, sharding and faster consensus designs are all trades, not free wins.",
      "User error and contract bugs remain real risks however good the protocol is.",
    ],
    explainBack:
      "Pick a chain you've heard of and guess which corner of the trilemma it has chosen to favour, and why.",
  },
  {
    slug: "advanced-topics",
    number: 7,
    title: "Advanced Topics",
    short: "Optional: forks, oracles, MEV and more",
    minutes: 8,
    level: "Optional",
    optional: true,
    wide: true,
    summary: "Five subjects worth knowing about once the foundations are solid — not required reading.",
    prerequisites: "Everything above, ideally. Nothing here is needed to use crypto safely.",
    learn: [
      "What forks are and why they happen",
      "How outside data reaches a chain",
      "Where privacy, MEV and bridges get complicated",
    ],
    sections: [
      {
        heading: "Forks: soft and hard",
        body: [
          "A soft fork tightens the rules in a way older nodes still accept, so the network stays on one chain. A hard fork changes the rules in a way that splits the network if some participants don't upgrade — producing two chains with a shared history.",
          "Ethereum and Ethereum Classic split this way in 2016; Bitcoin and Bitcoin Cash in 2017. Forks are also how upgrades happen, which is why the social side of a protocol matters as much as the code.",
        ],
      },
      {
        heading: "Oracles: bringing the outside world on-chain",
        body: [
          "A blockchain cannot see anything outside itself. If a contract needs a price or an event, an oracle has to feed it in.",
          "That makes the oracle a point of trust: a bad or manipulated feed produces a technically perfect but wrong result. Decentralised oracle networks reduce the risk; they don't eliminate the \"garbage in, garbage out\" problem.",
        ],
      },
      {
        heading: "Privacy techniques",
        body: [
          "Public blockchains are pseudonymous, not private: your address isn't your name, but every payment is visible forever and can often be linked back to you.",
          "Zero-knowledge proofs let someone prove a statement is true without revealing the underlying data. Ring signatures hide which member of a group signed. Both are used by privacy-focused coins, and both sit in tension with rules aimed at financial transparency.",
        ],
      },
      {
        heading: "MEV: maximal extractable value",
        body: [
          "Whoever builds a block can choose the order of transactions inside it, leave some out, or insert their own. That power is worth money — for example by buying before a large trade you can see coming.",
          "The result is worse prices for ordinary users and an incentive to game the queue. Mitigations include private order flow and fair-ordering designs, but the problem is structural, not a bug.",
        ],
      },
      {
        heading: "Cross-chain bridges",
        body: [
          "A bridge moves assets between chains by locking them on one side and issuing a representation on the other. It concentrates a lot of value in one place, with complex code in the middle.",
          "That combination has made bridges one of the biggest targets in crypto, and several of the largest losses in the industry's history were bridge exploits. Treat the phrase \"bridges are risky\" as well earned.",
        ],
      },
    ],
    takeaways: [
      "Forks are rule changes; a hard fork can split one chain into two.",
      "Oracles are how outside data gets in — and where trust re-enters the system.",
      "MEV and bridge risk are structural features of how these systems are built, not temporary bugs.",
    ],
    explainBack:
      "Explain why a bridge has to trust something that a normal transaction doesn't.",
  },
];

export function getAdvancedTopic(slug) {
  return ADVANCED_TOPICS.find((topic) => topic.slug === slug);
}

export function getAdvancedNeighbours(slug) {
  const index = ADVANCED_TOPICS.findIndex((topic) => topic.slug === slug);
  return {
    previous: index > 0 ? ADVANCED_TOPICS[index - 1] : null,
    next: index >= 0 && index < ADVANCED_TOPICS.length - 1 ? ADVANCED_TOPICS[index + 1] : null,
  };
}