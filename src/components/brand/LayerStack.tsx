import { SiteLink } from "@/components/ui/SiteLink";
import { ISO_MATRIX, slab } from "@/lib/iso";
import { localePath, type Locale } from "@/lib/i18n";
import { getSysMe } from "@/lib/site";
import { Symbol } from "./Symbol";

const LAYERS = 5;
const THICKNESS = 30;
const PITCH = 72;
export const SHAPE = slab(236, 42, THICKNESS);
const MARGIN = 22;
export const lift = (i: number) => -i * PITCH;

const TOP = lift(LAYERS) - SHAPE.halfHeight - 8;
const WIDTH = 2 * (SHAPE.halfWidth + MARGIN);
const HEIGHT = SHAPE.halfHeight + THICKNESS + 46 - TOP;
export const STACK_BOX = `${-WIDTH / 2} ${TOP} ${WIDTH} ${HEIGHT}`;
/** The smallest box around the stack as it was at one layer, with room for what stands on it. */
export const boxUpTo = (i: number) => `${-WIDTH / 2} ${lift(i) - SHAPE.halfHeight - 10} ${WIDTH} ${2 * SHAPE.halfHeight + THICKNESS - lift(i) + 34}`;

const sideShade = (id: string, left: string, right: string) => (
  <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={-SHAPE.halfWidth} x2={SHAPE.halfWidth} y1="0" y2="0">
    <stop offset={0.5 - SHAPE.corner} stopColor={left} />
    <stop offset={0.5 + SHAPE.corner} stopColor={right} />
  </linearGradient>
);
const faceShade = (id: string, back: string, front: string) => (
  <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={-SHAPE.halfHeight} y2={SHAPE.halfHeight}>
    <stop offset="0.35" stopColor={back} />
    <stop offset="1" stopColor={front} />
  </linearGradient>
);

/** The colours of the stack. One drawing on a page carries them for all. */
export function StackShades() {
  return (
    <>
      {sideShade("side-base", "#a83700", "#d94600")}
      {sideShade("side-layer", "#0e0e47", "#15155f")}
      {faceShade("face-base", "#b63c00", "#ff7433")}
      {faceShade("face-layer", "#0c0c3f", "#2a2a8c")}
      {faceShade("face-base-top", "#ff7433", "#fb5607")}
      {faceShade("face-top", "#2f2f98", "#1c1c78")}
      <linearGradient id="ghost" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={-SHAPE.halfHeight} y2={SHAPE.halfHeight}>
        <stop offset="0.45" stopColor="var(--color-orange-ink)" />
        <stop offset="0.72" stopColor="var(--color-orange-ink)" stopOpacity="0" />
      </linearGradient>
      <filter id="ground" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="15" /></filter>
    </>
  );
}

export const Ground = () => <path className="stack-shadow" d={SHAPE.top} transform={`translate(0 ${THICKNESS + 14}) scale(1.03)`} filter="url(#ground)" />;

/** One layer. A covered one lies in the shade of the next. */
export function Slab({ index, open, children }: { index: number; open: boolean; children?: React.ReactNode }) {
  const kind = index === 0 ? "base" : "layer";
  const lit = index === 0 ? "base-top" : "top";
  return (
    <>
      <path d={SHAPE.side} fill={`url(#side-${kind})`} />
      <path d={SHAPE.top} fill={`url(#face-${open ? lit : kind})`} />
      <path className="stack-rim" d={SHAPE.rim} />
      {children}
    </>
  );
}

/** P0 is the orange base and every layer stands on the one before it. `missing` leaves one layer out, for the 404 page. */
export function StackDrawing({ missing }: { missing?: number }) {
  return (
    <svg viewBox={STACK_BOX} className="stack-drawing" aria-hidden="true">
      <defs><StackShades /></defs>
      <Ground />
      {Array.from({ length: LAYERS }, (_, i) => (
        <g key={i} transform={`translate(0 ${lift(i)})`}>
          {i === missing ? (
            <path className="stack-missing" d={SHAPE.top} />
          ) : (
            <g className="stack-slab" data-slab={`p${i}`} style={{ "--i": i } as React.CSSProperties}>
              <Slab index={i} open={i === LAYERS - 1}>
                {i === LAYERS - 1 && <g transform={`${ISO_MATRIX} translate(-84 -84)`}><Symbol tone="dark" size={168} live /></g>}
              </Slab>
            </g>
          )}
        </g>
      ))}
      {missing === undefined && <g transform={`translate(0 ${lift(LAYERS)})`}><path className="stack-ghost" d={SHAPE.top} /></g>}
    </svg>
  );
}

/** Where the name of a layer stands beside the drawing. */
export const besideLayer = (i: number) => ({ top: `${(((lift(i) + THICKNESS / 2 - TOP) / HEIGHT) * 100).toFixed(2)}%`, "--i": i }) as React.CSSProperties;

/** The headline as a picture: the five layers of the journey, each one a link to its story. */
export function LayerStack({ locale }: { locale: Locale }) {
  const { layers, ghost, title } = getSysMe(locale);
  return (
    <div className="layer-stack">
      <StackDrawing />
      <ol aria-label={title}>
        {layers.map((layer, i) => (
          <li key={layer.id} style={besideLayer(i)}>
            <SiteLink href={`${localePath(locale, "/sys/me")}#${layer.id}`} data-layer={layer.id}>
              <span className="stack-name"><bdi>{layer.tag}</bdi> {layer.name}</span>
              <span className="stack-period"><bdi>{layer.period}</bdi></span>
            </SiteLink>
          </li>
        ))}
        <li style={besideLayer(layers.length)}>
          <SiteLink href={localePath(locale, "/lab")} aria-label={ghost.text}>
            <span className="stack-name"><bdi>{ghost.tag}</bdi> {ghost.name}</span>
          </SiteLink>
        </li>
      </ol>
    </div>
  );
}
