import { LESSONS } from "@/lib/lessons";

// A calm Duolingo-style day: one lesson step, one short practice, then water the sapling.
// Everything is derived from lesson progress + today's date — no account required.

export function todayKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function nextLesson(completed = []) {
  const remaining = LESSONS.find((lesson) => !completed.includes(lesson.slug));
  if (remaining) return { lesson: remaining, mode: "continue" };
  return { lesson: LESSONS[LESSONS.length - 1], mode: "review" };
}

// Tiny integer hash so the same day always picks the same three practice cards.
function dayHash(key, salt = 0) {
  let total = salt * 2654435761;
  for (let i = 0; i < key.length; i += 1) {
    total = (total + key.charCodeAt(i) * (i + 1) * 97) >>> 0;
  }
  return total;
}

export const SCAM_OR_SAFE = [
  {
    id: "seed-dm",
    prompt: "A Telegram account saying they're \"support\" asks you to confirm your 12-word seed phrase.",
    answer: "scam",
    why: "Nobody legitimate ever needs your seed phrase. That message is trying to empty the wallet.",
  },
  {
    id: "timer",
    prompt: "A website shows a countdown timer and says \"last chance to buy before it moons.\"",
    answer: "scam",
    why: "Urgency is the scam's favourite tool. Real learning and careful buying never need a countdown.",
  },
  {
    id: "fca",
    prompt: "An exchange shows it's listed on the UK FCA register, with a page you can check yourself.",
    answer: "safe",
    why: "Checking the regulator yourself is a good habit. It doesn't mean \"buy\", but it's a real safety signal.",
  },
  {
    id: "airdrop",
    prompt: "A pop-up says you've won free crypto — connect your wallet and sign to claim it.",
    answer: "scam",
    why: "Unexpected \"free\" claims that need a wallet signature are a classic drain. Close the tab.",
  },
  {
    id: "paper",
    prompt: "You write your seed phrase on paper and store a second copy somewhere separate.",
    answer: "safe",
    why: "Paper, offline, and duplicated carefully is the calm way. Screenshots and cloud notes are not.",
  },
  {
    id: "manager",
    prompt: "Someone offers to \"manage your account\" and asks you to send funds to get started.",
    answer: "scam",
    why: "Anyone offering to trade or invest on your behalf is a red flag. Keep control of your own money.",
  },
  {
    id: "test-send",
    prompt: "Before a big transfer, you send a tiny test amount to the same address first.",
    answer: "safe",
    why: "A small test proves the route works. It's boring — and that's the point.",
  },
  {
    id: "guaranteed",
    prompt: "An ad promises \"risk-free returns\" of 3% a day if you deposit today.",
    answer: "scam",
    why: "Guaranteed or risk-free returns in crypto are fiction. Walk away.",
  },
  {
    id: "2fa",
    prompt: "You turn on authenticator-app 2FA on an exchange the same day you create the account.",
    answer: "safe",
    why: "App-based 2FA is one of the simplest protections. Text-message codes are weaker.",
  },
];

export function practiceForDay(key = todayKey(), count = 3) {
  const pool = [...SCAM_OR_SAFE];
  const picked = [];
  let cursor = dayHash(key, 11);

  while (picked.length < count && pool.length > 0) {
    cursor = (cursor * 1664525 + 1013904223) >>> 0;
    const index = cursor % pool.length;
    picked.push(pool.splice(index, 1)[0]);
  }

  return picked;
}

export function buildDailyPath(completed = [], key = todayKey()) {
  const { lesson, mode } = nextLesson(completed);
  const practice = practiceForDay(key);

  return {
    dateKey: key,
    lesson,
    mode,
    practice,
    steps: [
      {
        id: "learn",
        eyebrow: "Step 1 · Learn",
        title: mode === "review" ? "Revisit your last lesson" : `Continue with lesson ${lesson.number}`,
        detail:
          mode === "review"
            ? `${lesson.title} — a calm refresh of what you already finished.`
            : `${lesson.title} · about ${lesson.minutes} min`,
      },
      {
        id: "practice",
        eyebrow: "Step 2 · Practice",
        title: "Scam or safe?",
        detail: "Three quick judgement calls. No score kept — noticing the pattern is the point.",
      },
      {
        id: "grow",
        eyebrow: "Step 3 · Grow",
        title: "Water your sapling",
        detail: "Mark today's path done. Progress stays in this browser only.",
      },
    ],
  };
}
