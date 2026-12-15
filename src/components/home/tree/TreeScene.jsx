import { useMemo } from "react";
import { buildTree } from "@/components/home/tree/treeGeometry";

const LEAF_PATH = "M0 0 C4 -6 13 -6 18 0 C13 6 4 6 0 0 Z";

function Leaf({ leaf, revealed }) {
  return (
    <g transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.rot})`}>
      <g
        style={{
          transformBox: "fill-box",
          transformOrigin: "0% 50%",
          transform: revealed ? "scale(1)" : "scale(0.3)",
          opacity: revealed ? 0.9 : 0,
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

function Ladybird({ bug }) {
  return (
    <g transform={`translate(${bug.x} ${bug.y})`}>
      <g>
        <g stroke="#3b2a22" strokeWidth="1" strokeLinecap="round">
          <path d="M-6 -5 l-4.5 -3" />
          <path d="M-6.5 0 h-5" />
          <path d="M-6 5 l-4.5 3" />
          <path d="M6 -5 l4.5 -3" />
          <path d="M6.5 0 h5" />
          <path d="M6 5 l4.5 3" />
        </g>
        <ellipse rx="6.4" ry="8.6" fill="#c25a3c" />
        <ellipse rx="6.4" ry="8.6" fill="none" stroke="#3b2a22" strokeWidth="1" />
        <path d="M0 -8.2 V8.4" stroke="#3b2a22" strokeWidth="1.1" />
        <circle cy="-7.4" r="3.3" fill="#3b2a22" />
        <circle cx="-3" cy="1" r="1.3" fill="#3b2a22" />
        <circle cx="3" cy="-3.4" r="1.2" fill="#3b2a22" />
        <circle cx="2.6" cy="4" r="1.1" fill="#3b2a22" />
      </g>
    </g>
  );
}

function Caterpillar({ bug }) {
  return (
    <g transform={`translate(${bug.x} ${bug.y})`}>
      <g>
        {[0, 1, 2, 3, 4].map((i) => (
          <circle
            key={i}
            cx={i * 6.5}
            cy={Math.sin(i * 1.1) * 2.2}
            r={i === 4 ? 3.2 : 4.1 - i * 0.2}
            fill={i === 4 ? "#1F4D3A" : "#3F6B4F"}
            stroke="#1F4D3A"
            strokeWidth="0.7"
          />
        ))}
      </g>
    </g>
  );
}

export default function TreeScene({ width, height, progress }) {
  const tree = useMemo(() => buildTree(width, height), [width, height]);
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
        <linearGradient id="tree-trunk" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4a3a2d" />
          <stop offset="45%" stopColor="#7d6350" />
          <stop offset="100%" stopColor="#54412f" />
        </linearGradient>
        <linearGradient id="tree-soil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8a6a4f" stopOpacity="0.45" />
          <stop offset="30%" stopColor="#6b5442" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#3d3128" stopOpacity="0.8" />
        </linearGradient>
        <clipPath id="tree-trunk-clip">
          <path d={tree.trunk} />
        </clipPath>
        <clipPath id="tree-grow">
          <rect x="0" y="0" width={width} height={revealY} />
        </clipPath>
      </defs>

      <g clipPath="url(#tree-grow)">
        <path d={tree.soilFill} fill="url(#tree-soil)" />

        {tree.soilSpeckles.map((speckle, i) => (
          <circle
            key={`soil-${i}`}
            cx={speckle.x}
            cy={speckle.y}
            r={speckle.r}
            fill="#e8d8c4"
            opacity={speckle.opacity}
          />
        ))}

        <path d={tree.groundLine} stroke="#6b5442" strokeOpacity="0.45" strokeWidth="2.5" />

        {tree.roots.map((root, i) => (
          <path key={`root-${i}`} d={root.d} fill="#e8d8c4" opacity={root.opacity} />
        ))}

        {tree.branches.map((branch, i) => (
          <path
            key={`branch-${i}`}
            d={branch.d}
            stroke="#6a5341"
            strokeOpacity="0.42"
            strokeWidth={branch.width}
            strokeLinecap="round"
          />
        ))}

        <path d={tree.trunk} fill="url(#tree-trunk)" opacity="0.62" />

        <g clipPath="url(#tree-trunk-clip)">
          {tree.bark.map((line, i) => (
            <path
              key={`bark-${i}`}
              d={line.d}
              stroke={line.light ? "#d8c6b3" : "#3a2f26"}
              strokeOpacity={line.opacity}
              strokeWidth={line.width}
              strokeLinecap="round"
            />
          ))}
          {tree.notches.map((notch, i) => (
            <path
              key={`notch-${i}`}
              d={notch.d}
              stroke="#3a2f26"
              strokeOpacity={notch.opacity}
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          ))}
        </g>

        {tree.birds.map((bird, i) => (
          <g key={`bird-${i}`} transform={`translate(${bird.x} ${bird.y}) scale(${bird.scale})`}>
            <g>
              <g>
                <path
                  d="M-11 0 q6 -8 11 0 q5 -8 11 0"
                  stroke="#5C584F"
                  strokeOpacity="0.6"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
              </g>
            </g>
          </g>
        ))}

        {tree.bugs.map((bug, i) =>
          bug.type === "ladybird" ? (
            <Ladybird key={`bug-${i}`} bug={bug} />
          ) : (
            <Caterpillar key={`bug-${i}`} bug={bug} />
          ),
        )}
      </g>

      {tree.leaves.map((leaf, i) => (
        <Leaf key={`leaf-${i}`} leaf={leaf} revealed={leaf.y <= revealY + 30} />
      ))}
    </svg>
  );
}