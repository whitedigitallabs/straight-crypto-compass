// The hero visual: one warm storybook scene — a gold path winding up a pale sage
// hill toward a young sapling, with a lone hiker walking it. Parchment sky, pine
// and moss land, gold path. No text sits on it, so nothing needs dimming.
export default function PathIllustration() {
  return (
    <svg
      viewBox="0 0 1200 640"
      role="img"
      aria-label="A gold path winding up a pale green hill toward a young sapling, with a lone hiker in a pine coat walking up it beneath a soft sun"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id="pi-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F8F2E7" />
          <stop offset="100%" stopColor="#EFE3D0" />
        </linearGradient>
        <radialGradient id="pi-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E9CE93" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#E9CE93" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pi-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D8DECE" />
          <stop offset="100%" stopColor="#CBD6C2" />
        </linearGradient>
        <linearGradient id="pi-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#BECEB6" />
          <stop offset="100%" stopColor="#A8BEA2" />
        </linearGradient>
        <linearGradient id="pi-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E8DCC4" />
          <stop offset="100%" stopColor="#DFD0B3" />
        </linearGradient>
        <linearGradient id="pi-path" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#DCC79C" />
          <stop offset="55%" stopColor="#CDAB64" />
          <stop offset="100%" stopColor="#C2A15A" />
        </linearGradient>
      </defs>

      <rect width="1200" height="640" fill="url(#pi-sky)" />
      <circle cx="950" cy="150" r="150" fill="url(#pi-sun)" />
      <circle cx="950" cy="150" r="44" fill="#E6CD97" opacity="0.45" />

      <g
        stroke="#5C584F"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        opacity="0.38"
      >
        <path d="M300 152c8-8 16-8 24 0" />
        <path d="M324 152c8-8 16-8 24 0" />
        <path d="M424 116c6-6 12-6 18 0" />
        <path d="M442 116c6-6 12-6 18 0" />
      </g>

      <path
        d="M0 330C150 286 300 274 430 306c130 32 230 0 350-30 120-30 300-14 420 24v340H0Z"
        fill="url(#pi-far)"
      />
      <g fill="#1F4D3A" opacity="0.22">
        <path d="M236 312l11-28 11 28Z" />
        <path d="M266 306l9-22 9 22Z" />
        <path d="M1058 322l11-28 11 28Z" />
      </g>

      <path
        d="M0 400C180 356 360 372 520 402c140 26 200-72 280-96 80-24 220-6 400 42v292H0Z"
        fill="url(#pi-mid)"
      />

      <path
        d="M0 500C200 466 420 520 640 500c220-20 380 12 560-14v154H0Z"
        fill="url(#pi-ground)"
      />

      <path
        d="M277 640C360 580 470 552 540 486c60-56 120-100 260-176"
        fill="none"
        stroke="#D6C39A"
        strokeWidth="64"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        d="M277 640C360 580 470 552 540 486c60-56 120-100 260-176"
        fill="none"
        stroke="url(#pi-path)"
        strokeWidth="52"
        strokeLinecap="round"
      />

      <circle cx="800" cy="284" r="72" fill="url(#pi-sun)" />
      <g>
        <path d="M800 310V252" stroke="#1F4D3A" strokeWidth="6" strokeLinecap="round" />
        <path d="M800 268c0-22 18-34 44-36 0 24-18 36-44 36Z" fill="#3F6B4F" />
        <path d="M800 284c0-16-13-26-32-28 0 18 13 28 32 28Z" fill="#1F4D3A" opacity="0.85" />
        <circle cx="800" cy="246" r="6" fill="#C2A15A" />
      </g>

      <g transform="translate(606 430)">
        <ellipse cx="0" cy="0" rx="17" ry="4.5" fill="#1F4D3A" opacity="0.16" />
        <path d="M-5-14-6 0M5-14l1 14" stroke="#2A2E28" strokeWidth="5" strokeLinecap="round" />
        <rect x="-11" y="-44" width="22" height="32" rx="10" fill="#1F4D3A" />
        <rect x="-8" y="-40" width="16" height="20" rx="7" fill="#C2A15A" />
        <path
          d="M-11-36c-6 4-8 10-8 16M11-36c6 4 8 10 8 16"
          stroke="#1F4D3A"
          strokeWidth="4.5"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="0" cy="-52" r="7.5" fill="#E7C098" />
        <path d="M-9-55c0-6 4-9 9-9s9 3 9 9Z" fill="#3F6B4F" />
        <ellipse cx="0" cy="-54.5" rx="10.5" ry="3" fill="#3F6B4F" />
      </g>

      <g
        stroke="#3F6B4F"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      >
        <path d="M170 622c-3-20 1-32 9-42" />
        <path d="M178 622c0-18 5-28 13-36" />
        <path d="M162 622c-4-14-2-24 3-32" />
      </g>
      <g
        stroke="#3F6B4F"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      >
        <path d="M1010 600c-3-18 1-28 8-37" />
        <path d="M1017 600c0-16 4-25 11-32" />
        <path d="M1003 600c-4-12-2-21 2-28" />
      </g>
    </svg>
  );
}