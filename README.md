# thai-karaoke

A TypeScript library that converts Thai text into its **karaoke** (romanized / transliterated) form.
The conversion is tuned for **Thai personal names** (first name + surname) so the output
reads naturally on IDs, forms, and passports, but it also works for arbitrary Thai text.

## Features

- Covers **all 44 Thai consonants** (including obsolete ฃ and ฅ).
- Handles every vowel form:
  leading (เ, แ, โ, ใ, ไ), trailing (ะ, า, ำ, ๅ), above (ิ, ี, ึ, ื, ั, ็, ํ),
  below (ุ, ู), and complex diphthongs (เ-ีย, เ-ือ, -ัว, เ-า, ...).
- Handles **tone marks** (ignored in output, as is typical for karaoke).
- Handles **karan ( ์ )** silencing — single, digraph (ทร์, รย์, ...), and trigraph tails.
- Handles **silent ห leaders** (หนู → `nu`, แหน่ง → `naeng`) and the four
  silent-อ words (อย่า, อยาก, อย่าง, อยู่).
- Handles **consonant clusters** (กร, ตร, ปล, พร, สว, ...) including the
  "ทร → s" cases (ทราย → `sai`).
- Handles `รร` as **sara a-an** (ธรรม → `tham`, กรรม → `kam`, สรร → `san`).
- Handles `ฤ` / `ฦ` as vowel-consonants (ฤๅ → `ru`).
- Handles **Thai digits** (๐–๙ → 0–9) and **mai yamok** (ๆ) duplication.
- Preserves **non-Thai characters** unchanged so mixed text works (`hello สมชาย!` → `hello somchai!`).
- Plain output by default, with optional syllable separators and capitalization modes.

## Try it in your browser

🌐 **Live demo:** https://jamekyo84-cloud.github.io/testthai/
(เปิด GitHub Pages บน branch `gh-pages` ให้ก่อนหนึ่งครั้ง — ดูคำแนะนำในส่วน *Enabling the live demo* ด้านล่าง)

A self-contained demo also lives in [`demo/`](./demo). After cloning:

```bash
npm install
npm run demo            # serves http://localhost:8080
```

The demo bundles the library with esbuild and runs entirely in the
browser — no data leaves your machine.

### Enabling the live demo (one-time, ~30 seconds)

The repo already has a pre-built `gh-pages` branch and a GitHub
Actions workflow ready to go. To turn the live URL on:

1. Open **Settings → Pages** in GitHub
   (https://github.com/jamekyo84-cloud/testthai/settings/pages).
2. Under **Source**, choose **Deploy from a branch**.
3. Pick branch **`gh-pages`** and folder **`/ (root)`**, then **Save**.
4. After ~30 seconds the demo will be live at
   https://jamekyo84-cloud.github.io/testthai/.

After that the included `.github/workflows/deploy-demo.yml` keeps the
demo in sync automatically every time `main` is updated (you can
switch the source to "GitHub Actions" instead of the branch later if
you prefer).

## Installation

```bash
npm install thai-karaoke
```

Then in your code:

```ts
import { toKaraoke, convertThaiName } from 'thai-karaoke';
```

## Quick example

```ts
import { toKaraoke, convertThaiName } from 'thai-karaoke';

toKaraoke('สวัสดี');                       // "sawatdi"
toKaraoke('สมชาย ใจดี');                    // "somchai chaidi"
toKaraoke('สมชาย ใจดี', { capitalization: 'first' });
                                            // "Somchai Chaidi"

const r = convertThaiName('กิตติพงษ์', 'รัตนวงศ์');
// r.karaoke.firstName === "Kittiphong"
// r.karaoke.lastName  === "Ratnawong"
// r.karaoke.fullName  === "Kittiphong Ratnawong"
```

## API

### `toKaraoke(input: string, options?: KaraokeOptions): string`

Convert any Thai text (or mixed Thai / non-Thai text) to its karaoke form.

```ts
interface KaraokeOptions {
  /**
   * How to separate syllables within a single word.
   *  - "none"   (default): "สมชาย" → "somchai"
   *  - "hyphen":           "สมชาย" → "som-chai"
   *  - "space":            "สมชาย" → "som chai"
   */
  syllableSeparator?: 'none' | 'hyphen' | 'space';

  /**
   * Capitalization strategy.
   *  - "none"  (default): all lower case
   *  - "first": first letter of each whitespace-separated word capitalized
   *  - "upper": whole output upper-cased
   */
  capitalization?: 'none' | 'first' | 'upper';
}
```

### `convertThaiName(full: string): ThaiNameResult`

### `convertThaiName(firstName: string, lastName: string): ThaiNameResult`

Convert a Thai personal name to its karaoke form. The output capitalizes the
first letter of each name (standard passport/legal document style).

```ts
interface ThaiNameResult {
  original: { firstName: string; lastName: string };
  karaoke:  { firstName: string; lastName: string; fullName: string };
}
```

### `syllabify(word: string): Syllable[]`

Low-level helper that returns the segmented syllables for a single whitespace-free
token. Useful for building your own output format.

```ts
interface Syllable {
  thai:  string; // original Thai characters for this syllable
  roman: string; // romanized form
}

syllabify('สมชาย');
// [
//   { thai: 'สม',  roman: 'som' },
//   { thai: 'ชาย', roman: 'chai' }
// ]
```

## Examples

### First names

| Thai       | Karaoke       |
| ---------- | ------------- |
| สมชาย      | `somchai`     |
| กิตติพงษ์  | `kittiphong`  |
| ประเสริฐ   | `prasoet`     |
| ธนกร       | `thanakon`    |
| อภิชาติ    | `aphichat`    |
| มาลี       | `mali`        |
| สุริยา     | `suriya`      |

### Surnames

| Thai       | Karaoke       |
| ---------- | ------------- |
| ใจดี       | `chaidi`      |
| รัตนวงศ์   | `ratnawong`   |
| ศิริธรรม   | `siritrarom`  |
| แสงทอง     | `saengthong`  |
| เจริญสุข   | `choensuk`    |
| บุญมี      | `bunmi`       |

### Special characters

| Thai            | Karaoke     |
| --------------- | ----------- |
| ๐๑๒๓๔๕๖๗๘๙      | `0123456789`|
| ห้อง ๕          | `hong 5`    |
| ช้า ๆ           | `cha cha`   |
| hello สมชาย!    | `hello somchai!` |

## Limitations

Thai romanization without a dictionary is inherently imperfect because
Thai does not mark word boundaries and some Sanskrit/Pali-derived words
follow spelling conventions that require word-level knowledge. This
library uses pattern-based rules that produce the standard Royal Thai
General System of Transcription (RTGS) output for the vast majority of
Thai words and essentially all modern Thai personal names. A few
Sanskrit-heavy loanwords (such as `วิทยา`, `เจริญ`, `ปริญญา`) produce
output that is slightly simpler than the official RTGS form — still
readable and recognizable, but not dictionary-perfect.

## Development

```bash
npm install
npm test       # run Jest test suite
npm run build  # produce dist/
```

## License

MIT
