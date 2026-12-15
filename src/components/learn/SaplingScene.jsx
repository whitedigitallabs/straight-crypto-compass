import { useMemo } from "react";
import { buildSapling } from "@/components/learn/saplingGeometry";

const LEAF_PATH = "M0 0 C4 -6 13 -6 18 0 C13 6 4 6 0 0 Z";

function Leaf({ leaf, revealed }) {
  return (
    <g transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.rot})`}>
      <g
        style={{
          transformBox: "fill-box",
          transformOrigin: "0% 50%",
          transform: revealed ? "scale(1)" : "scale(0.3)",
          opacity: revealed ? 0.88 : 0,
          transition: "transform 600ms cubic-bezier(0.22,1,0.36,1), opacity 450ms ease",
        }}
      >
        <g transform={`scale(${leaf.scale})`}>
          <path d={LEAF_PATH} fill={leaf.color} />
          <path d="M1.5 0 L16 0" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="0.8" />
        </g>
      </g>
    </g>
  );
}

export default function SaplingScene({ width, height, progress }) {
  const sapling = useMemo(() => buildSapling(width, height), [width, height]);
  const revealY = Math.max(0, Math.min(height, progress * height));

  return (
    <svg
      className="h-full w-full"
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="sapling-stem" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2F5C46" />
          <stop offset="45%" stopColor="#6E9C78" />
          <stop offset="100%" stopColor="#1F4D3A" />
        </linearGradient>
        <linearGradient id="sapling-soil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8a6a4f" stopOpacity="0.4" />
          <stop offset="30%" stopColor="#6b5442" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#3d3128" stopOpacity="0.75" />
        </linearGradient>
        <clipPath id="sapling-grow">
          <rect x="0" y="0" width={width} height={revealY} />
        </clipPath>
      </defs>

      <g clipPath="url(#sapling-grow)">
        <path d={sapling.soilFill} fill="url(#sapling-soil)" />

        {sapling.soilSpeckles.map((speckle, i) => (
          <circle
            key={`soil-${i}`}
            cx={speckle.x}
            cy={speckle.y}
            r={speckle.r}
            fill="#e8d8c4"
            opacity={speckle.opacity}
          />
        ))}

        <path d={sapling.groundLine} stroke="#6b5442" strokeOpacity="0.4" strokeWidth="2" />

        {sapling.roots.map((root, i) => (
          <path key={`root-${i}`} d={root.d} fill="#e8d8c4" opacity={root.opacity} />
        ))}

        {sapling.branches.map((branch, i) => (
          <path
            key={`branch-${i}`}
            d={branch.d}
            stroke="#3F6B4F"
            strokeOpacity="0.55"
            strokeWidth={branch.width}
            strokeLinecap="round"
          />
        ))}

        <path d={sapling.stem} fill="url(#sapling-stem)" opacity="0.6" />
      </g>

      {sapling.leaves.map((leaf, i) => (
        <Leaf key={`leaf-${i}`} leaf={leaf} revealed={leaf.y <= revealY + 30} />
      ))}
    </svg>
  );
}