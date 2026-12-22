import type { SeasonalTheme } from './useSeasonalTheme';

export type SeasonalNavIconId = 'today' | 'profiles' | 'documents' | 'household';

/** Chọn đường dẫn icon theo mùa lễ hội (Noel hoặc Tết), ngược lại giữ nguyên icon mặc định. */
export function seasonalNavIconSrc(id: SeasonalNavIconId, season: SeasonalTheme, fallback: string): string {
  return season ? `/images/seasonal/${season}/${id}.svg` : fallback;
}

/** Chọn đường dẫn icon nút Thêm đơn theo mùa lễ hội, trả null khi ngoài mùa. */
export function seasonalAddIconSrc(season: SeasonalTheme): string | null {
  return season ? `/images/seasonal/${season}/add.svg` : null;
}
