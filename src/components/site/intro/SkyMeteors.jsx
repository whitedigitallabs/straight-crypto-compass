import { GLYPH_PATHS } from "@/components/site/intro/glyphPaths";
import { at, hash } from "@/components/site/intro/skyHash";

// Now and then a coin slips loose from the night sky and crosses the scene: a
// small mark trailing a short line of its own muted tint, on a straight
// ballistic path from wherever it entered. Ambience only — one at a time, and
// almost never two.
const TRAILS = [
  { key: "btc", tint: "#D9A45B" },
  { key: "eth", tint: "#A9A2D6" },
  { key: "sol", tint: "#9FC9D8" },
  { key: "xrp", tint: "#A9B8C6" },
  { key: "usdc", tint: "#9FC0D8" },
  { key: "ada", tint: "#A6B8D4" },
  { key: "doge", tint: "#D3BC8B" },
  { key: "usdt", tint: "#7FBFA6" },
];

// One meteor every couple of seconds: each slot owns a place in the cycle,
// spaced so the sky never fills and the rhythm is never quite even. `band` is
// the depth of sky a meteor may enter from; `drop` is how far it falls;
// `angle` is measured from vertical, in degrees.
const SKY = {
  wide: {
    dur: 30,
    delays: [0, 2.6, 5.4, 7.4, 10, 12.9, 15.5, 17.9, 20.6, 23.4, 26.6],
    band: 410,
    drop: [190, 320],
    angle: [22, 68],
    scale: [0.3, 0.42],
  },
  tall: {
    dur: 24,
    delays: [0, 2.5, 5.2, 7.8, 10.4, 13, 15.6, 18.2, 21],
    band: 570,
    drop: [240, 400],
    angle: [20, 52],
    scale: [0.34, 0.46],
  },
};

const round = (value, places) => {
  const factor = 10 ** places;
  return Math.round(value * factor) / factor;
};

// Where each meteor enters: over the top edge, from the upper left, from the
// upper right, and now and then from beyond the frame entirely.
const entryOf = (cfg, width, index) => {
  const type = index % 4;

  if (type === 0) {
    return { x: at(index * 13 + 2, width * 0.06, width * 0.94), y: at(index * 7 + 3, -34, 26) };
  }
  if (type === 1) {
    return { x: at(index * 13 + 2, -34, width * 0.2), y: at(index * 7 + 3, 16, cfg.band * 0.34) };
  }
  if (type === 2) {
    return { x: at(index * 13 + 2, width * 0.8, width + 34), y: at(index * 7 + 3, 16, cfg.band * 0.34) };
  }

  const fromLeft = index % 8 === 3;
  return {
    x: fromLeft
      ? at(index * 13 + 2, -96, -40)
      : at(index * 13 + 2, width + 40, width + 96),
    y: at(index * 7 + 3, cfg.band * 0.06, cfg.band * 0.4),
  };
};

const meteorOf = (variant, width, index) => {
  const cfg = SKY[variant];
  const coin = TRAILS[index % TRAILS.length];
  const entry = entryOf(cfg, width, index);

  // It always travels inward, across the scene, on one steady diagonal.
  const inward = entry.x < width / 2 ? 1 : -1;
  const angle = at(index * 17 + 5, cfg.angle[0], cfg.angle[1]);
  const my = at(index * 11 + 7, cfg.drop[0], cfg.drop[1]);
  const mx = round(inward * my * Math.tan((angle * Math.PI) / 180), 1);
  const travel = Math.hypot(mx, my);

  return {
    key: coin.key,
    tint: coin.tint,
    x: round(entry.x, 1),
    y: round(entry.y, 1),
    mx,
    my,
    // A faster streak carries a longer tail, the way a real one does.
    trail: round(Math.min(90, Math.max(60, travel * 0.22)), 1),
    // The tail points straight back down the path: opposite the velocity (mx, my),
    // which in this y-down space is atan2(-mx, my) — the sign matters, or the
    // streak mirrors to the wrong side of the head.
    angle: round((Math.atan2(-mx, my) * 180) / Math.PI, 1),
    scale: round(cfg.scale[0] + hash(index * 19 + 9) * (cfg.scale[1] - cfg.scale[0]), 2),
    dur: cfg.dur,
    delay: cfg.delays[index],
  };
};

export default function SkyMeteors({ variant, width }) {
  const cfg = SKY[variant];
  const meteors = cfg.delays.map((_, index) => meteorOf(variant, width, index));

  return (
    <g>
      <defs>
        {meteors.map((meteor, index) => (
          <linearGradient
            key={`trail-${index}`}
            id={`sky-trail-${variant}-${index}`}
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1={-meteor.trail}
            x2="0"
            y2="0"
          >
            <stop offset="0%" stopColor={meteor.tint} stopOpacity="0" />
            <stop offset="55%" stopColor={meteor.tint} stopOpacity="0.26" />
            <stop offset="100%" stopColor={meteor.tint} stopOpacity="0.72" />
          </linearGradient>
        ))}
      </defs>

      {meteors.map((meteor, index) => (
        <g
          key={`sky-meteor-${index}`}
          className="sky-meteor"
          style={{
            "--mdur": `${meteor.dur}s`,
            "--mdelay": `${meteor.delay}s`,
            "--mx": `${meteor.mx}px`,
            "--my": `${meteor.my}px`,
          }}
        >
          <g transform={`translate(${meteor.x} ${meteor.y})`}>
            {/* Only the streak tilts: it runs from the head back along the path. */}
            <g transform={`rotate(${meteor.angle})`}>
              <line
                x1="0"
                y1={-meteor.trail}
                x2="0"
                y2="0"
                stroke={`url(#sky-trail-${variant}-${index})`}
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </g>
            {/* The coin mark and its glow stay upright at the head. */}
            <g transform={`scale(${meteor.scale})`}>
              {GLYPH_PATHS[meteor.key].map((d, path) => (
                <path
                  key={path}
                  d={d}
                  fill="none"
                  stroke={meteor.tint}
                  strokeWidth="3.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
            </g>
            <circle r="2.1" fill={meteor.tint} opacity="0.85" />
          </g>
        </g>
      ))}
    </g>
  );
}