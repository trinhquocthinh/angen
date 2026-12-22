import { SeasonalTetBlossomMark } from './SeasonalTetBlossomMark';
import { SeasonalTetFireworkLayer } from './SeasonalTetFireworkLayer';
import { MOBILE_TET_FIREWORKS } from './seasonalTetPetals';

const EDGE_BLOSSOMS = [
  { x: 24, y: 11, r: 4.8, kind: 'dao' },
  { x: 74, y: 10.5, r: 3.8, kind: 'mai' },
  { x: 301, y: 10.5, r: 3.8, kind: 'dao' },
  { x: 351, y: 11, r: 4.8, kind: 'mai' },
] as const;

/** Mẫu 3 thanh menu dưới di động: hai nhánh mai-đào ôm mép chừa khoảng nút + giữa và pháo hoa pastel. */
export function SeasonalTetBottomDecor() {
  return (
    <div className="seasonal-tet-mobile-bar">
      <svg viewBox="0 0 375 22" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <path className="seasonal-tet-branch" strokeWidth="1.9" d="M 4 12 C 36 8, 92 9, 142 12" />
        <path className="seasonal-tet-branch" strokeWidth="1.9" d="M 233 12 C 283 9, 339 8, 371 12" />
        {EDGE_BLOSSOMS.map((blossom, index) => (
          <SeasonalTetBlossomMark key={index} {...blossom} />
        ))}
      </svg>
      <SeasonalTetFireworkLayer bursts={MOBILE_TET_FIREWORKS} />
    </div>
  );
}
