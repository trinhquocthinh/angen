import type { TetDropKind } from './seasonalTetPetals';

const PETAL_OFFSETS = [
  [6, 3.1],
  [8.75, 5.1],
  [7.7, 8.35],
  [4.3, 8.35],
  [3.25, 5.1],
] as const;

/** Hình SVG siêu gọn cho cánh hoa mai vàng, hoa đào hồng hoặc mảnh xác pháo đỏ. */
export function SeasonalTetDropSvg({ kind }: { kind: TetDropKind }) {
  if (kind === 'shred') {
    return (
      <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2.2" y="3.8" width="7.6" height="4.4" rx="1.2" className="seasonal-tet-shred-red" />
      </svg>
    );
  }

  const petalClass = kind === 'mai' ? 'seasonal-tet-mai' : 'seasonal-tet-dao';
  const centerClass = kind === 'mai' ? 'seasonal-tet-center-mai' : 'seasonal-tet-center-dao';
  return (
    <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
      {PETAL_OFFSETS.map(([cx, cy], index) => (
        <circle key={index} cx={cx} cy={cy} r="2.1" className={petalClass} />
      ))}
      <circle cx="6" cy="6" r="1.25" className={centerClass} />
    </svg>
  );
}
