import { convertThaiName } from '../src/index';

describe('convertThaiName — basic usage', () => {
  test('converts a full-name string', () => {
    const result = convertThaiName('สมชาย ใจดี');
    expect(result.original).toEqual({ firstName: 'สมชาย', lastName: 'ใจดี' });
    expect(result.karaoke.firstName).toBe('Somchai');
    expect(result.karaoke.lastName).toBe('Chaidi');
    expect(result.karaoke.fullName).toBe('Somchai Chaidi');
  });

  test('converts first/last as separate arguments', () => {
    const result = convertThaiName('สมชาย', 'ใจดี');
    expect(result.karaoke.firstName).toBe('Somchai');
    expect(result.karaoke.lastName).toBe('Chaidi');
  });

  test('keeps empty last name empty', () => {
    const result = convertThaiName('สมชาย');
    expect(result.karaoke.firstName).toBe('Somchai');
    expect(result.karaoke.lastName).toBe('');
    expect(result.karaoke.fullName).toBe('Somchai');
  });

  test('trims whitespace on both inputs', () => {
    const result = convertThaiName('  สมชาย  ', '  ใจดี  ');
    expect(result.karaoke.firstName).toBe('Somchai');
    expect(result.karaoke.lastName).toBe('Chaidi');
  });
});

describe('convertThaiName — realistic Thai names', () => {
  const cases: Array<{
    first: string;
    last: string;
    firstRoman: string;
    lastRoman: string;
  }> = [
    { first: 'กิตติพงษ์', last: 'รัตนวงศ์', firstRoman: 'Kittiphong', lastRoman: 'Ratnawong' },
    { first: 'ประเสริฐ', last: 'ศิริธรรม', firstRoman: 'Prasoet', lastRoman: 'Siritrarom' },
    { first: 'สุรศักดิ์', last: 'ทองดี', firstRoman: 'Sunsak', lastRoman: 'Thongdi' },
    { first: 'วราภรณ์', last: 'ใจดี', firstRoman: 'Waraphon', lastRoman: 'Chaidi' },
    { first: 'อภิชาติ', last: 'บุญมา', firstRoman: 'Aphichat', lastRoman: 'Bunma' },
    { first: 'ธนกร', last: 'มั่นคง', firstRoman: 'Thanakon', lastRoman: 'Mankhong' },
    { first: 'ปรีชา', last: 'แสงทอง', firstRoman: 'Pricha', lastRoman: 'Saengthong' },
    { first: 'สมศักดิ์', last: 'เจริญสุข', firstRoman: 'Somsak', lastRoman: 'Choensuk' },
    { first: 'นภา', last: 'ยินดี', firstRoman: 'Napha', lastRoman: 'Yindi' },
    { first: 'มาลี', last: 'ดวงดี', firstRoman: 'Mali', lastRoman: 'Duangdi' },
  ];

  test.each(cases)(
    'convertThaiName($first $last) → $firstRoman $lastRoman',
    ({ first, last, firstRoman, lastRoman }) => {
      const r = convertThaiName(first, last);
      expect(r.karaoke.firstName).toBe(firstRoman);
      expect(r.karaoke.lastName).toBe(lastRoman);
      expect(r.karaoke.fullName).toBe(`${firstRoman} ${lastRoman}`);
    }
  );
});

describe('convertThaiName — output always capitalizes first letter', () => {
  test('single-syllable names', () => {
    const r = convertThaiName('รัก', 'ใจ');
    expect(r.karaoke.firstName).toBe('Rak');
    expect(r.karaoke.lastName).toBe('Chai');
  });
});
