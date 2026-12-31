// Isometric shapes for the site's drawings: x runs down to the right, y down to the left, z straight up.
const COS = Math.cos(Math.PI / 6);
const SIN = 0.5;

const round = (n: number) => Math.round(n * 100) / 100;

/** Where a point lands on the page. */
export const project = (x: number, y: number, z = 0): [number, number] => [round((x - y) * COS), round((x + y) * SIN - z)];

/** The SVG matrix that lays a flat drawing on top of an isometric shape. */
export const ISO_MATRIX = `matrix(${round(COS)} ${SIN} ${round(-COS)} ${SIN} 0 0)`;

/** The matrix that stands a drawing upright, facing down to the left, with its lower start corner at x,y. */
export function standing(x: number, y: number) {
  const [left, top] = project(x, y);
  return `matrix(${round(COS)} ${SIN} 0 1 ${left} ${top})`;
}

/** A slab with rounded corners, centred on 0,0 at the height of its top face. Square unless `depth` says otherwise. */
export function slab(width: number, radius: number, thickness: number, depth = width) {
  const [a, b] = [width / 2, depth / 2];
  const [rx, ry] = [round(Math.SQRT2 * radius * COS), round(Math.SQRT2 * radius * SIN)];
  // The ends of the four straight edges, clockwise from the back.
  const p = [
    project(-a + radius, -b), project(a - radius, -b), project(a, -b + radius), project(a, b - radius),
    project(a - radius, b), project(-a + radius, b), project(-a, b - radius), project(-a, -b + radius),
  ];
  const right: [number, number] = [round((a + b - 2 * radius) * COS + rx), round((a - b) * SIN)];
  const left: [number, number] = [-right[0], -right[1]];
  const down = ([x, y]: [number, number]): [number, number] => [x, round(y + thickness)];
  const arc = (sweep: 0 | 1, to: [number, number]) => `A${rx} ${ry} 0 0 ${sweep} ${to}`;
  return {
    halfWidth: right[0],
    halfHeight: round((a + b - 2 * radius) * SIN + ry),
    /** Where the rounded front corner starts and ends, as a share of the width: the light changes there. */
    corner: round((radius * COS) / (2 * right[0])),
    /** Where the front corner is, as a share of the width. */
    front: round(0.5 + ((a - b) * COS) / (2 * right[0])),
    top: `M${p[0]}L${p[1]}${arc(1, p[2])}L${p[3]}${arc(1, p[4])}L${p[5]}${arc(1, p[6])}L${p[7]}${arc(1, p[0])}Z`,
    side: `M${left}L${down(left)}${arc(0, down(p[5]))}L${down(p[4])}${arc(0, down(p[3]))}L${down(p[2])}${arc(0, down(right))}L${right}Z`,
    /** The front edge of the top face, where it catches the light. */
    rim: `M${left}${arc(0, p[5])}L${p[4]}${arc(0, p[3])}L${p[2]}${arc(0, right)}`,
  };
}

/** The half-axes of the ellipse that a circle becomes when it lies flat. */
export const disc = (radius: number) => ({ rx: round(Math.SQRT2 * radius * COS), ry: round(Math.SQRT2 * radius * SIN) });

/** The three visible faces of a box: its back corner is at x,y,z. */
export function box([x, y, z]: [number, number, number], [width, depth, height]: [number, number, number]) {
  const [x2, y2, z2] = [x + width, y + depth, z + height];
  const face = (...points: [number, number, number][]) => points.map((point) => project(...point).join(",")).join(" ");
  return {
    top: face([x, y, z2], [x2, y, z2], [x2, y2, z2], [x, y2, z2]),
    left: face([x, y2, z2], [x2, y2, z2], [x2, y2, z], [x, y2, z]),
    right: face([x2, y2, z2], [x2, y, z2], [x2, y, z], [x2, y2, z]),
  };
}

/** A block that stands on the ground at x,y. */
export const block = (x: number, y: number, size: number, height: number) => box([x, y, 0], [size, size, height]);
