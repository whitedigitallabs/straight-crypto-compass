import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { GLYPH_PATHS } from "@/components/site/intro/glyphPaths";
import { at } from "@/components/site/intro/skyHash";
import { Button } from "@/components/ui/button";

// The band a page names itself in before its reading in parchment: a restrained
// piece of the same night the homepage opens on. A handful of dim marks, a soft
// pool of lamplight, the page's one action — never the opening sequence.
const TINTS = ["#D9A45B", "#A9A2D6", "#7FBFA6", "#9FC9D8", "#D8BE7A", "#A9B8C6"];
const CYCLES = [23, 26, 29, 31, 34, 37];

const SPECKS = Array.from({ length: 26 }, (_, i) => ({
  left: `${at(i * 5 + 2, 2, 96)}%`,
  top: `${at(i * 7 + 3, 5, 86)}%`,
  size: at(i * 3 + 1, 1.6, 3),
  tint: TINTS[i % TINTS.length],
  dim: at(i * 11 + 4, 16, 38) / 100,
  dur: CYCLES[i % CYCLES.length],
  delay: at(i * 9 + 5, 0, 30),
  twinkle: i % 4 === 1,
}));

// Three coin marks only, kept to the right where the words are shortest.
const MARKS = [
  { mark: "btc", tint: "#D9A45B", left: "86%", top: "26%", size: 16 },
  { mark: "eth", tint: "#A9A2D6", left: "75%", top: "66%", size: 13 },
  { mark: "sol", tint: "#9FC9D8", left: "92%", top: "82%", size: 11 },
];

function BandSky() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {SPECKS.map((speck, index) => (
        <span
          key={`speck-${index}`}
          className={speck.twinkle ? "starfield-gleam absolute rounded-full" : "absolute rounded-full"}
          style={{
            left: speck.left,
            top: speck.top,
            width: speck.size,
            height: speck.size,
            background: speck.tint,
            opacity: speck.twinkle ? undefined : speck.dim,
            ...(speck.twinkle
              ? { "--tw-dur": `${speck.dur}s`, "--tw-delay": `${speck.delay}s`, "--tw-dim": speck.dim }
              : null),
          }}
        />
      ))}
      {MARKS.map(({ mark, tint, left, top, size }) => (
        <svg
          key={mark}
          viewBox="-20 -20 40 40"
          width={size}
          height={size}
          className="absolute opacity-40"
          style={{ left, top }}
          aria-hidden="true"
          focusable="false"
        >
          {GLYPH_PATHS[mark].map((d, index) => (
            <path
              key={index}
              d={d}
              fill="none"
              stroke={tint}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
        </svg>
      ))}
    </div>
  );
}

export default function NightBand({ eyebrow, title, intro, action }) {
  return (
    <section className="relative isolate overflow-hidden bg-night">
      <BandSky />
      {/* A soft pool of lamplight behind the words, and shade at the edges. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_35%,rgba(194,161,90,0.15),transparent_58%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,transparent_12%,rgba(4,12,8,0.5)_100%)]"
      />

      <div className="relative mx-auto w-full max-w-5xl px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20">
        {eyebrow ? (
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">{eyebrow}</p>
        ) : null}
        <h1 className="mt-3 max-w-3xl font-heading text-[2.15rem] font-medium leading-[1.12] tracking-tight text-parchment sm:text-4xl lg:text-[2.9rem]">
          {title}
        </h1>
        {intro ? <p className="mt-4 max-w-2xl text-lg leading-relaxed text-parchment/70">{intro}</p> : null}
        {action ? (
          <div className="mt-8">
            <Button
              asChild
              size="lg"
              className="w-full rounded-full bg-parchment px-6 font-semibold text-pine hover:bg-parchment/90 sm:w-auto"
            >
              <Link to={action.to} params={action.params}>
                {action.label}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        ) : null}
      </div>

      {/* The night lets go into the parchment below, never a hard edge. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-background"
      />
    </section>
  );
}