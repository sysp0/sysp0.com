import { useId } from "react";
import { box, disc, ISO_MATRIX, project, slab } from "@/lib/iso";

export type Tone = "white" | "carbon" | "indigo" | "orange";
/** The light comes from the upper left, as on the stack: a face, a side turned away and a side turned to us. */
const TONES: Record<Tone, { face: string; left: string; right: string }> = {
  white: { face: "#fff", left: "#a5a5d6", right: "#d3d3ec" },
  carbon: { face: "#2f2f98", left: "#0c0c3f", right: "#15155f" },
  indigo: { face: "#6a6abb", left: "#2b2b86", right: "#3f3f9c" },
  orange: { face: "var(--color-orange-hover)", left: "#a83700", right: "#d94600" },
};

/** A rounded side. The light changes at its front corner. */
function Side({ d, tone, front = 0.51 }: { d: string; tone: Tone; front?: number }) {
  const id = useId();
  return (
    <>
      <linearGradient id={id}><stop offset={front - 0.09} stopColor={TONES[tone].left} /><stop offset={front + 0.09} stopColor={TONES[tone].right} /></linearGradient>
      <path d={d} fill={`url(#${id})`} />
    </>
  );
}

type Place = { x?: number; y?: number; z?: number; height: number; tone: Tone; children?: React.ReactNode };

/** A slab with rounded corners; what it carries is drawn on its top. */
export function Rounded({ x = 0, y = 0, z = 0, width, depth = width, radius, height, tone, children }: Place & { width: number; depth?: number; radius: number }) {
  const shape = slab(width, radius, height, depth);
  return (
    <g transform={`translate(${project(x, y, z + height)})`}>
      <Side d={shape.side} tone={tone} front={shape.front + 0.01} />
      <path d={shape.top} fill={TONES[tone].face} />
      {children}
    </g>
  );
}

/** A box with sharp corners; x,y,z is its back corner. */
export function Box({ x = 0, y = 0, z = 0, width, depth, height, tone }: Place & { width: number; depth: number }) {
  const shape = box([x, y, z], [width, depth, height]);
  return (["left", "right", "top"] as const).map((side) => {
    const colour = TONES[tone][side === "top" ? "face" : side];
    return <polygon key={side} points={shape[side]} fill={colour} stroke={colour} strokeWidth="0.5" strokeLinejoin="round" />;
  });
}

/** A round thing that stands on its flat side. */
export function Cylinder({ x = 0, y = 0, z = 0, radius, height, tone, children }: Place & { radius: number }) {
  const { rx, ry } = disc(radius);
  return (
    <g transform={`translate(${project(x, y, z + height)})`}>
      <Side d={`M${-rx} 0A${rx} ${ry} 0 0 0 ${rx} 0V${height}A${rx} ${ry} 0 0 1 ${-rx} ${height}Z`} tone={tone} />
      <ellipse rx={rx} ry={ry} fill={TONES[tone].face} />
      {children}
    </g>
  );
}

/** A line drawing that stands up from its layer: its copies pile up, the last one is the face. */
export function Raised({ height, tone, children }: { height: number; tone: Tone; children: React.ReactNode }) {
  const { face, left } = TONES[tone];
  return (
    <>
      {Array.from({ length: Math.ceil(height / 1.5) }, (_, i) => <g key={i} color={left} transform={`translate(0 ${-i * 1.5}) ${ISO_MATRIX}`}>{children}</g>)}
      <g color={face} transform={`translate(0 ${-height}) ${ISO_MATRIX}`}>{children}</g>
    </>
  );
}

export const line = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Something small that keeps moving along a line. */
export function Packet({ path, z, dur, begin = 0, r = 5, fill = "#fff" }: { path: string; z: number; dur: number; begin?: number; r?: number; fill?: string }) {
  return (
    <g transform={`translate(0 ${-z}) ${ISO_MATRIX}`}>
      <circle className="packet" r={r} fill={fill}><animateMotion path={path} dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" /></circle>
    </g>
  );
}
