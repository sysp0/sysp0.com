import { besideLayer, boxUpTo, Ground, lift, SHAPE, Slab, STACK_BOX, StackShades } from "@/components/brand/LayerStack";
import { LayerScene } from "@/components/brand/LayerScene";
import type { Layer } from "@/lib/site";

const order = (i: number) => ({ "--i": i }) as React.CSSProperties;

/** The stack builds itself while the story goes by: a layer lands when its chapter comes up (see FollowChapters), and what it is about stands on it. */
export function JourneyMap({ layers, label }: { layers: Layer[]; label: string }) {
  return (
    <nav className="journey-map" aria-label={label}>
      <div className="layer-stack">
        <svg viewBox={STACK_BOX} className="stack-drawing" aria-hidden="true">
          <defs><StackShades /></defs>
          <Ground />
          {layers.map((layer, i) => (
            <g key={layer.id} transform={`translate(0 ${lift(i)})`}>
              <g className="journey-slab" style={order(i)}>
                <Slab index={i} open={false}>
                  <g className="journey-open"><path d={SHAPE.top} fill={`url(#face-${i ? "top" : "base-top"})`} /><LayerScene index={i} /></g>
                </Slab>
              </g>
            </g>
          ))}
          <path className="stack-ghost journey-next" d={SHAPE.top} />
        </svg>
        <ol>
          {layers.map((layer, i) => (
            <li key={layer.id} style={besideLayer(i)}>
              <a href={`#${layer.id}`}><span className="stack-name">{layer.name}</span></a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}

/** The stack as it was at one layer, small. The colours come from the big drawing. */
export function StackAt({ index }: { index: number }) {
  return (
    <svg viewBox={boxUpTo(index)} className="chapter-stack" aria-hidden="true">
      {Array.from({ length: index + 1 }, (_, i) => (
        <g key={i} transform={`translate(0 ${lift(i)})`}>
          <Slab index={i} open={i === index}>{i === index && <LayerScene index={i} />}</Slab>
        </g>
      ))}
    </svg>
  );
}
