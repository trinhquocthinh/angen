import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useSeasonalTheme } from './useSeasonalTheme';

function SeasonProbe() {
  const theme = useSeasonalTheme();
  return <span data-season={String(theme)} />;
}

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('Hook chủ đề mùa lễ hội useSeasonalTheme', () => {
  it('cho phép bật ép ?season=noel hoặc ?season=tet kể cả ngoài mùa', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-06-15T10:00:00+07:00'));

    vi.stubGlobal('window', { location: { search: '?season=noel' } });
    expect(renderToStaticMarkup(<SeasonProbe />)).toContain('data-season="noel"');

    vi.stubGlobal('window', { location: { search: '?season=tet' } });
    expect(renderToStaticMarkup(<SeasonProbe />)).toContain('data-season="tet"');
  });

  it('cho phép tắt ép ?season=off kể cả trong mùa Noel hoặc mùa Tết', () => {
    vi.useFakeTimers();
    vi.stubGlobal('window', { location: { search: '?season=off' } });

    vi.setSystemTime(new Date('2026-12-24T20:00:00+07:00'));
    expect(renderToStaticMarkup(<SeasonProbe />)).toContain('data-season="null"');

    vi.setSystemTime(new Date('2027-01-20T09:00:00+07:00'));
    expect(renderToStaticMarkup(<SeasonProbe />)).toContain('data-season="null"');
  });

  it('tự động nhận diện Noel (01/12–26/12) và Tết (tháng 1–2) theo giờ Việt Nam', () => {
    vi.useFakeTimers();
    vi.stubGlobal('window', { location: { search: '' } });

    vi.setSystemTime(new Date('2026-12-10T09:00:00+07:00'));
    expect(renderToStaticMarkup(<SeasonProbe />)).toContain('data-season="noel"');

    vi.setSystemTime(new Date('2026-12-27T00:00:00+07:00'));
    expect(renderToStaticMarkup(<SeasonProbe />)).toContain('data-season="null"');

    vi.setSystemTime(new Date('2027-01-01T00:00:00+07:00'));
    expect(renderToStaticMarkup(<SeasonProbe />)).toContain('data-season="tet"');

    vi.setSystemTime(new Date('2027-02-28T23:59:59+07:00'));
    expect(renderToStaticMarkup(<SeasonProbe />)).toContain('data-season="tet"');

    vi.setSystemTime(new Date('2027-03-01T00:00:00+07:00'));
    expect(renderToStaticMarkup(<SeasonProbe />)).toContain('data-season="null"');
  });
});

describe('Ghi nhớ override mùa lễ hội trong phiên', () => {
  it('đọc lại ?season=tet và ?season=off đã lưu ở sessionStorage khi chuyển trang', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-07-10T09:00:00+07:00'));
    const store = new Map<string, string>();
    const sessionStorage = {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => void store.set(key, value),
    };

    vi.stubGlobal('window', { location: { search: '?season=tet' }, sessionStorage });
    expect(renderToStaticMarkup(<SeasonProbe />)).toContain('data-season="tet"');
    vi.stubGlobal('window', { location: { search: '' }, sessionStorage });
    expect(renderToStaticMarkup(<SeasonProbe />)).toContain('data-season="tet"');

    vi.setSystemTime(new Date('2027-01-15T09:00:00+07:00'));
    vi.stubGlobal('window', { location: { search: '?season=off' }, sessionStorage });
    expect(renderToStaticMarkup(<SeasonProbe />)).toContain('data-season="null"');
    vi.stubGlobal('window', { location: { search: '' }, sessionStorage });
    expect(renderToStaticMarkup(<SeasonProbe />)).toContain('data-season="null"');
  });
});
