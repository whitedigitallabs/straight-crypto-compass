import { createFileRoute, Link } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import TopicSection from "@/components/learn/TopicSection";
import ResourceCard from "@/components/learn/ResourceCard";
import TopicFooter from "@/components/learn/TopicFooter";

export const Route = createFileRoute("/learn/keys")({
  head: () => ({
    meta: [
      { title: "Not your keys, not your crypto — Crypto Sapling" },
      {
        name: "description",
        content:
          "What a private key and seed phrase really are, what it means when an exchange holds your crypto, and how cold wallets keep your keys offline.",
      },
    ],
  }),
  component: KeysTopic,
});

const WALLETS = [
  {
    href: "https://www.ledger.com",
    title: "Ledger",
    description: "The most widely used hardware wallet, with support for a very long list of assets.",
  },
  {
    href: "https://trezor.io",
    title: "Trezor",
    description: "The original hardware wallet: open-source firmware and a simple desktop app.",
  },
  {
    href: "https://coldcard.com",
    title: "Coldcard",
    description: "Bitcoin-only, built for people who want to verify every detail on the device itself.",
  },
  {
    href: "https://bitbox.swiss",
    title: "BitBox02",
    description: "Swiss-made, pocket-sized, with a Bitcoin-only edition for people who want that.",
  },
];

function KeysTopic() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 pb-20 sm:px-8">
      <PageHeader
        eyebrow="Topic · Self-custody"
        title="Not your keys, not your crypto"
        intro="The phrase sounds like a slogan until the day an exchange pauses withdrawals. Here's what a key is, why holding it matters, and how cold storage works."
      />

      <div className="space-y-6">
        <TopicSection title="What a key actually is">
          <p>
            When you own crypto you don't hold a coin. You hold the ability to move it — and that ability
            is a private key: a long string of characters, usually written out as twelve or twenty-four
            words, which is your seed phrase.
          </p>
          <p>
            Your public address is like an account number: safe to share, so people can send you funds.
            Your seed phrase is the signature, the PIN and the deed of ownership all at once. Anyone who
            has it can move everything, instantly, with no undo.
          </p>
          <p>
            There is no password reset and no support line that can restore it. That is the trade: nobody
            can freeze your funds, and nobody can rescue them either.
          </p>
        </TopicSection>

        <TopicSection title="What happens when an exchange holds your crypto">
          <p>
            When you buy on an exchange and leave the coins there, the exchange holds the keys. What you
            see in the app is a record in their database saying they owe you that much — an IOU, not a
            coin in your pocket.
          </p>
          <p>
            That is usually fine while everything works. It becomes a problem when it doesn't: withdrawals
            paused "for maintenance", accounts frozen for review, or the exchange becoming insolvent. FTX
            in 2022 is the example everyone remembers, and it is far from the only one.
          </p>
          <p>
            This isn't a reason to avoid exchanges — you need one to buy in the first place. It's a reason
            to move anything you're not actively trading into a wallet you control.
          </p>
        </TopicSection>

        <TopicSection title="How self-custody works in practice">
          <p>
            A wallet is software, or a small device, that stores your key and signs transactions for you.
            A hot wallet lives on your phone or laptop and is connected to the internet — fine for small
            amounts you actually use.
          </p>
          <p>
            A cold wallet, or hardware wallet, keeps the key on a device that never touches the internet.
            You plug it in, check the transaction on its own screen, and the key never leaves the device.
          </p>
          <p>
            The device does not remove responsibility. You still back up the seed phrase on paper or metal,
            keep it offline, and never type it into a website or a chat. Most people who lose funds do it
            by handing the phrase over, not by being hacked.
          </p>
          <p>
            If you want to get comfortable with the words before any real funds are involved, try our{" "}
            <Link to="/learn/seed-phrase" className="font-medium text-primary underline underline-offset-4">
              seed phrase practice drill
            </Link>{" "}
            — a sandbox with pretend words that can never be restored anywhere.
          </p>
        </TopicSection>

        <TopicSection title="Cold wallet makers worth knowing">
          <p>
            These are the established names in hardware wallets. We have no affiliate deal with any of
            them and take no payment for this list — check them against each other and pick for your own
            needs.
          </p>
          <div className="mt-4 space-y-3">
            {WALLETS.map((wallet) => (
              <ResourceCard
                key={wallet.title}
                eyebrow="Hardware wallet"
                href={wallet.href}
                title={wallet.title}
                description={wallet.description}
              />
            ))}
          </div>
          <p className="mt-4">
            Whichever you choose, buy directly from the manufacturer rather than a marketplace, and check
            the packaging for signs of tampering. A device that arrives pre-set with a seed phrase is not
            a device you should use.
          </p>
        </TopicSection>

        <TopicSection title="One rule that never changes" className="border-primary/30 bg-secondary/60">
          <p className="font-medium text-foreground">
            We will never ask for your seed phrase, and neither will any legitimate site, exchange, wallet
            maker or support agent.
          </p>
          <p>
            Not in an email, not in a chat, not "to verify your wallet", not to "unlock a withdrawal".
            If someone asks, you are being robbed — close the tab.
          </p>
        </TopicSection>
      </div>

      <TopicFooter />
    </div>
  );
}