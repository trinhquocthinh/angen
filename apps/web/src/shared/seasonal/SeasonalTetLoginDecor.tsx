import { lazy, Suspense } from 'react';
import { useSeasonalTheme, type SeasonalTheme } from './useSeasonalTheme';

const SeasonalTetLoginDecorContent = lazy(() =>
  import('./SeasonalTetLoginDecorContent').then((module) => ({
    default: module.SeasonalTetLoginDecorContent,
  })),
);

type Props = {
  /** Ghi đè mùa lễ hội; bỏ trống để tự bật theo lịch giờ Việt Nam. */
  season?: SeasonalTheme | undefined;
};

/** Lớp trang trí Tết Mẫu 4 (Ngọc Bích Pháo Hoa) tải sau cho cột thương hiệu màn Login. */
export function SeasonalTetLoginDecor({ season }: Props = {}) {
  const detected = useSeasonalTheme();
  const resolved = season !== undefined ? season : detected;
  if (resolved !== 'tet') return null;

  return (
    <Suspense fallback={null}>
      <SeasonalTetLoginDecorContent />
    </Suspense>
  );
}
