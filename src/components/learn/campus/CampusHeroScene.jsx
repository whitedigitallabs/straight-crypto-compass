import Starfield from "@/components/site/intro/Starfield";

// The night the campus sits in: the same coin-mark sky as the homepage, held much
// calmer — no meteors, no storm, just stars, a soft moon, the hall at the end of
// the lawn and a breeze in the grass.
const STAGE = {
  wide: { width: 1600, height: 900, sky: "campus" },
  tall: { width: 600, height: 1100, sky: "campusTall" },
};

function Conifer({ x, y, s = 1, o = 0.75 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <path d="M0-118 26 0H-26Z" fill="#08190f" />
      <path d="M0-84 34 0H-34Z" fill="#08190f" />
      <path d="M0-50 40 0H-40Z" fill="#08190f" />
    </g>
  );
}

function Hall({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-150-34h300v34h-300Z" fill="#0a1c13" />
      <path d="M-164-34 0-72l164 38Z" fill="#0c2117" />
      {[-96, -32, 32, 96].map((dx) => (
        <rect key={dx} x={dx - 9} y="-26" width="18" height="16" rx="2" fill="#f2dca8" opacity="0.45" />
      ))}
    </g>
  );
}

function Blades({ y, xs }) {
  return xs.map((x, index) => (
    <path
      key={`${x}-${index}`}
      className="campus-blade"
      d={`M${x} ${y}c-7-26-5-46 2-64`}
      fill="none"
      stroke="#123024"
      strokeWidth="4"
      strokeLinecap="round"
      style={{ "--bdelay": `${(index % 6) * 0.8}s` }}
    />
  ));
}

function Scene({ variant }) {
  const stage = STAGE[variant];
  const tall = variant === "tall";

  return (
    <svg
      viewBox={`0 0 ${stage.width} ${stage.height}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id={`uni-sky-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#061a11" />
          <stop offset="62%" stopColor="#0a2016" />
          <stop offset="100%" stopColor="#0e2719" />
        </linearGradient>
        <radialGradient id={`uni-moon-${variant}`}>
          <stop offset="0%" stopColor="#f2dca8" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#f2dca8" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={stage.width} height={stage.height} fill={`url(#uni-sky-${variant})`} />
      <circle cx={tall ? 430 : 1260} cy={tall ? 200 : 150} r={tall ? 300 : 420} fill={`url(#uni-moon-${variant})`} />
      <circle cx={tall ? 430 : 1260} cy={tall ? 200 : 150} r={tall ? 26 : 30} fill="#f7e6bf" opacity="0.5" />

      <Starfield variant={stage.sky} width={stage.width} />

      {tall ? (
        <g>
          <path d="M0 820c120-50 220-50 340-10s200 24 260 6V1100H0Z" fill="#0a1e14" />
          <Hall x={300} y={834} s={0.6} />
          <Conifer x={62} y={832} s={0.9} />
          <Conifer x={548} y={838} s={0.78} />
          <path d="M0 884c120-30 220-30 340-4s180 18 260-6V1100H0Z" fill="#07170f" />
          <Blades y={1064} xs={[38, 92, 148, 462, 518, 566]} />
        </g>
      ) : (
        <g>
          <path d="M0 662c200-70 420-70 640-14s420 40 640-6 320-16 320 6V900H0Z" fill="#0a1e14" />
          <Hall x={1120} y={666} s={1} />
          <Conifer x={186} y={668} s={1.1} />
          <Conifer x={296} y={674} s={0.8} />
          <Conifer x={1440} y={664} s={0.9} />
          <Conifer x={1548} y={672} s={1.2} />
          <path d="M0 724c240-42 460-42 700-8s400 32 900-8V900H0Z" fill="#07170f" />
          <Blades y={886} xs={[70, 132, 208, 1290, 1368, 1452, 1530]} />
        </g>
      )}
    </svg>
  );
}

export default function CampusHeroScene() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 hidden sm:block">
        <Scene variant="wide" />
      </div>
      <div className="absolute inset-0 sm:hidden">
        <Scene variant="tall" />
      </div>
    </div>
  );
}