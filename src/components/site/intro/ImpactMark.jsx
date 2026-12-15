const SPARKS = 7;

// What a strike leaves: a gold-white flash, two shockwaves, flying sparks, a
// crater and cracks that cool back into the soil.
export default function ImpactMark({ x, y, rx, delay, variant }) {
  const ry = rx * 0.24;
  const timing = { "--d": `${delay}ms` };

  const sparks = Array.from({ length: SPARKS }, (_, i) => {
    const angle = (Math.PI * 2 * i) / SPARKS + 0.4;
    const dist = rx * (0.6 + ((i * 37) % 10) / 12);
    return {
      sx: Math.cos(angle) * dist,
      sy: Math.sin(angle) * dist * 0.5 - rx * 0.14,
      r: rx * (0.05 + ((i * 13) % 5) / 100),
    };
  });

  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="intro3-crater" style={timing}>
        <ellipse rx={rx} ry={ry} fill="#06110B" />
        <ellipse rx={rx} ry={ry} fill="none" stroke="#2A5B44" strokeOpacity="0.5" strokeWidth="2.4" />
      </g>

      <ellipse className="intro3-flash" rx={rx * 1.5} ry={ry * 1.5} fill={`url(#flash-${variant})`} style={timing} />

      <ellipse
        className="intro3-ring"
        rx={rx}
        ry={ry}
        fill="none"
        stroke="#F2DCA8"
        strokeWidth="3"
        strokeOpacity="0.9"
        style={timing}
      />
      <ellipse
        className="intro3-ring intro3-ring-late"
        rx={rx}
        ry={ry}
        fill="none"
        stroke="#C2A15A"
        strokeWidth="1.8"
        strokeOpacity="0.65"
        style={timing}
      />

      <g fill="#FFE9B8" style={timing}>
        {sparks.map((spark, index) => (
          <circle
            key={index}
            className="intro3-spark"
            r={spark.r}
            style={{ "--sx": `${spark.sx}px`, "--sy": `${spark.sy}px` }}
          />
        ))}
      </g>

      <g
        className="intro3-cracks"
        fill="none"
        stroke="#E9CE93"
        strokeWidth="2.4"
        strokeOpacity="0.85"
        strokeLinecap="round"
        style={timing}
      >
        <path d={`M0 0L${-rx * 0.95} ${rx * 0.4}`} />
        <path d={`M0 0L${rx * 0.8} ${rx * 0.46}`} />
        <path d={`M0 0L${rx * 0.2} ${rx * 0.62}`} />
        <path d={`M0 0L${-rx * 0.4} ${-rx * 0.16}`} />
        <path d={`M0 0L${rx * 0.46} ${-rx * 0.2}`} />
      </g>
    </g>
  );
}