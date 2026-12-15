// Practice words only. Hyphenated compounds are used on purpose: no real wallet's
// word list contains them, so a phrase made here can never be restored anywhere.
const POOL = [
  "oak-root",
  "fern-shade",
  "moss-stone",
  "pine-cone",
  "sea-glass",
  "rain-song",
  "dew-drop",
  "bee-hive",
  "moon-rise",
  "sun-leaf",
  "river-bend",
  "birch-bark",
  "willow-branch",
  "aspen-leaf",
  "cedar-smoke",
  "apple-core",
  "honey-jar",
  "clay-pot",
  "stone-path",
  "garden-gate",
  "quiet-stream",
  "morning-frost",
  "winter-moss",
  "summer-fern",
  "autumn-leaf",
  "spring-rain",
  "night-owl",
  "day-lily",
  "red-berry",
  "blue-slate",
  "warm-earth",
  "cold-creek",
  "tall-grass",
  "small-pebble",
  "soft-moss",
  "deep-root",
  "wide-meadow",
  "old-oak",
  "young-sprout",
  "green-shoot",
];

export const PHRASE_LENGTH = 12;

export function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function generatePracticePhrase() {
  return shuffle(POOL).slice(0, PHRASE_LENGTH);
}