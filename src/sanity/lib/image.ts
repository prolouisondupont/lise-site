import { createImageUrlBuilder } from '@sanity/image-url';
import { sanityClient } from 'sanity:client';

const builder = createImageUrlBuilder(sanityClient);

type ImageSource = Parameters<typeof builder.image>[0];

/** Constructeur d'URL d'image Sanity (recadrage hotspot/crop, format automatique). */
export function urlFor(source: ImageSource) {
  return builder.image(source).auto('format');
}

/** srcset pour une largeur d'affichage donnée et un ratio fixe (largeur / hauteur). */
export function srcSetFor(source: ImageSource, widths: number[], ratio: number) {
  return widths
    .map((w) => `${urlFor(source).width(w).height(Math.round(w / ratio)).fit('crop').url()} ${w}w`)
    .join(', ');
}
