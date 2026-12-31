import { ISO_MATRIX, project, standing } from "@/lib/iso";
import type { Locale } from "@/lib/i18n";
import { Box, Cylinder, line, Rounded } from "./IsoParts";

type Reading = { rtl: boolean };

const path = (...points: [number, number, number][]) => `M${points.map((point) => project(...point)).join("L")}`;

const WALL = 78;

/** Two rooms and no wall between them: what he makes stands in both. */
function Rooms() {
  return (
    <>
      <Box x={-108} y={-70} z={-12} width={216} depth={140} height={12} tone="white" />
      <Box x={-108} y={-70} width={216} depth={8} height={WALL} tone="indigo" />
      <Box x={-108} y={-62} width={8} depth={132} height={WALL} tone="indigo" />
      <g fill="#fff"><rect x="24" y="-62" width="46" height="30" rx="4" transform={standing(-100, -62)} /><rect x="32" y="-62" width="46" height="30" rx="4" transform={standing(0, -62)} /></g>
      <Box x={-90} y={-58} width={5} depth={28} height={28} tone="white" />
      <Box x={-29} y={-58} width={5} depth={28} height={28} tone="white" />
      <Box x={-90} y={-58} z={28} width={66} depth={28} height={5} tone="white" />
      <Box x={-72} y={-46} z={33} width={32} depth={14} height={2} tone="carbon" />
      <rect x="0" y="-22" width="32" height="21" rx="3" fill="var(--color-carbon)" transform={standing(-72, -46).replace(/ (\S+)\)$/, (_, top) => ` ${Number(top) - 34})`)} />
      <Box x={26} y={-60} width={64} depth={34} height={15} tone="white" />
      <Box x={26} y={-60} z={15} width={64} depth={9} height={18} tone="white" />
      <Box x={26} y={-51} z={15} width={8} depth={25} height={8} tone="white" />
      <Box x={82} y={-51} z={15} width={8} depth={25} height={8} tone="white" />
      <path className="scene-dash" d={path([0, -62, 0], [0, -62, WALL], [0, 70, WALL], [0, 70, 0])} />
      <Rounded x={0} y={18} width={46} radius={11} height={32} tone="orange" />
    </>
  );
}

/** Something on the table that works. */
function Table() {
  return (
    <>
      {[[-88, -54], [78, -54], [-88, 44], [78, 44]].map(([x, y]) => <Box key={`${x} ${y}`} x={x} y={y} width={10} depth={10} height={66} tone="carbon" />)}
      <Rounded z={62} width={208} depth={140} radius={20} height={12} tone="carbon" />
      <Cylinder x={-66} y={34} z={74} radius={13} height={22} tone="white"><ellipse rx="12" ry="7" fill="var(--color-carbon)" /></Cylinder>
      <Rounded x={14} y={-6} z={74} width={76} radius={17} height={44} tone="orange">
        <path {...line} stroke="#fff" strokeWidth="9" d="M-17 2L-5 14L18 -13" transform={`${ISO_MATRIX} rotate(-45)`} />
      </Rounded>
    </>
  );
}

type Cover = "carbon" | "indigo" | "orange" | "white";

/** The spine is turned to the left, the pages show on the right. */
function Book({ x, y, z, width, depth, height, tone }: { x: number; y: number; z: number; width: number; depth: number; height: number; tone: Cover }) {
  return (
    <>
      <Box x={x} y={y} z={z} width={width} depth={depth} height={3.5} tone={tone} />
      <Box x={x} y={y + 4} z={z + 3.5} width={width - 5} depth={depth - 8} height={height - 7} tone="white" />
      <Box x={x} y={y + depth - 4} z={z} width={width} depth={4} height={height} tone={tone} />
      <Box x={x} y={y} z={z + height - 3.5} width={width} depth={depth} height={3.5} tone={tone} />
    </>
  );
}

function Books() {
  return (
    <>
      <Book x={-92} y={-64} z={0} width={180} depth={124} height={28} tone="carbon" />
      <Book x={-80} y={-60} z={28} width={164} depth={112} height={20} tone="indigo" />
      <Book x={-88} y={-52} z={48} width={150} depth={104} height={30} tone="orange" />
      <Book x={-70} y={-54} z={78} width={138} depth={98} height={18} tone="carbon" />
      <g {...line} stroke="#fff" transform={`translate(0 -96) ${ISO_MATRIX}`}><path strokeWidth="8" d="M-46 -26H10" /><path strokeWidth="5" opacity="0.6" d="M-46 -8H34M-46 6H22" /></g>
    </>
  );
}

const STEP = 36;
const plate = { width: 118, radius: 24, height: 16 } as const;

/** Last year and this year stand on the same base; this year has more on it. The later one stands where the reader's eye goes. */
function Growth({ rtl }: Reading) {
  const at = rtl ? -58 : 58;
  return (
    <>
      {[0, 1].map((i) => <Rounded key={i} x={-at} y={at} z={i * STEP} {...plate} tone={i ? "white" : "orange"} />)}
      {[0, 1, 2, 3, 4].map((i) => <Rounded key={i} x={at} y={-at} z={i * STEP} {...plate} tone={i ? "carbon" : "orange"} />)}
    </>
  );
}

const LEAF = "M0 0C6 -15 24 -23 46 -17C40 -3 20 6 0 0Z";
const HALF = "M0 0C14 -4 30 -10 46 -17C40 -3 20 6 0 0Z";

function Leaf({ x, y, size = 1, flip = false, turn = 0, tone }: { x: number; y: number; size?: number; flip?: boolean; turn?: number; tone: "old" | "new" }) {
  const [light, dark] = tone === "new" ? ["#fff", "#d3d3ec"] : ["#8f8fd6", "#6a6abb"];
  return <g transform={`translate(${x} ${y}) rotate(${flip ? -turn : turn}) scale(${flip ? -size : size} ${size})`}><path d={LEAF} fill={light} /><path d={HALF} fill={dark} /></g>;
}

/** Three times from zero: two have grown, the third has just come up. */
function Sprouts({ rtl }: Reading) {
  const [first, second, third] = [-94, 0, 92].map((at) => (rtl ? project(0, at) : project(at, 0)));
  return (
    <>
      <Rounded z={-26} width={rtl ? 128 : 284} depth={rtl ? 284 : 128} radius={32} height={26} tone="orange" />
      {[first, second, third].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="17" ry="9.5" fill="var(--color-orange-ink)" />)}
      <g transform={`translate(${first})`}>
        <path {...line} stroke="#8f8fd6" strokeWidth="6" d="M0 0C-4 -40 5 -84 0 -128" />
        <Leaf x={1} y={-46} tone="old" /><Leaf x={0} y={-62} flip tone="old" /><Leaf x={2} y={-88} size={0.86} tone="old" /><Leaf x={1} y={-102} flip size={0.8} tone="old" /><Leaf x={0} y={-124} size={0.7} turn={-38} tone="old" />
      </g>
      <g transform={`translate(${second})`}>
        <path {...line} stroke="#8f8fd6" strokeWidth="6" d="M0 0C4 -30 -4 -58 0 -92" />
        <Leaf x={1} y={-38} flip tone="old" /><Leaf x={0} y={-54} tone="old" /><Leaf x={0} y={-76} flip size={0.82} tone="old" /><Leaf x={0} y={-88} size={0.72} turn={-34} tone="old" />
      </g>
      <g transform={`translate(${third})`}>
        <path {...line} stroke="#fff" strokeWidth="6" d="M0 0C-2 -12 1 -24 0 -34" />
        <Leaf x={0} y={-32} size={0.74} turn={-8} tone="new" /><Leaf x={0} y={-32} size={0.74} turn={-8} flip tone="new" />
      </g>
    </>
  );
}

const SCENES = [
  { Scene: Rooms, box: "-166 -178 332 290" },
  { Scene: Table, box: "-164 -168 328 260" },
  { Scene: Books, box: "-148 -170 296 252" },
  { Scene: Growth, box: "-180 -224 360 296" },
  { Scene: Sprouts, box: "-182 -200 364 324" },
];

/** One picture for every statement on /me, in the order of the texts. */
export function MeScene({ index, locale }: { index: number; locale: Locale }) {
  const { Scene, box } = SCENES[index];
  return <svg viewBox={box} aria-hidden="true"><Scene rtl={locale === "fa"} /></svg>;
}
