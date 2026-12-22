import type { ReactNode } from 'react';
import { SeasonalSnowEdge } from '@src/shared/seasonal/SeasonalSnowEdge';
import { SeasonalTetLoginDecor } from '@src/shared/seasonal/SeasonalTetLoginDecor';
import { useSeasonalTheme } from '@src/shared/seasonal/useSeasonalTheme';
import { LoginBrand } from './LoginBrand';
import { LoginFeatures } from './LoginFeatures';
import { LoginIcon } from './LoginIcon';
import './login-layout.css';
import './login-details.css';
import './login-form.css';
import './login-motion.css';
import './login-mobile.css';
import './login-seasonal-tet.css';

export function LoginLayout({
  children,
  titleId = 'login-title',
  clayIcons = false,
}: {
  children: ReactNode;
  titleId?: string;
  clayIcons?: boolean;
}) {
  const season = useSeasonalTheme();
  const isTet = season === 'tet';

  return (
    <div className="login-screen">
      {/* Khung ngoài giữ tuyết Noel trên mép thẻ; mùa Tết dùng bố cục Mẫu 4 (Ngọc Bích Pháo Hoa) trong cột trái. */}
      <div className="login-shell-frame" data-seasonal={season ?? undefined}>
        <SeasonalSnowEdge variant="header" season={season === 'noel' ? 'noel' : null} />
        <div className="login-shell">
          <aside className="login-brand-panel">
            <SeasonalTetLoginDecor season={season} />
            <LoginBrand />
            {isTet && <p className="login-tet-badge">Xuân Như Ý · Cùng Chăm Sóc, Cùng An Tâm</p>}
            <div className="login-intro">
              <h2>
                Chăm chút từng thói quen,
                <br />
                chở che từng thế hệ.
              </h2>
              <p>Nơi lưu giữ những điều nhỏ mỗi ngày, cùng chăm sóc sức khỏe của cả nhà.</p>
            </div>
            <div className="login-desktop-features">
              <LoginFeatures clayIcons={clayIcons} />
            </div>
            <p className="login-brand-trust">
              <LoginIcon name="shield" />
              Không gian riêng của gia đình bạn
            </p>
          </aside>
          <section className="login-form-panel" aria-labelledby={titleId}>
            {children}
          </section>
        </div>
      </div>
      <footer className="login-footer">
        <LoginIcon name="shield" />
        <span>AN GEN · Cùng chăm sóc, cùng an tâm</span>
      </footer>
    </div>
  );
}
