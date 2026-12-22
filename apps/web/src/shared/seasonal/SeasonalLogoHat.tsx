import { useSeasonalTheme, type SeasonalTheme } from './useSeasonalTheme';

type Props = {
  /** Ghi đè trạng thái hiển thị Noel (tương thích cũ); ưu tiên dùng `season` khi cần ép mùa cụ thể. */
  active?: boolean | undefined;
  /** Ghi đè mùa lễ hội; bỏ trống để tự bật theo lịch giờ Việt Nam. */
  season?: SeasonalTheme | undefined;
  className?: string | undefined;
};

/** Phụ kiện lễ hội (mũ Noel hoặc đèn lồng Tết) đặt chéo góc trên phải logo (khung bọc ngoài tự đặt position: relative). */
export function SeasonalLogoHat({ active, season, className }: Props = {}) {
  const detected = useSeasonalTheme();
  const resolved: SeasonalTheme =
    season !== undefined ? season : active === undefined ? detected : active ? 'noel' : null;
  if (!resolved) return null;

  const classes = [
    'pointer-events-none absolute -top-[18%] -right-[16%] w-[54%] max-w-none rotate-[12deg] select-none',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <img
      src={`/images/seasonal/${resolved}/logo-hat.svg`}
      alt=""
      aria-hidden="true"
      decoding="async"
      className={classes}
    />
  );
}
