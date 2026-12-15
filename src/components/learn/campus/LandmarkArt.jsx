// One drawing per place on the campus. Every shape is built from its own base at
// (0,0) and grows upward, so a landmark can be dropped anywhere on the ground.
// Flat, quiet storybook forms in the site's own palette — no full-colour logos.
const STEM = "#2E5B44";
const LEAF = "#3F6B4F";
const LEAF_DEEP = "#356049";
const LEAF_LIGHT = "#4A7A58";
const GOLD = "#C2A15A";
const PALE = "#F2DCA8";
const WOOD = "#8A7550";
const STONE = "#3B3A33";
const SHADOW = "#06110B";

function Sapling() {
  return (
    <g>
      <ellipse cx="0" cy="3" rx="48" ry="11" fill={SHADOW} opacity="0.45" />
      <path d="M0 0c-4-48 4-96 0-140" fill="none" stroke={STEM} strokeWidth="9" strokeLinecap="round" />
      <g className="campus-leaf">
        <path d="M0-58c-32-4-56-26-62-60 32 0 58 22 62 60Z" fill={LEAF} />
      </g>
      <g className="campus-leaf">
        <path d="M0-86c32-6 58-30 64-66-34 2-60 26-64 66Z" fill={LEAF_LIGHT} />
      </g>
      <g className="campus-leaf">
        <path d="M0-116c-24-4-42-20-48-46 26 0 44 18 48 46Z" fill={LEAF_DEEP} />
      </g>
      <circle cx="0" cy="-158" r="30" fill="none" stroke={PALE} strokeWidth="1" opacity="0.22" />
      <g transform="translate(0 -158)">
        <circle r="16" fill={GOLD} fillOpacity="0.16" stroke={GOLD} strokeWidth="1" />
        <circle r="4.5" fill={GOLD} />
      </g>
    </g>
  );
}

function Fern() {
  return (
    <g>
      <ellipse cx="0" cy="3" rx="40" ry="9" fill={SHADOW} opacity="0.4" />
      <path d="M0 0c-3-26-1-52 1-72" fill="none" stroke={STEM} strokeWidth="5" strokeLinecap="round" />
      <g className="campus-leaf">
        <path d="M0-14c-28-4-44-22-48-46 24 4 42 20 48 46Z" fill={LEAF} />
        <path d="M0-30c28-6 42-24 44-50-24 6-40 22-44 50Z" fill={LEAF_LIGHT} />
        <path d="M0-46c-20-4-32-18-34-38 18 4 30 16 34 38Z" fill={LEAF_DEEP} />
        <path d="M0-58c20-6 30-20 30-40-18 6-28 18-30 40Z" fill={LEAF} />
        <path d="M0-70c-13-4-19-14-19-28 11 4 17 12 19 28Z" fill={LEAF_LIGHT} />
      </g>
      <circle cx="0" cy="-92" r="3" fill={PALE} opacity="0.7" />
    </g>
  );
}

function Plot() {
  return (
    <g>
      <ellipse cx="0" cy="-2" rx="80" ry="19" fill="#12241A" />
      <ellipse cx="0" cy="-2" rx="80" ry="19" fill="none" stroke={WOOD} strokeWidth="1.6" opacity="0.6" />
      {[-84, 84].map((dx) => (
        <path key={dx} d={`M${dx} -4v-26`} stroke={WOOD} strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      ))}
      {[-52, -18, 16, 50].map((dx) => (
        <g key={dx} transform={`translate(${dx} -4)`}>
          <path d="M0 0v-20" stroke={STEM} strokeWidth="3" strokeLinecap="round" />
          <g className="campus-leaf">
            <path d="M0-20c-10-2-16-10-16-20 10 0 16 8 16 20Z" fill={LEAF} />
            <path d="M0-28c10-2 16-10 16-20-10 0-16 8-16 20Z" fill={LEAF_LIGHT} />
          </g>
        </g>
      ))}
    </g>
  );
}

function Oak() {
  return (
    <g>
      <ellipse cx="0" cy="3" rx="60" ry="13" fill={SHADOW} opacity="0.4" />
      <path d="M-7 0c3-40-1-74 3-106h9c-4 34 0 66 4 106Z" fill="#3A3226" />
      <g className="campus-leaf">
        <circle cx="-48" cy="-116" r="40" fill={LEAF_DEEP} />
        <circle cx="48" cy="-120" r="44" fill={LEAF_DEEP} />
        <circle cx="0" cy="-152" r="52" fill={LEAF} />
        <circle cx="-24" cy="-108" r="34" fill={LEAF} />
        <circle cx="28" cy="-104" r="34" fill={LEAF_DEEP} />
        <circle cx="2" cy="-128" r="38" fill={LEAF_LIGHT} />
      </g>
    </g>
  );
}

function KeyBlossom() {
  return (
    <g>
      <ellipse cx="0" cy="3" rx="34" ry="8" fill={SHADOW} opacity="0.4" />
      <path d="M0 0c-6-40 4-74 2-110" fill="none" stroke={STEM} strokeWidth="6" strokeLinecap="round" />
      <g className="campus-leaf">
        <path d="M0-46c-26-4-42-22-44-48 24 2 40 20 44 48Z" fill={LEAF} />
        <path d="M0-74c24-6 38-24 38-48-22 4-36 22-38 48Z" fill={LEAF_LIGHT} />
      </g>
      <g transform="translate(2 -124)">
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <ellipse
            key={angle}
            transform={`rotate(${angle})`}
            cx="0"
            cy="-14"
            rx="7.5"
            ry="14"
            fill={GOLD}
            fillOpacity="0.28"
            stroke={GOLD}
            strokeWidth="1"
          />
        ))}
        <circle r="7" fill={GOLD} />
        <path d="M0-2v5" stroke="#0E1F16" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
      </g>
    </g>
  );
}

function Signpost() {
  return (
    <g>
      <ellipse cx="0" cy="3" rx="26" ry="7" fill={SHADOW} opacity="0.4" />
      <path d="M0 0v-128" stroke={WOOD} strokeWidth="8" strokeLinecap="round" />
      <g transform="translate(0 -112)">
        <path d="M-6-12h58l14 12-14 12H-6Z" fill={WOOD} />
        <path d="M-2-6h46M-2 0h46M-2 6h30" stroke="#0E1F16" strokeWidth="1.6" opacity="0.45" strokeLinecap="round" />
      </g>
      <g transform="translate(0 -84)">
        <path d="M6-12h-58l-14 12 14 12h58Z" fill="#7A6748" />
        <path d="M2-6h-46M2 0h-46M2 6h-30" stroke="#0E1F16" strokeWidth="1.6" opacity="0.45" strokeLinecap="round" />
      </g>
      <circle cx="0" cy="-128" r="4.5" fill={GOLD} />
    </g>
  );
}

function Pond() {
  return (
    <g>
      <ellipse cx="0" cy="0" rx="104" ry="28" fill="#24414B" />
      <ellipse cx="0" cy="0" rx="104" ry="28" fill="none" stroke={GOLD} strokeWidth="1.2" opacity="0.3" />
      <ellipse cx="-26" cy="-2" rx="36" ry="8" fill="none" stroke="#7FA3AE" strokeWidth="1" opacity="0.35" />
      <ellipse cx="30" cy="5" rx="24" ry="6" fill="none" stroke="#7FA3AE" strokeWidth="1" opacity="0.25" />
      <ellipse cx="-6" cy="-10" rx="14" ry="3.4" fill={PALE} opacity="0.18" />
      <path
        className="campus-blade"
        d="M-84-6c-4-20-2-36 3-50"
        fill="none"
        stroke={LEAF}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        className="campus-blade"
        d="M-72-4c-2-16 3-30 9-40"
        fill="none"
        stroke={LEAF_LIGHT}
        strokeWidth="2.6"
        strokeLinecap="round"
        style={{ "--bdelay": "1.2s" }}
      />
      <path
        className="campus-blade"
        d="M84-6c4-18 2-32-3-44"
        fill="none"
        stroke={LEAF}
        strokeWidth="3"
        strokeLinecap="round"
        style={{ "--bdelay": "0.6s" }}
      />
    </g>
  );
}

function Trellis() {
  return (
    <g>
      <ellipse cx="0" cy="3" rx="56" ry="10" fill={SHADOW} opacity="0.35" />
      <g stroke={WOOD} strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.85">
        <path d="M-44 0v-124M44 0v-124M-44-122h88" />
        <path d="M-44-30 44-62M-44-62 44-30M-44-92 44-122M-44-122 44-92" />
      </g>
      <g className="campus-leaf">
        <path d="M-30-8c16-18-6-34 6-52s-4-30 6-44" fill="none" stroke={LEAF} strokeWidth="4" strokeLinecap="round" />
        <path d="M20-6c-14-20 8-30-2-50s6-28-4-42" fill="none" stroke={LEAF_LIGHT} strokeWidth="4" strokeLinecap="round" />
        <circle cx="-22" cy="-40" r="7" fill={LEAF_DEEP} />
        <circle cx="-14" cy="-72" r="6" fill={LEAF} />
        <circle cx="18" cy="-34" r="7" fill={LEAF} />
        <circle cx="12" cy="-66" r="6" fill={LEAF_DEEP} />
        <circle cx="-6" cy="-96" r="6" fill={LEAF_LIGHT} />
        <circle cx="6" cy="-112" r="5" fill={LEAF} />
      </g>
    </g>
  );
}

function Ledger() {
  return (
    <g>
      <ellipse cx="0" cy="3" rx="44" ry="10" fill={SHADOW} opacity="0.4" />
      <path d="M-36 0c-4-40-2-86 3-114 3-8 62-8 65 0 5 28 7 74 3 114Z" fill={STONE} />
      <path d="M-36 0c-4-40-2-86 3-114" fill="none" stroke="#8A8578" strokeWidth="1.4" opacity="0.45" />
      <g stroke={GOLD} strokeWidth="1.8" strokeLinecap="round" opacity="0.5">
        <path d="M-20-32h40M-20-50h40M-20-68h26M-20-86h34" />
      </g>
      <circle cx="0" cy="-104" r="3.4" fill={GOLD} opacity="0.8" />
    </g>
  );
}

function Observatory() {
  return (
    <g>
      <ellipse cx="0" cy="3" rx="70" ry="13" fill={SHADOW} opacity="0.4" />
      <path d="M-66 0h132v-46H-66Z" fill="#1E3628" />
      <path d="M-66-46a66 66 0 0 1 132 0Z" fill="#2C4A38" />
      <g fill="none" stroke={GOLD} strokeWidth="1.3" opacity="0.4">
        <path d="M-66-46a66 66 0 0 1 132 0" />
        <path d="M0-112v66" />
      </g>
      <rect x="-22" y="-36" width="44" height="28" rx="4" fill={GOLD} fillOpacity="0.22" stroke={GOLD} strokeWidth="1" />
      <path d="M0-34v24M-22-22h44" stroke={GOLD} strokeWidth="1" opacity="0.5" />
      <circle cx="0" cy="-114" r="3.6" fill={PALE} opacity="0.9" />
    </g>
  );
}

export const LANDMARK_ART = {
  sapling: Sapling,
  fern: Fern,
  plot: Plot,
  oak: Oak,
  keyblossom: KeyBlossom,
  signpost: Signpost,
  pond: Pond,
  trellis: Trellis,
  ledger: Ledger,
  observatory: Observatory,
};