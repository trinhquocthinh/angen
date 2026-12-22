import { lazy, Suspense } from 'react';
import { useSeasonalTheme, type SeasonalTheme } from './useSeasonalTheme';

// Trang trí tải sau để không tính vào gói JS ban đầu (NFR-1, ngân sách 200 KB).
const SeasonalEdgeContent = lazy(() =>
  import('./SeasonalEdgeContent').then((module) => ({ default: module.SeasonalEdgeContent })),
);

type Props = {
  variant: 'header' | 'bottom-nav';
  /** Ghi đè trạng thái mùa Noel (tương thích cũ); ưu tiên dùng `season` khi cần ép mùa cụ thể. */
  active?: boolean | undefined;
  /** Ghi đè mùa lễ hội; bỏ trống để tự bật theo lịch giờ Việt Nam. */
  season?: SeasonalTheme | undefined;
};

/** Trang trí viền header desktop và thanh menu dưới theo mùa Noel (Mẫu 5) hoặc Tết Nguyên Đán (Mẫu 3). */
export function SeasonalSnowEdge({ variant, active, season }: Props) {
  const detected = useSeasonalTheme();
  const resolved: SeasonalTheme =
    season !== undefined ? season : active === undefined ? detected : active ? 'noel' : null;
  if (!resolved) return null;

  return (
    <Suspense fallback={null}>
      <SeasonalEdgeContent variant={variant} season={resolved} />
    </Suspense>
  );
}
