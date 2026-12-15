import SaplingFigure from "@/components/learn/sapling/SaplingFigure";
import { cn } from "@/lib/utils";

const STEP = 46;

export default function SaplingRail({ nodes, current, onJump, onToggleTip, reacting }) {
  const height = (nodes.length - 1) * STEP + 28;
  const lineHeight = (nodes.length - 1) * STEP;
  const filled = nodes.length > 1 ? (current / (nodes.length - 1)) * lineHeight : 0;

  return (
    <div className="relative w-14" style={{ height }}>
      <span className="absolute left-[40px] top-4 w-px bg-primary/20" style={{ height: lineHeight }} />
      <span
        className="absolute left-[40px] top-4 w-px bg-moss transition-[height] duration-500 ease-out motion-reduce:transition-none"
        style={{ height: Math.max(0, filled) }}
      />

      {nodes.map((node, index) => (
        <button
          key={node.key}
          type="button"
          onClick={() => onJump(node)}
          aria-label={node.label}
          aria-current={index === current ? "step" : undefined}
          className="absolute left-[28px] flex h-6 w-6 items-center justify-center rounded-full"
          style={{ top: index * STEP + 4 }}
        >
          <span
            className={cn(
              "h-2 w-2 rounded-full border transition-colors",
              index < current && "border-moss bg-moss",
              index === current && "border-gold bg-gold ring-4 ring-gold/25",
              index > current && "border-primary/30 bg-card"
            )}
          />
        </button>
      ))}

      <button
        type="button"
        onClick={onToggleTip}
        aria-label="Ask the Sapling for a tip"
        className={cn(
          "absolute -left-1 transition-[top] duration-500 ease-out motion-reduce:transition-none",
          reacting && "sapling-hop"
        )}
        style={{ top: current * STEP - 16 }}
      >
        <SaplingFigure key={current} className="h-10 w-8 sapling-settle" />
      </button>
    </div>
  );
}