const CRACKER_ITEMS = [
  { x: 8, y: 14, rot: 'rotate(-24 14 16)', cls: 'seasonal-tet-cracker-a' },
  { x: 23, y: 19, rot: 'rotate(24 29 21)', cls: 'seasonal-tet-cracker-b' },
  { x: 8, y: 25, rot: 'rotate(-24 14 27)', cls: 'seasonal-tet-cracker-a' },
  { x: 23, y: 30, rot: 'rotate(24 29 32)', cls: 'seasonal-tet-cracker-b' },
  { x: 8, y: 36, rot: 'rotate(-24 14 38)', cls: 'seasonal-tet-cracker-a' },
  { x: 23, y: 41, rot: 'rotate(24 29 43)', cls: 'seasonal-tet-cracker-b' },
] as const;

const SPARK_RAYS = [
  [22, 49, 22, 53],
  [22, 59, 22, 63],
  [15, 56, 19, 56],
  [25, 56, 29, 56],
  [17.2, 51.2, 19.6, 53.6],
  [24.4, 58.4, 26.8, 60.8],
  [26.8, 51.2, 24.4, 53.6],
  [19.6, 58.4, 17.2, 60.8],
] as const;

/** Tràng pháo đỏ treo góc header đung đưa nhẹ kèm tia lửa nổ ở đuôi pháo. */
export function SeasonalTetCrackerSvg() {
  return (
    <svg viewBox="0 0 44 74" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="22" cy="7" r="4.3" className="seasonal-tet-cracker-a" />
      <line x1="22" y1="11" x2="22" y2="53" className="seasonal-tet-cord" strokeWidth="1.7" />
      {CRACKER_ITEMS.map((item, index) => (
        <rect
          key={index}
          x={item.x}
          y={item.y}
          width="13"
          height="5"
          rx="1.8"
          transform={item.rot}
          className={item.cls}
        />
      ))}
      <g className="seasonal-tet-spark" strokeLinecap="round">
        {SPARK_RAYS.map(([x1, y1, x2, y2], idx) => (
          <line
            key={idx}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            className={idx < 4 ? 'seasonal-tet-fw-a' : 'seasonal-tet-fw-b'}
            strokeWidth={idx < 4 ? 1.5 : 1.2}
          />
        ))}
        <circle cx="22" cy="56" r="1.7" className="seasonal-tet-fw-core" />
      </g>
      <rect
        x="11.5"
        y="63"
        width="4.2"
        height="2.4"
        rx="0.6"
        transform="rotate(24 13.6 64.2)"
        className="seasonal-tet-shred-red seasonal-tet-spark is-s2"
      />
      <rect
        x="28.5"
        y="61"
        width="3.8"
        height="2.2"
        rx="0.6"
        transform="rotate(-28 30.4 62.1)"
        className="seasonal-tet-shred-gold seasonal-tet-spark is-s3"
      />
    </svg>
  );
}
