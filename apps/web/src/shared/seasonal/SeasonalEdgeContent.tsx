import { SeasonalSnowEdgeContent } from './SeasonalSnowEdgeContent';
import { SeasonalTetEdgeContent } from './SeasonalTetEdgeContent';

type Props = {
  variant: 'header' | 'bottom-nav';
  season: 'noel' | 'tet';
};

/** Bộ chọn nội dung trang trí viền tải sau cho Noel (Mẫu 5) hoặc Tết Nguyên Đán (Mẫu 3). */
export function SeasonalEdgeContent({ variant, season }: Props) {
  return season === 'tet' ? (
    <SeasonalTetEdgeContent variant={variant} />
  ) : (
    <SeasonalSnowEdgeContent variant={variant} />
  );
}
