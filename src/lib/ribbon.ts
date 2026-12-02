// Ruban qui se dessine au scroll : tracé lissé + correspondance « position de scroll → longueur dessinée ».

export type Point = [x: number, y: number];

/**
 * Courbe guidée par les points (B-spline cubique → Bézier) : courbure continue, donc aucun angle.
 * Elle part du premier point, finit au dernier, et passe près des autres sans les toucher exactement.
 */
export function smoothPath(points: Point[]): string {
  if (points.length < 2) return '';
  const first = points[0]!;
  const last = points[points.length - 1]!;
  // Extrémités répétées : la courbe les atteint exactement.
  const p = [first, first, ...points, last, last];
  const fmt = (x: number, y: number) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  let d = `M${fmt(...first)}`;
  for (let i = 1; i < p.length - 2; i++) {
    const [x1, y1] = p[i]!;
    const [x2, y2] = p[i + 1]!;
    const [x3, y3] = p[i + 2]!;
    d +=
      `C${fmt((2 * x1 + x2) / 3, (2 * y1 + y2) / 3)} ` +
      `${fmt((x1 + 2 * x2) / 3, (y1 + 2 * y2) / 3)} ` +
      fmt((x1 + 4 * x2 + x3) / 6, (y1 + 4 * y2 + y3) / 6);
  }
  return d;
}

/**
 * Longueur à dessiner pour que la pointe du ruban soit à la hauteur `y`.
 * Le ruban fait des traversées horizontales et remonte parfois : on lisse la correspondance sur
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
