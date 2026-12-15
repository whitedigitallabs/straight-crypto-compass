// The four story beats. `at` is the scroll progress where a beat takes over,
// `frame` is the frozen scene progress used by the stacked fallback.
export const BEATS = [
  {
    label: "Seed in soil",
    title: "Crypto feels noisy.",
    body: "Start smaller.",
    at: 0,
    frame: 0.08,
  },
  {
    label: "Sprout",
    title: "Six short lessons.",
    body: "No account needed.",
    frame: 0.38,
    at: 0.28,
  },
  {
    label: "Young sapling",
    title: "We never ask for your seed phrase.",
    body: null,
    frame: 0.66,
    at: 0.55,
  },
  {
    label: "The path opens",
    title: null,
    body: null,
    cta: true,
    frame: 0.96,
    at: 0.8,
  },
];