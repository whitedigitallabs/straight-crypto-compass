import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "centralised", label: "Centralised" },
  { id: "decentralised", label: "Decentralised" },
];

// The line the bar settles on, measured from the top of the window: the site
// header, then the bar itself, then a little air.
const LINE = 132;

// Once the gateway is behind you, both ways stay within reach: a compact pill bar
// that holds under the header, marks the section you are reading, and jumps to
// either one. It stays out of the way while the gateway is still on screen.
export default function ExchangeSwitcher() {
  const [bar, setBar] = useState({ shown: false, active: TABS[0].id });
  const frame = useRef(0);

  useEffect(() => {
    const gateway = document.getElementById("exchanges-gateway");

    const measure = () => {
      const shown = gateway ? gateway.getBoundingClientRect().bottom <= LINE : true;
      let active = TABS[0].id;

      TABS.forEach(({ id }) => {
        const section = document.getElementById(id);
        // A little past the line, so a section that has just been jumped to
        // (which lands on its scroll margin) already counts as the one you read.
        if (section && section.getBoundingClientRect().top <= LINE + 48) active = id;
      });

      setBar((prev) => (prev.shown === shown && prev.active === active ? prev : { shown, active }));
    };

    const onScroll = () => {
      if (frame.current) return;
      frame.current = window.requestAnimationFrame(() => {
        frame.current = 0;
        measure();
      });
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame.current) window.cancelAnimationFrame(frame.current);
    };
  }, []);

  return (
    <div className="sticky top-[5.8rem] z-30 flex justify-center pt-4 sm:top-[6.4rem]">
      <nav
        aria-label="Exchange types"
        className={cn(
          "inline-flex items-center gap-1 rounded-full border border-border bg-card p-1 shadow-[0_14px_32px_-22px_rgba(0,0,0,0.65)] backdrop-blur transition-all duration-500",
          bar.shown ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"
        )}
      >
        {TABS.map(({ id, label }) => {
          const active = bar.active === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active ? "true" : undefined}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-[0.8rem] font-medium transition-colors sm:px-5 sm:py-2 sm:text-sm",
                active ? "bg-pine text-parchment" : "text-bark hover:bg-accent hover:text-pine"
              )}
            >
              {label}
            </a>
          );
        })}
      </nav>
    </div>
  );
}