export const PANGRAMS: Record<"en" | "de", string[]> = {
  en: [
    "The quick brown fox jumps over the lazy dog",
    "Pack my box with five dozen liquor jugs",
    "How vexingly quick daft zebras jump",
    "The five boxing wizards jump quickly",
    "Jackdaws love my big sphinx of quartz",
    "Crazy Frederick bought many very exquisite opal jewels",
    "We promptly judged antique ivory buckles for the next prize",
    "A quick movement of the enemy will jeopardize six gunboats",
  ],
  de: [
    "Falsches Üben von Xylophonmusik quält jeden größeren Zwerg",
    "Zwölf Boxkämpfer jagten Viktor quer über den großen Sylter Deich",
    "Jeder wackere Bayer vertilgt knapp zwo Maß Bier",
    "Schweißgequält zündet Typograf Jakob verflixt böse Kerzen an",
    "Vom Feld zog nach Hause quirlig ein Bäxchen voller Gemüt",
  ],
};

export function getRandomPangram(language: "en" | "de" = "en"): string {
  const list = PANGRAMS[language];
  return list[Math.floor(Math.random() * list.length)];
}

export function getUniqueChars(pangram: string): string[] {
  const seen = new Set<string>();
  const chars: string[] = [];
  for (const c of pangram.toLowerCase()) {
    if (/[a-z]/.test(c) && !seen.has(c)) {
      seen.add(c);
      chars.push(c);
    }
  }
  return chars;
}

// ─── Charset options for draw mode ───────────────────────────────────────────

export type CharSet = "basic" | "extended";

/** Lowercase a–z + digits + punctuation (default). */
export const LETTERS_BASIC = [
  ..."abcdefghijklmnopqrstuvwxyz",
  ..."0123456789",
  ",", ".", "-", "\u2019", "!", "?",
];

/** Lowercase + uppercase A–Z + digits + punctuation. */
export const LETTERS_EXTENDED = [
  ...LETTERS_BASIC,
  ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ",
];

/** @deprecated use LETTERS_BASIC or LETTERS_EXTENDED instead */
export const ALL_LETTERS = LETTERS_BASIC;

// ─── Letter categories for typographic guide lines ────────────────────────────

export type LetterCategory = 'x-height' | 'ascender' | 'descender' | 'number' | 'punctuation';

export const LETTER_CATEGORY: Record<string, LetterCategory> = {
  a: 'x-height', c: 'x-height', e: 'x-height', m: 'x-height', n: 'x-height',
  o: 'x-height', r: 'x-height', s: 'x-height', u: 'x-height', v: 'x-height',
  w: 'x-height', x: 'x-height', z: 'x-height',
  b: 'ascender', d: 'ascender', f: 'ascender', h: 'ascender', k: 'ascender',
  l: 'ascender', i: 'ascender', t: 'ascender',
  g: 'descender', j: 'descender', p: 'descender', q: 'descender', y: 'descender',
  '0': 'number', '1': 'number', '2': 'number', '3': 'number', '4': 'number',
  '5': 'number', '6': 'number', '7': 'number', '8': 'number', '9': 'number',
  ',': 'punctuation', '.': 'punctuation', '-': 'punctuation', '\u2019': 'punctuation',
  '!': 'punctuation', '?': 'punctuation',
  // Uppercase letters all sit at ascender height
  A: 'ascender', B: 'ascender', C: 'ascender', D: 'ascender', E: 'ascender',
  F: 'ascender', G: 'ascender', H: 'ascender', I: 'ascender', J: 'ascender',
  K: 'ascender', L: 'ascender', M: 'ascender', N: 'ascender', O: 'ascender',
  P: 'ascender', Q: 'ascender', R: 'ascender', S: 'ascender', T: 'ascender',
  U: 'ascender', V: 'ascender', W: 'ascender', X: 'ascender', Y: 'ascender',
  Z: 'ascender',
};

// Canvas guide line positions (fraction of canvas height, top=0)
// Matches font metrics: ASCENDER=800, X_HEIGHT=500, BASELINE=0, DESCENDER=-200
export const GUIDE_LINES = {
  ascender: 0.05,  // 5% from top
  xHeight: 0.31,   // 31% from top
  baseline: 0.75,  // 75% from top
  descender: 0.92, // 92% from top
} as const;
