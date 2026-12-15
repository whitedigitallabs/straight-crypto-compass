import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import SaplingFigure from "@/components/learn/sapling/SaplingFigure";
import SaplingRail from "@/components/learn/sapling/SaplingRail";
import SaplingTip from "@/components/learn/sapling/SaplingTip";
import { QUIZ_TIP, sectionTip } from "@/lib/saplingTips";
import { cn } from "@/lib/utils";

const AUTO_CLOSE_MS = 9000;

const isWide = () => window.matchMedia("(min-width: 1280px)").matches;
const calmMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The Sapling lives on the edge of a lesson and only moves for real milestones:
// a new section, the quick check, and the lesson being marked complete.
export default function SaplingCompanion({ lesson, next, ready, isComplete, quizDone }) {
  const sectionCount = lesson.sections.length;
  const total = sectionCount + 2;

  const [activeSection, setActiveSection] = useState(0);
  const [tip, setTip] = useState(null);
  const [open, setOpen] = useState(false);
  const [reacting, setReacting] = useState(false);

  const closeTimer = useRef(null);
  const hopTimer = useRef(null);
  const shownSections = useRef(new Set());
  const quizSeen = useRef(false);
  const prevDone = useRef(null);

  const position = isComplete ? total - 1 : quizDone ? sectionCount : activeSection;

  const nodes = [
    ...lesson.sections.map((section, index) => ({ key: section.heading, label: section.heading, index })),
    { key: "quiz", label: "Quick check", index: sectionCount },
    { key: "done", label: "Lesson complete", index: sectionCount + 1 },
  ];

  function completeTip() {
    return {
      text: next
        ? `Lesson ${lesson.number} done. ${next.title} is there whenever you're ready.`
        : "That's all six lessons. The advanced modules are waiting if you want the engineering.",
      action: next ? (
        <Link
          to="/learn/$lessonId"
          params={{ lessonId: next.slug }}
          className="inline-flex items-center gap-1 text-[13px] font-semibold text-primary hover:underline"
        >
          Next lesson
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      ) : (
        <Link
          to="/learn/advanced"
          className="inline-flex items-center gap-1 text-[13px] font-semibold text-primary hover:underline"
        >
          Advanced modules
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      ),
    };
  }

  const currentTip = () => {
    if (isComplete) return completeTip();
    if (quizDone) return { text: QUIZ_TIP };
    return { text: sectionTip(lesson.slug, activeSection) };
  };

  const reveal = (nextTip, autoClose) => {
    setTip(nextTip);
    setOpen(true);
    window.clearTimeout(closeTimer.current);
    if (autoClose) {
      closeTimer.current = window.setTimeout(() => setOpen(false), AUTO_CLOSE_MS);
    }
  };

  const toggle = () => {
    window.clearTimeout(closeTimer.current);
    if (open) {
      setOpen(false);
      return;
    }
    setTip(currentTip());
    setOpen(true);
  };

  const jump = (node) => {
    const selector =
      node.index < sectionCount
        ? `[data-sapling-section="${node.index}"]`
        : node.index === sectionCount
          ? "[data-sapling-quiz]"
          : "[data-sapling-done]";
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: calmMotion() ? "auto" : "smooth", block: "start" });
    }
  };

  useEffect(
    () => () => {
      window.clearTimeout(closeTimer.current);
      window.clearTimeout(hopTimer.current);
    },
    []
  );

  // Which major section is being read right now.
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("[data-sapling-section]"));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(Number(entry.target.getAttribute("data-sapling-section")));
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [lesson.slug]);

  // One tip per section, shown once as it is reached.
  useEffect(() => {
    if (shownSections.current.has(activeSection)) return;
    shownSections.current.add(activeSection);
    reveal({ text: sectionTip(lesson.slug, activeSection) }, isWide());
  }, [activeSection, lesson.slug]);

  useEffect(() => {
    if (!quizDone || quizSeen.current) return;
    quizSeen.current = true;
    reveal({ text: QUIZ_TIP }, isWide());
  }, [quizDone]);

  useEffect(() => {
    if (!ready) return;
    if (prevDone.current === null) {
      prevDone.current = isComplete;
      return;
    }
    if (!isComplete || prevDone.current) {
      prevDone.current = isComplete;
      return;
    }
    prevDone.current = true;
    reveal(completeTip(), true);
    setReacting(true);
    window.clearTimeout(hopTimer.current);
    hopTimer.current = window.setTimeout(() => setReacting(false), 2000);
  }, [ready, isComplete]);

  return (
    <>
      {/* Desktop: the rail sits in the left margin, clear of the text column. */}
      <div className="pointer-events-none fixed left-3 top-1/2 z-30 hidden -translate-y-1/2 xl:block">
        <div className="pointer-events-auto flex items-center gap-2">
          <SaplingRail
            nodes={nodes}
            current={position}
            onJump={jump}
            onToggleTip={toggle}
            reacting={reacting}
          />
          {open && tip ? (
            <SaplingTip tip={tip} onClose={() => setOpen(false)} className="w-[204px]" />
          ) : null}
        </div>
      </div>

      {/* Compact: a small sapling at the bottom edge, tips only when asked. */}
      <div className="fixed bottom-4 left-4 z-30 flex flex-col items-start gap-2 xl:hidden">
        {open && tip ? (
          <SaplingTip tip={tip} onClose={() => setOpen(false)} className="w-[248px]" />
        ) : null}
        <button
          type="button"
          onClick={toggle}
          aria-label="Ask the Sapling for a tip"
          className={cn(
            "relative flex h-12 w-12 items-center justify-center rounded-full border border-primary/30 bg-card shadow-md transition-transform hover:scale-105",
            reacting && "sapling-hop"
          )}
        >
          <SaplingFigure className="h-8 w-6" />
          {!open && tip ? (
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-gold ring-2 ring-card" />
          ) : null}
        </button>
      </div>
    </>
  );
}