import TopicButton from "@/components/learn/TopicButton";
import {
  Bitcoin,
  Blocks,
  BookOpen,
  Coins,
  GitCompare,
  KeyRound,
  Layers,
  Receipt,
  TrendingUp,
} from "lucide-react";

const TOPICS = [
  { to: "/learn/lessons", title: "The six lessons", detail: "The beginner path, in order", icon: BookOpen },
  { to: "/learn/bitcoin", title: "Bitcoin & whitepapers", detail: "The first crypto and its paper", icon: Bitcoin },
  { to: "/learn/keys", title: "Not your keys…", detail: "Self-custody and cold wallets", icon: KeyRound },
  { to: "/learn/choosing-cryptos", title: "Choosing cryptos", detail: "Market cap and who holds it", icon: Layers },
  { to: "/learn/selling", title: "Selling & cycles", detail: "Exit plans, greed, bull and bear", icon: TrendingUp },
  { to: "/learn/uk-tax", title: "UK crypto tax", detail: "What HMRC expects from you", icon: Receipt },
  { to: "/learn/stablecoins", title: "Stablecoins", detail: "Crypto that holds a dollar peg", icon: Coins },
  { to: "/learn/defi", title: "DeFi", detail: "Lending, pools and their risks", icon: Blocks },
  {
    to: "/learn/bitcoin-vs-ethereum",
    title: "Bitcoin vs Ethereum vs the rest",
    detail: "What each one is actually for",
    icon: GitCompare,
    wide: true,
  },
];

export default function SaplingPanel() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {TOPICS.map((topic) => (
        <TopicButton key={topic.to} topic={topic} />
      ))}
    </div>
  );
}