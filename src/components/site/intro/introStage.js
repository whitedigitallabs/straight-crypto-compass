import { COIN_ORDER } from "@/components/site/intro/glyphPaths";

// Two compositions of the same opening: a wide one for landscape screens and a
// taller one for phones, so the shower and the field fill the frame either way.
// x/y = where the mark lands, s = mark size, a = trail tilt, d = launch delay.
export const INTRO_STAGE = {
  wide: {
    width: 1600,
    height: 900,
    horizon: 650,
    trail: 900,
    impacts: [
      { x: 800, y: 780, s: 4.0, a: 5, d: 0, hero: true },
      { x: 430, y: 770, s: 3.4, a: -9, d: 60 },
      { x: 1180, y: 786, s: 3.6, a: 11, d: 120 },
      { x: 180, y: 762, s: 3.2, a: -6, d: 180 },
      { x: 1420, y: 776, s: 3.3, a: 8, d: 240 },
      { x: 640, y: 842, s: 4.2, a: -12, d: 290 },
      { x: 980, y: 828, s: 4.1, a: 7, d: 340 },
      { x: 300, y: 816, s: 3.9, a: -5, d: 390 },
      { x: 1300, y: 826, s: 3.8, a: 10, d: 450 },
      { x: 90, y: 782, s: 3.0, a: -8, d: 510 },
      { x: 1520, y: 802, s: 3.2, a: 6, d: 570 },
      { x: 520, y: 744, s: 2.9, a: -4, d: 630 },
      { x: 1080, y: 748, s: 2.9, a: 9, d: 690 },
      { x: 800, y: 880, s: 4.4, a: -3, d: 760 },
    ],
  },
  tall: {
    width: 600,
    height: 1200,
    horizon: 880,
    trail: 1200,
    impacts: [
      { x: 300, y: 1020, s: 4.2, a: -6, d: 0, hero: true },
      { x: 110, y: 1010, s: 4.4, a: 10, d: 70 },
      { x: 480, y: 1032, s: 4.6, a: -12, d: 140 },
      { x: 210, y: 1092, s: 5.0, a: 8, d: 210 },
      { x: 400, y: 1112, s: 5.2, a: -5, d: 280 },
      { x: 60, y: 1062, s: 4.2, a: 12, d: 350 },
      { x: 540, y: 1080, s: 4.4, a: -9, d: 410 },
      { x: 300, y: 1162, s: 5.6, a: 4, d: 480 },
      { x: 150, y: 1142, s: 5.0, a: -7, d: 560 },
      { x: 450, y: 1156, s: 5.2, a: 6, d: 660 },
    ],
  },
};

// A meteor's flight time before it lands.
export const IMPACT_DELAY = 400;

// Which coin each strike carries: the nine biggest, most central craters take one
// of the nine coins each — the central brand strike takes Bitcoin — and the
// smallest edge strikes repeat one. The mark that falls is the fruit that grows
// there, so the shower and the grove read as one story. `fruit` marks the nine
// that keep their coin as the tree's fruit.
export const coinsFor = (stage) => {
  const ranked = stage.impacts
    .map((impact, index) => ({
      index,
      hero: impact.hero ? 1 : 0,
      s: impact.s,
      off: Math.abs(impact.x - stage.width / 2),
    }))
    .sort((a, b) => b.hero - a.hero || b.s - a.s || a.off - b.off);

  const marks = stage.impacts.map(() => ({ k: COIN_ORDER[0], fruit: false }));
  ranked.forEach(({ index }, rank) => {
    marks[index] = {
      k: COIN_ORDER[rank % COIN_ORDER.length],
      fruit: rank < COIN_ORDER.length,
    };
  });
  return marks;
};

// Every crater grows a tree; the central strike grows the brand sapling.
export const groveOf = (stage) => {
  const marks = coinsFor(stage);
  return stage.impacts.map(({ x, y, s, d, hero }, index) => ({
    x,
    y,
    s: s * (hero ? 0.5 : 0.4),
    d: d + IMPACT_DELAY + 60,
    hero,
    coin: marks[index].fruit ? marks[index].k : null,
  }));
};