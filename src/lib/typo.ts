// Typographie française : espace insécable avant « : » et dans les guillemets, espace fine insécable
// avant « ; ! ? », pour qu'une ponctuation ne commence jamais une ligne (titres étroits sur mobile).
export function fr(text: string | null | undefined): string {
  if (!text) return '';
  return text
    .replace(/ ([:»])/g, ' $1')
    .replace(/ ([;!?])/g, ' $1')
    .replace(/« /g, '« ');
}
