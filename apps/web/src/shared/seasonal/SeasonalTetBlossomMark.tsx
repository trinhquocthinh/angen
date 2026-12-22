const PETAL_ANGLES = [0, 72, 144, 216, 288] as const;

type Props = {
  x: number;
  y: number;
  r: number;
  kind: 'mai' | 'dao';
};

/** Bông hoa 5 cánh (mai vàng hoặc đào hồng) đặt trên cành SVG trang trí mùa Tết. */
export function SeasonalTetBlossomMark({ x, y, r, kind }: Props) {
  const petalClass = kind === 'mai' ? 'seasonal-tet-mai' : 'seasonal-tet-dao';
  const centerClass = kind === 'mai' ? 'seasonal-tet-center-mai' : 'seasonal-tet-center-dao';
  return (
    <g>
      {PETAL_ANGLES.map((deg) => {
        const rad = ((deg - 90) * Math.PI) / 180;
        const cx = x + Math.cos(rad) * r * 0.62;
        const cy = y + Math.sin(rad) * r * 0.62;
        return <circle key={deg} cx={cx} cy={cy} r={r * 0.46} className={petalClass} />;
      })}
      <circle cx={x} cy={y} r={r * 0.28} className={centerClass} />
    </g>
  );
}
