import { useEffect, useMemo, useRef, useState } from "react";
import CinematicScene from "@/components/site/intro/CinematicScene";
import OpeningActions from "@/components/home/OpeningActions";
import ScrollCue from "@/components/home/ScrollCue";

const clamp01 = (value) => Math.min(1, Math.max(0, value));
const ramp = (from, to, value) => clamp01((value - from) / (to - from));

// The homepage's first screen, and a short pinned story. The crypto marks strike
// the dark, a grove grows out of the craters and settles — and only then does the
// page speak: it names the noisy world plainly ("Cryptocurrency"), reframes it
// ("From noise to knowing."), and answers with the brand. Scrolling drives the
// beats; the scroll itself is never hijacked, and normal scrolling resumes as
// soon as the story ends.
export default function OpeningWorld() {
  const trackRef = useRef(null);
  const frameRef = useRef(0);
  const [progress, setProgress] = useState(0);

  // The scene never reacts to scroll, so it is built once and left untouched
  // while the beats above it move.
  const wideScene = useMemo(() => <CinematicScene variant="wide" />, []);
  const tallScene = useMemo(() => <CinematicScene variant="tall" />, []);

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;
      const next = distance > 0 ? clamp01(-rect.top / distance) : 1;
      setProgress((prev) =>
        Math.abs(prev - next) < 0.002 ? prev : Math.round(next * 1000) / 1000
      );
    };

    const onScroll = () => {
      if (frameRef.current) return;
      frameRef.current = window.requestAnimationFrame(() => {
        frameRef.current = 0;
        measure();
      });
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const scrollToExplore = () => {
    const next = document.getElementById("explore");
    if (!next) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    next.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };

  // One beat at a time, each with room to be read before the next arrives: the
  // plain word leaves, the slogan settles in beneath it, the brand takes its
  // place, then the actions and the promises arrive last.
  const wordOut = 1 - ramp(0.06, 0.22, progress);
  const sloganIn = ramp(0.1, 0.26, progress);
  const brandIn = ramp(0.42, 0.58, progress);
  const actionsIn = ramp(0.7, 0.86, progress);
  const cueOut = 1 - ramp(0.02, 0.12, progress);

  return (
    <section
      ref={trackRef}
      aria-label="Crypto Sapling"
      className="ow-track relative isolate bg-night sm:h-[400vh]"
    >
      <h1 className="sr-only">Crypto Sapling — learn crypto calmly, step by step</h1>

      <div className="ow-pin relative flex min-h-[calc(100svh_-_5.5rem)] w-full flex-col overflow-hidden bg-night sm:sticky sm:top-0 sm:h-[100svh] sm:min-h-0">
        <div className="pointer-events-none absolute inset-0 hidden sm:block">{wideScene}</div>
        <div className="pointer-events-none absolute inset-0 sm:hidden">{tallScene}</div>

        <div className="intro3-vignette pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_36%,transparent_22%,rgba(4,12,8,0.72)_100%)]" />
        {/* A soft pool of dark behind the words, so the grove below never reads
            through the slogan, the actions or the promises. */}
        <div className="ow-scrim pointer-events-none absolute inset-0" />

        {/* Desktop: the three beats, pulled in by scroll while the grove stays put. */}
        <div className="ow-beats pointer-events-none relative z-10 hidden flex-1 flex-col items-center justify-center px-6 pb-[16vh] text-center sm:flex">
          <div className="relative flex w-full max-w-5xl items-center justify-center">
            <div style={{ opacity: wordOut }} className="w-full">
              <p className="intro3-word font-heading text-[clamp(2.6rem,7.4vw,5.8rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-parchment">
                <span className="shimmer-text">Cryptocurrency</span>
              </p>
            </div>
            <div
              style={{ opacity: brandIn }}
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <p className="font-heading text-[clamp(2.2rem,6vw,4.6rem)] font-semibold uppercase leading-[1.08] tracking-[0.13em] text-parchment">
                <span className="shimmer-text">Crypto Sapling</span>
              </p>
            </div>
          </div>

          <p
            style={{
              opacity: sloganIn,
              transform: `translateY(${Math.round((1 - sloganIn) * 14)}px)`,
            }}
            className="mt-5 font-body text-[clamp(1.75rem,3.4vh,2rem)] font-medium leading-tight tracking-[0.01em] text-gold-light"
          >
            From noise to knowing.
          </p>

          <div
            style={{
              opacity: actionsIn,
              transform: `translateY(${Math.round((1 - actionsIn) * 16)}px)`,
              pointerEvents: actionsIn > 0.2 ? "auto" : "none",
            }}
            className="mt-8 flex w-full flex-col items-center"
          >
            <OpeningActions onExplore={scrollToExplore} />
          </div>
        </div>

        {/* Phones — and anyone who prefers reduced motion — get the same three
            beats as one still, stacked frame that simply fades in. */}
        <div className="ow-stack relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-[22vh] pt-14 text-center sm:hidden">
          <p
            className="ow-beat font-heading text-[clamp(2.1rem,9.5vw,2.9rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-parchment"
            style={{ "--d": "1750ms" }}
          >
            <span className="shimmer-text">Cryptocurrency</span>
          </p>
          <p
            className="ow-beat mt-3 font-body text-[1.3rem] font-medium leading-snug text-gold-light"
            style={{ "--d": "2200ms" }}
          >
            From noise to knowing.
          </p>
          <p
            className="ow-beat mt-6 font-heading text-[1.55rem] font-semibold uppercase leading-[1.15] tracking-[0.12em] text-parchment"
            style={{ "--d": "2650ms" }}
          >
            <span className="shimmer-text">Crypto Sapling</span>
          </p>
          <div className="ow-beat mt-7 flex w-full flex-col items-center" style={{ "--d": "3100ms" }}>
            <OpeningActions onExplore={scrollToExplore} />
          </div>
        </div>

        {/* The story continues: the hint holds under the first word, then leaves
            as soon as scrolling starts. Phones get the same hint, arriving after
            the stacked beats. */}
        <ScrollCue className="hidden sm:flex" style={{ opacity: cueOut }} />
        <ScrollCue className="ow-beat flex sm:hidden" style={{ "--d": "3400ms" }} />
      </div>
    </section>
  );
}