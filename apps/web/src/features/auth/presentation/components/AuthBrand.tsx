import { SeasonalLogoHat } from '@src/shared/seasonal/SeasonalLogoHat';

export function AuthBrand() {
  return (
    <header className="flex flex-col items-center gap-3 text-center">
      <span className="relative inline-flex h-[72px] w-[72px] items-center justify-center">
        <img src="/logo.webp" alt="" width={72} height={72} className="h-[72px] w-[72px] object-contain" />
        <SeasonalLogoHat />
      </span>
      <h1 className="auth-heading text-heading-1 font-medium text-accent">ANGEN</h1>
      <p className="auth-heading text-caption italic text-text-secondary">
        Chăm chút từng thói quen, chở che từng thế hệ.
      </p>
    </header>
  );
}
