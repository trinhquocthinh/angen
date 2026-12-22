import { useSeasonalTheme, type SeasonalTheme } from './useSeasonalTheme';
import './seasonal-snow-edge.css';

type Props = {
  /** Ghi đè trạng thái hiển thị Noel (tương thích cũ); ưu tiên dùng `season` khi cần ép mùa cụ thể. */
  active?: boolean | undefined;
  /** Ghi đè mùa lễ hội; bỏ trống để tự bật theo lịch giờ Việt Nam. */
  season?: SeasonalTheme | undefined;
};

/** Điểm nhấn nhỏ hiện mượt trên biểu tượng tab đang chọn của thanh menu dưới trong mùa Noel hoặc Tết. */
export function SeasonalTabSnowCap({ active, season }: Props = {}) {
  const detected = useSeasonalTheme();
  const resolved: SeasonalTheme =
    season !== undefined ? season : active === undefined ? detected : active ? 'noel' : null;
  if (!resolved) return null;

  if (resolved === 'tet') {
    return (
      <span className="seasonal-tab-tet-cap" aria-hidden="true">
        <svg viewBox="0 0 36 15" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path className="seasonal-tet-branch" strokeWidth="1.4" d="M 5 10 Q 18 5, 31 10" />
          <g className="seasonal-tet-dao">
            <circle cx="13.5" cy="5.4" r="1.9" />
            <circle cx="16" cy="7.2" r="1.9" />
            <circle cx="15" cy="10.1" r="1.9" />
            <circle cx="12" cy="10.1" r="1.9" />
            <circle cx="11" cy="7.2" r="1.9" />
          </g>
          <circle cx="13.5" cy="8" r="1.2" className="seasonal-tet-center-dao" />
          <g className="seasonal-tet-mai">
            <circle cx="22.5" cy="4.7" r="2" />
            <circle cx="25.1" cy="6.6" r="2" />
            <circle cx="24.1" cy="9.6" r="2" />
            <circle cx="20.9" cy="9.6" r="2" />
            <circle cx="19.9" cy="6.6" r="2" />
          </g>
          <circle cx="22.5" cy="7.4" r="1.25" className="seasonal-tet-center-mai" />
        </svg>
      </span>
    );
  }

  return (
    <span className="seasonal-tab-snow-cap" aria-hidden="true">
      <svg viewBox="0 0 46 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          className="seasonal-tab-drift"
          d="M 5 9 C 9 2.5, 17 2, 23 4.5 C 29 2, 37 2.5, 41 9 C 36 11.5, 31 8.5, 25 10.5 C 19 12, 13 8.8, 5 9 Z"
        />
        <path
          className="seasonal-frost-star is-s3"
          d="M 8 0.5 L 8.9 2.7 L 11.1 3.6 L 8.9 4.5 L 8 6.7 L 7.1 4.5 L 4.9 3.6 L 7.1 2.7 Z"
        />
      </svg>
    </span>
  );
}
