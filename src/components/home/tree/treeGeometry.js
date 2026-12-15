import { buildRootSystem } from "@/lib/rootSystem";

const LEAF_COLORS = ["#c2410c", "#d97706", "#b45309", "#e08a3c", "#a33a1f", "#d9a53c", "#c96a2b"];

const f = (n) => Math.round(n * 10) / 10;

function rand(seed) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function leafCluster(cx, cy, count, spread, seed) {
  const leaves = [];
  for (let i = 0; i < count; i += 1) {
    const angle = rand(seed + i * 3.17) * Math.PI * 2;
    const radius = spread * (0.22 + rand(seed + i * 7.71) * 0.95);
    leaves.push({
      x: f(cx + Math.cos(angle) * radius),
      y: f(cy + Math.sin(angle) * radius * 0.82),
      rot: Math.round(rand(seed + i * 11.3) * 360),
      scale: Number((0.55 + rand(seed + i * 5.93) * 0.6).toFixed(2)),
      color: LEAF_COLORS[Math.floor(rand(seed + i * 2.31) * LEAF_COLORS.length)],
    });
  }
  return leaves;
}

// t: where on the trunk the branch attaches (0 = crown, 1 = ground)
const BRANCH_SPECS = [
  [0.03, -1, 0.4],
  [0.055, 1, 0.5],
  [0.085, -1, 0.58],
  [0.12, 1, 0.66],
  [0.16, -1, 0.72],
  [0.205, 1, 0.8],
  [0.25, -1, 0.84],
  [0.3, 1, 0.9],
  [0.355, -1, 0.92],
  [0.42, 1, 0.84],
  [0.49, -1, 0.74],
  [0.57, 1, 0.6],
  [0.66, -1, 0.48],
  [0.76, 1, 0.34],
  [0.86, -1, 0.24],
];

export function buildTree(width, height) {
  const w = Math.max(width, 320);
  const h = Math.max(height, 480);
  const cx = w / 2;
  const groundHeight = Math.min(190, Math.max(110, h * 0.08));
  const groundY = h - groundHeight;

  const trunkTop = 8;
  const topHalf = Math.max(4, Math.min(7, w * 0.006));
  const baseHalf = Math.min(46, Math.max(16, w * 0.038));

  const yAt = (t) => trunkTop + (groundY - trunkTop) * t;
  const xAt = (t) => cx + Math.sin(t * 2.1) * w * 0.008;
  const halfAt = (t) => topHalf + (baseHalf - topHalf) * Math.pow(t, 1.7);

  // Trunk: a tall, gently curved taper
  const steps = 30;
  const left = [];
  const right = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const x = xAt(t);
    const y = yAt(t);
    const half = halfAt(t);
    left.push(`L${f(x - half)},${f(y)}`);
    right.push(`L${f(x + half)},${f(y)}`);
  }
  const trunk =
    `M${f(xAt(0) - halfAt(0))},${f(yAt(0))} ` +
    left.slice(1).join(" ") +
    " " +
    right.reverse().join(" ") +
    " Z";

  // Branches + their leaf clusters
  const branches = [];
  const leaves = [];

  BRANCH_SPECS.forEach(([t, side, reach], index) => {
    const spread = reach * (w * 0.44);
    const y0 = yAt(t);
    const x0 = xAt(t) + side * halfAt(t) * 0.5;
    const x1 = x0 + side * spread;
    const rise = spread * 0.78;
    const y1 = y0 - rise;

    branches.push({
      d: `M${f(x0)},${f(y0)} C${f(x0 + side * spread * 0.3)},${f(y0 - rise * 0.06)} ${f(
        x0 + side * spread * 0.7,
      )},${f(y0 - rise * 0.52)} ${f(x1)},${f(y1)}`,
      width: Math.max(1.6, Math.min(9, spread * 0.022)),
    });

    const clusterSize = t < 0.35 ? 8 : t < 0.6 ? 6 : 4;
    leaves.push(...leafCluster(x1, y1, clusterSize, Math.max(18, spread * 0.2), index * 13.7 + 3));
    leaves.push(
      ...leafCluster(
        x0 + side * spread * 0.55,
        y0 - rise * 0.34,
        3,
        Math.max(12, spread * 0.13),
        index * 21.3 + 9,
      ),
    );
  });

  // Crown mass across the top of the page
  for (let i = 0; i < 9; i += 1) {
    const x = cx + (rand(i * 4.7) - 0.5) * w * 0.76;
    const y = 18 + rand(i * 9.1) * h * 0.15;
    leaves.push(...leafCluster(x, y, 7, 44 + rand(i * 2.9) * 38, i * 17.1 + 41));
  }

  // Bark: long wavy cracks plus short notches, clipped to the trunk
  const bark = [];
  for (let i = 0; i < 13; i += 1) {
    const t0 = 0.03 + rand(i * 3.3) * 0.35;
    const t1 = Math.min(0.97, t0 + 0.18 + rand(i * 5.1) * 0.45);
    const offset = (rand(i * 7.3) - 0.5) * 1.6;
    const points = [];
    for (let k = 0; k <= 9; k += 1) {
      const t = t0 + ((t1 - t0) * k) / 9;
      const wobble = Math.sin(k * 1.7 + i * 2.3) * 1.8;
      points.push(`L${f(xAt(t) + offset * halfAt(t) + wobble)},${f(yAt(t))}`);
    }
    bark.push({
      d: `M${f(xAt(t0) + offset * halfAt(t0))},${f(yAt(t0))} ${points.join(" ")}`,
      width: Number((0.9 + rand(i * 2.7) * 1.9).toFixed(2)),
      opacity: Number((0.14 + rand(i * 6.1) * 0.2).toFixed(2)),
      light: false,
    });
  }
  for (let i = 0; i < 3; i += 1) {
    const t0 = 0.1 + i * 0.28;
    const t1 = Math.min(0.98, t0 + 0.5);
    const points = [];
    for (let k = 0; k <= 6; k += 1) {
      const t = t0 + ((t1 - t0) * k) / 6;
      points.push(`L${f(xAt(t) - halfAt(t) * 0.45)},${f(yAt(t))}`);
    }
    bark.push({
      d: `M${f(xAt(t0) - halfAt(t0) * 0.45)},${f(yAt(t0))} ${points.join(" ")}`,
      width: 2.6,
      opacity: 0.28,
      light: true,
    });
  }

  const notches = [];
  for (let i = 0; i < 26; i += 1) {
    const t = 0.05 + rand(i * 4.9) * 0.9;
    const width = halfAt(t) * (0.5 + rand(i * 8.3) * 1.1);
    const x = xAt(t) - width / 2 + (rand(i * 3.7) - 0.5) * halfAt(t) * 0.5;
    notches.push({
      d: `M${f(x)},${f(yAt(t))} l${f(width)},${f((rand(i * 5.3) - 0.5) * 5)}`,
      opacity: Number((0.1 + rand(i * 1.9) * 0.16).toFixed(2)),
    });
  }

  // Roots: a tapered system flaring out of the trunk base and branching as it goes down
  const roots = buildRootSystem({
    cx,
    baseY: groundY + 2,
    halfBase: baseHalf,
    spread: w * 0.42,
    depth: groundHeight * 0.92,
    seed: 4.7,
    primaries: 10,
  });

  const soilSpeckles = [];
  for (let i = 0; i < 90; i += 1) {
    const x = rand(i * 3.7) * w;
    const y = groundY + 8 + rand(i * 8.1) * (groundHeight - 6);
    soilSpeckles.push({
      x: f(x),
      y: f(y),
      r: Number((0.9 + rand(i * 6.3) * 2.1).toFixed(1)),
      opacity: Number((0.1 + rand(i * 1.7) * 0.22).toFixed(2)),
    });
  }

  const groundLine = `M0,${f(groundY + 8)} Q${f(w * 0.25)},${f(groundY - 6)} ${f(cx)},${f(
    groundY + 2,
  )} T${f(w)},${f(groundY + 10)}`;
  const soilFill = `${groundLine} L${f(w)},${f(h)} L0,${f(h)} Z`;

  const birds = [
    { x: f(cx - w * 0.17), y: f(h * 0.055), scale: 1.05, delay: 0 },
    { x: f(cx + w * 0.2), y: f(h * 0.105), scale: 0.85, delay: 1.4 },
  ];

  const ladybirdT = 0.44;
  const bugs = [
    {
      type: "ladybird",
      x: f(xAt(ladybirdT) + halfAt(ladybirdT) * 0.42),
      y: f(yAt(ladybirdT)),
      delay: 0,
    },
    {
      type: "caterpillar",
      x: f(xAt(0.3) + w * 0.44 * 0.9 * 0.62),
      y: f(yAt(0.3) - w * 0.44 * 0.9 * 0.78 * 0.4),
      delay: 1.2,
    },
  ];

  return {
    trunk,
    branches,
    leaves,
    bark,
    notches,
    roots,
    soilSpeckles,
    groundLine,
    soilFill,
    birds,
    bugs,
  };
}