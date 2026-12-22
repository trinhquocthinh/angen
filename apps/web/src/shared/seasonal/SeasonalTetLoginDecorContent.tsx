import { SeasonalTetCrackerSvg } from './SeasonalTetCrackerSvg';
import { SeasonalTetFireworkLayer } from './SeasonalTetFireworkLayer';
import { LOGIN_DESKTOP_TET_FIREWORKS, LOGIN_MOBILE_TET_FIREWORKS } from './seasonalTetPetals';
import './seasonal-tet-edge.css';

/** Trang trí Mẫu 4 (Ngọc Bích Pháo Hoa) cho khung thương hiệu màn Login: viền chỉ vàng, tràng pháo và pháo hoa. */
export function SeasonalTetLoginDecorContent() {
  return (
    <div className="seasonal-tet-login-decor" aria-hidden="true">
      <div className="seasonal-tet-login-frame" />
      <div className="seasonal-tet-login-cracker">
        <SeasonalTetCrackerSvg />
      </div>
      <div className="seasonal-tet-login-fw-desktop">
        <SeasonalTetFireworkLayer bursts={LOGIN_DESKTOP_TET_FIREWORKS} />
      </div>
      <div className="seasonal-tet-login-fw-mobile">
        <SeasonalTetFireworkLayer bursts={LOGIN_MOBILE_TET_FIREWORKS} />
      </div>
    </div>
  );
}
