import { SeasonalTetBlossomMark } from './SeasonalTetBlossomMark';
import { SeasonalTetCrackerSvg } from './SeasonalTetCrackerSvg';
import { SeasonalTetFireworkLayer } from './SeasonalTetFireworkLayer';
import { DESKTOP_TET_FIREWORKS } from './seasonalTetPetals';

const HEADER_BLOSSOMS = [
  { x: 46, y: 12.5, r: 5.2, kind: 'mai' },
  { x: 108, y: 13.5, r: 4.4, kind: 'mai' },
  { x: 168, y: 15.2, r: 3.6, kind: 'mai' },
  { x: 1064, y: 15.2, r: 3.8, kind: 'dao' },
  { x: 1124, y: 13.5, r: 4.6, kind: 'dao' },
  { x: 1186, y: 12.5, r: 5.2, kind: 'dao' },
] as const;

/** Mẫu 3 header desktop: cành mai vàng (trái), cành đào hồng (phải), 2 tràng pháo góc và pháo hoa pastel. */
export function SeasonalTetHeaderDecor() {
  return (
    <>
      <div className="seasonal-tet-desktop-top">
        <svg viewBox="0 0 1232 30" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path className="seasonal-tet-branch" strokeWidth="2.1" d="M 8 16 Q 92 6, 196 15" />
          <path className="seasonal-tet-branch" strokeWidth="2.1" d="M 1224 16 Q 1140 6, 1036 15" />
          {HEADER_BLOSSOMS.map((blossom, index) => (
            <SeasonalTetBlossomMark key={index} {...blossom} />
          ))}
        </svg>
      </div>
      <div className="seasonal-tet-cracker-left">
        <SeasonalTetCrackerSvg />
      </div>
      <div className="seasonal-tet-cracker-right">
        <SeasonalTetCrackerSvg />
      </div>
      <SeasonalTetFireworkLayer bursts={DESKTOP_TET_FIREWORKS} />
    </>
  );
}
