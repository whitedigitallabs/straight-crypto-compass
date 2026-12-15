import { cn } from "@/lib/utils";

const PINE = "hsl(var(--pine))";
const MOSS = "hsl(var(--moss))";
const MOSS_SOFT = "hsl(var(--moss) / 0.55)";
const BARK = "hsl(var(--bark))";
const SOIL = "hsl(var(--surface))";
const GOLD = "hsl(var(--gold))";

const GLINT = [
  { cy: 104, r: 18 },
  { cy: 88, r: 24 },
  { cy: 78, r: 30 },
  { cy: 62, r: 34 },
];

function Leaf({ x, y, rx = 10, ry = 4.6, rot = 0, fill = MOSS }) {
  return <ellipse cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(${rot} ${x} ${y})`} fill={fill} />;
}

function Soil() {
  return (
    <>
      <ellipse cx="60" cy="119" rx="33" ry="7.5" fill={SOIL} />
      <path d="M27 119 Q60 110 93 119" stroke={BARK} strokeOpacity="0.22" strokeWidth="1.4" fill="none" />
    </>
  );
}

function Seed() {
  return (
    <>
      <g transform="rotate(-14 60 104)">
        <ellipse cx="60" cy="104" rx="8.5" ry="11" fill={BARK} />
        <ellipse cx="57" cy="100" rx="2.6" ry="4.2" fill="hsl(var(--bg) / 0.45)" />
      </g>
      <path d="M44 119 Q60 108 76 119 Z" fill={SOIL} />
    </>
  );
}

function Path() {
  return (
    <>
      <path d="M12 127 C40 120 80 120 108 127" stroke={BARK} strokeOpacity="0.3" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M26 133 C50 128 70 128 94 133" stroke={BARK} strokeOpacity="0.18" strokeWidth="2" strokeLinecap="round" fill="none" />
    </>
  );
}

function Sprout({ stage }) {
  if (stage === 1) {
    return (
      <>
        <path d="M60 113 C60 106 59.5 98 60 86" stroke={PINE} strokeWidth="3" strokeLinecap="round" fill="none" />
        <Leaf x={51} y={90} rot={-24} fill={MOSS} />
        <Leaf x={69} y={85} rot={22} fill={PINE} />
        <Leaf x={60} y={80} rx={6} ry={3.6} rot={-4} fill={MOSS_SOFT} />
      </>
    );
  }

  if (stage === 2) {
    return (
      <>
        <path d="M60 113 C60.5 100 59.5 84 60 64" stroke={PINE} strokeWidth="4.2" strokeLinecap="round" fill="none" />
        <Leaf x={50} y={94} rx={11} ry={5} rot={-26} fill={MOSS} />
        <Leaf x={70} y={89} rx={11} ry={5} rot={24} fill={PINE} />
        <Leaf x={49} y={81} rx={12} ry={5.2} rot={-20} fill={PINE} />
        <Leaf x={71} y={76} rx={12} ry={5.2} rot={20} fill={MOSS} />
        <Leaf x={55} y={72} rx={8} ry={3.8} rot={-46} fill={MOSS_SOFT} />
        <Leaf x={60} y={64} rx={9} ry={4.6} rot={-6} fill={MOSS} />
      </>
    );
  }

  return (
    <>
      <path d="M60 113 C61 96 59 76 60 52" stroke={PINE} strokeWidth="6.5" strokeLinecap="round" fill="none" />
      <circle cx="45" cy="58" r="11" fill={PINE} />
      <circle cx="75" cy="56" r="11" fill={PINE} />
      <circle cx="60" cy="60" r="12" fill={MOSS} />
      <circle cx="60" cy="50" r="15" fill={MOSS} />
      <circle cx="55" cy="44" r="8" fill={MOSS_SOFT} />
      <Leaf x={38} y={70} rx={9} ry={4} rot={-32} fill={MOSS} />
      <Leaf x={82} y={68} rx={9} ry={4} rot={28} fill={PINE} />
    </>
  );
}

export default function SaplingGrowth({ stage = 0, glint = false, className }) {
  const current = Math.min(Math.max(stage, 0), 3);
  const spark = GLINT[current];

  return (
    <svg
      viewBox="0 0 120 140"
      className={cn("h-full w-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      {current === 3 ? <Path /> : null}
      <Soil />
      {current === 0 ? <Seed /> : <Sprout stage={current} />}
      {glint ? (
        <circle
          className="growth-glint"
          cx="60"
          cy={spark.cy}
          r={spark.r}
          fill="none"
          stroke={GOLD}
          strokeWidth="1.6"
        />
      ) : null}
    </svg>
  );
}