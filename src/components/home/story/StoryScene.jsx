// One sapling scene that evolves with scroll progress (0 → 1):
// seed in soil → sprout → young sapling → a gold path opening ahead.
const clamp = (v) => Math.min(1, Math.max(0, v));
const span = (t, a, b) => clamp((t - a) / (b - a));

export default function StoryScene({ progress = 0, uid = "ss" }) {
  const t = clamp(progress);

  const seedFade = 1 - span(t, 0.14, 0.3);
  const grow = span(t, 0.06, 0.66);
  const stemH = 20 + grow * 150;
  const topY = 500 - stemH;
  const pathDraw = span(t, 0.42, 0.78);
  const pathOpen = span(t, 0.62, 1);

  return (
    <svg
      viewBox="0 0 720 640"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F7F1E6" />
          <stop offset="100%" stopColor="#EDE2D0" />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E9CE93" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#E9CE93" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-soil`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B4033" />
          <stop offset="100%" stopColor="#0E2119" />
        </linearGradient>
        <linearGradient id={`${uid}-path`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#DCC79C" />
          <stop offset="60%" stopColor="#CDAB64" />
          <stop offset="100%" stopColor="#C2A15A" />
        </linearGradient>
      </defs>

      <rect width="720" height="640" fill={`url(#${uid}-sky)`} />
      <circle cx="360" cy="360" r={200 + t * 70} fill={`url(#${uid}-glow)`} opacity={0.35 + t * 0.45} />
      <circle cx="520" cy="150" r="34" fill="#E6CD97" opacity={0.22 + t * 0.2} />

      <path d="M0 372C150 330 300 350 430 372 560 390 660 364 720 350V640H0Z" fill="#DDE3D6" />
      <path d="M0 418C160 388 320 404 450 418 570 430 650 420 720 404V640H0Z" fill="#CBD7C3" />

      <path
        d="M0 470C120 452 240 478 360 472 480 466 600 488 720 472V640H0Z"
        fill={`url(#${uid}-soil)`}
      />

      <g stroke="#E8D8C4" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.16">
        <path d="M60 512c70-10 130-6 190 0" />
        <path d="M420 528c80-8 150-2 220 8" />
        <path d="M120 590c90-8 180-4 250 6" />
      </g>

      <g>
        <path
          d="M-40 620C130 586 250 556 360 512"
          fill="none"
          stroke="#D6C39A"
          strokeWidth={34 + pathOpen * 26}
          strokeLinecap="round"
          strokeDasharray="420"
          strokeDashoffset={420 - pathDraw * 420}
          opacity="0.6"
        />
        <path
          d="M-40 620C130 586 250 556 360 512"
          fill="none"
          stroke={`url(#${uid}-path)`}
          strokeWidth={20 + pathOpen * 22}
          strokeLinecap="round"
          strokeDasharray="420"
          strokeDashoffset={420 - pathDraw * 420}
        />
        <path
          d="M360 512C470 476 600 452 760 428"
          fill="none"
          stroke={`url(#${uid}-path)`}
          strokeWidth={12 + pathOpen * 20}
          strokeLinecap="round"
          strokeDasharray="440"
          strokeDashoffset={440 - span(t, 0.6, 0.95) * 440}
          opacity="0.85"
        />
      </g>

      <ellipse cx="360" cy="506" rx={38 + grow * 48} ry={8 + grow * 8} fill="#0B1F18" opacity="0.4" />

      <g opacity={seedFade}>
        <ellipse cx="360" cy="500" rx="10" ry="13" transform="rotate(14 360 500)" fill="#1F4D3A" />
        <ellipse
          cx="360"
          cy="500"
          rx="10"
          ry="13"
          transform="rotate(14 360 500)"
          fill="none"
          stroke="#C2A15A"
          strokeWidth="1.6"
        />
        <circle cx="360" cy="472" r={3 + (1 - seedFade) * 5} fill="#C2A15A" opacity={0.55 * seedFade} />
      </g>

      <path
        d={`M 360 500 C 355 ${500 - stemH * 0.45}, 365 ${500 - stemH * 0.72} 360 ${topY}`}
        fill="none"
        stroke="#3F6B4F"
        strokeWidth={2.8 + grow * 4}
        strokeLinecap="round"
      />

      <g transform={`translate(360 ${topY})`} opacity={span(t, 0.22, 0.4)}>
        <g transform={`scale(${span(t, 0.22, 0.5)})`}>
          <ellipse cx="-22" cy="-4" rx="25" ry="11" transform="rotate(-24 -22 -4)" fill="#3F6B4F" />
          <ellipse cx="22" cy="-10" rx="24" ry="10" transform="rotate(20 22 -10)" fill="#1F4D3A" />
        </g>
      </g>

      <g transform={`translate(360 ${topY})`} opacity={span(t, 0.42, 0.62)}>
        <g transform={`scale(${span(t, 0.42, 0.7)})`}>
          <ellipse cx="-26" cy="-30" rx="22" ry="10" transform="rotate(-30 -26 -30)" fill="#6E9C78" />
          <ellipse cx="26" cy="-38" rx="21" ry="9" transform="rotate(26 26 -38)" fill="#3F6B4F" />
        </g>
      </g>

      <circle cx="360" cy={topY - 6} r={3 + span(t, 0.55, 0.8) * 2.5} fill="#C2A15A" opacity={0.4 + span(t, 0.5, 0.9) * 0.5} />

      <g opacity={span(t, 0.74, 1)} stroke="#C2A15A" strokeWidth="2" strokeLinecap="round">
        <path d="M470 470h34" opacity="0.5" />
        <path d="M540 448h26" opacity="0.4" />
        <path d="M610 430h20" opacity="0.3" />
      </g>
    </svg>
  );
}