const CX = 800;
const BASE_Y = 726;

// Five growth stages: a sprout, a seedling, a young sapling, a maturing tree and a full tree.
const STAGES = [
  {
    trunkH: 48,
    trunkW: 6,
    shadow: 26,
    branches: [],
    leaves: [
      { dx: -10, dy: -8, rx: 13, ry: 7, rot: -26 },
      { dx: 11, dy: -20, rx: 14, ry: 7, rot: 24 },
    ],
    canopy: [],
  },
  {
    trunkH: 88,
    trunkW: 8,
    shadow: 36,
    branches: [],
    leaves: [
      { dx: -13, dy: -10, rx: 15, ry: 8, rot: -30 },
      { dx: 13, dy: -26, rx: 16, ry: 8, rot: 22 },
      { dx: -9, dy: -46, rx: 13, ry: 7, rot: -16 },
      { dx: 15, dy: -58, rx: 12, ry: 6, rot: 28 },
    ],
    canopy: [],
  },
  {
    trunkH: 140,
    trunkW: 13,
    shadow: 50,
    branches: [
      { y: 660, dx: -38, dy: 614 },
      { y: 680, dx: 36, dy: 630 },
    ],
    leaves: [],
    canopy: [
      { dx: 0, dy: -16, r: 42 },
      { dx: -30, dy: 8, r: 28 },
      { dx: 28, dy: 2, r: 30 },
    ],
  },
  {
    trunkH: 190,
    trunkW: 18,
    shadow: 66,
    branches: [
      { y: 640, dx: -56, dy: 572 },
      { y: 668, dx: 54, dy: 598 },
    ],
    leaves: [],
    canopy: [
      { dx: -34, dy: -4, r: 46 },
      { dx: 32, dy: -14, r: 48 },
      { dx: 0, dy: -52, r: 44 },
      { dx: 0, dy: 14, r: 38 },
    ],
  },
  {
    trunkH: 240,
    trunkW: 26,
    shadow: 84,
    branches: [
      { y: 600, dx: -70, dy: 528 },
      { y: 650, dx: 68, dy: 566 },
    ],
    leaves: [],
    canopy: [
      { dx: -58, dy: 12, r: 52 },
      { dx: 58, dy: 2, r: 54 },
      { dx: -24, dy: -46, r: 54 },
      { dx: 32, dy: -64, r: 50 },
      { dx: 0, dy: -100, r: 44 },
    ],
  },
];

export function saplingStageFor(doneCount = 0) {
  // Stage 2 after lesson 1, stage 3 after 2, stage 4 after 4, the full tree at 6 of 6.
  return 1 + [1, 2, 4, 6].filter((needed) => doneCount >= needed).length;
}

const trunkPath = (height, width) => {
  const half = width / 2;
  const topHalf = Math.max(2.5, width * 0.3);
  const top = BASE_Y - height;
  return `M ${CX - half} ${BASE_Y} Q ${CX - half * 0.7} ${BASE_Y - height * 0.55} ${CX - topHalf} ${top} L ${
    CX + topHalf
  } ${top} Q ${CX + half * 0.7} ${BASE_Y - height * 0.55} ${CX + half} ${BASE_Y} Z`;
};

export default function Sapling({ stage = 1 }) {
  const config = STAGES[Math.min(Math.max(stage, 1), STAGES.length) - 1];
  const top = BASE_Y - config.trunkH;

  return (
    <g key={stage} className="scene-grow">
      <ellipse cx={CX} cy={BASE_Y + 6} rx={config.shadow} ry={config.shadow * 0.24} fill="#0f2b26" opacity="0.12" />
      <ellipse cx={CX} cy={BASE_Y + 2} rx={config.shadow * 0.68} ry={config.shadow * 0.14} fill="#1d4d3f" opacity="0.16" />

      <g>
        {config.branches.map((branch) => (
          <path
            key={`${branch.y}-${branch.dx}`}
            d={`M ${CX} ${branch.y} Q ${CX + branch.dx * 0.55} ${(branch.y + branch.dy) / 2} ${CX + branch.dx} ${branch.dy}`}
            fill="none"
            stroke="url(#ccBark)"
            strokeWidth={Math.max(3, config.trunkW * 0.28)}
            strokeLinecap="round"
          />
        ))}

        <path d={trunkPath(config.trunkH, config.trunkW)} fill="url(#ccBark)" />
        <path
          d={`M ${CX - config.trunkW * 0.12} ${BASE_Y - 6} Q ${CX - config.trunkW * 0.05} ${
            BASE_Y - config.trunkH * 0.6
          } ${CX - config.trunkW * 0.08} ${top + 8}`}
          fill="none"
          stroke="#a2794f"
          strokeWidth={Math.max(1.5, config.trunkW * 0.12)}
          strokeLinecap="round"
          opacity="0.5"
        />

        {config.leaves.map((leaf) => (
          <ellipse
            key={`${leaf.dx}-${leaf.dy}`}
            cx={CX + leaf.dx}
            cy={top + leaf.dy}
            rx={leaf.rx}
            ry={leaf.ry}
            transform={`rotate(${leaf.rot} ${CX + leaf.dx} ${top + leaf.dy})`}
            fill="url(#ccLeaf)"
          />
        ))}

        {config.canopy.map((blob) => (
          <g key={`${blob.dx}-${blob.dy}`}>
            <circle cx={CX + blob.dx} cy={top + blob.dy} r={blob.r} fill="url(#ccLeaf)" />
            <circle
              cx={CX + blob.dx - blob.r * 0.26}
              cy={top + blob.dy - blob.r * 0.32}
              r={blob.r * 0.52}
              fill="#8ed3a8"
              opacity="0.35"
            />
          </g>
        ))}
      </g>
    </g>
  );
}