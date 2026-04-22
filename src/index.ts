import { syllabify, Syllable } from './syllabify';
import { MAI_YAMOK, THAI_DIGITS } from './data';

/**
 * Options for the karaoke conversion.
 */
export interface KaraokeOptions {
  /**
   * How to separate syllables inside a single word.
   *  - "none"   : no separator, "สมชาย" → "somchai"
   *  - "hyphen" : hyphen,       "สมชาย" → "som-chai"
   *  - "space"  : single space, "สมชาย" → "som chai"
   *
   * Default: "none" (most common for everyday karaoke).
   */
  syllableSeparator?: 'none' | 'hyphen' | 'space';

  /**
   * Capitalization strategy.
   *  - "none"  : lower-case output.
   *  - "first" : first letter of each whitespace-separated word capitalized.
   *  - "upper" : whole output upper-cased.
   *
   * Default: "none".
   */
  capitalization?: 'none' | 'first' | 'upper';
}

const DEFAULT_OPTIONS: Required<KaraokeOptions> = {
  syllableSeparator: 'none',
  capitalization: 'none',
};

/**
 * Detect whether a character is in the Thai Unicode block.
 */
function isThaiChar(ch: string): boolean {
  const code = ch.codePointAt(0) ?? 0;
  return code >= 0x0e00 && code <= 0x0e7f;
}

/**
 * Treat whitespace as Thai for tokenization so that `ๆ` inside a Thai
 * run (separated from its preceding word only by a space) is handled
 * correctly by the yamok-expansion step.
 */
function isThaiOrSpace(ch: string): boolean {
  return isThaiChar(ch) || /\s/.test(ch);
}

/**
 * Tokenize a free-form string into a list of chunks, each being either
 * a run of Thai text (+ embedded tone marks / digits) or a run of
 * non-Thai text to be passed through unchanged.
 */
function tokenize(input: string): Array<{ thai: boolean; text: string }> {
  const tokens: Array<{ thai: boolean; text: string }> = [];
  if (!input) return tokens;

  // Use "Thai OR whitespace" as the Thai-chunk predicate so that
  // whitespace between Thai words stays inside the Thai chunk (this
  // keeps `ๆ` adjacent to its preceding word for yamok expansion).
  const classify = (ch: string): 'thai' | 'other' =>
    isThaiOrSpace(ch) ? 'thai' : 'other';

  let current = '';
  let currentClass = classify(input[0]);

  for (const ch of input) {
    const cls = classify(ch);
    if (cls === currentClass) {
      current += ch;
    } else {
      if (current) tokens.push({ thai: currentClass === 'thai', text: current });
      current = ch;
      currentClass = cls;
    }
  }
  if (current) tokens.push({ thai: currentClass === 'thai', text: current });

  // If a token is pure-whitespace, classify it as non-Thai so it
  // passes through unmodified (preserves original spacing in mixed
  // input like `hello สวัสดี`).
  return tokens.map((t) => {
    if (t.thai && /^\s+$/.test(t.text)) return { thai: false, text: t.text };
    return t;
  });
}

/**
 * Expand `ๆ` (mai yamok) in a whitespace-separated Thai sequence.
 * If the token before `ๆ` exists, we duplicate its karaoke output.
 * This function operates on already-tokenized chunks (strings).
 */
function expandYamokInWords(words: string[]): string[] {
  const out: string[] = [];
  for (const w of words) {
    if (w === MAI_YAMOK && out.length > 0) {
      // Find the last non-whitespace entry to duplicate.
      let prev = '';
      for (let k = out.length - 1; k >= 0; k--) {
        if (!/^\s+$/.test(out[k])) {
          prev = out[k];
          break;
        }
      }
      out.push(prev);
    } else {
      out.push(w);
    }
  }
  return out;
}

/**
 * Apply capitalization + separator to a set of syllables.
 */
function formatSyllables(
  syllables: Syllable[],
  opts: Required<KaraokeOptions>
): string {
  const sep = opts.syllableSeparator === 'hyphen'
    ? '-'
    : opts.syllableSeparator === 'space'
      ? ' '
      : '';
  return syllables.map((s) => s.roman).filter((s) => s.length > 0).join(sep);
}

function capitalizeFirst(word: string): string {
  if (!word) return word;
  return word[0].toUpperCase() + word.substring(1);
}

function applyCapitalization(text: string, mode: 'none' | 'first' | 'upper'): string {
  if (mode === 'upper') return text.toUpperCase();
  if (mode === 'first') {
    return text
      .split(/(\s+|-+)/)
      .map((chunk) => (/^\s+$/.test(chunk) || /^-+$/.test(chunk) ? chunk : capitalizeFirst(chunk)))
      .join('');
  }
  return text;
}

/**
 * Convert any Thai text to its karaoke (romanized) equivalent.
 *
 * Designed to cover every Thai letter, including:
 *  - all 44 consonants (live + obsolete ฃ, ฅ)
 *  - all vowel forms (short/long, leading/trailing/above/below, diphthongs)
 *  - tone marks (not rendered, as is typical for karaoke)
 *  - karan (์) silencing rules
 *  - silent leaders (อย่า, หน, หม, ...)
 *  - common consonant clusters (กร, ตร, ปล, ...)
 *  - `รร` as sara a-an (ธรรม → tham, กรรม → kam)
 *  - ฤ / ฦ as vowel-consonants
 *  - Thai digits (๐–๙ → 0–9)
 *  - mai yamok (ๆ) and paiyan noi (ฯ)
 *
 * The conversion is tuned for everyday Thai personal names so that
 * the output reads naturally when used on IDs / forms / passports.
 *
 * @example
 * toKaraoke("สมชาย ใจดี")                // "somchai chaidi"
 * toKaraoke("สมชาย ใจดี", { capitalization: "first" })
 *                                         // "Somchai Chaidi"
 * toKaraoke("วิทยา")                     // "witthaya"
 * toKaraoke("กิตติพงษ์")                 // "kittiphong"
 */
export function toKaraoke(
  input: string,
  options: KaraokeOptions = {}
): string {
  const opts: Required<KaraokeOptions> = { ...DEFAULT_OPTIONS, ...options };
  if (!input) return '';

  const tokens = tokenize(input);

  const convertedPieces: string[] = [];
  for (const tok of tokens) {
    if (!tok.thai) {
      convertedPieces.push(tok.text);
      continue;
    }

    // Split by whitespace to handle ๆ duplication robustly.
    const words = tok.text.split(/(\s+)/);
    const expanded = expandYamokInWords(words);

    const pieces = expanded.map((w) => {
      if (!w) return '';
      if (/^\s+$/.test(w)) return w;
      if (w === MAI_YAMOK) return '';

      // Handle a single Thai digit run inline (already handled in syllabify,
      // but keep whitespace boundaries intact here).
      if ([...w].every((c) => THAI_DIGITS[c] !== undefined)) {
        return [...w].map((c) => THAI_DIGITS[c]).join('');
      }

      const syllables = syllabify(w);
      return formatSyllables(syllables, opts);
    });
    convertedPieces.push(pieces.join(''));
  }

  const joined = convertedPieces.join('');
  return applyCapitalization(joined, opts.capitalization);
}

/**
 * A structured result for a Thai personal name.
 */
export interface ThaiNameResult {
  original: {
    firstName: string;
    lastName: string;
  };
  karaoke: {
    firstName: string;
    lastName: string;
    /** Convenience: `firstName + " " + lastName`. */
    fullName: string;
  };
}

/**
 * Convert a Thai personal name to its karaoke form.
 *
 * Accepts either:
 *  - `convertThaiName("สมชาย ใจดี")`  (single string, split by whitespace)
 *  - `convertThaiName("สมชาย", "ใจดี")` (first, last as separate args)
 *
 * Output is always capitalized with the first letter of each name
 * in upper case, which matches Thai passport / legal-document conventions.
 *
 * @example
 * convertThaiName("สมชาย ใจดี")
 * // {
 * //   original: { firstName: "สมชาย", lastName: "ใจดี" },
 * //   karaoke:  { firstName: "Somchai", lastName: "Chaidi", fullName: "Somchai Chaidi" }
 * // }
 */
export function convertThaiName(full: string): ThaiNameResult;
export function convertThaiName(first: string, last: string): ThaiNameResult;
export function convertThaiName(a: string, b?: string): ThaiNameResult {
  let firstName: string;
  let lastName: string;

  if (b !== undefined) {
    firstName = a.trim();
    lastName = b.trim();
  } else {
    const parts = a.trim().split(/\s+/);
    firstName = parts[0] ?? '';
    // Everything after the first whitespace-separated piece is the surname.
    lastName = parts.slice(1).join(' ');
  }

  const firstRoman = toKaraoke(firstName, { capitalization: 'first' });
  const lastRoman = toKaraoke(lastName, { capitalization: 'first' });

  return {
    original: { firstName, lastName },
    karaoke: {
      firstName: firstRoman,
      lastName: lastRoman,
      fullName: [firstRoman, lastRoman].filter(Boolean).join(' '),
    },
  };
}

export { syllabify } from './syllabify';
export type { Syllable } from './syllabify';
