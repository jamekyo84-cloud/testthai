/**
 * Thai character data tables.
 *
 * All Thai code points used here follow Unicode U+0E00–U+0E7F.
 * Reference: Royal Thai General System of Transcription (RTGS), 2002,
 * with practical adjustments for Thai personal names.
 */

/** Thai digits → Arabic digits. */
export const THAI_DIGITS: Record<string, string> = {
  '๐': '0',
  '๑': '1',
  '๒': '2',
  '๓': '3',
  '๔': '4',
  '๕': '5',
  '๖': '6',
  '๗': '7',
  '๘': '8',
  '๙': '9',
};

/**
 * Thai consonants with:
 *  - `initial`: romanization when used as an initial (onset) consonant.
 *  - `final`:   romanization when used as a final (coda) consonant.
 *              Thai allows only 8 final sounds: k, t, p, n, m, ng, y, w.
 *              Some consonants are silent as finals (e.g. ห, อ) → ''.
 *  - `class`:   consonant class (low | mid | high), used for tone rules.
 *              We accept this info but the current output is untoned
 *              (standard karaoke style used for names).
 */
export interface ThaiConsonant {
  char: string;
  initial: string;
  final: string;
  class: 'low' | 'mid' | 'high';
}

export const CONSONANTS: Record<string, ThaiConsonant> = {
  ก: { char: 'ก', initial: 'k', final: 'k', class: 'mid' },
  ข: { char: 'ข', initial: 'kh', final: 'k', class: 'high' },
  ฃ: { char: 'ฃ', initial: 'kh', final: 'k', class: 'high' },
  ค: { char: 'ค', initial: 'kh', final: 'k', class: 'low' },
  ฅ: { char: 'ฅ', initial: 'kh', final: 'k', class: 'low' },
  ฆ: { char: 'ฆ', initial: 'kh', final: 'k', class: 'low' },
  ง: { char: 'ง', initial: 'ng', final: 'ng', class: 'low' },
  จ: { char: 'จ', initial: 'ch', final: 't', class: 'mid' },
  ฉ: { char: 'ฉ', initial: 'ch', final: 't', class: 'high' },
  ช: { char: 'ช', initial: 'ch', final: 't', class: 'low' },
  ซ: { char: 'ซ', initial: 's', final: 't', class: 'low' },
  ฌ: { char: 'ฌ', initial: 'ch', final: 't', class: 'low' },
  ญ: { char: 'ญ', initial: 'y', final: 'n', class: 'low' },
  ฎ: { char: 'ฎ', initial: 'd', final: 't', class: 'mid' },
  ฏ: { char: 'ฏ', initial: 't', final: 't', class: 'mid' },
  ฐ: { char: 'ฐ', initial: 'th', final: 't', class: 'high' },
  ฑ: { char: 'ฑ', initial: 'th', final: 't', class: 'low' },
  ฒ: { char: 'ฒ', initial: 'th', final: 't', class: 'low' },
  ณ: { char: 'ณ', initial: 'n', final: 'n', class: 'low' },
  ด: { char: 'ด', initial: 'd', final: 't', class: 'mid' },
  ต: { char: 'ต', initial: 't', final: 't', class: 'mid' },
  ถ: { char: 'ถ', initial: 'th', final: 't', class: 'high' },
  ท: { char: 'ท', initial: 'th', final: 't', class: 'low' },
  ธ: { char: 'ธ', initial: 'th', final: 't', class: 'low' },
  น: { char: 'น', initial: 'n', final: 'n', class: 'low' },
  บ: { char: 'บ', initial: 'b', final: 'p', class: 'mid' },
  ป: { char: 'ป', initial: 'p', final: 'p', class: 'mid' },
  ผ: { char: 'ผ', initial: 'ph', final: 'p', class: 'high' },
  ฝ: { char: 'ฝ', initial: 'f', final: 'p', class: 'high' },
  พ: { char: 'พ', initial: 'ph', final: 'p', class: 'low' },
  ฟ: { char: 'ฟ', initial: 'f', final: 'p', class: 'low' },
  ภ: { char: 'ภ', initial: 'ph', final: 'p', class: 'low' },
  ม: { char: 'ม', initial: 'm', final: 'm', class: 'low' },
  // RTGS: ย as a final consonant typically forms part of a diphthong
  //       and is written `i` (อาย = ai, เคย = khoei).
  ย: { char: 'ย', initial: 'y', final: 'i', class: 'low' },
  ร: { char: 'ร', initial: 'r', final: 'n', class: 'low' },
  ล: { char: 'ล', initial: 'l', final: 'n', class: 'low' },
  // RTGS: ว as a final is part of a diphthong and is written `o`
  //       (แก้ว = kaeo, เปรี้ยว = priao, กาว = kao).
  ว: { char: 'ว', initial: 'w', final: 'o', class: 'low' },
  ศ: { char: 'ศ', initial: 's', final: 't', class: 'high' },
  ษ: { char: 'ษ', initial: 's', final: 't', class: 'high' },
  ส: { char: 'ส', initial: 's', final: 't', class: 'high' },
  ห: { char: 'ห', initial: 'h', final: '', class: 'high' },
  ฬ: { char: 'ฬ', initial: 'l', final: 'n', class: 'low' },
  อ: { char: 'อ', initial: '', final: '', class: 'mid' },
  ฮ: { char: 'ฮ', initial: 'h', final: '', class: 'low' },
};

/** Set of consonant characters for fast lookup. */
export const CONSONANT_SET = new Set(Object.keys(CONSONANTS));

/**
 * Known Thai consonant clusters that represent a single onset
 * ("true" clusters). Only these transliterate as a combined
 * onset; other consonant pairs are treated as separate syllables.
 */
export const TRUE_CLUSTERS: Set<string> = new Set([
  'กร', 'กล', 'กว',
  'ขร', 'ขล', 'ขว',
  'คร', 'คล', 'คว',
  'ฅร', 'ฅล', 'ฅว',
  'ฆร',
  'ตร',
  'ทร', // special: becomes "s" in many words (e.g. ทราย = sai), handled separately
  'ปร', 'ปล',
  'ผล',
  'พร', 'พล',
  'ผร',
  'ฟร', 'ฟล',
  'บร', 'บล',
  'สร', 'สล', 'สว',
]);

/**
 * Some standalone words/prefixes where `ทร` is pronounced like `s`
 * (e.g. ทราย, ทรง, ทราบ, ทรัพย์, อินทรี...). For simplicity we keep
 * `thr`-style unless word starts with ทร in the common set below.
 */
export const THO_RO_AS_S_PREFIXES: string[] = [
  'ทราย', 'ทราบ', 'ทรง', 'ทรัพย์', 'ทรุด', 'ทรวง', 'ทราม', 'ทรวด',
];

/** Thanthakhat — silence mark, kills the preceding consonant (and sometimes cluster). */
export const THANTHAKHAT = '\u0E4C'; // ์

/**
 * 2-letter silent tails ending with karan (์).
 * When these appear right after a real final, the whole digraph is silent.
 * e.g. `จันทร์` = chan (ทร์ silent), `อาจารย์` = achan (รย์ silent),
 *      `รัตน์` = rat (น์ silent, already handled by single C+karan).
 */
export const SILENT_DIGRAPH_TAILS: Set<string> = new Set([
  'ทร',
  'ตร',
  'รย',
  'รร',
  'รม',
  'ทธ',
  'ตถ',
  'ตต',
  'ตย',
  'ตว',
  'ทว',
  'ยย',
  'ตน',
  'ณย',
  'พย',
  'ภย',
  'รณ',
  'รภ',
]);

/** Mai Yamok — repeats the previous word (we duplicate the last syllable). */
export const MAI_YAMOK = '\u0E46'; // ๆ

/** Paiyan Noi — abbreviation mark, ignored. */
export const PAIYANNOI = '\u0E2F'; // ฯ

/** Tone marks, not used for pronunciation in name karaoke output. */
export const TONE_MARKS = new Set([
  '\u0E48', // ่
  '\u0E49', // ้
  '\u0E4A', // ๊
  '\u0E4B', // ๋
]);

/** Mai Taikhu ( ็ ) — shortens the vowel, already accounted for in vowel maps. */
export const MAI_TAIKHU = '\u0E47';

/** Nikhahit ( ํ ) — used in ํา (= am) and some Pali words. */
export const NIKHAHIT = '\u0E4D';

/** Yamakkan ( ๎ ) — rarely used; ignored. */
export const YAMAKKAN = '\u0E4E';

/** Above/below vowels that attach to a preceding consonant. */
export const ABOVE_BELOW_VOWELS = new Set([
  '\u0E31', // ั
  '\u0E34', // ิ
  '\u0E35', // ี
  '\u0E36', // ึ
  '\u0E37', // ื
  '\u0E38', // ุ
  '\u0E39', // ู
  '\u0E47', // ็
  '\u0E4D', // ํ
]);

/** Leading vowels that come before the consonant in the text. */
export const LEADING_VOWELS = new Set([
  '\u0E40', // เ
  '\u0E41', // แ
  '\u0E42', // โ
  '\u0E43', // ใ
  '\u0E44', // ไ
]);

/** Trailing vowels/marks that appear after the consonant. */
export const TRAILING_VOWELS = new Set([
  '\u0E30', // ะ
  '\u0E32', // า
  '\u0E33', // ำ
  '\u0E45', // ๅ (lakkhangyao)
]);

/**
 * Thai vowel patterns → romanization.
 *
 * In the pattern, `C` stands for the initial consonant (or cluster),
 * `F` stands for the final consonant (if any, optional).
 * We store the vowel part(s) only — consonants are filled by the engine.
 *
 * Order of keys here is important: longer patterns MUST be tried first.
 */
export interface VowelPattern {
  /** Literal Thai character sequence (relative to the initial C). */
  before: string;   // goes before C
  after: string;    // goes after C (can include trailing group)
  /** Vowel romanization when a final consonant exists (closed syllable). */
  withFinal: string;
  /** Vowel romanization when no final consonant (open syllable). */
  openOnly: string;
  /** Whether this vowel requires a final consonant to be valid. */
  requiresFinal?: boolean;
}

/**
 * The master vowel pattern table, ordered longest-first.
 * Anything after "C" in `after` can be followed by an optional final consonant.
 */
export const VOWEL_PATTERNS: VowelPattern[] = [
  // ----- เ- patterns -----
  { before: 'เ', after: 'ียะ', withFinal: 'ia', openOnly: 'ia' },
  { before: 'เ', after: 'ือะ', withFinal: 'uea', openOnly: 'uea' },
  { before: 'เ', after: 'ีย',  withFinal: 'ia', openOnly: 'ia' },
  { before: 'เ', after: 'ือ',  withFinal: 'uea', openOnly: 'uea' },
  { before: 'เ', after: 'ิ',   withFinal: 'oe', openOnly: 'oe' },
  { before: 'เ', after: '็',   withFinal: 'e',  openOnly: 'e' },
  { before: 'เ', after: 'อะ',  withFinal: 'o',  openOnly: 'oe' },
  { before: 'เ', after: 'อ',   withFinal: 'oe', openOnly: 'oe' },
  { before: 'เ', after: 'าะ',  withFinal: 'o',  openOnly: 'o' },
  { before: 'เ', after: 'า',   withFinal: 'ao', openOnly: 'ao' },
  { before: 'เ', after: 'ะ',   withFinal: 'e',  openOnly: 'e' },
  { before: 'เ', after: '',    withFinal: 'e',  openOnly: 'e' },

  // ----- แ- patterns -----
  { before: 'แ', after: '็',  withFinal: 'ae', openOnly: 'ae' },
  { before: 'แ', after: 'ะ',  withFinal: 'ae', openOnly: 'ae' },
  { before: 'แ', after: '',   withFinal: 'ae', openOnly: 'ae' },

  // ----- โ- -----
  { before: 'โ', after: 'ะ', withFinal: 'o', openOnly: 'o' },
  { before: 'โ', after: '',  withFinal: 'o', openOnly: 'o' },

  // ----- ใ / ไ -----
  { before: 'ใ', after: '', withFinal: 'ai', openOnly: 'ai' },
  { before: 'ไ', after: '', withFinal: 'ai', openOnly: 'ai' },

  // ----- -ั- patterns -----
  { before: '',  after: 'ัวะ', withFinal: 'ua', openOnly: 'ua' },
  { before: '',  after: 'ัว',  withFinal: 'ua', openOnly: 'ua' },
  { before: '',  after: 'ั',   withFinal: 'a',  openOnly: 'a', requiresFinal: true },

  // ----- trailing a-group -----
  { before: '',  after: 'ำ',  withFinal: 'am', openOnly: 'am' },
  { before: '',  after: 'าะ', withFinal: 'a',  openOnly: 'a' },
  { before: '',  after: 'า',  withFinal: 'a',  openOnly: 'a' },
  { before: '',  after: 'ะ',  withFinal: 'a',  openOnly: 'a' },

  // ----- i / ii -----
  { before: '',  after: 'ิ',  withFinal: 'i',  openOnly: 'i' },
  { before: '',  after: 'ี',  withFinal: 'i',  openOnly: 'i' },

  // ----- ue / uue -----
  { before: '',  after: 'ึ',  withFinal: 'ue', openOnly: 'ue' },
  { before: '',  after: 'ื',  withFinal: 'ue', openOnly: 'ue' },

  // ----- u / uu -----
  { before: '',  after: 'ุ',  withFinal: 'u',  openOnly: 'u' },
  { before: '',  after: 'ู',  withFinal: 'u',  openOnly: 'u' },

  // ----- C + ว + F (sara -ัว without the ั) -----
  // e.g. ดวง = duang, สวน = suan, สวย = suai, ชวน = chuan.
  // This requires a final consonant — otherwise ว starts the next syllable
  // (e.g. ทวี = thawi, กวี = kawi). Tried only at the START of a word;
  // mid-word this pattern is ambiguous (e.g. `นวงศ์` in `รัตนวงศ์` is
  // really `น + วงศ์`, not `นวง + ศ`).
  { before: '', after: 'ว', withFinal: 'ua', openOnly: 'ua', requiresFinal: true },

  // ----- ฤ / ฦ as vowels (handled separately too) -----
  // (see RU_PATTERNS below)
];

/**
 * Special vowel-consonant ฤ / ฦ.
 * These are tricky: ฤ can be "rue", "ri", or "roe" depending on the
 * word. We handle a few common cases explicitly and default to "rue".
 */
export const RU_LETTER = 'ฤ';
export const LU_LETTER = 'ฦ';
