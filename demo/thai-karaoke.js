// src/data.ts
var THAI_DIGITS = {
  "\u0E50": "0",
  "\u0E51": "1",
  "\u0E52": "2",
  "\u0E53": "3",
  "\u0E54": "4",
  "\u0E55": "5",
  "\u0E56": "6",
  "\u0E57": "7",
  "\u0E58": "8",
  "\u0E59": "9"
};
var CONSONANTS = {
  \u0E01: { char: "\u0E01", initial: "k", final: "k", class: "mid" },
  \u0E02: { char: "\u0E02", initial: "kh", final: "k", class: "high" },
  \u0E03: { char: "\u0E03", initial: "kh", final: "k", class: "high" },
  \u0E04: { char: "\u0E04", initial: "kh", final: "k", class: "low" },
  \u0E05: { char: "\u0E05", initial: "kh", final: "k", class: "low" },
  \u0E06: { char: "\u0E06", initial: "kh", final: "k", class: "low" },
  \u0E07: { char: "\u0E07", initial: "ng", final: "ng", class: "low" },
  \u0E08: { char: "\u0E08", initial: "ch", final: "t", class: "mid" },
  \u0E09: { char: "\u0E09", initial: "ch", final: "t", class: "high" },
  \u0E0A: { char: "\u0E0A", initial: "ch", final: "t", class: "low" },
  \u0E0B: { char: "\u0E0B", initial: "s", final: "t", class: "low" },
  \u0E0C: { char: "\u0E0C", initial: "ch", final: "t", class: "low" },
  \u0E0D: { char: "\u0E0D", initial: "y", final: "n", class: "low" },
  \u0E0E: { char: "\u0E0E", initial: "d", final: "t", class: "mid" },
  \u0E0F: { char: "\u0E0F", initial: "t", final: "t", class: "mid" },
  \u0E10: { char: "\u0E10", initial: "th", final: "t", class: "high" },
  \u0E11: { char: "\u0E11", initial: "th", final: "t", class: "low" },
  \u0E12: { char: "\u0E12", initial: "th", final: "t", class: "low" },
  \u0E13: { char: "\u0E13", initial: "n", final: "n", class: "low" },
  \u0E14: { char: "\u0E14", initial: "d", final: "t", class: "mid" },
  \u0E15: { char: "\u0E15", initial: "t", final: "t", class: "mid" },
  \u0E16: { char: "\u0E16", initial: "th", final: "t", class: "high" },
  \u0E17: { char: "\u0E17", initial: "th", final: "t", class: "low" },
  \u0E18: { char: "\u0E18", initial: "th", final: "t", class: "low" },
  \u0E19: { char: "\u0E19", initial: "n", final: "n", class: "low" },
  \u0E1A: { char: "\u0E1A", initial: "b", final: "p", class: "mid" },
  \u0E1B: { char: "\u0E1B", initial: "p", final: "p", class: "mid" },
  \u0E1C: { char: "\u0E1C", initial: "ph", final: "p", class: "high" },
  \u0E1D: { char: "\u0E1D", initial: "f", final: "p", class: "high" },
  \u0E1E: { char: "\u0E1E", initial: "ph", final: "p", class: "low" },
  \u0E1F: { char: "\u0E1F", initial: "f", final: "p", class: "low" },
  \u0E20: { char: "\u0E20", initial: "ph", final: "p", class: "low" },
  \u0E21: { char: "\u0E21", initial: "m", final: "m", class: "low" },
  // RTGS: ย as a final consonant typically forms part of a diphthong
  //       and is written `i` (อาย = ai, เคย = khoei).
  \u0E22: { char: "\u0E22", initial: "y", final: "i", class: "low" },
  \u0E23: { char: "\u0E23", initial: "r", final: "n", class: "low" },
  \u0E25: { char: "\u0E25", initial: "l", final: "n", class: "low" },
  // RTGS: ว as a final is part of a diphthong and is written `o`
  //       (แก้ว = kaeo, เปรี้ยว = priao, กาว = kao).
  \u0E27: { char: "\u0E27", initial: "w", final: "o", class: "low" },
  \u0E28: { char: "\u0E28", initial: "s", final: "t", class: "high" },
  \u0E29: { char: "\u0E29", initial: "s", final: "t", class: "high" },
  \u0E2A: { char: "\u0E2A", initial: "s", final: "t", class: "high" },
  \u0E2B: { char: "\u0E2B", initial: "h", final: "", class: "high" },
  \u0E2C: { char: "\u0E2C", initial: "l", final: "n", class: "low" },
  \u0E2D: { char: "\u0E2D", initial: "", final: "", class: "mid" },
  \u0E2E: { char: "\u0E2E", initial: "h", final: "", class: "low" }
};
var CONSONANT_SET = new Set(Object.keys(CONSONANTS));
var TRUE_CLUSTERS = /* @__PURE__ */ new Set([
  "\u0E01\u0E23",
  "\u0E01\u0E25",
  "\u0E01\u0E27",
  "\u0E02\u0E23",
  "\u0E02\u0E25",
  "\u0E02\u0E27",
  "\u0E04\u0E23",
  "\u0E04\u0E25",
  "\u0E04\u0E27",
  "\u0E05\u0E23",
  "\u0E05\u0E25",
  "\u0E05\u0E27",
  "\u0E06\u0E23",
  "\u0E15\u0E23",
  "\u0E17\u0E23",
  // special: becomes "s" in many words (e.g. ทราย = sai), handled separately
  "\u0E1B\u0E23",
  "\u0E1B\u0E25",
  "\u0E1C\u0E25",
  "\u0E1E\u0E23",
  "\u0E1E\u0E25",
  "\u0E1C\u0E23",
  "\u0E1F\u0E23",
  "\u0E1F\u0E25",
  "\u0E1A\u0E23",
  "\u0E1A\u0E25",
  "\u0E2A\u0E23",
  "\u0E2A\u0E25",
  "\u0E2A\u0E27"
]);
var THO_RO_AS_S_PREFIXES = [
  "\u0E17\u0E23\u0E32\u0E22",
  "\u0E17\u0E23\u0E32\u0E1A",
  "\u0E17\u0E23\u0E07",
  "\u0E17\u0E23\u0E31\u0E1E\u0E22\u0E4C",
  "\u0E17\u0E23\u0E38\u0E14",
  "\u0E17\u0E23\u0E27\u0E07",
  "\u0E17\u0E23\u0E32\u0E21",
  "\u0E17\u0E23\u0E27\u0E14"
];
var THANTHAKHAT = "\u0E4C";
var SILENT_DIGRAPH_TAILS = /* @__PURE__ */ new Set([
  "\u0E17\u0E23",
  "\u0E15\u0E23",
  "\u0E23\u0E22",
  "\u0E23\u0E23",
  "\u0E23\u0E21",
  "\u0E17\u0E18",
  "\u0E15\u0E16",
  "\u0E15\u0E15",
  "\u0E15\u0E22",
  "\u0E15\u0E27",
  "\u0E17\u0E27",
  "\u0E22\u0E22",
  "\u0E15\u0E19",
  "\u0E13\u0E22",
  "\u0E1E\u0E22",
  "\u0E20\u0E22",
  "\u0E23\u0E13",
  "\u0E23\u0E20"
]);
var MAI_YAMOK = "\u0E46";
var PAIYANNOI = "\u0E2F";
var TONE_MARKS = /* @__PURE__ */ new Set([
  "\u0E48",
  // ่
  "\u0E49",
  // ้
  "\u0E4A",
  // ๊
  "\u0E4B"
  // ๋
]);
var MAI_TAIKHU = "\u0E47";
var NIKHAHIT = "\u0E4D";
var YAMAKKAN = "\u0E4E";
var ABOVE_BELOW_VOWELS = /* @__PURE__ */ new Set([
  "\u0E31",
  // ั
  "\u0E34",
  // ิ
  "\u0E35",
  // ี
  "\u0E36",
  // ึ
  "\u0E37",
  // ื
  "\u0E38",
  // ุ
  "\u0E39",
  // ู
  "\u0E47",
  // ็
  "\u0E4D"
  // ํ
]);
var LEADING_VOWELS = /* @__PURE__ */ new Set([
  "\u0E40",
  // เ
  "\u0E41",
  // แ
  "\u0E42",
  // โ
  "\u0E43",
  // ใ
  "\u0E44"
  // ไ
]);
var TRAILING_VOWELS = /* @__PURE__ */ new Set([
  "\u0E30",
  // ะ
  "\u0E32",
  // า
  "\u0E33",
  // ำ
  "\u0E45"
  // ๅ (lakkhangyao)
]);
var VOWEL_PATTERNS = [
  // ----- เ- patterns -----
  { before: "\u0E40", after: "\u0E35\u0E22\u0E30", withFinal: "ia", openOnly: "ia" },
  { before: "\u0E40", after: "\u0E37\u0E2D\u0E30", withFinal: "uea", openOnly: "uea" },
  { before: "\u0E40", after: "\u0E35\u0E22", withFinal: "ia", openOnly: "ia" },
  { before: "\u0E40", after: "\u0E37\u0E2D", withFinal: "uea", openOnly: "uea" },
  { before: "\u0E40", after: "\u0E34", withFinal: "oe", openOnly: "oe" },
  { before: "\u0E40", after: "\u0E47", withFinal: "e", openOnly: "e" },
  { before: "\u0E40", after: "\u0E2D\u0E30", withFinal: "o", openOnly: "oe" },
  { before: "\u0E40", after: "\u0E2D", withFinal: "oe", openOnly: "oe" },
  { before: "\u0E40", after: "\u0E32\u0E30", withFinal: "o", openOnly: "o" },
  { before: "\u0E40", after: "\u0E32", withFinal: "ao", openOnly: "ao" },
  { before: "\u0E40", after: "\u0E30", withFinal: "e", openOnly: "e" },
  { before: "\u0E40", after: "", withFinal: "e", openOnly: "e" },
  // ----- แ- patterns -----
  { before: "\u0E41", after: "\u0E47", withFinal: "ae", openOnly: "ae" },
  { before: "\u0E41", after: "\u0E30", withFinal: "ae", openOnly: "ae" },
  { before: "\u0E41", after: "", withFinal: "ae", openOnly: "ae" },
  // ----- โ- -----
  { before: "\u0E42", after: "\u0E30", withFinal: "o", openOnly: "o" },
  { before: "\u0E42", after: "", withFinal: "o", openOnly: "o" },
  // ----- ใ / ไ -----
  { before: "\u0E43", after: "", withFinal: "ai", openOnly: "ai" },
  { before: "\u0E44", after: "", withFinal: "ai", openOnly: "ai" },
  // ----- -ั- patterns -----
  { before: "", after: "\u0E31\u0E27\u0E30", withFinal: "ua", openOnly: "ua" },
  { before: "", after: "\u0E31\u0E27", withFinal: "ua", openOnly: "ua" },
  { before: "", after: "\u0E31", withFinal: "a", openOnly: "a", requiresFinal: true },
  // ----- trailing a-group -----
  { before: "", after: "\u0E33", withFinal: "am", openOnly: "am" },
  { before: "", after: "\u0E32\u0E30", withFinal: "a", openOnly: "a" },
  { before: "", after: "\u0E32", withFinal: "a", openOnly: "a" },
  { before: "", after: "\u0E30", withFinal: "a", openOnly: "a" },
  // ----- i / ii -----
  { before: "", after: "\u0E34", withFinal: "i", openOnly: "i" },
  { before: "", after: "\u0E35", withFinal: "i", openOnly: "i" },
  // ----- ue / uue -----
  { before: "", after: "\u0E36", withFinal: "ue", openOnly: "ue" },
  { before: "", after: "\u0E37", withFinal: "ue", openOnly: "ue" },
  // ----- u / uu -----
  { before: "", after: "\u0E38", withFinal: "u", openOnly: "u" },
  { before: "", after: "\u0E39", withFinal: "u", openOnly: "u" },
  // ----- C + ว + F (sara -ัว without the ั) -----
  // e.g. ดวง = duang, สวน = suan, สวย = suai, ชวน = chuan.
  // This requires a final consonant — otherwise ว starts the next syllable
  // (e.g. ทวี = thawi, กวี = kawi). Tried only at the START of a word;
  // mid-word this pattern is ambiguous (e.g. `นวงศ์` in `รัตนวงศ์` is
  // really `น + วงศ์`, not `นวง + ศ`).
  { before: "", after: "\u0E27", withFinal: "ua", openOnly: "ua", requiresFinal: true }
  // ----- ฤ / ฦ as vowels (handled separately too) -----
  // (see RU_PATTERNS below)
];

// src/syllabify.ts
var SILENT_HOR_FOLLOWERS = /* @__PURE__ */ new Set(["\u0E19", "\u0E21", "\u0E22", "\u0E23", "\u0E25", "\u0E27", "\u0E0D", "\u0E07"]);
function matchInitialForPattern(word, pos, pattern) {
  if (pattern.before === "") {
    return matchInitial(word, pos);
  }
  const c1 = word[pos];
  if (!c1 || !CONSONANT_SET.has(c1)) return null;
  if (c1 === "\u0E2B" && pos + 1 < word.length) {
    const c2 = word[pos + 1];
    if (SILENT_HOR_FOLLOWERS.has(c2)) {
      let p = pos + 2;
      while (p < word.length && (TONE_MARKS.has(word[p]) || word[p] === MAI_TAIKHU)) {
        p++;
      }
      const c3 = word[p];
      if (c3 === void 0 ? pattern.before === "\u0E43" || pattern.before === "\u0E44" : isVowelMarker(c3) || CONSONANT_SET.has(c3) && p + 1 < word.length || pattern.before === "\u0E43" || pattern.before === "\u0E44") {
        return { length: 2, roman: CONSONANTS[c2].initial };
      }
    }
  }
  if ((c1 === "\u0E28" || c1 === "\u0E2A" || c1 === "\u0E0B" || c1 === "\u0E08") && word[pos + 1] === "\u0E23") {
    const c3 = word[pos + 2];
    const afterHasVowel = !!c3 && ABOVE_BELOW_VOWELS.has(c3);
    if (afterHasVowel || pattern.after === "") {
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
var O_YO_PREFIX_WORDS = ["\u0E2D\u0E22\u0E48\u0E32", "\u0E2D\u0E22\u0E32\u0E01", "\u0E2D\u0E22\u0E39\u0E48", "\u0E2D\u0E22\u0E48\u0E32\u0E07"];
function isVowelMarker(ch) {
  if (!ch) return false;
  return ABOVE_BELOW_VOWELS.has(ch) || LEADING_VOWELS.has(ch) || TRAILING_VOWELS.has(ch);
}
function isAttachingVowel(ch) {
  if (!ch) return false;
  return ABOVE_BELOW_VOWELS.has(ch) || TRAILING_VOWELS.has(ch);
}
function isLeadingVowel(ch) {
  if (!ch) return false;
  return LEADING_VOWELS.has(ch);
}
function matchInitial(word, pos) {
  if (pos >= word.length) return null;
  const c1 = word[pos];
  if (!CONSONANT_SET.has(c1)) return null;
  if (c1 === "\u0E2B" && pos + 1 < word.length) {
    const c2 = word[pos + 1];
    const c3 = word[pos + 2];
    const c3IsVowel = isVowelMarker(c3);
    const c3IsOVowel = c3 === "\u0E2D" && pos + 3 < word.length && CONSONANT_SET.has(word[pos + 3]);
    if (SILENT_HOR_FOLLOWERS.has(c2) && (c3IsVowel || c3IsOVowel)) {
      return { length: 2, roman: CONSONANTS[c2].initial };
    }
  }
  if (c1 === "\u0E2D" && pos === 0) {
    for (const w of O_YO_PREFIX_WORDS) {
      if (word.startsWith(w)) {
        return { length: 2, roman: "y" };
      }
    }
  }
  if (pos + 2 < word.length && (c1 === "\u0E28" || c1 === "\u0E2A" || c1 === "\u0E0B" || c1 === "\u0E08") && word[pos + 1] === "\u0E23" && ABOVE_BELOW_VOWELS.has(word[pos + 2])) {
    return { length: 2, roman: CONSONANTS[c1].initial };
  }
  if (pos + 1 < word.length) {
    const c2 = word[pos + 1];
    const pair = c1 + c2;
    const rejectVCluster = c2 === "\u0E27" && word[pos + 2] === "\u0E31";
    if (TRUE_CLUSTERS.has(pair) && !rejectVCluster) {
      const roman = CONSONANTS[c1].initial + CONSONANTS[c2].initial;
      return { length: 2, roman };
    }
  }
  return { length: 1, roman: CONSONANTS[c1].initial };
}
function matchFinalConsonant(word, pos, nextSyllableStartsWithVowel) {
  if (pos >= word.length) return null;
  if (!CONSONANT_SET.has(word[pos])) return null;
  const c = word[pos];
  if (word[pos + 1] === THANTHAKHAT) {
    return { length: 2, roman: "" };
  }
  if (pos + 2 < word.length && CONSONANT_SET.has(word[pos + 1]) && word[pos + 2] === THANTHAKHAT) {
    return { length: 3, roman: CONSONANTS[c].final };
  }
  if (pos + 3 < word.length && CONSONANT_SET.has(word[pos + 1]) && CONSONANT_SET.has(word[pos + 2]) && word[pos + 3] === THANTHAKHAT) {
    return { length: 4, roman: CONSONANTS[c].final };
  }
  if (nextSyllableStartsWithVowel) {
    return null;
  }
  return { length: 1, roman: CONSONANTS[c].final };
}
function skipToneMarks(word, pos) {
  let p = pos;
  while (p < word.length && (TONE_MARKS.has(word[p]) || word[p] === MAI_TAIKHU || word[p] === YAMAKKAN)) {
    p++;
  }
  return p;
}
function tryPattern(word, i, pattern) {
  let pos = i;
  for (const ch of pattern.before) {
    if (word[pos] !== ch) return null;
    pos++;
  }
  let initial;
  if (pattern.after.startsWith("\u0E27")) {
    if (!CONSONANT_SET.has(word[pos])) return null;
    initial = { length: 1, roman: CONSONANTS[word[pos]].initial };
  } else {
    initial = matchInitialForPattern(word, pos, pattern);
    if (!initial) return null;
  }
  pos += initial.length;
  for (const ch of pattern.after) {
    pos = skipToneMarks(word, pos);
    if (word[pos] !== ch) return null;
    pos++;
  }
  pos = skipToneMarks(word, pos);
  if (word[pos] === THANTHAKHAT) {
    return {
      syllable: { thai: word.substring(i, pos + 1), roman: "" },
      nextIndex: pos + 1
    };
  }
  let finalRoman = "";
  const finalAt = pos;
  const afterFinal = word[finalAt + 1];
  const isImmediatelyKaran = afterFinal === THANTHAKHAT;
  const isCCKaran = !!afterFinal && CONSONANT_SET.has(afterFinal) && word[finalAt + 2] === THANTHAKHAT;
  const finalCStartsNextSyllable = !!afterFinal && isAttachingVowel(afterFinal);
  let finalMatch = null;
  if (CONSONANT_SET.has(word[finalAt])) {
    if (isImmediatelyKaran || isCCKaran) {
      finalMatch = matchFinalConsonant(word, finalAt, false);
    } else if (!finalCStartsNextSyllable) {
      const isWeakOpenVowel = /^(ิ|ี|ึ|ื|ุ|ู|ะ|า)$/.test(pattern.after) || pattern.before !== "" && pattern.after === "" || pattern.after === "\u0E30" || pattern.after === "\u0E32\u0E30";
      const remaining = word.length - finalAt;
      const c_fa = word[finalAt];
      const c_fa1 = word[finalAt + 1];
      const c_fa2 = word[finalAt + 2];
      const c_fa3 = word[finalAt + 3];
      const isKaranTail3 = CONSONANT_SET.has(c_fa) && CONSONANT_SET.has(c_fa1) && c_fa2 === THANTHAKHAT;
      const isKaranTail4 = CONSONANT_SET.has(c_fa) && CONSONANT_SET.has(c_fa1) && CONSONANT_SET.has(c_fa2) && c_fa3 === THANTHAKHAT;
      const isShortPattern = /^(ิ|ี|ึ|ื|ุ|ู|ะ)$/.test(pattern.after) || pattern.requiresFinal || pattern.after === "\u0E30" || pattern.after === "\u0E32\u0E30" || pattern.before === "\u0E40" && pattern.after === "\u0E30";
      const trailingDigraph = c_fa1 + (c_fa2 || "");
      const isSilentDigraphTail = isKaranTail4 && isShortPattern && SILENT_DIGRAPH_TAILS.has(trailingDigraph);
      const startsClosedSyllableTail = (isKaranTail3 || isKaranTail4) && !isSilentDigraphTail;
      const semivowels = /* @__PURE__ */ new Set(["\u0E22", "\u0E23", "\u0E25", "\u0E27", "\u0E19", "\u0E21"]);
      const hasSemivowelOnset = CONSONANT_SET.has(word[finalAt]) && semivowels.has(word[finalAt + 1]) && isAttachingVowel(word[finalAt + 2]);
      const canFormOwnSyllable = CONSONANT_SET.has(word[finalAt]) && remaining >= 2 && (isAttachingVowel(word[finalAt + 1]) || isLeadingVowel(word[finalAt + 1]) || TRUE_CLUSTERS.has(word[finalAt] + word[finalAt + 1]) || startsClosedSyllableTail || hasSemivowelOnset);
      const unambiguousFinals = /* @__PURE__ */ new Set(["\u0E01", "\u0E07", "\u0E0D", "\u0E13", "\u0E19", "\u0E21"]);
      const finalIsStrong = unambiguousFinals.has(word[finalAt]);
      const nextIsCluster = !!word[finalAt + 1] && TRUE_CLUSTERS.has(word[finalAt] + word[finalAt + 1]);
      const nextIsLeadVowel = isLeadingVowel(word[finalAt + 1]);
      const keepFinal = finalIsStrong && !nextIsCluster || nextIsLeadVowel;
      if (isWeakOpenVowel && canFormOwnSyllable && !keepFinal) {
      } else {
        finalMatch = matchFinalConsonant(word, finalAt, false);
      }
    }
  }
  let silentTailConsumed = 0;
  const isShortClosable = pattern.requiresFinal || pattern.after === "\u0E30" || pattern.after === "\u0E32\u0E30";
  if (!finalMatch && isShortClosable && CONSONANT_SET.has(word[finalAt])) {
    const following = word[finalAt + 1];
    const afterFollowing = word[finalAt + 2];
    const shortSilentVowels = /* @__PURE__ */ new Set(["\u0E34", "\u0E38"]);
    if (shortSilentVowels.has(following) && (afterFollowing === void 0 || afterFollowing === THANTHAKHAT)) {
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
  if (!finalMatch && pattern.after === "\u0E32" && CONSONANT_SET.has(word[finalAt]) && word[finalAt + 1] === "\u0E34" && (word[finalAt + 2] === void 0 || word[finalAt + 2] === THANTHAKHAT)) {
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
  const vowelRoman = finalMatch && finalMatch.roman !== "" ? pattern.withFinal : pattern.openOnly;
  const thaiSlice = word.substring(i, pos);
  const roman = initial.roman + vowelRoman + finalRoman;
  return {
    syllable: { thai: thaiSlice, roman },
    nextIndex: pos
  };
}
function tryAwPattern(word, i) {
  let pos = i;
  const initial = matchInitial(word, pos);
  if (!initial) return null;
  pos += initial.length;
  pos = skipToneMarks(word, pos);
  if (word[pos] !== "\u0E2D") return null;
  pos++;
  pos = skipToneMarks(word, pos);
  let finalRoman = "";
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
    syllable: { thai: thaiSlice, roman: initial.roman + "o" + finalRoman },
    nextIndex: pos
  };
}
function tryRoRoPattern(word, i) {
  let pos = i;
  if (!CONSONANT_SET.has(word[pos])) return null;
  const initial = { length: 1, roman: CONSONANTS[word[pos]].initial };
  pos += 1;
  pos = skipToneMarks(word, pos);
  if (word[pos] !== "\u0E23" || word[pos + 1] !== "\u0E23") return null;
  pos += 2;
  pos = skipToneMarks(word, pos);
  let finalRoman = "";
  let vowelRoman = "an";
  if (pos < word.length && CONSONANT_SET.has(word[pos])) {
    const nextIsVowel = isVowelMarker(word[pos + 1]);
    if (!nextIsVowel) {
      const finalMatch = matchFinalConsonant(word, pos, false);
      if (finalMatch) {
        vowelRoman = "a";
        finalRoman = finalMatch.roman;
        pos += finalMatch.length;
      }
    }
  }
  const thaiSlice = word.substring(i, pos);
  return {
    syllable: { thai: thaiSlice, roman: initial.roman + vowelRoman + finalRoman },
    nextIndex: pos
  };
}
function fallbackMatch(word, i) {
  const initial = matchInitial(word, i);
  if (!initial) return null;
  let pos = i + initial.length;
  pos = skipToneMarks(word, pos);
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
  if (initial.length === 2) {
    if (reachedEnd && consonantsAhead <= 1) {
      const c1 = word[i];
      const singleInitial = { length: 1, roman: CONSONANTS[c1].initial };
      let sp = i + 1;
      sp = skipToneMarks(word, sp);
      let remaining = 0;
      let probe2 = sp;
      while (probe2 < word.length) {
        const ch = word[probe2];
        if (CONSONANT_SET.has(ch)) {
          remaining++;
          probe2++;
        } else if (TONE_MARKS.has(ch) || ch === THANTHAKHAT) probe2++;
        else break;
      }
      if (remaining === 1 && probe2 >= word.length) {
        const finalMatch = matchFinalConsonant(word, sp, false);
        if (finalMatch) {
          sp += finalMatch.length;
          const thaiSlice3 = word.substring(i, sp);
          return {
            syllable: {
              thai: thaiSlice3,
              roman: singleInitial.roman + "o" + finalMatch.roman
            },
            nextIndex: sp
          };
        }
      }
      if (remaining === 0 && probe2 >= word.length) {
        const thaiSlice3 = word.substring(i, sp);
        return {
          syllable: { thai: thaiSlice3, roman: singleInitial.roman + "o" },
          nextIndex: sp
        };
      }
    }
    if (consonantsAhead === 0 && reachedEnd) {
      const thaiSlice3 = word.substring(i, pos);
      return {
        syllable: { thai: thaiSlice3, roman: initial.roman + "o" },
        nextIndex: pos
      };
    }
    if (consonantsAhead === 1 && reachedEnd) {
      const finalMatch = matchFinalConsonant(word, pos, false);
      if (finalMatch) {
        pos += finalMatch.length;
        const thaiSlice3 = word.substring(i, pos);
        return {
          syllable: {
            thai: thaiSlice3,
            roman: initial.roman + "o" + finalMatch.roman
          },
          nextIndex: pos
        };
      }
    }
    const thaiSlice2 = word.substring(i, pos);
    return {
      syllable: { thai: thaiSlice2, roman: initial.roman + "o" },
      nextIndex: pos
    };
  }
  if (consonantsAhead === 0 && reachedEnd) {
    const thaiSlice2 = word.substring(i, pos);
    return {
      syllable: { thai: thaiSlice2, roman: initial.roman + "o" },
      nextIndex: pos
    };
  }
  const classicFinals = /* @__PURE__ */ new Set(["\u0E07", "\u0E19", "\u0E13", "\u0E21", "\u0E01", "\u0E15", "\u0E17", "\u0E14", "\u0E1B", "\u0E1A", "\u0E29", "\u0E28", "\u0E2A", "\u0E0A", "\u0E08", "\u0E0D", "\u0E25", "\u0E2C", "\u0E23", "\u0E22"]);
  if (consonantsAhead >= 2 && reachedEnd && classicFinals.has(word[pos]) && word[pos + 1] && CONSONANT_SET.has(word[pos + 1]) && (word[pos + 2] === THANTHAKHAT || word[pos + 2] && CONSONANT_SET.has(word[pos + 2]) && word[pos + 3] === THANTHAKHAT)) {
    const finalMatch = matchFinalConsonant(word, pos, false);
    if (finalMatch) {
      pos += finalMatch.length;
      const thaiSlice2 = word.substring(i, pos);
      return {
        syllable: {
          thai: thaiSlice2,
          roman: initial.roman + "o" + finalMatch.roman
        },
        nextIndex: pos
      };
    }
  }
  if (consonantsAhead === 1 && (reachedEnd || nextIsVowel)) {
    const nextHasAttachingVowel = isAttachingVowel(word[pos + 1]);
    if (!nextHasAttachingVowel) {
      const finalMatch = matchFinalConsonant(word, pos, false);
      if (finalMatch) {
        pos += finalMatch.length;
        const thaiSlice2 = word.substring(i, pos);
        const vowel = reachedEnd ? "o" : "a";
        return {
          syllable: {
            thai: thaiSlice2,
            roman: initial.roman + vowel + finalMatch.roman
          },
          nextIndex: pos
        };
      }
    }
  }
  if (consonantsAhead >= 2 && !reachedEnd && nextIsVowel) {
    const first = word[pos];
    const canonicalFinal = /* @__PURE__ */ new Set(["\u0E01", "\u0E07", "\u0E14", "\u0E15", "\u0E17", "\u0E18", "\u0E19", "\u0E13", "\u0E1A", "\u0E1B", "\u0E21", "\u0E22", "\u0E27", "\u0E23", "\u0E25", "\u0E2C", "\u0E0D", "\u0E28", "\u0E29", "\u0E2A", "\u0E08", "\u0E0A", "\u0E09", "\u0E0B", "\u0E16", "\u0E10", "\u0E06", "\u0E20", "\u0E1E", "\u0E1F", "\u0E0F", "\u0E0E", "\u0E11", "\u0E12"]);
    if (canonicalFinal.has(first)) {
      const finalMatch = matchFinalConsonant(word, pos, false);
      if (finalMatch) {
        pos += finalMatch.length;
        const thaiSlice2 = word.substring(i, pos);
        return {
          syllable: {
            thai: thaiSlice2,
            roman: initial.roman + "o" + finalMatch.roman
          },
          nextIndex: pos
        };
      }
    }
  }
  const thaiSlice = word.substring(i, pos);
  return {
    syllable: { thai: thaiSlice, roman: initial.roman + "a" },
    nextIndex: pos
  };
}
function expandMaiYamok(word) {
  return word.replace(new RegExp(MAI_YAMOK, "g"), "").replace(
    new RegExp(PAIYANNOI, "g"),
    ""
  );
}
function isSkippable(ch) {
  return TONE_MARKS.has(ch) || ch === THANTHAKHAT || ch === MAI_TAIKHU || ch === NIKHAHIT || ch === YAMAKKAN;
}
function syllabify(word) {
  const cleaned = expandMaiYamok(word);
  const syllables = [];
  let i = 0;
  while (i < cleaned.length) {
    const ch = cleaned[i];
    if (THAI_DIGITS[ch]) {
      syllables.push({ thai: ch, roman: THAI_DIGITS[ch] });
      i++;
      continue;
    }
    if (isSkippable(ch)) {
      i++;
      continue;
    }
    if (ch === "\u0E24") {
      if (cleaned[i + 1] === "\u0E45") {
        syllables.push({ thai: "\u0E24\u0E45", roman: "ru" });
        i += 2;
        continue;
      }
      const next = cleaned[i + 1];
      let roman = "rue";
      if (next && ["\u0E01", "\u0E17", "\u0E18", "\u0E14"].includes(next)) {
        roman = "ri";
      }
      let pos = i + 1;
      let finalRoman = "";
      if (pos < cleaned.length && CONSONANT_SET.has(cleaned[pos]) && !isVowelMarker(cleaned[pos + 1])) {
        const fm = matchFinalConsonant(cleaned, pos, false);
        if (fm) {
          finalRoman = fm.roman;
          pos += fm.length;
        }
      }
      syllables.push({
        thai: cleaned.substring(i, pos),
        roman: roman + finalRoman
      });
      i = pos;
      continue;
    }
    if (ch === "\u0E26") {
      syllables.push({ thai: ch, roman: "lue" });
      i++;
      continue;
    }
    if (i === 0 && ch === "\u0E17" && cleaned[1] === "\u0E23") {
      const matched2 = THO_RO_AS_S_PREFIXES.find((p) => cleaned.startsWith(p));
      if (matched2) {
        const fake = "\u0E2A" + cleaned.substring(2);
        const sub = syllabify(fake);
        if (sub.length > 0) {
          sub[0] = {
            thai: "\u0E17\u0E23" + sub[0].thai.substring(1),
            roman: sub[0].roman
          };
          syllables.push(...sub);
          return syllables;
        }
      }
    }
    if (ch === "\u0E40" && CONSONANT_SET.has(cleaned[i + 1]) && cleaned[i + 2] === "\u0E22" && cleaned.length === i + 3) {
      syllables.push({
        thai: cleaned.substring(i, i + 3),
        roman: CONSONANTS[cleaned[i + 1]].initial + "oei"
      });
      i += 3;
      continue;
    }
    if ((ch === "\u0E44" || ch === "\u0E43") && cleaned[i + 2] === "\u0E22") {
      const c = cleaned[i + 1];
      if (CONSONANT_SET.has(c)) {
        syllables.push({
          thai: cleaned.substring(i, i + 3),
          roman: CONSONANTS[c].initial + "ai"
        });
        i += 3;
        continue;
      }
    }
    const rr = tryRoRoPattern(cleaned, i);
    if (rr) {
      syllables.push(rr.syllable);
      i = rr.nextIndex;
      continue;
    }
    let matched = null;
    for (const p of VOWEL_PATTERNS) {
      if (p.after === "\u0E27" && p.before === "" && i !== 0) continue;
      const r = tryPattern(cleaned, i, p);
      if (r) {
        matched = r;
        break;
      }
    }
    if (!matched) {
      const r = tryAwPattern(cleaned, i);
      if (r) matched = r;
    }
    if (matched) {
      syllables.push(matched.syllable);
      i = matched.nextIndex;
      continue;
    }
    const fb = fallbackMatch(cleaned, i);
    if (fb) {
      syllables.push(fb.syllable);
      i = fb.nextIndex;
      continue;
    }
    i++;
  }
  return syllables;
}

// src/index.ts
var DEFAULT_OPTIONS = {
  syllableSeparator: "none",
  capitalization: "none"
};
function isThaiChar(ch) {
  var _a;
  const code = (_a = ch.codePointAt(0)) != null ? _a : 0;
  return code >= 3584 && code <= 3711;
}
function isThaiOrSpace(ch) {
  return isThaiChar(ch) || /\s/.test(ch);
}
function tokenize(input) {
  const tokens = [];
  if (!input) return tokens;
  const classify = (ch) => isThaiOrSpace(ch) ? "thai" : "other";
  let current = "";
  let currentClass = classify(input[0]);
  for (const ch of input) {
    const cls = classify(ch);
    if (cls === currentClass) {
      current += ch;
    } else {
      if (current) tokens.push({ thai: currentClass === "thai", text: current });
      current = ch;
      currentClass = cls;
    }
  }
  if (current) tokens.push({ thai: currentClass === "thai", text: current });
  return tokens.map((t) => {
    if (t.thai && /^\s+$/.test(t.text)) return { thai: false, text: t.text };
    return t;
  });
}
function expandYamokInWords(words) {
  const out = [];
  for (const w of words) {
    if (w === MAI_YAMOK && out.length > 0) {
      let prev = "";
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
function formatSyllables(syllables, opts) {
  const sep = opts.syllableSeparator === "hyphen" ? "-" : opts.syllableSeparator === "space" ? " " : "";
  return syllables.map((s) => s.roman).filter((s) => s.length > 0).join(sep);
}
function capitalizeFirst(word) {
  if (!word) return word;
  return word[0].toUpperCase() + word.substring(1);
}
function applyCapitalization(text, mode) {
  if (mode === "upper") return text.toUpperCase();
  if (mode === "first") {
    return text.split(/(\s+|-+)/).map((chunk) => /^\s+$/.test(chunk) || /^-+$/.test(chunk) ? chunk : capitalizeFirst(chunk)).join("");
  }
  return text;
}
function toKaraoke(input, options = {}) {
  const opts = { ...DEFAULT_OPTIONS, ...options };
  if (!input) return "";
  const tokens = tokenize(input);
  const convertedPieces = [];
  for (const tok of tokens) {
    if (!tok.thai) {
      convertedPieces.push(tok.text);
      continue;
    }
    const words = tok.text.split(/(\s+)/);
    const expanded = expandYamokInWords(words);
    const pieces = expanded.map((w) => {
      if (!w) return "";
      if (/^\s+$/.test(w)) return w;
      if (w === MAI_YAMOK) return "";
      if ([...w].every((c) => THAI_DIGITS[c] !== void 0)) {
        return [...w].map((c) => THAI_DIGITS[c]).join("");
      }
      const syllables = syllabify(w);
      return formatSyllables(syllables, opts);
    });
    convertedPieces.push(pieces.join(""));
  }
  const joined = convertedPieces.join("");
  return applyCapitalization(joined, opts.capitalization);
}
function convertThaiName(a, b) {
  var _a;
  let firstName;
  let lastName;
  if (b !== void 0) {
    firstName = a.trim();
    lastName = b.trim();
  } else {
    const parts = a.trim().split(/\s+/);
    firstName = (_a = parts[0]) != null ? _a : "";
    lastName = parts.slice(1).join(" ");
  }
  const firstRoman = toKaraoke(firstName, { capitalization: "first" });
  const lastRoman = toKaraoke(lastName, { capitalization: "first" });
  return {
    original: { firstName, lastName },
    karaoke: {
      firstName: firstRoman,
      lastName: lastRoman,
      fullName: [firstRoman, lastRoman].filter(Boolean).join(" ")
    }
  };
}
export {
  convertThaiName,
  syllabify,
  toKaraoke
};
//# sourceMappingURL=thai-karaoke.js.map
