import { block } from "@/lib/iso";

const GRID = 3;
const HEIGHTS = [0.25, 0.6, 1, 1.5, 2.1];
/** Cells along the two visible sides: the orange block never hides at the back. */
const FRONT = [4, 5, 7, 8];

function seeded(text: string) {
  let hash = 2166136261;
  for (const char of text) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  return () => {
    hash = Math.imul(hash ^ (hash >>> 15), 2246822507) + 0x9e3779b9;
    return (hash >>> 0) / 2 ** 32;
  };
}

/** A small block sculpture drawn from the entry's name: the same name always gives the same shape, with one orange block. */
export function BlockGlyph({ name, className }: { name: string; className?: string }) {
  const next = seeded(name);
  const focus = FRONT[Math.floor(next() * FRONT.length)];
  const cells = Array.from({ length: GRID * GRID }, (_, i) => {
    const [x, y] = [i % GRID, Math.floor(i / GRID)];
    const hidesFocus = i !== focus && x >= focus % GRID && y >= Math.floor(focus / GRID);
    const height = HEIGHTS[Math.floor(next() * HEIGHTS.length)];
    return { x, y, height: hidesFocus ? HEIGHTS[0] : height };
  });
  return (
    <svg viewBox="-2.9 -2.2 5.8 5.5" className={className} aria-hidden="true">
      {cells.map((cell, i) => {
        const faces = block(cell.x + 0.04, cell.y + 0.04, 0.92, i === focus ? 0.92 : cell.height);
        return (
          <g key={i} className={i === focus ? "glyph-focus" : "glyph-block"}>
            <polygon className="glyph-left" points={faces.left} />
            <polygon className="glyph-right" points={faces.right} />
            <polygon className="glyph-top" points={faces.top} />
          </g>
        );
      })}
    </svg>
  );
}
