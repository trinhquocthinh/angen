import type { CSSProperties } from 'react';
import { SeasonalTetDropSvg } from './SeasonalTetDropSvg';
import type { TetDropConfig } from './seasonalTetPetals';

type TetCssVars = CSSProperties & Record<`--tet-${string}`, string>;

type Props = {
  className: string;
  drops: readonly TetDropConfig[];
};

/** Lớp hoa mai, hoa đào và xác pháo giấy rơi nhẹ trong vùng header hoặc bottom tab. */
export function SeasonalTetDropLayer({ className, drops }: Props) {
  return (
    <div className={className}>
      {drops.map((drop, index) => {
        const dropStyle: TetCssVars = {
          left: `${drop.x}%`,
          '--tet-dur': `${drop.dur}s`,
          '--tet-delay': `${drop.delay}s`,
          '--tet-end-y': `${drop.endY}px`,
          '--tet-op': String(drop.op),
        };
        const swayStyle: TetCssVars = {
          '--tet-size': `${drop.size}px`,
          '--tet-sway': `${drop.sway}px`,
          '--tet-sway-dur': `${drop.swayDur}s`,
          '--tet-sway-delay': `${drop.swayDelay}s`,
        };
        return (
          <span key={index} className="seasonal-tet-drop" style={dropStyle}>
            <span className="seasonal-tet-drop-sway" style={swayStyle}>
              <SeasonalTetDropSvg kind={drop.kind} />
            </span>
          </span>
        );
      })}
    </div>
  );
}
