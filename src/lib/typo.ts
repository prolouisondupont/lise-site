// Typographie française : espace insécable avant « : » et dans les guillemets, espace fine insécable
// avant « ; ! ? », pour qu'une ponctuation ne commence jamais une ligne (titres étroits sur mobile).
const NBSP = String.fromCharCode(0xa0);
const NNBSP = String.fromCharCode(0x202f);

export function fr(text: string | null | undefined): string {
  if (!text) return '';
  return text
    .replace(/ ([:»])/g, `${NBSP}$1`)
    .replace(/ ([;!?])/g, `${NNBSP}$1`)
    .replace(/« /g, `«${NBSP}`);
}
