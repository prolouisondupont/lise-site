/** Légende d'une publication simulée : « *texte* » s'affiche en italique (champ texte simple de Sanity). */
export function captionParts(text: string): { text: string; em: boolean }[] {
  return text
    .split(/(\*[^*\n]+\*)/)
    .filter(Boolean)
    .map((part) => (/^\*[^*]+\*$/.test(part) ? { text: part.slice(1, -1), em: true } : { text: part, em: false }));
}
