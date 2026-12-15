import { GLYPH_PATHS } from "@/components/site/intro/glyphPaths";

// One falling mark: a long bright ember trail the height of the screen, a head
// glow, and the network glyph as the head. The outer group is placed and tilted
// once; only the inner group animates, so the fall stays on one axis.
export default function Meteor({ k, x, y, a, s, d, trail, variant }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <g className="intro3-meteor" style={{ "--d": `${d}ms` }}>
        <path
          d={`M0 0L0 ${-trail}`}
          fill="none"
          stroke={`url(#trail-${variant})`}
          strokeWidth={s * 7}
          strokeLinecap="round"
          opacity="0.4"
        />
        <path
          d={`M0 0L0 ${-trail * 0.92}`}
          fill="none"
          stroke={`url(#trail-${variant})`}
          strokeWidth={s * 2.4}
          strokeLinecap="round"
        />
        <circle r={s * 26} fill={`url(#head-${variant})`} />
        <g transform={`rotate(${-a}) scale(${s})`}>
          {GLYPH_PATHS[k].map((path, index) => (
            <path
              key={index}
              d={path}
              fill="none"
              stroke="#F7E4B4"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
        </g>
      </g>
    </g>
  );
}