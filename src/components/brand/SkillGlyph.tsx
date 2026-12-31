import { block } from "@/lib/iso";

/**
 * What a skill does, built from the site's own blocks. Three rows from the back to the front: a digit is a height, a letter
 * the same height in the accent colour (a is 1), 0 is bare ground. `falling` is an accent block in the air above a cell.
 */
const SHAPES: Record<string, { rows: [string, string, string]; falling?: { x: number; y: number; from: number } }> = {
  "setup-brain": { rows: ["000", "000", "00c"] }, // the first block on an empty plot
  "new-expert": { rows: ["330", "330", "00d"] }, // one more, beside those who were there
  "brain-capture": { rows: ["222", "202", "222"], falling: { x: 1, y: 1, from: 3.1 } }, // it drops into its own place
  "task-keeper": { rows: ["333", "000", "0b0"] }, // the done ones stand in a row, the next one is in front
  "fact-keeper": { rows: ["333", "333", "33c"] }, // the cornerstone
  "goal-keeper": { rows: ["111", "1f1", "111"] }, // the peak
  librarian: { rows: ["333", "333", "3e3"] }, // one book pulled out of the shelf
  experts: { rows: ["005", "000", "e00"] }, // two who stand across from each other
  "product-scenario-explainer": { rows: ["531", "531", "53a"] }, // stairs, from the lowest step
  "mentor-log": { rows: ["060", "0b0", "000"] }, // a tall one, and you in front
  "decision-card": { rows: ["00c", "110", "310"] }, // two ways, one taken
  "product-research-log": { rows: ["d10", "010", "011"] }, // a trail of stones to the find
  "linkedin-post": { rows: ["0e0", "000", "111"] }, // somebody speaks, others listen
  "linkedin-review": { rows: ["000", "000", "24e"] }, // bars
  // The stages of the data platform on /sys/me.
  "stage-0": { rows: ["203", "010", "30b"] }, // everywhere, each at its own height
  "stage-1": { rows: ["222", "202", "222"], falling: { x: 1, y: 1, from: 3.1 } }, // it comes in
  "stage-2": { rows: ["000", "33c", "000"] }, // one line, in order
  "stage-3": { rows: ["531", "531", "53a"] }, // sorted
  "stage-4": { rows: ["555", "555", "55e"] }, // kept
  "stage-5": { rows: ["000", "000", "24e"] }, // read
};
const GROUND = 0.14;
const STEP = 0.42;

/** The icon of one skill, or of one stage of the data platform, on a tile in the colour of its group. */
export function BlockTile({ name, group, className = "" }: { name: string; group: string; className?: string }) {
  const { rows, falling } = SHAPES[name];
  const cells = rows.flatMap((row, y) => Array.from(row, (mark, x) => {
    const accent = /[a-z]/.test(mark);
    const level = accent ? mark.charCodeAt(0) - 96 : Number(mark);
    return { x, y, accent, height: level ? level * STEP : GROUND, bare: !level };
  }));
  // Low shapes and high ones sit in the middle of the tile alike.
  const top = Math.min(...cells.map((cell) => (cell.x + cell.y) / 2 - cell.height), falling ? (falling.x + falling.y) / 2 - falling.from * 0.62 - 0.82 : 0);
  const faces = (shape: ReturnType<typeof block>, tone: string, key: string, dy = 0) => (
    <g key={key} className={tone} transform={dy ? `translate(0 ${-dy})` : undefined}>
      <polygon className="tile-left" points={shape.left} />
      <polygon className="tile-right" points={shape.right} />
      <polygon className="tile-top" points={shape.top} />
    </g>
  );
  return (
    <span className={`skill-tile skill-tile-${group} ${className}`}>
      <svg viewBox={`-3 ${Math.round(((top + 3) / 2 - 3) * 100) / 100} 6 6`} aria-hidden="true">
        {cells.map((cell) => faces(block(cell.x + 0.04, cell.y + 0.04, 0.92, cell.height), cell.accent ? "tile-accent" : cell.bare ? "tile-bare" : "tile-block", `${cell.x}${cell.y}`))}
        {falling && faces(block(falling.x + 0.09, falling.y + 0.09, 0.82, 0.82), "tile-accent", "falling", falling.from * 0.62)}
      </svg>
    </span>
  );
}

export const SkillGlyph = BlockTile;
