import type { CSSProperties } from 'react';
import type { TetFireworkConfig } from './seasonalTetPetals';

type FireworkCssVars = CSSProperties & Record<`--tet-fw-${string}`, string>;

const RAYS = [
  [14, 10.2, 14, 2.5, true],
  [14, 17.8, 14, 25.5, true],
  [10.2, 14, 2.5, 14, true],
  [17.8, 14, 25.5, 14, true],
  [11.3, 11.3, 7.6, 7.6, false],
  [16.7, 16.7, 20.4, 20.4, false],
  [16.7, 11.3, 20.4, 7.6, false],
  [11.3, 16.7, 7.6, 20.4, false],
] as const;

const PAIR_CLASSES: Record<TetFireworkConfig['pair'], readonly [string, string]> = {
  ab: ['seasonal-tet-fw-a', 'seasonal-tet-fw-b'],
  bc: ['seasonal-tet-fw-b', 'seasonal-tet-fw-c'],
  ca: ['seasonal-tet-fw-c', 'seasonal-tet-fw-a'],
};

/** Lớp chùm pháo hoa pastel nở luân phiên dọc viền header hoặc hai bên thanh menu dưới. */
export function SeasonalTetFireworkLayer({ bursts }: { bursts: readonly TetFireworkConfig[] }) {
  return (
    <div className="seasonal-tet-fw-layer">
      {bursts.map((burst, index) => {
        const [primary, secondary] = PAIR_CLASSES[burst.pair];
        const style: FireworkCssVars = {
          left: burst.left,
          top: burst.top,
          width: `${burst.size}px`,
          height: `${burst.size}px`,
          '--tet-fw-dur': `${burst.dur}s`,
          '--tet-fw-delay': `${burst.delay}s`,
        };
        return (
          <span key={index} className="seasonal-tet-fw-burst" style={style}>
            <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              {RAYS.map(([x1, y1, x2, y2, major], rayIdx) => (
                <line
                  key={rayIdx}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  className={major ? primary : secondary}
                  strokeWidth={major ? 1.6 : 1.25}
                  strokeLinecap="round"
                />
              ))}
              <circle cx="14" cy="14" r="1.6" className="seasonal-tet-fw-core" />
            </svg>
          </span>
        );
      })}
    </div>
  );
}
