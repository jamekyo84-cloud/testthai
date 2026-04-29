import {
  CONSONANTS,
  CONSONANT_SET,
  TRUE_CLUSTERS,
  VOWEL_PATTERNS,
  THAI_DIGITS,
  THANTHAKHAT,
  MAI_YAMOK,
  PAIYANNOI,
  TONE_MARKS,
  ABOVE_BELOW_VOWELS,
  LEADING_VOWELS,
  TRAILING_VOWELS,
  MAI_TAIKHU,
  NIKHAHIT,
  YAMAKKAN,
  VowelPattern,
  THO_RO_AS_S_PREFIXES,
  SILENT_DIGRAPH_TAILS,
} from './data';

/**
 * A single segmented syllable with its romanized form.
 */
export interface Syllable {
  /** Original Thai characters for this syllable. */
  thai: string;
  /** Romanized (karaoke) form. */
  roman: string;
}

interface InitialMatch {
  /** Number of characters of the original text consumed by the initial. */
  length: number;
  /** Romanized initial (onset). */
  roman: string;
}

/** Thai sonorants that can follow a silent `ห` or `อ` leader. */
const SILENT_HOR_FOLLOWERS = new Set(['น', 'ม', 'ย', 'ร', 'ล', 'ว', 'ญ', 'ง']);

/**
 * Cluster-aware initial matcher that is more permissive when a
 * leading-vowel pattern surrounds the consonant pair. See
 * `matchInitial` for the default rules.
 */
function matchInitialForPattern(
  word: string,
  pos: number,
  pattern: { before: string; after: string }
): InitialMatch | null {
  if (pattern.before === '') {
    return matchInitial(word, pos);
  }
  const c1 = word[pos];
  if (!c1 || !CONSONANT_SET.has(c1)) return null;
  // Silent-ห inside a leading-vowel pattern: fire when there is
  // actually another attaching vowel or a non-final consonant after
  // the sonorant (otherwise the sonorant IS a final and `ห` is the
  // real initial, e.g. `แหง` = haeng).
  if (c1 === 'ห' && pos + 1 < word.length) {
    const c2 = word[pos + 1];
    if (SILENT_HOR_FOLLOWERS.has(c2)) {
      // Scan past tone marks to find the "real" next char.
      let p = pos + 2;
      while (p < word.length && (TONE_MARKS.has(word[p]) || word[p] === MAI_TAIKHU)) {
        p++;
      }
      const c3 = word[p];
      // Silent-ห is correct when the sonorant has its own vowel or
      // leads into another consonant (that will be the final).
      if (
        c3 === undefined
          ? pattern.before === 'ใ' || pattern.before === 'ไ' // silent `ห` in ใหญ่ / ไหน
          : isVowelMarker(c3) ||
            (CONSONANT_SET.has(c3) && p + 1 < word.length) ||
            pattern.before === 'ใ' ||
            pattern.before === 'ไ'
      ) {
        return { length: 2, roman: CONSONANTS[c2].initial };
      }
    }
  }
  // Silent-ร after ส/ศ/ซ/จ: `ศร`, `สร`, `ซร`, `จร` where ร is silent.
  // Seen in `เสริฐ` (ประเสริฐ → prasoet), `เศร้า` → sao.
  // Apply only when a vowel marker is attached (the 2nd C being
  // transparent makes sense only in a vowel-carrying position).
  if (
    (c1 === 'ศ' || c1 === 'ส' || c1 === 'ซ' || c1 === 'จ') &&
    word[pos + 1] === 'ร'
  ) {
    const c3 = word[pos + 2];
    const afterHasVowel = !!c3 && ABOVE_BELOW_VOWELS.has(c3);
    if (afterHasVowel || pattern.after === '') {
      return { length: 2, roman: CONSONANTS[c1].initial };
    }
  }
  if (pos + 1 < word.length) {
    const c2 = word[pos + 1];
    const pair = c1 + c2;
    if (TRUE_CLUSTERS.has(pair)) {
      return { length: 2, roman: CONSONANTS[c1].initial + CONSONANTS[c2].initial };
    }
  }
  return { length: 1, roman: CONSONANTS[c1].initial };
}

/** The four "อย" exception words where อ is a silent leader. */
const O_YO_PREFIX_WORDS = ['อย่า', 'อยาก', 'อยู่', 'อย่าง'];

/**
 * Decide whether a character is a vowel marker of any kind
 * (above/below/leading/trailing/sara-am/lakkhang-yao/etc.).
 */
function isVowelMarker(ch: string | undefined): boolean {
  if (!ch) return false;
  return (
    ABOVE_BELOW_VOWELS.has(ch) ||
    LEADING_VOWELS.has(ch) ||
    TRAILING_VOWELS.has(ch)
  );
}

/**
 * Vowel markers that attach to the FOLLOWING consonant.
 * A consonant before one of these CANNOT be a final — it's always the
 * beginning of the next syllable.
 */
function isAttachingVowel(ch: string | undefined): boolean {
  if (!ch) return false;
  return ABOVE_BELOW_VOWELS.has(ch) || TRAILING_VOWELS.has(ch);
}

/**
 * Leading vowels come visually BEFORE their consonant, so a consonant
 * appearing right before a leading vowel belongs to the *previous*
 * syllable (as its final). We use this to close syllables correctly,
 * e.g. `วันเสาร์` → `wan-sao` not `wa-na-sao`.
 */
function isLeadingVowel(ch: string | undefined): boolean {
  if (!ch) return false;
  return LEADING_VOWELS.has(ch);
}

/**
 * Attempt to match the initial consonant (or cluster, or silent-leader pair)
 * at position `pos` in `word`.
 */
function matchInitial(word: string, pos: number): InitialMatch | null {
  if (pos >= word.length) return null;
  const c1 = word[pos];
  if (!CONSONANT_SET.has(c1)) return null;

  // Silent ห leader: ห + {low sonorant} + (vowel | เ-/แ-/โ-/ใ-/ไ-).
  // The `ห` is silent and only affects tone (which karaoke ignores).
  // Trigger when:
  //  - the sonorant is followed by an attaching vowel (หนา, หมี, หญ้า...),
  //  - the sonorant is followed by `อ` + final-consonant (หนอง, หลอก),
  //  - we are already inside a leading-vowel pattern (tried via
  //    `matchInitialForPattern`).
  if (c1 === 'ห' && pos + 1 < word.length) {
    const c2 = word[pos + 1];
    const c3 = word[pos + 2];
    const c3IsVowel = isVowelMarker(c3);
    const c3IsOVowel = c3 === 'อ' && pos + 3 < word.length && CONSONANT_SET.has(word[pos + 3]);
    if (SILENT_HOR_FOLLOWERS.has(c2) && (c3IsVowel || c3IsOVowel)) {
      return { length: 2, roman: CONSONANTS[c2].initial };
    }
  }

  // Silent อ leader — only for 4 well-known words.
  if (c1 === 'อ' && pos === 0) {
    for (const w of O_YO_PREFIX_WORDS) {
      if (word.startsWith(w)) {
        return { length: 2, roman: 'y' };
      }
    }
  }

  // Silent-ร after ส / ศ / จ / ซ: `ศร` `สร` `ซร` `จร` where ร is silent
  // before an above/below vowel (e.g. เสริฐ = soet, ศรี = si).
  // We treat the ร as a transparent part of the initial sound.
  if (
    pos + 2 < word.length &&
    (c1 === 'ศ' || c1 === 'ส' || c1 === 'ซ' || c1 === 'จ') &&
    word[pos + 1] === 'ร' &&
    ABOVE_BELOW_VOWELS.has(word[pos + 2])
  ) {
    return { length: 2, roman: CONSONANTS[c1].initial };
  }

  // True cluster (ก+ร, ต+ร, ป+ล, ...). For ทร we handle the
  // "ทร → s" special cases at the word level; here we keep it as a cluster.
  //
  // Reject the `ว`-ending clusters (กว, ขว, คว, สว, ...) when what
  // follows is `ั` — those are Pali-style words (e.g. `สวัสดี`) that
  // always split into two syllables (sa-wat-di), not cluster-syllables.
  if (pos + 1 < word.length) {
    const c2 = word[pos + 1];
    const pair = c1 + c2;
    const rejectVCluster = c2 === 'ว' && word[pos + 2] === '\u0E31';
    if (TRUE_CLUSTERS.has(pair) && !rejectVCluster) {
      const roman = CONSONANTS[c1].initial + CONSONANTS[c2].initial;
      return { length: 2, roman };
    }
  }

  return { length: 1, roman: CONSONANTS[c1].initial };
}

/**
 * Attempt to match an optional final consonant at position `pos`.
 * Handles:
 *  - tone marks skipped
 *  - karan (์) silencing the preceding consonant (and sometimes a
 *    following silenced consonant like `แพทย์` where `ย์` is silent
 *    after the real final `ท`)
 */
interface FinalMatch {
  length: number;
  roman: string;
}

function matchFinalConsonant(
  word: string,
  pos: number,
  nextSyllableStartsWithVowel: boolean
): FinalMatch | null {
  if (pos >= word.length) return null;
  if (!CONSONANT_SET.has(word[pos])) return null;

  const c = word[pos];

  // If the immediately following char is karan, the consonant is silent
  // but it still belongs to the current syllable.
  if (word[pos + 1] === THANTHAKHAT) {
    return { length: 2, roman: '' };
  }

  // C + C + ์  → current C is real final, next C is silenced tail
  // (common for loanword endings like `-ย์`, `-ร์`, `-ต์`).
  if (
    pos + 2 < word.length &&
    CONSONANT_SET.has(word[pos + 1]) &&
    word[pos + 2] === THANTHAKHAT
  ) {
    return { length: 3, roman: CONSONANTS[c].final };
  }

  // C + C + C + ์ → current C is real final, next two are silenced
  // (e.g. `-ตร์`, `-ทร์`).
  if (
    pos + 3 < word.length &&
    CONSONANT_SET.has(word[pos + 1]) &&
    CONSONANT_SET.has(word[pos + 2]) &&
    word[pos + 3] === THANTHAKHAT
  ) {
    return { length: 4, roman: CONSONANTS[c].final };
  }

  // If what's next is a vowel marker, this consonant starts the next syllable
  // (so we have no final for the current syllable).
  if (nextSyllableStartsWithVowel) {
    return null;
  }

  return { length: 1, roman: CONSONANTS[c].final };
}

/**
 * Peek past any tone marks starting at `pos` and return the first
 * non-tone position.
 */
function skipToneMarks(word: string, pos: number): number {
  let p = pos;
  while (
    p < word.length &&
    (TONE_MARKS.has(word[p]) || word[p] === MAI_TAIKHU || word[p] === YAMAKKAN)
  ) {
    p++;
  }
  return p;
}

/**
 * Try a specific vowel pattern at position `i`.
 * Returns the matched syllable + next index, or null on failure.
 */
function tryPattern(
  word: string,
  i: number,
  pattern: VowelPattern
): { syllable: Syllable; nextIndex: number } | null {
  let pos = i;

  // 1) Match `before` segment (leading vowels: เ, แ, โ, ใ, ไ).
  for (const ch of pattern.before) {
    if (word[pos] !== ch) return null;
    pos++;
  }

  // 2) Match the initial consonant (cluster / single / silent-leader pair).
  // For vowel patterns whose `after` starts with `ว` (e.g. C+ว+F = Cua),
  // the initial must be a single consonant — a cluster ending in ว
  // (e.g. `สว`) would greedily steal the ว.
  let initial: InitialMatch | null;
  if (pattern.after.startsWith('ว')) {
    if (!CONSONANT_SET.has(word[pos])) return null;
    initial = { length: 1, roman: CONSONANTS[word[pos]].initial };
  } else {
    // When the pattern uses a leading vowel (before is non-empty), the
    // complex vowel wraps the cluster — cluster matching should NOT be
    // rejected due to an above/below mark on the 2nd cluster consonant,
    // because that mark is part of the syllable's vowel (e.g. `เปรี้ยว`).
    initial = matchInitialForPattern(word, pos, pattern);
    if (!initial) return null;
  }
  pos += initial.length;

  // 3) Match `after` segment verbatim.
  for (const ch of pattern.after) {
    // Allow tone marks anywhere inside the `after` pattern.
    pos = skipToneMarks(word, pos);
    if (word[pos] !== ch) return null;
    pos++;
  }

  // 4) Skip tone marks after the vowel pattern ended.
  pos = skipToneMarks(word, pos);

  // 4b) Silent-syllable rule: if the vowel pattern is immediately
  //     followed by a karan (์), the entire matched C+V is silent.
  //     Also matches the common `CิV์` form where karan is on a
  //     following letter but the current vowel syllable is silenced
  //     as a whole — e.g. `ดิ์` in `ศักดิ์`.
  if (word[pos] === THANTHAKHAT) {
    return {
      syllable: { thai: word.substring(i, pos + 1), roman: '' },
      nextIndex: pos + 1,
    };
  }

  // 5) Try to consume an optional final consonant.
  //
  // A consonant at `pos` is the FINAL of this syllable when the
  // character immediately after it is:
  //   - end of word, or
  //   - a karan (์) — makes this or the next C silent,
  //   - a leading vowel (เแโใไ) starting the next syllable,
  //   - whitespace / non-Thai boundary.
  // It is NOT a final (it starts the next syllable) when the next
  // character is an above/below vowel or a trailing vowel like า/ะ/ำ.
  let finalRoman = '';
  const finalAt = pos;
  const afterFinal = word[finalAt + 1];
  const isImmediatelyKaran = afterFinal === THANTHAKHAT;
  const isCCKaran =
    !!afterFinal &&
    CONSONANT_SET.has(afterFinal) &&
    word[finalAt + 2] === THANTHAKHAT;
  const finalCStartsNextSyllable =
    !!afterFinal && isAttachingVowel(afterFinal);

  let finalMatch: FinalMatch | null = null;
  if (CONSONANT_SET.has(word[finalAt])) {
    if (isImmediatelyKaran || isCCKaran) {
      finalMatch = matchFinalConsonant(word, finalAt, false);
    } else if (!finalCStartsNextSyllable) {
      // Lookahead: for "weak" open-vowel patterns (ิ, ี, ึ, ื, ุ, ู, ะ)
      // we should NOT greedily take a final consonant if what follows
      // cleanly forms another syllable starting at `finalAt`.
      // Example: กิตติ = ki + ti (not kit + ti).
      // "Weak open vowel" patterns whose default is to stay open:
      // the short-closed forms only apply when there's unambiguous
      // evidence that a final is needed (see canFormOwnSyllable below).
      //
      // We keep `ิ`/`ี`/`ึ`/`ื`/`ุ`/`ู`/`ะ` as weak open, and ALSO the
      // leading-vowel-only patterns like `เ-` (open e), `โ-` (open o),
      // `แ-` (open ae), and the common long-open vowels `า`/`ี`/`ู`
      // when the tail would otherwise form its own complete syllable.
      const isWeakOpenVowel =
        /^(ิ|ี|ึ|ื|ุ|ู|ะ|า)$/.test(pattern.after) ||
        (pattern.before !== '' && pattern.after === '') ||
        pattern.after === 'ะ' ||
        pattern.after === 'าะ';
      const remaining = word.length - finalAt;
      // The `finalAt` consonant starts a new syllable if:
      //  - it's followed by an attaching vowel (ิ, ั, า ...),
      //  - it's a true cluster (กร, ตร, ...),
      //  - it's followed by a leading vowel (เ, แ, ...),
      //  - OR what comes after forms a self-contained CC-final+karan
      //    pattern like `พงษ์` or `วงศ์`.
      // Detect `C + C + ์` or `C + C + C + ์` at the end of the word:
      // this MAY be a self-contained closed syllable with an implicit
      // `o` vowel (e.g. `พงษ์` = phong, `วงศ์` = wong), in which case
      // `finalAt`'s consonant is the INITIAL of that trailing syllable.
      // BUT if the trailing `CC+์` is a known silent digraph (like
      // `ทร์`, `ตร์`, `รย์`), the current consonant is a real final
      // and the digraph is silent — e.g. `อินทร์` = in, `จันทร์` = chan.
      const c_fa = word[finalAt];
      const c_fa1 = word[finalAt + 1];
      const c_fa2 = word[finalAt + 2];
      const c_fa3 = word[finalAt + 3];
      const isKaranTail3 =
        CONSONANT_SET.has(c_fa) &&
        CONSONANT_SET.has(c_fa1) &&
        c_fa2 === THANTHAKHAT;
      const isKaranTail4 =
        CONSONANT_SET.has(c_fa) &&
        CONSONANT_SET.has(c_fa1) &&
        CONSONANT_SET.has(c_fa2) &&
        c_fa3 === THANTHAKHAT;
      // The silent-digraph-tail treatment applies mainly after SHORT
      // vowels (typical Sanskrit/Pali loan shape: `อิ + น + ทร์`).
      // After LONG vowels, these trailing `CC + ์` are usually full
      // syllables (e.g. `ภรณ์` in `วราภรณ์`).
      const isShortPattern =
        /^(ิ|ี|ึ|ื|ุ|ู|ะ)$/.test(pattern.after) ||
        pattern.requiresFinal ||
        pattern.after === 'ะ' ||
        pattern.after === 'าะ' ||
        (pattern.before === 'เ' && pattern.after === 'ะ');
      const trailingDigraph = c_fa1 + (c_fa2 || '');
      const isSilentDigraphTail =
        isKaranTail4 && isShortPattern && SILENT_DIGRAPH_TAILS.has(trailingDigraph);
      const startsClosedSyllableTail =
        (isKaranTail3 || isKaranTail4) && !isSilentDigraphTail;

      // Common Sanskrit-style onset `Cย` / `Cว` / `Cร` / `Cล` where the
      // onset consonant is followed by a semivowel and then a vowel
      // (e.g. `ทยา` in `วิทยา`). Treat these as starting a new syllable.
      const semivowels = new Set(['ย', 'ร', 'ล', 'ว', 'น', 'ม']);
      const hasSemivowelOnset =
        CONSONANT_SET.has(word[finalAt]) &&
        semivowels.has(word[finalAt + 1]) &&
        isAttachingVowel(word[finalAt + 2]);


      const canFormOwnSyllable =
        CONSONANT_SET.has(word[finalAt]) &&
        remaining >= 2 &&
        (isAttachingVowel(word[finalAt + 1]) ||
          isLeadingVowel(word[finalAt + 1]) ||
          TRUE_CLUSTERS.has(word[finalAt] + word[finalAt + 1]) ||
          startsClosedSyllableTail ||
          hasSemivowelOnset);
      // If the candidate final is an unambiguous nasal/stop final
      // (ง, น, ม, ญ, ก) — characters that are very commonly used as
      // syllable-final in Thai — and the next char is not a cluster
      // partner, close the current syllable. This fixes Thai compound
      // words like `บุญ + มี` and `สุข + สม` without requiring a
      // dictionary. Other "dual-role" consonants (ร, ล, ย, ว, etc.)
      // stay in the open-syllable branch so words like `ศิริ` remain
      // `si + ri`, not `sin + i`.
      const unambiguousFinals = new Set(['ก', 'ง', 'ญ', 'ณ', 'น', 'ม']);
      const finalIsStrong = unambiguousFinals.has(word[finalAt]);
      const nextIsCluster =
        !!word[finalAt + 1] &&
        TRUE_CLUSTERS.has(word[finalAt] + word[finalAt + 1]);
      // If the next character is a LEADING vowel (เ, แ, โ, ใ, ไ), the
      // current consonant cannot be part of the next syllable's onset —
      // it must be a final here. Take it.
      const nextIsLeadVowel = isLeadingVowel(word[finalAt + 1]);
      const keepFinal = (finalIsStrong && !nextIsCluster) || nextIsLeadVowel;

      if (isWeakOpenVowel && canFormOwnSyllable && !keepFinal) {
        // leave the consonant to the next syllable
      } else {
        finalMatch = matchFinalConsonant(word, finalAt, false);
      }
    }
  }

  // Sanskrit/Pali-style silent tail for SHORT-vowel patterns:
  //   `[short-V] + C + (ิ|ุ) + end-of-word`  → silent final vowel.
  //   e.g. `สมบัติ` = sombat, `ชาติ` = chat (the `า` in ชาติ is treated
  //   as a short closed syllable due to the implicit truncation rule).
  //
  // We only apply this to patterns whose vowel is "short-closable"
  // (i.e. they REQUIRE a final, like `ั`, or they are the implicit-a
  // short `ะ`/`าะ` form), AND when the vowel char after the candidate
  // final is `ิ` or `ุ` (the typical short silent tail). This keeps
  // long-vowel patterns like `า`/`ี` working correctly (e.g. `มานี`,
  // `นารี`, `สุริยา`).
  let silentTailConsumed = 0;
  const isShortClosable =
    pattern.requiresFinal ||
    pattern.after === 'ะ' ||
    pattern.after === 'าะ';
  if (
    !finalMatch &&
    isShortClosable &&
    CONSONANT_SET.has(word[finalAt])
  ) {
    const following = word[finalAt + 1];
    const afterFollowing = word[finalAt + 2];
    const shortSilentVowels = new Set(['\u0E34', '\u0E38']); // ิ ุ
    if (
      shortSilentVowels.has(following) &&
      (afterFollowing === undefined || afterFollowing === THANTHAKHAT)
    ) {
      const fm = matchFinalConsonant(word, finalAt, false);
      if (fm) {
        finalMatch = fm;
        silentTailConsumed = 1;
        if (word[finalAt + fm.length + silentTailConsumed] === THANTHAKHAT) {
          silentTailConsumed++;
        }
      }
    }
  }

  // Special case: `า` + C + `ิ` + end-of-word is the common Pali
  // ending in words like `ชาติ` (chat). The `า` is treated as short
  // when closed. We apply a narrow rule here.
  if (
    !finalMatch &&
    pattern.after === 'า' &&
    CONSONANT_SET.has(word[finalAt]) &&
    word[finalAt + 1] === '\u0E34' &&
    (word[finalAt + 2] === undefined || word[finalAt + 2] === THANTHAKHAT)
  ) {
    const fm = matchFinalConsonant(word, finalAt, false);
    if (fm) {
      finalMatch = fm;
      silentTailConsumed = 1;
      if (word[finalAt + fm.length + silentTailConsumed] === THANTHAKHAT) {
        silentTailConsumed++;
      }
    }
  }

  if (pattern.requiresFinal && !finalMatch) return null;

  if (finalMatch) {
    finalRoman = finalMatch.roman;
    pos += finalMatch.length + silentTailConsumed;
  }

  // 6) Build the romanized syllable.
  const vowelRoman = finalMatch && finalMatch.roman !== ''
    ? pattern.withFinal
    : pattern.openOnly;

  const thaiSlice = word.substring(i, pos);
  const roman = initial.roman + vowelRoman + finalRoman;

  return {
    syllable: { thai: thaiSlice, roman },
    nextIndex: pos,
  };
}

/**
 * Handle the "เ-อ" trailing-`อ` pattern more specifically, as well as
 * the "C-อ" (long-o) pattern. The latter is important for Thai names
 * (กอ, ขอ, สอง, รอด, ...).
 *
 * This is a separate helper because `อ` plays a dual role
 * (consonant vs. vowel) and we want to try it as a vowel only after
 * all other patterns failed.
 */
function tryAwPattern(
  word: string,
  i: number
): { syllable: Syllable; nextIndex: number } | null {
  let pos = i;
  const initial = matchInitial(word, pos);
  if (!initial) return null;
  pos += initial.length;

  pos = skipToneMarks(word, pos);
  if (word[pos] !== 'อ') return null;
  pos++;

  pos = skipToneMarks(word, pos);

  let finalRoman = '';
  if (pos < word.length && CONSONANT_SET.has(word[pos])) {
    const after = word[pos + 1];
    const isKaran = after === THANTHAKHAT;
    const isCC = !!after && CONSONANT_SET.has(after) && word[pos + 2] === THANTHAKHAT;
    const nextStartsSyllable = !!after && isAttachingVowel(after);
    if (isKaran || isCC || !nextStartsSyllable) {
      const finalMatch = matchFinalConsonant(word, pos, false);
      if (finalMatch) {
        finalRoman = finalMatch.roman;
        pos += finalMatch.length;
      }
    }
  }

  const thaiSlice = word.substring(i, pos);
  return {
    syllable: { thai: thaiSlice, roman: initial.roman + 'o' + finalRoman },
    nextIndex: pos,
  };
}

/**
 * Handle `รร` as a vowel (sara a-an).
 *   C + รร       → "Can"  (e.g. สรร = san)
 *   C + รร + F   → "CaF"  (e.g. ธรรม = tham, กรรม = kam, พรรค = phak)
 */
function tryRoRoPattern(
  word: string,
  i: number
): { syllable: Syllable; nextIndex: number } | null {
  let pos = i;
  // `รร` as a vowel works with a single-char initial only. A cluster initial
  // (e.g. `สร`) conflicts with the following `ร`, so we skip this pattern
  // when that happens and let the regular fallback handle it.
  if (!CONSONANT_SET.has(word[pos])) return null;
  const initial = { length: 1, roman: CONSONANTS[word[pos]].initial };
  pos += 1;

  pos = skipToneMarks(word, pos);

  if (word[pos] !== 'ร' || word[pos + 1] !== 'ร') return null;
  pos += 2;

  pos = skipToneMarks(word, pos);

  // Optional final
  let finalRoman = '';
  let vowelRoman = 'an';
  if (pos < word.length && CONSONANT_SET.has(word[pos])) {
    const nextIsVowel = isVowelMarker(word[pos + 1]);
    if (!nextIsVowel) {
      const finalMatch = matchFinalConsonant(word, pos, false);
      if (finalMatch) {
        vowelRoman = 'a';
        finalRoman = finalMatch.roman;
        pos += finalMatch.length;
      }
    }
  }

  const thaiSlice = word.substring(i, pos);
  return {
    syllable: { thai: thaiSlice, roman: initial.roman + vowelRoman + finalRoman },
    nextIndex: pos,
  };
}

/**
 * Fallback matcher used when no explicit vowel was found. Implements the
 * "implicit vowel" rule:
 *   - C (alone)         → "Co" (open)           e.g. "ก" → "ko"
 *   - C1 + C2 (end)     → "C1oC2"               e.g. "สม" → "som", "กบ" → "kop"
 *   - cluster + C (end) → "CCoF"                e.g. "กรม" → "krom"
 *   - C1 + C2 + C3...   → "C1a" + (recurse)     e.g. "ขจร" → "kha" + "chon"
 */
function fallbackMatch(
  word: string,
  i: number
): { syllable: Syllable; nextIndex: number } | null {
  const initial = matchInitial(word, i);
  if (!initial) return null;
  let pos = i + initial.length;

  pos = skipToneMarks(word, pos);

  // Count consonants until next vowel marker or end.
  let consonantsAhead = 0;
  let probe = pos;
  while (probe < word.length) {
    const ch = word[probe];
    if (CONSONANT_SET.has(ch)) {
      consonantsAhead++;
      probe++;
    } else if (TONE_MARKS.has(ch) || ch === THANTHAKHAT) {
      probe++;
    } else {
      break;
    }
  }
  const reachedEnd = probe >= word.length;
  const nextIsVowel = !reachedEnd && isVowelMarker(word[probe]);

  // If the fallback-matched initial is a 2-char cluster but we're NOT
  // in a cluster-typical position (i.e. the 2nd consonant doesn't lead
  // into a vowel for this syllable), we undo the cluster and retry as
  // a single-consonant initial. This fixes cases like `ธนกร` where the
  // tail `กร` is 2 separate letters (ka-o-n → `kon`) not a `kr` cluster.
  if (initial.length === 2) {
    // Re-evaluate: at word-end with zero/one remaining C, single-C is preferred.
    if (reachedEnd && consonantsAhead <= 1) {
      const c1 = word[i];
      const singleInitial = { length: 1, roman: CONSONANTS[c1].initial };
      let sp = i + 1;
      sp = skipToneMarks(word, sp);
      // Count remaining consonants up to end.
      let remaining = 0;
      let probe2 = sp;
      while (probe2 < word.length) {
        const ch = word[probe2];
        if (CONSONANT_SET.has(ch)) { remaining++; probe2++; }
        else if (TONE_MARKS.has(ch) || ch === THANTHAKHAT) probe2++;
        else break;
      }
      if (remaining === 1 && probe2 >= word.length) {
        // C + <implicit-o> + F at word end (e.g. `กร` → kon, `บก` → bok)
        const finalMatch = matchFinalConsonant(word, sp, false);
        if (finalMatch) {
          sp += finalMatch.length;
          const thaiSlice = word.substring(i, sp);
          return {
            syllable: {
              thai: thaiSlice,
              roman: singleInitial.roman + 'o' + finalMatch.roman,
            },
            nextIndex: sp,
          };
        }
      }
      if (remaining === 0 && probe2 >= word.length) {
        // Lone C — emit "Co".
        const thaiSlice = word.substring(i, sp);
        return {
          syllable: { thai: thaiSlice, roman: singleInitial.roman + 'o' },
          nextIndex: sp,
        };
      }
    }
    // Otherwise, treat as cluster with implicit vowel.
    if (consonantsAhead === 0 && reachedEnd) {
      const thaiSlice = word.substring(i, pos);
      return {
        syllable: { thai: thaiSlice, roman: initial.roman + 'o' },
        nextIndex: pos,
      };
    }
    if (consonantsAhead === 1 && reachedEnd) {
      const finalMatch = matchFinalConsonant(word, pos, false);
      if (finalMatch) {
        pos += finalMatch.length;
        const thaiSlice = word.substring(i, pos);
        return {
          syllable: {
            thai: thaiSlice,
            roman: initial.roman + 'o' + finalMatch.roman,
          },
          nextIndex: pos,
        };
      }
    }
    // Degenerate: cluster + lots of consonants. Emit open "CCo".
    const thaiSlice = word.substring(i, pos);
    return {
      syllable: { thai: thaiSlice, roman: initial.roman + 'o' },
      nextIndex: pos,
    };
  }

  // Case B: single-char initial.
  if (consonantsAhead === 0 && reachedEnd) {
    // Lone consonant — most likely a letter name or isolated symbol.
    const thaiSlice = word.substring(i, pos);
    return {
      syllable: { thai: thaiSlice, roman: initial.roman + 'o' },
      nextIndex: pos,
    };
  }

  // Case B': C + F + ์(...)  → closed syllable with silent karan tail.
  //   e.g. `พงษ์` = phong, `วงศ์` = wong, `ทรัพย์` handled above.
  // We gate this on the candidate final being a "classic" final sound
  // (ง, น, ม, ก, ต, ป) so that `ว`/`ย`/`ร` etc. don't get wrongly
  // promoted to a final (they're normally onset consonants).
  const classicFinals = new Set(['ง', 'น', 'ณ', 'ม', 'ก', 'ต', 'ท', 'ด', 'ป', 'บ', 'ษ', 'ศ', 'ส', 'ช', 'จ', 'ญ', 'ล', 'ฬ', 'ร', 'ย']);
  if (
    consonantsAhead >= 2 &&
    reachedEnd &&
    classicFinals.has(word[pos]) &&
    word[pos + 1] &&
    CONSONANT_SET.has(word[pos + 1]) &&
    (word[pos + 2] === THANTHAKHAT ||
      (word[pos + 2] &&
        CONSONANT_SET.has(word[pos + 2]) &&
        word[pos + 3] === THANTHAKHAT))
  ) {
    const finalMatch = matchFinalConsonant(word, pos, false);
    if (finalMatch) {
      pos += finalMatch.length;
      const thaiSlice = word.substring(i, pos);
      return {
        syllable: {
          thai: thaiSlice,
          roman: initial.roman + 'o' + finalMatch.roman,
        },
        nextIndex: pos,
      };
    }
  }

  if (consonantsAhead === 1 && (reachedEnd || nextIsVowel)) {
    // C + C(final) + vowel → treat the middle C as final of this syllable,
    //   implicit "o": e.g. ดล → don
    // C + C(final) + end  → same: สม → som
    //
    // EXCEPT when the single C ahead immediately carries an attaching
    // vowel (it's the start of the next syllable), e.g. `ปริ` is
    // `ป + a` + `ริ`, not `ป + o + ร` + `ิ`.
    const nextHasAttachingVowel = isAttachingVowel(word[pos + 1]);
    if (!nextHasAttachingVowel) {
      const finalMatch = matchFinalConsonant(word, pos, false);
      if (finalMatch) {
        pos += finalMatch.length;
        const thaiSlice = word.substring(i, pos);
        const vowel = reachedEnd ? 'o' : 'a';
        return {
          syllable: {
            thai: thaiSlice,
            roman: initial.roman + vowel + finalMatch.roman,
          },
          nextIndex: pos,
        };
      }
    }
  }

  // Case C: 2+ consonants ahead followed by a vowel — the first
  // remaining C is a final, the rest starts the next syllable with
  // an implicit `o`. Example:
  //   สมบัติ  → som + bat (final=ม, next starts at บ)
  //   สมหญิง → som + ying (final=ม, next silent-ห + ญ + ิ + ง)
  //   ขจร    → fallback: 2 C ahead, `ขจ` leaves `ร` as final of `ขจ`,
  //             but really we want `kha + chon`. Handled below by
  //             preferring "implicit a" when the final candidate would
  //             leave an incomplete suffix.
  if (consonantsAhead >= 2 && !reachedEnd && nextIsVowel) {
    // Heuristic: if taking the first consonant as a final leaves
    // `[silent-ห | cluster]+V` or a complete `C+V+...` that can start
    // its own syllable, prefer the split.
    const first = word[pos];
    // Prefer taking first as final when it's a "classic" final sound
    // (ม, น, ง, ก, ด, ต, บ, ป, ศ, ษ, ส, ช, ...), producing `CoF` for
    // the current syllable.
    const canonicalFinal = new Set(['ก','ง','ด','ต','ท','ธ','น','ณ','บ','ป','ม','ย','ว','ร','ล','ฬ','ญ','ศ','ษ','ส','จ','ช','ฉ','ซ','ถ','ฐ','ฆ','ภ','พ','ฟ','ฏ','ฎ','ฑ','ฒ']);
    if (canonicalFinal.has(first)) {
      const finalMatch = matchFinalConsonant(word, pos, false);
      if (finalMatch) {
        pos += finalMatch.length;
        const thaiSlice = word.substring(i, pos);
        return {
          syllable: {
            thai: thaiSlice,
            roman: initial.roman + 'o' + finalMatch.roman,
          },
          nextIndex: pos,
        };
      }
    }
  }

  // Otherwise: implicit "a" for the single leading consonant, advance by 1.
  const thaiSlice = word.substring(i, pos);
  return {
    syllable: { thai: thaiSlice, roman: initial.roman + 'a' },
    nextIndex: pos,
  };
}

/**
 * Normalize ignorable / repetition characters in the input word.
 * We pre-expand `ๆ` (mai yamok) so the rest of the pipeline is simpler,
 * and we drop `ฯ` (paiyan noi) and `๎` (yamakkan) which carry no karaoke sound.
 */
function expandMaiYamok(word: string): string {
  // Expand `word ๆ` by duplicating the previous word-unit, but since
  // we receive a single token here, just drop the mark. Mai yamok handling
  // is done at the whitespace-split level in the tokenizer.
  return word.replace(new RegExp(MAI_YAMOK, 'g'), '').replace(
    new RegExp(PAIYANNOI, 'g'),
    ''
  );
}

/** Returns true for characters that should be skipped before syllable start. */
function isSkippable(ch: string): boolean {
  return (
    TONE_MARKS.has(ch) ||
    ch === THANTHAKHAT ||
    ch === MAI_TAIKHU ||
    ch === NIKHAHIT ||
    ch === YAMAKKAN
  );
}

/**
 * Segment a single Thai token (no whitespace) into syllables.
 * Exported mostly for tests/debugging.
 */
export function syllabify(word: string): Syllable[] {
  const cleaned = expandMaiYamok(word);
  const syllables: Syllable[] = [];
  let i = 0;

  while (i < cleaned.length) {
    const ch = cleaned[i];

    // Thai digit
    if (THAI_DIGITS[ch]) {
      syllables.push({ thai: ch, roman: THAI_DIGITS[ch] });
      i++;
      continue;
    }

    // Skip orphan tone/karan/etc. (usually at start due to stripped input)
    if (isSkippable(ch)) {
      i++;
      continue;
    }

    // Handle ฤ as a vowel-consonant.
    if (ch === 'ฤ') {
      // ฤ + ๅ → "ru" (long); otherwise "rue" (most common for names).
      if (cleaned[i + 1] === '\u0E45') {
        syllables.push({ thai: 'ฤๅ', roman: 'ru' });
        i += 2;
        continue;
      }
      // Heuristic: ฤ followed by a final-style consonant → "ri".
      const next = cleaned[i + 1];
      let roman = 'rue';
      if (next && ['ก', 'ท', 'ธ', 'ด'].includes(next)) {
        roman = 'ri';
      }
      // Try to consume a trailing final.
      let pos = i + 1;
      let finalRoman = '';
      if (
        pos < cleaned.length &&
        CONSONANT_SET.has(cleaned[pos]) &&
        !isVowelMarker(cleaned[pos + 1])
      ) {
        const fm = matchFinalConsonant(cleaned, pos, false);
        if (fm) {
          finalRoman = fm.roman;
          pos += fm.length;
        }
      }
      syllables.push({
        thai: cleaned.substring(i, pos),
        roman: roman + finalRoman,
      });
      i = pos;
      continue;
    }

    if (ch === 'ฦ') {
      syllables.push({ thai: ch, roman: 'lue' });
      i++;
      continue;
    }

    // Handle ทร → s (special word-initial forms).
    if (i === 0 && ch === 'ท' && cleaned[1] === 'ร') {
      const matched = THO_RO_AS_S_PREFIXES.find((p) => cleaned.startsWith(p));
      if (matched) {
        // Syllabify as if `ทร` were `ส` — build a fake word and reuse.
        const fake = 'ส' + cleaned.substring(2);
        const sub = syllabify(fake);
        if (sub.length > 0) {
          // Fix the thai slice in the first syllable so it reflects original.
          sub[0] = {
            thai: 'ทร' + sub[0].thai.substring(1),
            roman: sub[0].roman,
          };
          syllables.push(...sub);
          return syllables;
        }
      }
    }

    // `เ C ย` at end of token → `Choei` (RTGS). Applies when C is a
    // consonant and the ย is the last char of the word.
    if (ch === 'เ' && CONSONANT_SET.has(cleaned[i + 1]) && cleaned[i + 2] === 'ย' && cleaned.length === i + 3) {
      syllables.push({
        thai: cleaned.substring(i, i + 3),
        roman: CONSONANTS[cleaned[i + 1]].initial + 'oei',
      });
      i += 3;
      continue;
    }

    // Silent-ย after ไ/ใ (e.g. ไทย = thai, not thai-y).
    // Expand `ไ/ใ + C + ย` into its standard ai form and consume.
    if ((ch === 'ไ' || ch === 'ใ') && cleaned[i + 2] === 'ย') {
      const c = cleaned[i + 1];
      if (CONSONANT_SET.has(c)) {
        syllables.push({
          thai: cleaned.substring(i, i + 3),
          roman: CONSONANTS[c].initial + 'ai',
        });
        i += 3;
        continue;
      }
    }

    // Try `รร` (sara a-an) pattern first.
    const rr = tryRoRoPattern(cleaned, i);
    if (rr) {
      syllables.push(rr.syllable);
      i = rr.nextIndex;
      continue;
    }

    // Try each vowel pattern in priority (longest first) order.
    let matched: { syllable: Syllable; nextIndex: number } | null = null;
    for (const p of VOWEL_PATTERNS) {
      // The C+ว+F (sara-ua) pattern is ambiguous mid-word. Only try it
      // at the start of a word so that e.g. `ดวง` = duang but
      // `รัตนวงศ์` splits into `รัต + น + วงศ์`.
      if (p.after === 'ว' && p.before === '' && i !== 0) continue;
      const r = tryPattern(cleaned, i, p);
      if (r) {
        matched = r;
        break;
      }
    }

    // Then try the "อ" vowel pattern (C + อ + optional final).
    if (!matched) {
      const r = tryAwPattern(cleaned, i);
      if (r) matched = r;
    }

    if (matched) {
      syllables.push(matched.syllable);
      i = matched.nextIndex;
      continue;
    }

    // Fallback to implicit-vowel handling.
    const fb = fallbackMatch(cleaned, i);
    if (fb) {
      syllables.push(fb.syllable);
      i = fb.nextIndex;
      continue;
    }

    // Last resort: skip the unknown character.
    i++;
  }

  return syllables;
}
