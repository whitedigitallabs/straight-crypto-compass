import { GLYPH_PATHS } from "@/components/site/intro/glyphPaths";
import { at, hash } from "@/components/site/intro/skyHash";

// The opening's night sky. Every part of the upper sky gets a star: the field is
// a jittered grid, not a scatter, so no corner or mid-sky gap ever goes bald —
// while the box that holds the wordmark, the meaning line and the buttons stays
// clear. Most marks sit dim; about one a second catches the light on its own long
// cycle. Positions come from an integer hash, so the server and the browser paint
// exactly the same sky.
const COINS = [
  { mark: "btc", tint: "#D9A45B" }, // Bitcoin
  { mark: "eth", tint: "#A9A2D6" }, // Ethereum
  { mark: "usdt", tint: "#7FBFA6" }, // Tether
  { mark: "bnb", tint: "#D8BE7A" }, // BNB
  { mark: "sol", tint: "#9FC9D8" }, // Solana
  { mark: "xrp", tint: "#A9B8C6" }, // XRP
  { mark: "usdc", tint: "#9FC0D8" }, // USD Coin
  { mark: "doge", tint: "#D3BC8B" }, // Dogecoin
  { mark: "ada", tint: "#A6B8D4" }, // Cardano
  { mark: "diamond", tint: "#D6A79A" }, // TRON
  { mark: "dot", tint: "#9DB2DE" }, // Chainlink
  { mark: "diamond", tint: "#D69A9A" }, // Avalanche
  { mark: "dot", tint: "#9FC3DA" }, // Toncoin
  { mark: "diamond", tint: "#C7A3BE" }, // Polkadot
  { mark: "dot", tint: "#B3A3DA" }, // Polygon
  { mark: "diamond", tint: "#BFC3C8" }, // Litecoin
  { mark: "dot", tint: "#DBA98F" }, // Shiba Inu
  { mark: "diamond", tint: "#A8C3CC" }, // Stellar
  { mark: "dot", tint: "#C6BE9C" }, // Bitcoin Cash
  { mark: "diamond", tint: "#D3A6BF" }, // Uniswap
  { mark: "dot", tint: "#A9AFC4" }, // Cosmos
  { mark: "diamond", tint: "#A8BFA6" }, // Ethereum Classic
  { mark: "dot", tint: "#C9A88C" }, // Monero
  { mark: "diamond", tint: "#A9B4C6" }, // OKB
  { mark: "dot", tint: "#C9BFA6" }, // NEAR
  { mark: "diamond", tint: "#C3A8C0" }, // Internet Computer
  { mark: "dot", tint: "#A9BCC9" }, // Aptos
  { mark: "diamond", tint: "#A8B4D6" }, // Arbitrum
  { mark: "dot", tint: "#D6A3A3" }, // Optimism
  { mark: "diamond", tint: "#A9C6C0" }, // Filecoin
  { mark: "dot", tint: "#A8B8D8" }, // Injective
  { mark: "diamond", tint: "#B4B8BE" }, // Hedera
  { mark: "dot", tint: "#A8C0B4" }, // VeChain
  { mark: "diamond", tint: "#B6B4C6" }, // Algorand
  { mark: "dot", tint: "#A6C0C6" }, // Aave
  { mark: "diamond", tint: "#A9A6C9" }, // The Graph
  { mark: "dot", tint: "#C4B7A4" }, // The Sandbox
  { mark: "diamond", tint: "#D0A8BC" }, // Decentraland
  { mark: "dot", tint: "#B8BDC4" }, // EOS
  { mark: "diamond", tint: "#A9B8C9" }, // Tezos
];

// The nine marks that still read at this size. These are the only stars drawn as
// a whole coin; the rest of the field is dots and diamonds.
const ICON_COINS = COINS.slice(0, 9);

// Uneven cycle lengths, so the gleams never line up into a pattern.
const TWINKLE = [23, 26, 29, 31, 34, 37];

// The grid each sky is sampled on, and the box kept clear for the wordmark, the
// meaning line and the buttons. Phones get a finer grid and fewer icons.
const SKY = {
  wide: {
    cols: 16,
    rows: 9,
    bottom: 470,
    clear: [300, 75, 1300, 390],
    icon: 8.6,
    speck: [2.2, 3.6],
    icons: 14,
  },
  tall: {
    cols: 10,
    rows: 12,
    bottom: 720,
    clear: [64, 70, 536, 560],
    icon: 9.4,
    speck: [2.6, 4],
    icons: 10,
  },
  // The campus is the same night, held much calmer: fewer marks, and a wide clear
  // band where the University title and its one line sit.
  campus: {
    cols: 18,
    rows: 8,
    bottom: 640,
    clear: [290, 70, 1310, 540],
    icon: 8,
    speck: [1.8, 3],
    icons: 8,
  },
  campusTall: {
    cols: 9,
    rows: 11,
    bottom: 780,
    clear: [10, 120, 590, 660],
    icon: 8.4,
    speck: [2, 3.2],
    icons: 4,
  },
};

const round = (value, places) => {
  const factor = 10 ** places;
  return Math.round(value * factor) / factor;
};

const skyOf = (variant, width) => {
  const cfg = SKY[variant];
  const [clearLeft, clearTop, clearRight, clearBottom] = cfg.clear;
  const cellW = width / cfg.cols;
  const cellH = cfg.bottom / cfg.rows;
  const points = [];

  // One star per cell, nudged off the cell's centre: even cover, no clumps.
  for (let row = 0; row < cfg.rows; row += 1) {
    for (let col = 0; col < cfg.cols; col += 1) {
      const seed = row * cfg.cols + col;
      const x = (col + 0.5 + (hash(seed * 3 + 1) - 0.5) * 0.84) * cellW;
      const y = (row + 0.5 + (hash(seed * 3 + 2) - 0.5) * 0.84) * cellH;
      if (x > clearLeft && x < clearRight && y > clearTop && y < clearBottom) continue;
      points.push({ x: round(x, 1), y: round(y, 1) });
    }
  }

  // The coin marks are dealt through the field at an even stride, never bunched.
  const step = points.length / cfg.icons;
  const iconAt = new Set(
    Array.from({ length: cfg.icons }, (_, index) => Math.floor((index + 0.5) * step))
  );

  return points.map((point, index) => {
    const featured = iconAt.has(index);
    const coin = featured ? ICON_COINS[index % ICON_COINS.length] : COINS[(index + 9) % COINS.length];
    const dur = TWINKLE[index % TWINKLE.length];

    return {
      x: point.x,
      y: point.y,
      r: featured ? cfg.icon : at(index * 5 + 3, cfg.speck[0], cfg.speck[1]),
      tint: coin.tint,
      // A whole coin only where it is meant to be read; otherwise a soft speck.
      mark: featured ? coin.mark : index % 2 ? "dot" : "diamond",
      dim: featured ? at(index * 11 + 6, 34, 50) / 100 : at(index * 11 + 6, 16, 34) / 100,
      twinkle: !featured && index % 5 === 2,
      dur,
      delay: round(hash(index * 9 + 4) * dur, 1),
    };
  });
};

function StarMark({ star }) {
  const { x, y, r, tint, mark } = star;

  if (mark === "dot") return <circle cx={x} cy={y} r={r * 0.6} fill={tint} />;
  if (mark === "diamond") {
    return <path d={`M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z`} fill={tint} />;
  }

  return (
    <g transform={`translate(${x} ${y}) scale(${Math.round((r / 15) * 1000) / 1000})`}>
      {GLYPH_PATHS[mark].map((d, index) => (
        <path
          key={index}
          d={d}
          fill="none"
          stroke={tint}
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </g>
  );
}

// One star. It carries its own small reach of empty sky so a pointer can meet it:
// the mark warms in its own coin's tint, and a short ring of that same tint opens
// and fades. Both live in the stylesheet, so hovering costs no re-render.
function StarNode({ star }) {
  return (
    <g
      className={star.twinkle ? "star-node starfield-gleam" : "star-node"}
      opacity={star.twinkle ? undefined : star.dim}
      style={
        star.twinkle
          ? { "--tw-dur": `${star.dur}s`, "--tw-delay": `${star.delay}s`, "--tw-dim": star.dim }
          : undefined
      }
    >
      <g className="star-visual">
        <StarMark star={star} />
        {/* A soft cream core is the gleam on a speck. */}
        {star.twinkle && <circle cx={star.x} cy={star.y} r={star.r * 0.42} fill="#FFF3D6" />}
      </g>
      <circle
        className="star-pulse"
        cx={star.x}
        cy={star.y}
        r={Math.max(star.r * 1.7, 11)}
        fill="none"
        stroke={star.tint}
        strokeWidth="1.1"
      />
      <circle
        className="star-hit"
        cx={star.x}
        cy={star.y}
        r={Math.max(star.r * 1.5, 10)}
        fill="none"
      />
    </g>
  );
}

export default function Starfield({ variant, width }) {
  const stars = skyOf(variant, width);

  return (
    <g>
      {stars.map((star, index) => (
        <StarNode key={`star-${index}`} star={star} />
      ))}
    </g>
  );
}