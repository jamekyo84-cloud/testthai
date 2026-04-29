/**
 * Example usage — run with:
 *   npx ts-node examples/basic.ts
 */
import { toKaraoke, convertThaiName, syllabify } from '../src/index';

console.log('-- toKaraoke --');
console.log('สวัสดี       =>', toKaraoke('สวัสดี'));
console.log('สมชาย ใจดี   =>', toKaraoke('สมชาย ใจดี'));
console.log('with caps    =>', toKaraoke('สมชาย ใจดี', { capitalization: 'first' }));
console.log('with hyphens =>', toKaraoke('สมชาย', { syllableSeparator: 'hyphen' }));
console.log('mixed text   =>', toKaraoke('hello สมชาย, เบอร์ ๐๒๑๒๓'));

console.log('\n-- syllabify --');
console.log(JSON.stringify(syllabify('กิตติพงษ์'), null, 2));

console.log('\n-- convertThaiName --');
const a = convertThaiName('สมชาย ใจดี');
const b = convertThaiName('กิตติพงษ์', 'รัตนวงศ์');
console.log(a);
console.log(b);
