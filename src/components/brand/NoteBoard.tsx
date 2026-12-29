import { ISO_MATRIX, slab, standing } from "@/lib/iso";

const SHEETS = 4;
const GAP = 22;
const THICKNESS = 13;
const SHEET = slab(250, 24, THICKNESS, 200);
/** A pile of paper is never straight. */
const NUDGE = [[-7, 4], [6, -3], [-4, -2]];
const BOARD = { width: 176, height: 128, depth: 16, x: -86, y: -34 };
const TOP = -(SHEETS - 1) * GAP;

const Line = ({ x, y, width, color, height = 9 }: { x: number; y: number; width: number; color: string; height?: number }) => (
  <rect x={x} y={y} width={width} height={height} rx={height / 2} fill={color} />
);

/** Ganjnameh as a picture: dated notes pile up, and one orange board on them says what holds today. */
export function NoteBoard({ className }: { className?: string }) {
  const face = { y: -BOARD.height, width: BOARD.width, height: BOARD.height, rx: 20 };
  return (
    <svg viewBox={`-208 ${TOP - 208} 416 ${208 - TOP + 166}`} className={className} aria-hidden="true">
      <defs>
        <linearGradient id="note-face" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#f3f2ee" /><stop offset="1" stopColor="#fff" /></linearGradient>
        <linearGradient id="note-under" x1="0" x2="0" y1="0" y2="1"><stop offset="0.3" stopColor="#b9b9d6" /><stop offset="1" stopColor="#fff" /></linearGradient>
        <linearGradient id="note-side" gradientUnits="userSpaceOnUse" x1={-SHEET.halfWidth} x2={SHEET.halfWidth} y1="0" y2="0"><stop offset="0.43" stopColor="#bdbdd8" /><stop offset="0.62" stopColor="#d8d8e8" /></linearGradient>
        <linearGradient id="board-face" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#ff7a3c" /><stop offset="1" stopColor="var(--color-orange)" /></linearGradient>
        <filter id="note-ground" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="14" /></filter>
      </defs>
      <path d={SHEET.top} transform={`translate(0 ${THICKNESS + 16}) scale(1.04)`} fill="var(--color-carbon)" opacity="0.26" filter="url(#note-ground)" />
      {Array.from({ length: SHEETS }, (_, i) => {
        const [x, y] = NUDGE[i] ?? [0, 0];
        return (
          <g key={i} transform={`translate(${x} ${y - i * GAP})`}>
            <path d={SHEET.side} fill="url(#note-side)" />
            <path d={SHEET.top} fill={`url(#${i === SHEETS - 1 ? "note-face" : "note-under"})`} />
          </g>
        );
      })}
      <g transform={`translate(0 ${TOP})`}>
        <g transform={ISO_MATRIX}>
          <g opacity="0.26">
            <Line x={-96} y={14} width={118} color="var(--color-carbon)" />
            <Line x={-96} y={36} width={168} color="var(--color-carbon)" />
            <Line x={-96} y={58} width={142} color="var(--color-carbon)" />
          </g>
          <rect x={BOARD.x + 4} y={BOARD.y + BOARD.depth - 4} width={BOARD.width - 8} height="34" rx="14" fill="var(--color-carbon)" opacity="0.16" />
        </g>
        {Array.from({ length: BOARD.depth }, (_, i) => <rect key={i} {...face} transform={standing(BOARD.x, BOARD.y + i)} fill="var(--color-orange-ink)" />)}
        <g transform={standing(BOARD.x, BOARD.y + BOARD.depth)}>
          <rect {...face} fill="url(#board-face)" />
          <Line x={26} y={-101} width={58} height={13} color="var(--color-carbon)" />
          <Line x={26} y={-72} width={124} height={10} color="#fff" />
          <Line x={26} y={-52} width={98} height={10} color="#fff" />
          <Line x={26} y={-32} width={112} height={10} color="#fff" />
        </g>
      </g>
    </svg>
  );
}
