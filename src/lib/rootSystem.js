const f = (n) => Math.round(n * 10) / 10;

function rand(seed) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function sampleCubic(p0, c1, c2, p1, steps) {
  const points = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const mt = 1 - t;
    const a = mt * mt * mt;
    const b = 3 * mt * mt * t;
    const c = 3 * mt * t * t;
    const d = t * t * t;
    points.push([
      a * p0[0] + b * c1[0] + c * c2[0] + d * p1[0],
      a * p0[1] + b * c1[1] + c * c2[1] + d * p1[1],
    ]);
  }
  return points;
}

// Turns a sampled centreline into a closed, tapered outline (thick at the base, thin at the tip).
function taperedPath(points, startWidth, endWidth) {
  const last = points.length - 1;
  const left = [];
  const right = [];

  points.forEach((point, i) => {
    const t = i / last;
    const width = (startWidth * Math.pow(1 - t, 0.75) + endWidth) / 2;
    const prev = points[Math.max(0, i - 1)];
    const next = points[Math.min(last, i + 1)];
    const dx = next[0] - prev[0];
    const dy = next[1] - prev[1];
    const length = Math.hypot(dx, dy) || 1;
    const nx = -dy / length;
    const ny = dx / length;
    left.push(`${f(point[0] + nx * width)},${f(point[1] + ny * width)}`);
    right.push(`${f(point[0] - nx * width)},${f(point[1] - ny * width)}`);
  });

  right.reverse();
  return `M${left.join("L")}L${right.join("L")}Z`;
}

/**
 * Builds a tapered root system: a taproot, structural roots flaring from the trunk base,
 * and smaller roots branching off them. Every shape is a filled outline, so roots narrow
 * towards their tips like real ones do.
 */
export function buildRootSystem({ cx, baseY, halfBase, spread, depth, seed = 1, primaries = 8 }) {
  const roots = [];

  const tap = sampleCubic(
    [cx, baseY - 8],
    [cx + 5, baseY + depth * 0.32],
    [cx - 7, baseY + depth * 0.62],
    [cx + 3, baseY + depth * 0.94],
    16,
  );
  roots.push({ d: taperedPath(tap, halfBase * 0.85, 0.8), opacity: 0.52 });

  for (let i = 0; i < primaries; i += 1) {
    const side = i % 2 === 0 ? -1 : 1;
    const rank = Math.floor(i / 2);
    const s = seed + i * 7.13;

    const reach = spread * (0.3 + rand(s * 1.7) * 0.7 + rank * 0.07);
    const drop = Math.min(depth * 0.95, depth * (0.16 + rand(s * 2.9) * 0.6 + rank * 0.06));
    const startX = cx + side * halfBase * (0.1 + rand(s * 3.3) * 0.55);
    const startY = baseY - 5 - rand(s * 4.1) * 7;
    const startWidth = Math.max(2.4, halfBase * (0.55 + rand(s * 5.1) * 0.7));

    const points = sampleCubic(
      [startX, startY],
      [cx + side * (halfBase + reach * 0.24), baseY + drop * 0.03],
      [cx + side * reach * 0.82, baseY + drop * 0.6],
      [cx + side * reach, baseY + drop],
      20,
    );

    roots.push({
      d: taperedPath(points, startWidth, 0.7),
      opacity: Number((0.4 + rand(s * 6.1) * 0.22).toFixed(2)),
    });

    const branchCount = 2 + Math.floor(rand(s * 8.3) * 2);
    for (let b = 0; b < branchCount; b += 1) {
      const t = 0.3 + rand(s * 9.7 + b * 3.1) * 0.52;
      const origin = points[Math.round(t * 20)];
      const dir = side * (0.35 + rand(s * 11.3 + b) * 0.95);
      const length = spread * (0.08 + rand(s * 13.7 + b) * 0.2);
      const dropB = depth * (0.08 + rand(s * 15.1 + b) * 0.32);

      const branchPoints = sampleCubic(
        origin,
        [origin[0] + dir * length * 0.45, origin[1] + dropB * 0.12],
        [origin[0] + dir * length * 0.8, origin[1] + dropB * 0.65],
        [origin[0] + dir * length, origin[1] + dropB],
        10,
      );

      roots.push({
        d: taperedPath(branchPoints, Math.max(1.8, startWidth * (1 - t) * 0.7), 0.5),
        opacity: Number((0.26 + rand(s * 17.3 + b) * 0.18).toFixed(2)),
      });
    }
  }

  return roots;
}