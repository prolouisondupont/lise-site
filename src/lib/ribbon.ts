// Ruban qui se dessine au scroll : tracé lissé + correspondance « position de scroll → longueur dessinée ».

export type Point = [x: number, y: number];

/** Courbe lisse (Catmull-Rom centripète → Bézier) passant par tous les points. */
export function smoothPath(points: Point[]): string {
  const p = points;
  if (p.length < 2) return '';
  const fmt = (n: number) => n.toFixed(1);
  const dist = (a: Point, b: Point) => Math.max(Math.hypot(b[0] - a[0], b[1] - a[1]), 1e-3);
  let d = `M${fmt(p[0]![0])} ${fmt(p[0]![1])}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p1 = p[i]!;
    const p2 = p[i + 1]!;
    const p0 = p[i - 1] ?? p1;
    const p3 = p[i + 2] ?? p2;
    const d1 = Math.sqrt(dist(p0, p1));
    const d2 = Math.sqrt(dist(p1, p2));
    const d3 = Math.sqrt(dist(p2, p3));
    const control = (axis: 0 | 1): [number, number] => {
      const c1 =
        p0 === p1
          ? p1[axis]
          : (d1 * d1 * p2[axis] - d2 * d2 * p0[axis] + (2 * d1 * d1 + 3 * d1 * d2 + d2 * d2) * p1[axis]) /
            (3 * d1 * (d1 + d2));
      const c2 =
        p3 === p2
          ? p2[axis]
          : (d3 * d3 * p1[axis] - d2 * d2 * p3[axis] + (2 * d3 * d3 + 3 * d3 * d2 + d2 * d2) * p2[axis]) /
            (3 * d3 * (d3 + d2));
      return [c1, c2];
    };
    const [x1, x2] = control(0);
    const [y1, y2] = control(1);
    d += `C${fmt(x1)} ${fmt(y1)} ${fmt(x2)} ${fmt(y2)} ${fmt(p2[0])} ${fmt(p2[1])}`;
  }
  return d;
}

/**
 * Longueur à dessiner pour que la pointe du ruban soit à la hauteur `y`.
 * Le ruban fait des boucles et des traversées horizontales : on lisse la correspondance sur
 * ± `spread` px pour que ces passages se dessinent au fil du scroll au lieu de sauter.
 */
export function lengthForHeight(path: SVGPathElement, height: number, spread: number): (y: number) => number {
  const total = path.getTotalLength();
  const step = 8;
  const rows = Math.ceil(height / step) + 1;
  const raw = new Float64Array(rows);

  const samples = Math.max(200, Math.ceil(total / 12));
  let row = 0;
  for (let i = 0; i <= samples; i++) {
    const length = (i / samples) * total;
    const { y } = path.getPointAtLength(length);
    while (row < rows && row * step <= y) raw[row++] = length;
  }
  while (row < rows) raw[row++] = total;

  const radius = Math.max(1, Math.round(spread / step));
  const at = (i: number) => (i < 0 ? raw[0]! : i >= rows ? total : raw[i]!);
  const smooth = new Float64Array(rows);
  for (let i = 0; i < rows; i++) {
    let sum = 0;
    for (let k = -radius; k <= radius; k++) sum += at(i + k);
    smooth[i] = sum / (2 * radius + 1);
  }

  return (y) => {
    if (y <= -spread) return 0;
    // Avant le haut de la section : montée progressive depuis zéro.
    if (y < 0) return smooth[0]! * (1 + y / spread);
    const position = Math.min(y / step, rows - 1);
    const i = Math.floor(position);
    const a = smooth[i]!;
    const b = smooth[Math.min(i + 1, rows - 1)]!;
    return y >= height ? total : a + (b - a) * (position - i);
  };
}
