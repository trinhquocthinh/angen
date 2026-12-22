import { SeasonalTetBottomDecor } from './SeasonalTetBottomDecor';
import { SeasonalTetDropLayer } from './SeasonalTetDropLayer';
import { SeasonalTetHeaderDecor } from './SeasonalTetHeaderDecor';
import { DESKTOP_TET_DROPS, MOBILE_TET_DROPS } from './seasonalTetPetals';
import './seasonal-tet-edge.css';

type Props = { variant: 'header' | 'bottom-nav' };

/** Hiệu ứng Tết Mẫu 3 (mai vàng, đào hồng, tràng pháo & pháo hoa pastel) cho header desktop và menu dưới. */
export function SeasonalTetEdgeContent({ variant }: Props) {
  if (variant === 'header') {
    return (
      <div className="seasonal-tet-edge seasonal-tet-edge-header" aria-hidden="true">
        <SeasonalTetDropLayer
          className="seasonal-tet-drop-layer seasonal-tet-desktop-fall"
          drops={DESKTOP_TET_DROPS}
        />
        <SeasonalTetHeaderDecor />
      </div>
    );
  }

  return (
    <div className="seasonal-tet-edge seasonal-tet-edge-bottom-nav" aria-hidden="true">
      <SeasonalTetDropLayer
        className="seasonal-tet-drop-layer seasonal-tet-mobile-fall"
        drops={MOBILE_TET_DROPS}
      />
      <SeasonalTetBottomDecor />
    </div>
  );
}
