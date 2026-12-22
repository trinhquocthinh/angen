import { describe, expect, it } from 'vitest';
import { seasonalAddIconSrc, seasonalNavIconSrc, type SeasonalNavIconId } from './seasonalNavIcon';

const CASES: ReadonlyArray<{
  id: SeasonalNavIconId;
  expectedNoel: string;
  expectedTet: string;
  fallback: string;
}> = [
  {
    id: 'today',
    expectedNoel: '/images/seasonal/noel/today.svg',
    expectedTet: '/images/seasonal/tet/today.svg',
    fallback: '/icons/mobile-nav-today-3d.png',
  },
  {
    id: 'profiles',
    expectedNoel: '/images/seasonal/noel/profiles.svg',
    expectedTet: '/images/seasonal/tet/profiles.svg',
    fallback: '/icons/mobile-nav-profiles-3d.png',
  },
  {
    id: 'documents',
    expectedNoel: '/images/seasonal/noel/documents.svg',
    expectedTet: '/images/seasonal/tet/documents.svg',
    fallback: '/icons/mobile-nav-documents-3d.png',
  },
  {
    id: 'household',
    expectedNoel: '/images/seasonal/noel/household.svg',
    expectedTet: '/images/seasonal/tet/household.svg',
    fallback: '/icons/mobile-nav-household-3d.png',
  },
];

describe('Chọn đường dẫn icon điều hướng theo mùa lễ hội', () => {
  it.each(CASES)('trả SVG Noel cho mục $id khi đang trong mùa Noel', ({ id, expectedNoel, fallback }) => {
    expect(seasonalNavIconSrc(id, 'noel', fallback)).toBe(expectedNoel);
  });

  it.each(CASES)('trả SVG Tết cho mục $id khi đang trong mùa Tết', ({ id, expectedTet, fallback }) => {
    expect(seasonalNavIconSrc(id, 'tet', fallback)).toBe(expectedTet);
  });

  it.each(CASES)('trả đường dẫn mặc định cho mục $id khi ngoài mùa lễ', ({ id, fallback }) => {
    expect(seasonalNavIconSrc(id, null, fallback)).toBe(fallback);
  });

  it('trả đường dẫn icon nút Thêm đơn đúng theo từng mùa lễ hội', () => {
    expect(seasonalAddIconSrc('noel')).toBe('/images/seasonal/noel/add.svg');
    expect(seasonalAddIconSrc('tet')).toBe('/images/seasonal/tet/add.svg');
    expect(seasonalAddIconSrc(null)).toBeNull();
  });
});
