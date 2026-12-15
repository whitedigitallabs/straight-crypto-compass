import { IMPACT_DELAY, INTRO_STAGE, coinsFor, groveOf } from "@/components/site/intro/introStage";
import Meteor from "@/components/site/intro/Meteor";
import ImpactMark from "@/components/site/intro/ImpactMark";
import GroveField from "@/components/site/intro/GroveField";
import Starfield from "@/components/site/intro/Starfield";
import SkyMeteors from "@/components/site/intro/SkyMeteors";

// The whole opening in one full-bleed scene: night sky, a shower of crypto marks
// striking the earth, the world jolting with each hit, then a grove growing out
// of the craters. Scales to fill any viewport.
export default function CinematicScene({ variant = "wide" }) {
  const stage = INTRO_STAGE[variant];
  const grove = groveOf(stage);
  const marks = coinsFor(stage);

  return (
    <svg
      viewBox={`0 0 ${stage.width} ${stage.height}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id={`sky-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#050E0A" />
          <stop offset="46%" stopColor="#10261C" />
          <stop offset="100%" stopColor="#0D2118" />
        </linearGradient>
        <linearGradient id={`soil-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#122C1F" />
          <stop offset="55%" stopColor="#0B1D14" />
          <stop offset="100%" stopColor="#050D09" />
        </linearGradient>
        <linearGradient id={`fertile-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1F4D3A" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#1F4D3A" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`dawn-${variant}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E9CE93" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#E9CE93" stopOpacity="0" />
        </radialGradient>
        <linearGradient
          id={`trail-${variant}`}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1={-stage.trail}
          x2="0"
          y2="0"
        >
          <stop offset="0%" stopColor="#C2A15A" stopOpacity="0" />
          <stop offset="45%" stopColor="#C2A15A" stopOpacity="0.22" />
          <stop offset="82%" stopColor="#F2DCA8" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#FFF6E2" stopOpacity="1" />
        </linearGradient>
        <radialGradient id={`head-${variant}`}>
          <stop offset="0%" stopColor="#FFF6E2" stopOpacity="0.95" />
          <stop offset="38%" stopColor="#E9CE93" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#C2A15A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`flash-${variant}`}>
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="32%" stopColor="#FFF1CC" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#E9CE93" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g className="intro3-camera">
        <rect width={stage.width} height={stage.height} fill={`url(#sky-${variant})`} />
        <g className="intro3-quake">
          <Starfield variant={variant} width={stage.width} />
          <SkyMeteors variant={variant} width={stage.width} />

          <ellipse
            cx={stage.width / 2}
            cy={stage.horizon - 90}
            rx={stage.width * 0.44}
            ry={stage.height * 0.2}
            fill={`url(#dawn-${variant})`}
          />

          <path
            d={`M0 ${stage.horizon}Q ${stage.width * 0.5} ${stage.horizon - 26} ${stage.width} ${stage.horizon}L ${stage.width} ${stage.height}L 0 ${stage.height}Z`}
            fill={`url(#soil-${variant})`}
          />
          <rect
            className="intro3-soil"
            x="0"
            y={stage.horizon}
            width={stage.width}
            height={stage.height - stage.horizon}
            fill={`url(#fertile-${variant})`}
          />

          {stage.impacts.map((impact, index) => (
            <Meteor
              key={`meteor-${index}`}
              {...impact}
              k={marks[index].k}
              trail={stage.trail}
              variant={variant}
            />
          ))}
          {stage.impacts.map((impact, index) => (
            <ImpactMark
              key={`impact-${index}`}
              x={impact.x}
              y={impact.y}
              rx={impact.s * 20}
              delay={impact.d + IMPACT_DELAY}
              variant={variant}
            />
          ))}
          <GroveField
            trees={grove}
            width={stage.width}
            height={stage.height}
            interactive={variant === "wide"}
          />
        </g>
      </g>
    </svg>
  );
}