import { INTRO_STAGE } from "@/components/site/intro/introStage";
import Starfield from "@/components/site/intro/Starfield";
import SkyMeteors from "@/components/site/intro/SkyMeteors";

// The same night the homepage opens on, held at a distance: the coin-mark stars
// and the odd meteor that slips loose, dimmed so they read as sky behind a page
// rather than the scene you are standing in.
function Sky({ variant }) {
  const stage = INTRO_STAGE[variant];

  return (
    <svg
      viewBox={`0 0 ${stage.width} ${stage.height}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className="h-full w-full"
    >
      <Starfield variant={variant} width={stage.width} />
      <SkyMeteors variant={variant} width={stage.width} />
    </svg>
  );
}

export default function GatewaySky() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden opacity-65">
      <div className="absolute inset-0 hidden sm:block">
        <Sky variant="wide" />
      </div>
      <div className="absolute inset-0 sm:hidden">
        <Sky variant="tall" />
      </div>
    </div>
  );
}