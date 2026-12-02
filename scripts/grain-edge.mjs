// Génère public/textures/grain-edge.png : masque du bord granuleux des fonds de section
// (équivalent de l'effet « Texture » de Figma, rayon 84, grain 3). À relancer seulement pour changer la matière.
// Usage : node scripts/grain-edge.mjs
import { writeFileSync } from 'node:fs';
import sharp from 'sharp';

const W = 1024; // se répète horizontalement sans raccord visible
const H = 136;
const SCALE = 2; // écrans haute densité
const GRAIN = 0.9 * SCALE; // taille des grains (écart-type du flou, en px)

const w = W * SCALE;
const h = H * SCALE;

// Bruit blanc reproductible (mulberry32).
let seed = 84;
const random = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
let noise = Float32Array.from({ length: w * h }, random);

// Flou gaussien séparable, bouclé horizontalement : des grains arrondis.
const radius = Math.ceil(GRAIN * 3);
const kernel = Array.from({ length: 2 * radius + 1 }, (_, i) => Math.exp(-((i - radius) ** 2) / (2 * GRAIN ** 2)));
const sum = kernel.reduce((a, b) => a + b);
const blur = (src, dx, dy) => {
  const out = new Float32Array(src.length);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let v = 0;
      for (let k = -radius; k <= radius; k++)
        v += kernel[k + radius] * src[((y + k * dy + h) % h) * w + ((x + k * dx + w) % w)];
      out[y * w + x] = v / sum;
    }
  return out;
};
noise = blur(blur(noise, 1, 0), 0, 1);

// Égalisation : le bruit devient uniforme entre 0 et 1, un seuil = une densité exacte.
const order = Array.from(noise.keys()).sort((a, b) => noise[a] - noise[b]);
const rank = new Float32Array(noise.length);
order.forEach((index, i) => (rank[index] = i / order.length));

const pixels = Buffer.alloc(w * h * 4, 255);
for (let y = 0; y < h; y++) {
  const t = y / (h - 1);
  // Densité : quelques grains isolés en haut, matière pleine en bas.
  const density = t < 0.5 ? 0.5 * (2 * t) ** 2.6 : 1 - 0.5 * (2 * (1 - t)) ** 2.6;
  for (let x = 0; x < w; x++) {
    const i = y * w + x;
    const edge = (density - (1 - rank[i])) / 0.05 + 0.5; // bord du grain adouci
    const alpha = t === 1 ? 1 : t === 0 ? 0 : Math.min(1, Math.max(0, edge));
    pixels[i * 4 + 3] = Math.round(alpha * 255);
  }
}
writeFileSync(
  new URL('../public/textures/grain-edge.png', import.meta.url),
  await sharp(pixels, { raw: { width: w, height: h, channels: 4 } }).png({ palette: true, colours: 8, effort: 10, compressionLevel: 9 }).toBuffer(),
);
