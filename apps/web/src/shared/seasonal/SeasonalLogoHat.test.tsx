import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { SeasonalLogoHat } from './SeasonalLogoHat';

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('Phụ kiện lễ hội đặt trên góc logo SeasonalLogoHat', () => {
  it('hiển thị ảnh mũ Noel đặt tuyệt đối ở góc trên phải và ẩn khỏi trình đọc màn hình', () => {
    const html = renderToStaticMarkup(<SeasonalLogoHat active />);

    expect(html).toContain('src="/images/seasonal/noel/logo-hat.svg"');
    expect(html).toContain('alt=""');
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain('absolute');
    expect(html).toContain('pointer-events-none');
  });

  it('hiển thị ảnh nón lá Tết Mẫu 3 trong mùa Tết (tháng 1–2) hoặc khi ép season="tet"', () => {
    const forced = renderToStaticMarkup(<SeasonalLogoHat season="tet" />);
    expect(forced).toContain('src="/images/seasonal/tet/logo-hat.svg"');
    expect(forced).toContain('aria-hidden="true"');

    vi.useFakeTimers();
    vi.setSystemTime(new Date('2027-01-25T10:00:00+07:00'));
    vi.stubGlobal('window', { location: { search: '' } });
    expect(renderToStaticMarkup(<SeasonalLogoHat />)).toContain('src="/images/seasonal/tet/logo-hat.svg"');
  });

  it('không render khi tắt hoặc ngoài các mùa lễ hội', () => {
    expect(renderToStaticMarkup(<SeasonalLogoHat active={false} />)).toBe('');
    expect(renderToStaticMarkup(<SeasonalLogoHat season={null} />)).toBe('');

    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-07-01T10:00:00+07:00'));
    vi.stubGlobal('window', { location: { search: '' } });
    expect(renderToStaticMarkup(<SeasonalLogoHat />)).toBe('');
  });
});
