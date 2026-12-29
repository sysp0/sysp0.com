// Isometric shapes for the site's drawings: x runs down to the right, y down to the left, z straight up.
const COS = Math.cos(Math.PI / 6);
const SIN = 0.5;

const round = (n: number) => Math.round(n * 100) / 100;

/** The SVG matrix that lays a flat drawing on top of an isometric shape. */
export const ISO_MATRIX = `matrix(${round(COS)} ${SIN} ${round(-COS)} ${SIN} 0 0)`;

/** A square slab with rounded corners, centred on 0,0 at the height of its top face. */
export function slab(size: number, radius: number, thickness: number) {
  const inner = size / 2 - radius;
  const [a, b] = [(size / 2 + inner) * COS, (size / 2 + inner) * SIN].map(round);
  const [c, d] = [radius * COS, radius * SIN].map(round);
  const [rx, ry] = [Math.SQRT2 * radius * COS, Math.SQRT2 * radius * SIN].map(round);
  const halfWidth = round(2 * inner * COS + rx);
  const t = thickness;
  const arc = (sweep: 0 | 1, x: number, y: number) => `A${rx} ${ry} 0 0 ${sweep} ${round(x)} ${round(y)}`;
  return {
    halfWidth,
    halfHeight: round(2 * inner * SIN + ry),
    /** Where the rounded front corner starts and ends, as a share of the width: the light changes there. */
    corner: round(c / (2 * halfWidth)),
    top: `M${-c} ${-b}${arc(1, c, -b)}L${a} ${-d}${arc(1, a, d)}L${c} ${b}${arc(1, -c, b)}L${-a} ${d}${arc(1, -a, -d)}Z`,
    side: `M${-halfWidth} 0V${t}${arc(0, -a, d + t)}L${-c} ${round(b + t)}${arc(0, c, b + t)}L${a} ${round(d + t)}${arc(0, halfWidth, t)}V0Z`,
    /** The front edge of the top face, where it catches the light. */
    rim: `M${-halfWidth} 0${arc(0, -a, d)}L${-c} ${b}${arc(0, c, b)}L${a} ${d}${arc(0, halfWidth, 0)}`,
  };
}

const point = (x: number, y: number, z: number) => `${round((x - y) * COS)},${round((x + y) * SIN - z)}`;

/** The three visible faces of a block that stands on the ground at x,y. */
export function block(x: number, y: number, size: number, height: number) {
  const [x2, y2] = [x + size, y + size];
  return {
    top: [point(x, y, height), point(x2, y, height), point(x2, y2, height), point(x, y2, height)].join(" "),
    left: [point(x, y2, height), point(x2, y2, height), point(x2, y2, 0), point(x, y2, 0)].join(" "),
    right: [point(x2, y2, height), point(x2, y, height), point(x2, y, 0), point(x2, y2, 0)].join(" "),
  };
}
