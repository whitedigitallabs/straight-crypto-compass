import { useState } from "react";
import GroveSapling from "@/components/site/intro/GroveSapling";

// How far a breeze still reaches, how close the pointer must come to wake a tree,
// and the furthest a stem will lean — all in the scene's own units.
const REACH = 260;
const NEAR = 130;
const LEAN = 3.2;

// A tree is met at its crown of leaves, not at the patch of soil it grows from.
const crownOf = (tree) => ({ x: tree.x + 12 * tree.s, y: tree.y - 62 * tree.s });

// The grove, and the breeze that moves through it. The pointer wakes the nearest
// sapling; the ones around it feel the same gust more faintly, so the field leans
// as one and settles again when the pointer moves on. Nothing here sits above the
// words or the buttons: only the field's own band listens for the pointer.
export default function GroveField({ trees, width, height, interactive }) {
  const [gust, setGust] = useState(null);

  // The pointer in the scene's coordinates. `slice` scaling crops the frame, so
  // the viewBox is centred and scaled by whichever side overflows.
  const scenePoint = (event) => {
    const box = event.currentTarget.ownerSVGElement.getBoundingClientRect();
    const k = Math.max(width / box.width, height / box.height);
    return {
      x: width / 2 + (event.clientX - box.left - box.width / 2) * k,
      y: height / 2 + (event.clientY - box.top - box.height / 2) * k,
    };
  };

  const wake = (event) => {
    const point = scenePoint(event);
    let nearest = null;
    let closest = NEAR;

    trees.forEach((tree, index) => {
      const crown = crownOf(tree);
      const distance = Math.hypot(crown.x - point.x, crown.y - point.y);
      if (distance < closest) {
        closest = distance;
        nearest = index;
      }
    });

    setGust((prev) => (prev === nearest ? prev : nearest));
  };

  const swayOf = (tree, index) => {
    if (gust === null) return null;
    const from = trees[gust];
    const spread = Math.hypot(tree.x - from.x, (tree.y - from.y) * 2);
    if (spread > REACH) return null;

    // Each stem keeps its own way of bending, so sweeping the pointer across the
    // field never makes the whole grove flicker from side to side.
    const direction = index % 2 === 0 ? 1 : -1;
    return {
      lean: direction * LEAN * (1 - spread / REACH),
      delay: Math.round(spread * 0.6),
    };
  };

  return (
    <g>
      {trees.map((tree, index) => (
        <GroveSapling key={`tree-${index}`} {...tree} sway={swayOf(tree, index)} />
      ))}

      {interactive && (
        <rect
          className="grove-hit"
          x="0"
          y={Math.round(height * 0.5)}
          width={width}
          height={Math.round(height * 0.5)}
          fill="none"
          onPointerMove={wake}
          onPointerLeave={() => setGust(null)}
        />
      )}
    </g>
  );
}