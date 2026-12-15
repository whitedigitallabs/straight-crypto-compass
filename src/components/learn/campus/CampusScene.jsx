import { CAMPUS, CAMPUS_STAGE, isCampusRecommended } from "@/components/learn/campus/campusMap";
import { LANDMARK_ART } from "@/components/learn/campus/LandmarkArt";
import { hash } from "@/components/site/intro/skyHash";

const { width, height } = CAMPUS_STAGE;

// A handful of dim specks over the garden, and the fireflies that drift through
// it. Both come from the same integer hash, so the server and the browser paint
// exactly the same scene.
const SPECKS = Array.from({ length: 16 }, (_, i) => ({
  x: Math.round(60 + hash(i * 5 + 1) * (width - 120)),
  y: Math.round(40 + hash(i * 5 + 2) * 300),
  r: Math.round((1.6 + hash(i * 5 + 3) * 1.8) * 10) / 10,
  dur: 24 + Math.round(hash(i * 5 + 4) * 14),
  delay: Math.round(hash(i * 5 + 5) * 22),
}));

const FIREFLIES = Array.from({ length: 14 }, (_, i) => ({
  x: Math.round(70 + hash(i * 7 + 11) * (width - 140)),
  y: Math.round(520 + hash(i * 7 + 12) * 320),
  r: Math.round((1.8 + hash(i * 7 + 13) * 1.6) * 10) / 10,
  dur: Math.round((13 + hash(i * 7 + 14) * 9) * 10) / 10,
  delay: Math.round(hash(i * 7 + 15) * 14 * 10) / 10,
  dx: Math.round((hash(i * 7 + 16) - 0.5) * 44),
  dy: -18 - Math.round(hash(i * 7 + 17) * 30),
}));

// One landmark: its art, a generous target around it, and its name on the ground.
// Hovering leans the stem and flutters the leaves (all in the stylesheet, so a
// hover never re-renders); clicking or pressing Enter opens it in the card below.
function Landmark({ place, active, recommended, onSelect }) {
  const Art = LANDMARK_ART[place.kind];

  const choose = () => onSelect(place.id);
  const onKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      choose();
    }
  };

  return (
    <g
      className="campus-node"
      data-active={active ? "true" : undefined}
      data-recommended={recommended ? "true" : undefined}
      role="button"
      tabIndex={0}
      aria-pressed={active}
      aria-label={`${place.title}. ${place.promise}${recommended ? " Recommended for you now." : ""}`}
      transform={`translate(${place.x} ${place.y}) scale(${place.s})`}
      onClick={choose}
      onKeyDown={onKeyDown}
    >
      {/* A quiet target around the base, so the gaps between leaves still answer
          the pointer. The drawn art is hoverable by itself, and the name beneath
          is clickable through its own letters. */}
      <rect className="campus-hit" x="-72" y="-150" width="144" height="158" fill="transparent" />

      {place.sway === false ? (
        <Art />
      ) : (
        <g className="campus-sway">
          <Art />
        </g>
      )}

      {recommended && (
        <circle className="campus-glow" cx="0" cy="-58" r="54" fill="#C2A15A" fillOpacity="0.12" />
      )}
      {(place.primary || recommended) && (
        <rect x="-90" y="14" width="180" height="40" rx="20" fill="#C2A15A" fillOpacity="0.16" stroke="#C2A15A" strokeWidth="1.1" />
      )}
      <text className="campus-label" textAnchor="middle" y={place.labelY ?? 42}>
        {place.label}
      </text>
    </g>
  );
}

// The campus garden, in the same flat night language as the opening world: the
// night sky above, a soft moon, the lawn and the winding walk, then ten places to
// visit. Far landmarks are drawn first so the near ones sit in front of them.
export default function CampusScene({ activeId, onSelect, doneCount = 0 }) {
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid meet"
      role="group"
      aria-label="The campus garden: ten places to explore"
      className="block w-full"
    >
      <defs>
        <linearGradient id="campus-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#061a11" />
          <stop offset="70%" stopColor="#0a2016" />
          <stop offset="100%" stopColor="#0d2719" />
        </linearGradient>
        <linearGradient id="campus-lawn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a1e14" />
          <stop offset="100%" stopColor="#06170f" />
        </linearGradient>
        <radialGradient id="campus-moon">
          <stop offset="0%" stopColor="#f2dca8" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#f2dca8" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={width} height="470" fill="url(#campus-sky)" />
      <circle cx="1180" cy="150" r="330" fill="url(#campus-moon)" />
      <circle cx="1180" cy="150" r="30" fill="#f7e6bf" opacity="0.45" />

      <g aria-hidden="true">
        {SPECKS.map((speck, index) => (
          <circle
            key={`speck-${index}`}
            className="starfield-gleam"
            cx={speck.x}
            cy={speck.y}
            r={speck.r}
            fill="#f3ede2"
            style={{ "--tw-dur": `${speck.dur}s`, "--tw-delay": `${speck.delay}s`, "--tw-dim": 0.3 }}
          />
        ))}
      </g>

      <rect y="470" width={width} height={height - 470} fill="url(#campus-lawn)" />
      <path d="M0 492c220-40 400-40 620 0s360 36 560 0 300-24 420 4V520H0Z" fill="#0b2015" />
      <path d="M742 500c-6 96-92 176-268 400h516c-152-224-238-304-244-400Z" fill="#c2a15a" fillOpacity="0.05" />

      <g aria-hidden="true" opacity="0.5">
        {[120, 205, 1420, 1500, 1560].map((x, index) => (
          <path
            key={x}
            d={`M${x} 486 l${14 + index * 2} 44h-${28 + index * 4}Z`}
            fill="#08190f"
          />
        ))}
      </g>

      {CAMPUS.map((place) => (
        <Landmark
          key={place.id}
          place={place}
          active={activeId === place.id}
          recommended={isCampusRecommended(place, doneCount)}
          onSelect={onSelect}
        />
      ))}

      <g aria-hidden="true">
        {FIREFLIES.map((fly, index) => (
          <circle
            key={`fly-${index}`}
            className="campus-firefly"
            cx={fly.x}
            cy={fly.y}
            r={fly.r}
            fill="#f2dca8"
            style={{ "--fd": `${fly.dur}s`, "--fdelay": `${fly.delay}s`, "--fx": `${fly.dx}px`, "--fy": `${fly.dy}px` }}
          />
        ))}
      </g>
    </svg>
  );
}