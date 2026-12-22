import { describe, expect, it } from 'vitest';
import { isTetSeason } from './isTetSeason';

describe('Kiểm tra khoảng thời gian mùa Tết Nguyên Đán (tháng 1 đến hết tháng 2 giờ Việt Nam)', () => {
  it('trả false lúc 31/12 23:59 giờ Việt Nam', () => {
    expect(isTetSeason(new Date('2026-12-31T23:59:59+07:00'))).toBe(false);
    expect(isTetSeason(new Date('2026-12-31T16:59:59Z'))).toBe(false);
  });

  it('trả true lúc 01/01 00:00 giờ Việt Nam dù UTC vẫn là 31/12 năm trước', () => {
    expect(isTetSeason(new Date('2027-01-01T00:00:00+07:00'))).toBe(true);
    expect(isTetSeason(new Date('2026-12-31T17:00:00Z'))).toBe(true);
  });

  it('trả true hết ngày cuối tháng 2 cả năm thường (28/02) lẫn năm nhuận (29/02)', () => {
    expect(isTetSeason(new Date('2026-02-28T23:59:59+07:00'))).toBe(true);
    expect(isTetSeason(new Date('2026-02-28T16:59:59Z'))).toBe(true);
    expect(isTetSeason(new Date('2028-02-29T23:59:59+07:00'))).toBe(true);
    expect(isTetSeason(new Date('2028-02-29T16:59:59Z'))).toBe(true);
  });

  it('trả false lúc 01/03 00:00 giờ Việt Nam dù UTC vẫn là cuối tháng 2', () => {
    expect(isTetSeason(new Date('2026-03-01T00:00:00+07:00'))).toBe(false);
    expect(isTetSeason(new Date('2026-02-28T17:00:00Z'))).toBe(false);
    expect(isTetSeason(new Date('2028-03-01T00:00:00+07:00'))).toBe(false);
    expect(isTetSeason(new Date('2028-02-29T17:00:00Z'))).toBe(false);
  });

  it.each([2025, 2026, 2027, 2028, 2030])('áp dụng tự động xuyên suốt tháng 1–2 cho năm %i', (year) => {
    expect(isTetSeason(new Date(`${year}-01-01T00:00:00+07:00`))).toBe(true);
    expect(isTetSeason(new Date(`${year}-01-20T12:00:00+07:00`))).toBe(true);
    expect(isTetSeason(new Date(`${year}-02-15T12:00:00+07:00`))).toBe(true);
    expect(isTetSeason(new Date(`${year}-03-01T00:00:00+07:00`))).toBe(false);
    expect(isTetSeason(new Date(`${year}-12-20T12:00:00+07:00`))).toBe(false);
  });

  it('trả false cho các tháng khác và ngày không hợp lệ', () => {
    expect(isTetSeason(new Date('2026-06-15T10:00:00+07:00'))).toBe(false);
    expect(isTetSeason(new Date('invalid-date'))).toBe(false);
  });
});
