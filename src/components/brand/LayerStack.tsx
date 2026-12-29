import { SiteLink } from "@/components/ui/SiteLink";
import { ISO_MATRIX, slab } from "@/lib/iso";
import { localePath, type Locale } from "@/lib/i18n";
import { getSysMe } from "@/lib/site";
import { Symbol } from "./Symbol";

const LAYERS = 5;
const THICKNESS = 30;
const PITCH = 72;
const SHAPE = slab(236, 42, THICKNESS);
const MARGIN = 22;
const lift = (i: number) => -i * PITCH;

const TOP = lift(LAYERS) - SHAPE.halfHeight - 8;
const WIDTH = 2 * (SHAPE.halfWidth + MARGIN);
const HEIGHT = SHAPE.halfHeight + THICKNESS + 46 - TOP;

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

/** P0 is the orange base and every layer stands on the one before it. `missing` leaves one layer out, for the 404 page. */
export function StackDrawing({ missing }: { missing?: number }) {
  return (
    <svg viewBox={`${-WIDTH / 2} ${TOP} ${WIDTH} ${HEIGHT}`} className="stack-drawing" aria-hidden="true">
      <defs>
        {sideShade("side-base", "#a83700", "#d94600")}
        {sideShade("side-layer", "#0e0e47", "#15155f")}
        {faceShade("face-base", "#b63c00", "#ff7433")}
        {faceShade("face-layer", "#0c0c3f", "#2a2a8c")}
        {faceShade("face-top", "#2f2f98", "#1c1c78")}
        <linearGradient id="ghost" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={-SHAPE.halfHeight} y2={SHAPE.halfHeight}>
          <stop offset="0.45" stopColor="var(--color-orange-ink)" />
          <stop offset="0.72" stopColor="var(--color-orange-ink)" stopOpacity="0" />
        </linearGradient>
        <filter id="ground" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="15" /></filter>
      </defs>
      <path className="stack-shadow" d={SHAPE.top} transform={`translate(0 ${THICKNESS + 14}) scale(1.03)`} filter="url(#ground)" />
      {Array.from({ length: LAYERS }, (_, i) => {
        const kind = i === 0 ? "base" : "layer";
        const top = i === LAYERS - 1;
        return (
          <g key={i} transform={`translate(0 ${lift(i)})`}>
            {i === missing ? (
              <path className="stack-missing" d={SHAPE.top} />
            ) : (
              <g className="stack-slab" data-slab={`p${i}`} style={{ "--i": i } as React.CSSProperties}>
                <path d={SHAPE.side} fill={`url(#side-${kind})`} />
                <path d={SHAPE.top} fill={`url(#face-${top ? "top" : kind})`} />
                <path className="stack-rim" d={SHAPE.rim} />
                {top && <g transform={`${ISO_MATRIX} translate(-84 -84)`}><Symbol tone="dark" size={168} live /></g>}
              </g>
            )}
          </g>
        );
      })}
      {missing === undefined && <g transform={`translate(0 ${lift(LAYERS)})`}><path className="stack-ghost" d={SHAPE.top} /></g>}
    </svg>
  );
}

/** The headline as a picture: the five layers of the journey, each one a link to its story. */
export function LayerStack({ locale }: { locale: Locale }) {
  const { layers, ghost, title } = getSysMe(locale);
  const at = (i: number) => ({ top: `${(((lift(i) + THICKNESS / 2 - TOP) / HEIGHT) * 100).toFixed(2)}%`, "--i": i }) as React.CSSProperties;
  return (
    <div className="layer-stack">
      <StackDrawing />
      <ol aria-label={title}>
        {layers.map((layer, i) => (
          <li key={layer.id} style={at(i)}>
            <SiteLink href={`${localePath(locale, "/sys/me")}#${layer.id}`} data-layer={layer.id}>
              <span className="stack-name"><bdi>{layer.tag}</bdi> {layer.name}</span>
              <span className="stack-period"><bdi>{layer.period}</bdi></span>
            </SiteLink>
          </li>
        ))}
        <li style={at(layers.length)}>
          <SiteLink href={localePath(locale, "/lab")} aria-label={ghost.text}>
            <span className="stack-name"><bdi>{ghost.tag}</bdi> {ghost.name}</span>
          </SiteLink>
        </li>
      </ol>
    </div>
  );
}
