import { toKaraoke } from '../src/index';

describe('toKaraoke — everyday words', () => {
  const cases: Array<[string, string]> = [
    ['สวัสดี', 'sawatdi'],
    ['ขอบคุณ', 'khopkhun'],
    ['ยินดี', 'yindi'],
    ['รัก', 'rak'],
    ['น้ำ', 'nam'],
    ['ไทย', 'thai'],
    ['ประเทศไทย', 'prathetthai'],
    ['ห้า', 'ha'],
    ['ห้อง', 'hong'],
    ['หนู', 'nu'],
    ['หมา', 'ma'],
    ['หมู', 'mu'],
    ['หลาน', 'lan'],
    ['ใหญ่', 'yai'],
    ['ใหม่', 'mai'],
  ];
  test.each(cases)('toKaraoke(%s) === %s', (thai, expected) => {
    expect(toKaraoke(thai)).toBe(expected);
  });
});

describe('toKaraoke — tone marks are ignored (karaoke style)', () => {
  const cases: Array<[string, string]> = [
    ['แม่', 'mae'],
    ['แก้ว', 'kaeo'],
    ['เก้า', 'kao'],
    ['ต้อน', 'ton'],
    ['ต้อนรับ', 'tonrap'],
    ['น้ำ', 'nam'],
  ];
  test.each(cases)('toKaraoke(%s) === %s', (thai, expected) => {
    expect(toKaraoke(thai)).toBe(expected);
  });
});

describe('toKaraoke — karan (silence mark) handling', () => {
  const cases: Array<[string, string]> = [
    ['พงษ์', 'phong'],
    ['วงศ์', 'wong'],
    ['รัตน์', 'rat'],
    ['ศักดิ์', 'sak'],
    ['จันทร์', 'chan'],
    ['อินทร์', 'in'],
    ['อาทิตย์', 'athit'],
    ['ทรัพย์', 'sap'],
    ['อาจารย์', 'achan'],
  ];
  test.each(cases)('toKaraoke(%s) === %s', (thai, expected) => {
    expect(toKaraoke(thai)).toBe(expected);
  });
});

describe('toKaraoke — consonant clusters', () => {
  const cases: Array<[string, string]> = [
    ['ประ', 'pra'],
    ['ประเสริฐ', 'prasoet'],
    ['ประภา', 'phrapha'.replace('phr', 'pr')], // pra-pha
    ['ปลา', 'pla'],
    ['ปลอด', 'plot'],
    ['กรุง', 'krung'],
    ['กรม', 'krom'],
    ['ครู', 'khru'],
    ['ครอบ', 'khrop'],
    ['ทราย', 'sai'],
    ['ทรัพย์', 'sap'],
  ];
  test.each(cases)('toKaraoke(%s) === %s', (thai, expected) => {
    expect(toKaraoke(thai)).toBe(expected);
  });
});

describe('toKaraoke — silent ห / silent อ', () => {
  const cases: Array<[string, string]> = [
    ['หนอง', 'nong'],
    ['หมู', 'mu'],
    ['หมา', 'ma'],
    ['หลาน', 'lan'],
    ['หญิง', 'ying'],
    ['อย่า', 'ya'],
    ['อยาก', 'yak'],
    ['อย่าง', 'yang'],
    ['อยู่', 'yu'],
  ];
  test.each(cases)('toKaraoke(%s) === %s', (thai, expected) => {
    expect(toKaraoke(thai)).toBe(expected);
  });
});

describe('toKaraoke — รร as sara a-an', () => {
  const cases: Array<[string, string]> = [
    ['ธรรม', 'tham'],
    ['กรรม', 'kam'],
    ['สรร', 'san'],
    ['พรรค', 'phak'],
  ];
  test.each(cases)('toKaraoke(%s) === %s', (thai, expected) => {
    expect(toKaraoke(thai)).toBe(expected);
  });
});

describe('toKaraoke — diphthongs and long vowels', () => {
  const cases: Array<[string, string]> = [
    ['เสีย', 'sia'],
    ['เสือ', 'suea'],
    ['เสียง', 'siang'],
    ['เมือง', 'mueang'],
    ['เพื่อน', 'phuean'],
    ['เปรี้ยว', 'priao'],
    ['ดวง', 'duang'],
    ['สวย', 'suai'],
    ['ดาว', 'dao'],
    ['สาว', 'sao'],
    ['เรา', 'rao'],
    ['เคย', 'khoei'],
  ];
  test.each(cases)('toKaraoke(%s) === %s', (thai, expected) => {
    expect(toKaraoke(thai)).toBe(expected);
  });
});

describe('toKaraoke — Thai digits and mixed scripts', () => {
  test('Thai digits ๐–๙ map to 0–9', () => {
    expect(toKaraoke('๐๑๒๓๔๕๖๗๘๙')).toBe('0123456789');
  });
  test('Thai + Arabic digits are preserved together', () => {
    expect(toKaraoke('ห้อง ๕')).toBe('hong 5');
  });
  test('non-Thai characters pass through unchanged', () => {
    expect(toKaraoke('hello สมชาย!')).toBe('hello somchai!');
    expect(toKaraoke('[สวัสดี]')).toBe('[sawatdi]');
  });
});

describe('toKaraoke — mai yamok (ๆ) duplicates previous word', () => {
  test('ช้า ๆ → cha cha', () => {
    expect(toKaraoke('ช้า ๆ')).toBe('cha cha');
  });
  test('เด็ก ๆ → dek dek', () => {
    expect(toKaraoke('เด็ก ๆ')).toBe('dek dek');
  });
});

describe('toKaraoke — syllable separator option', () => {
  test('none (default)', () => {
    expect(toKaraoke('สมชาย')).toBe('somchai');
  });
  test('hyphen', () => {
    expect(toKaraoke('สมชาย', { syllableSeparator: 'hyphen' })).toBe('som-chai');
  });
  test('space', () => {
    expect(toKaraoke('สมชาย', { syllableSeparator: 'space' })).toBe('som chai');
  });
});

describe('toKaraoke — capitalization option', () => {
  test('first letter of each word', () => {
    expect(toKaraoke('สมชาย ใจดี', { capitalization: 'first' })).toBe('Somchai Chaidi');
  });
  test('all upper case', () => {
    expect(toKaraoke('สมชาย', { capitalization: 'upper' })).toBe('SOMCHAI');
  });
});

describe('toKaraoke — empty / invalid input', () => {
  test('empty string returns empty string', () => {
    expect(toKaraoke('')).toBe('');
  });
  test('string of only tone marks returns empty', () => {
    expect(toKaraoke('่้๊๋')).toBe('');
  });
  test('non-Thai only returns unchanged', () => {
    expect(toKaraoke('hello world')).toBe('hello world');
  });
});
