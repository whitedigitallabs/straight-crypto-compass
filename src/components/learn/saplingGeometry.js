import { buildRootSystem } from "@/lib/rootSystem";

const LEAF_COLORS = ["#1F4D3A", "#3F6B4F", "#5B8C6A", "#7FA383", "#C2A15A"];

const f = (n) => Math.round(n * 10) / 10;

function rand(seed) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function leafCluster(cx, cy, count, spread, seed) {
  const leaves = [];
  for (let i = 0; i < count; i += 1) {
    const angle = rand(seed + i * 3.17) * Math.PI * 2;
    const radius = spread * (0.2 + rand(seed + i * 7.71) * 0.95);
    leaves.push({
      x: f(cx + Math.cos(angle) * radius),
      y: f(cy + Math.sin(angle) * radius * 0.85),
      rot: Math.round(rand(seed + i * 11.3) * 360),
      scale: Number((0.4 + rand(seed + i * 5.93) * 0.4).toFixed(2)),
      color: LEAF_COLORS[Math.floor(rand(seed + i * 2.31) * LEAF_COLORS.length)],
    });
  }
  return leaves;
}

// t: where the branch leaves the stem (0 = tip, 1 = soil). [t, side, reach]
const BRANCH_SPECS = [
  [0.06, -1, 0.5],
  [0.1, 1, 0.58],
  [0.17, -1, 0.66],
  [0.24, 1, 0.6],
  [0.34, -1, 0.48],
  [0.44, 1, 0.4],
  [0.56, -1, 0.3],
  [0.68, 1, 0.22],
];

export function buildSapling(width, height) {
  const w = Math.max(width, 320);
  const h = Math.max(height, 520);
  const cx = w / 2;

  const soilHeight = Math.min(150, Math.max(90, h * 0.1));
  const groundY = h - soilHeight;
  const crownTop = Math.max(64, h * 0.17);

  const topHalf = Math.max(1.4, w * 0.0012);
  const baseHalf = Math.min(13, Math.max(5, w * 0.0058));

  const yAt = (t) => crownTop + (groundY - crownTop) * t;
  const xAt = (t) => cx + Math.sin(t * 1.7) * w * 0.012;
  const halfAt = (t) => topHalf + (baseHalf - topHalf) * Math.pow(t, 1.5);

  // Slender stem with a slight lean
  const steps = 26;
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
  const stem =
    `M${f(xAt(0) - halfAt(0))},${f(yAt(0))} ` +
    left.slice(1).join(" ") +
    " " +
    right.reverse().join(" ") +
    " Z";

  const branches = [];
  const leaves = [];

  BRANCH_SPECS.forEach(([t, side, reach], index) => {
    const spread = reach * (w * 0.55);
    const y0 = yAt(t);
    const x0 = xAt(t) + side * halfAt(t) * 0.4;
    const x1 = x0 + side * spread;
    const rise = spread * 0.36;
    const y1 = Math.max(26, y0 - rise);

    branches.push({
      d: `M${f(x0)},${f(y0)} C${f(x0 + side * spread * 0.32)},${f(y0 - rise * 0.08)} ${f(
        x0 + side * spread * 0.7,
      )},${f(y0 - rise * 0.55)} ${f(x1)},${f(y1)}`,
      width: Math.max(1.2, Math.min(5, spread * 0.035)),
    });

    const clusterSize = t < 0.35 ? 6 : t < 0.6 ? 4 : 3;
    leaves.push(...leafCluster(x1, y1, clusterSize, Math.max(16, spread * 0.34), index * 13.7 + 3));
  });

  // Terminal bud at the tip of the stem
  leaves.push(...leafCluster(xAt(0), crownTop - 4, 7, 24, 91.3));

  // A little volume through the crown
  for (let i = 0; i < 4; i += 1) {
    const x = cx + (rand(i * 3.9) - 0.5) * w * 0.42;
    const y = crownTop - 6 + rand(i * 7.7) * h * 0.1;
    leaves.push(...leafCluster(x, y, 5, 22 + rand(i * 2.3) * 20, i * 13.3 + 5));
  }

  const roots = buildRootSystem({
    cx,
    baseY: groundY + 2,
    halfBase: baseHalf * 1.7,
    spread: w * 0.16,
    depth: soilHeight * 0.95,
    seed: 9.1,
    primaries: 7,
  });

  const soilSpeckles = [];
  for (let i = 0; i < 70; i += 1) {
    soilSpeckles.push({
      x: f(rand(i * 3.7) * w),
      y: f(groundY + 8 + rand(i * 8.1) * (soilHeight - 6)),
      r: Number((0.9 + rand(i * 6.3) * 2).toFixed(1)),
      opacity: Number((0.1 + rand(i * 1.7) * 0.2).toFixed(2)),
    });
  }

  const groundLine = `M0,${f(groundY + 6)} Q${f(w * 0.3)},${f(groundY - 4)} ${f(cx)},${f(
    groundY + 1,
  )} T${f(w)},${f(groundY + 7)}`;
  const soilFill = `${groundLine} L${f(w)},${f(h)} L0,${f(h)} Z`;

  return { stem, branches, leaves, roots, soilSpeckles, groundLine, soilFill };
}