import { useEffect, useRef, useState } from "react";
import { BEATS } from "@/components/home/story/beats";
import Beat from "@/components/home/story/Beat";
import StoryScene from "@/components/home/story/StoryScene";

// A short pinned scroll story: the scene grows while the four beats swap.
// Native scrolling only — the panel is sticky, nothing is hijacked.
export default function ScrollStory() {
  const trackRef = useRef(null);
  const rafRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = (event) => setReduced(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;
      setProgress(distance > 0 ? Math.min(1, Math.max(0, -rect.top / distance)) : 0);
    };

    const onScroll = () => {
      if (rafRef.current) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = 0;
        measure();
      });
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const active = BEATS.reduce((index, beat, i) => (progress >= beat.at ? i : index), 0);

  return (
    <section id="explore" aria-label="How learning here works" className="relative bg-parchment">
      {reduced ? null : (
        <div ref={trackRef} className="relative hidden md:block md:h-[300vh]">
          <div className="sticky top-0 flex h-[100svh] items-start overflow-hidden pb-10 pt-[15vh]">
            <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-8 lg:grid-cols-[0.92fr_1.08fr]">
              <div className="relative min-h-[13rem]">
                {BEATS.map((beat, index) => (
                  <Beat key={beat.label} beat={beat} visible={index === active} pinned />
                ))}
              </div>

              <div className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-[0_30px_70px_-55px_rgba(26,28,22,0.55)]">
                <div className="h-[min(46vh,460px)] w-full">
                  <StoryScene progress={progress} uid="ssPinned" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className={reduced ? "block" : "md:hidden"}>
        <div className="mx-auto w-full max-w-3xl space-y-5 px-5 pb-16 pt-4 sm:px-8">
          {BEATS.map((beat, i) => (
            <div key={beat.label} className="overflow-hidden rounded-3xl border border-border bg-card">
              <div className="aspect-[16/10] w-full border-b border-border">
                <StoryScene progress={beat.frame} uid={`ssStack${i}`} />
              </div>
              <div className="p-6">
                <Beat beat={beat} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}