// Découpe les textes pour l'animation « récit » (CSS pur, délais calculés au build).
// Le rythme suit la ponctuation : on marque un temps après une virgule, un plus long après un point.

/** Réglages du rythme, en millisecondes. */
const RHYTHM = {
  titleStart: 200,
  letter: 34,
  /** Temps marqué au tiret du titre. */
  dash: 320,
  titleToText: 50,
  word: 25,
  comma: 90,
  period: 260,
  /** Négatif : les verbes entrent pendant les derniers mots du texte. */
  verb: 160,
} as const;

export interface Letter {
  char: string;
  delay: number;
}
/** Titre → segments (séparés au tiret) → mots → lettres. */
export type TitleSegment = Letter[][];

export interface Fragment {
  text: string;
  strong: boolean;
  em: boolean;
  /** Lien (annotation « internalLink » de Sanity). */
  href?: string | undefined;
  /** Infobulle du lien (champ « Infobulle », sinon le titre de la page). */
  tip?: string | undefined;
}
export interface Word {
  fragments: Fragment[];
  delay: number;
}

export interface TellBlock {
  listItem?: string | null;
  markDefs?: Array<{ _key: string; _type?: string; href?: string | null; tooltip?: string | null; pageTitle?: string | null }> | null;
  children?: Array<{ text?: string | null; marks?: string[] | null }> | null;
}

export function tellTitle(
  title: string,
  start: number = RHYTHM.titleStart,
): { segments: TitleSegment[]; end: number } {
  let delay = start;
  // Le tiret reste à la fin du premier segment : « LISE OUDDA - » / « CANDIDATURE AU CCNT ».
  const parts = title.trim().split(/(?<=\s[-–—])\s+/);
  const segments = parts.map((part, index) => {
    if (index > 0) delay += RHYTHM.dash;
    return part.split(/\s+/).map((word) =>
      Array.from(word, (char) => {
        const letter = { char, delay };
        delay += RHYTHM.letter;
        return letter;
      }),
    );
  });
  return { segments, end: delay };
}

/** Paragraphes → mots. Un mot peut mêler plusieurs styles (« (CCNT) » en gras suivi d'un point normal). */
/** Typographie française : « : », « ; », « ? », « ! » et les guillemets ne passent jamais seuls à la ligne. */
const keepPunctuation = (text: string) => text.replace(/ (?=[:;?!»])/g, ' ').replace(/« /g, '« ');

/** null = retour à la ligne voulu. */
function splitWords(blocks: TellBlock[]): (Fragment[] | null)[][] {
  return blocks
    .map((block) => {
      const words: (Fragment[] | null)[] = [];
      let current: Fragment[] = [];
      for (const span of block.children ?? []) {
        const strong = span.marks?.includes('strong') ?? false;
        const em = span.marks?.includes('em') ?? false;
        const def = block.markDefs?.find((mark) => span.marks?.includes(mark._key));
        const href = def?.href ?? undefined;
        const tip = def?.tooltip || (def?.pageTitle ? `Voir la page « ${def.pageTitle} » →` : undefined);
        // Espaces ordinaires seulement : l'espace insécable (« mot : ») ne coupe pas le mot.
        for (const piece of keepPunctuation(span.text ?? '').split(/(\n|[ \t]+)/)) {
          if (piece === '') continue;
          if (/^[ \t\n]+$/.test(piece)) {
            if (current.length) words.push(current);
            current = [];
            if (piece === '\n') words.push(null);
          } else {
            current.push({ text: piece, strong, em, href, tip });
          }
        }
      }
      if (current.length) words.push(current);
      return words;
    })
    .filter((words) => words.length > 0);
}

export function tellText(
  blocks: TellBlock[],
  start: number,
  pace = 1,
): { paragraphs: (Word | null)[][]; end: number } {
  let delay = start + RHYTHM.titleToText;
  const paragraphs = splitWords(blocks).map((words) =>
    words.map((fragments) => {
      if (!fragments) return null;
      const word = { fragments, delay: Math.round(delay) };
      const text = fragments.map((fragment) => fragment.text).join('');
      delay += RHYTHM.word * pace;
      if (/[,;:]$/.test(text)) delay += RHYTHM.comma * pace;
      if (/[.!?…]$/.test(text)) delay += RHYTHM.period * pace;
      return word;
    }),
  );
  return { paragraphs, end: Math.round(delay) };
}

/** Verbes de l'accueil : ils arrivent dès le chargement, l'un après l'autre, sans attendre le texte (2026-12-09). */
export function verbDelay(index: number): number {
  return index * RHYTHM.verb;
}
