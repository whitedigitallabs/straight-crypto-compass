export const GROWTH_COPY = "Your sapling grows as you finish lessons.";

// 0 complete = seed · 1–2 = sprout · 3–4 = young sapling · 5–6 = stronger sapling on the path.
export const GROWTH_STAGES = [
  { key: "seed", label: "Seed", note: "Still in the soil. Lesson 1 is the first bit of light." },
  { key: "sprout", label: "Sprout", note: "Something is growing. Keep going gently." },
  { key: "sapling", label: "Young sapling", note: "Half the path, and the roots are holding." },
  { key: "rooted", label: "Stronger sapling", note: "Rooted on the path. Take your time." },
];

export function growthStageFor(doneCount = 0) {
  if (doneCount >= 5) return 3;
  if (doneCount >= 3) return 2;
  if (doneCount >= 1) return 1;
  return 0;
}