import { useState } from 'react';
import { isChristmasSeason } from './isChristmasSeason';
import { isTetSeason } from './isTetSeason';

export type SeasonalTheme = 'noel' | 'tet' | null;

const OVERRIDE_KEY = 'angen.season';

// QA: ?season=noel|tet|off được nhớ trong phiên (sessionStorage) để giữ khi chuyển trang.
function readOverride(): string | null {
  const fromQuery = new URLSearchParams(window.location.search).get('season');
  try {
    if (fromQuery === 'noel' || fromQuery === 'tet' || fromQuery === 'off') {
      window.sessionStorage?.setItem(OVERRIDE_KEY, fromQuery);
    }
    return fromQuery ?? window.sessionStorage?.getItem(OVERRIDE_KEY) ?? null;
  } catch {
    return fromQuery;
  }
}

function resolveSeasonalTheme(): SeasonalTheme {
  if (typeof window !== 'undefined') {
    const override = readOverride();
    if (override === 'noel' || override === 'tet') return override;
    if (override === 'off') return null;
  }
  const now = new Date();
  if (isChristmasSeason(now)) return 'noel';
  if (isTetSeason(now)) return 'tet';
  return null;
}

/** Trả chủ đề mùa lễ hội hiện hành ('noel' | 'tet' | null), hỗ trợ ?season=noel|tet|off để QA. */
export function useSeasonalTheme(): SeasonalTheme {
  const [theme] = useState<SeasonalTheme>(resolveSeasonalTheme);
  return theme;
}
