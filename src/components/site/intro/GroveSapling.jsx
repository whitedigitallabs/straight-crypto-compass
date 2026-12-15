import { GLYPH_PATHS } from "@/components/site/intro/glyphPaths";

// One tree of the grove, in the site's own flat storybook language: the stem
// draws up out of the crater, the two leaves unfurl from its base, and the fruit
// blooms last — a soft gold coin carrying the mark that struck this spot, or a
// plain seed on the smallest edge trees. Base sits at the group origin.
//
// `sway` is the breeze the pointer woke: the stem leans from the ground it grows
// in, and the leaves carry a little more of the same motion than the stem does.
export default function GroveSapling({ x, y, s, d, hero, coin, sway }) {
  const glyph = coin ? GLYPH_PATHS[coin] : null;
  const lean = sway ? sway.lean : 0;
  const ease = { "--sway-delay": `${sway ? sway.delay : 0}ms` };

  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse
        className="intro3-crater"
        rx={34 * s}
        ry={9 * s}
        fill="#06110B"
        opacity="0.5"
        style={{ "--d": `${d}ms` }}
      />

      <g className="sapling-sway" style={{ ...ease, "--lean": `${lean}deg` }}>
        <g transform={`scale(${s})`}>
          <path
            className="intro3-stem"
            pathLength="1"
            d="M0 0c-2-30 2-60 0-88"
            fill="none"
            stroke="#1F4D3A"
            strokeWidth="6.5"
            strokeLinecap="round"
            style={{ "--d": `${d}ms` }}
          />

          <g
            className="sapling-leaf"
            style={{ ...ease, "--flutter": `${lean * 1.15}deg`, transformOrigin: "0% 100%" }}
          >
            <path
              className="intro3-leaf"
              d="M0-67c0-34 28-52 68-56 0 37-28 56-68 56Z"
              fill="#3F6B4F"
              style={{ "--d": `${d + 220}ms`, "--rot": "18deg", transformOrigin: "0% 100%" }}
            />
          </g>

          <g
            className="sapling-leaf"
            style={{ ...ease, "--flutter": `${lean * 0.6}deg`, transformOrigin: "100% 100%" }}
          >
            <path
              className="intro3-leaf"
              d="M0-46c0-25-21-40-49-43 0 28 21 43 49 43Z"
              fill="#1F4D3A"
              style={{ "--d": `${d + 300}ms`, "--rot": "-18deg", transformOrigin: "100% 100%" }}
            />
          </g>

          {/* The fruit: a soft gold disc, its coin mark grown into it. */}
          <g transform="translate(0 -96)">
            <g className="intro3-bud" style={{ "--d": `${d + 520}ms` }}>
              <circle
                r="13"
                fill="#C2A15A"
                fillOpacity="0.2"
                stroke="#C2A15A"
                strokeWidth="0.9"
              />
              {glyph ? (
                <g transform="scale(0.44)">
                  {glyph.map((path, index) => (
                    <path
                      key={index}
                      d={path}
                      fill="none"
                      stroke="#F2DCA8"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ))}
                </g>
              ) : (
                <circle r="3.4" fill="#C2A15A" />
              )}
            </g>
          </g>

          {hero && (
            <circle
              className="intro3-glint"
              cx="0"
              cy="-96"
              r="24"
              fill="none"
              stroke="#E9CE93"
              strokeWidth="1.6"
              style={{ "--d": `${d + 560}ms` }}
            />
          )}
        </g>
      </g>
    </g>
  );
}