import { defineQuery } from 'groq';

const SEO_PROJECTION = /* groq */ `{ title, description, "image": image.asset->url }`;

/** Réglages du site + une page, en une seule requête. */
export const PAGE_VIEW_QUERY = defineQuery(`{
  "settings": *[_type == "settings"][0]{
    siteName,
    nav[]{ _key, label, "slug": page->slug.current },
    seo${SEO_PROJECTION}
  },
  "page": *[_type == "page" && slug.current == $slug][0]{
    _id,
    _type,
    title,
    "slug": slug.current,
    seo${SEO_PROJECTION}
  }
}`);
