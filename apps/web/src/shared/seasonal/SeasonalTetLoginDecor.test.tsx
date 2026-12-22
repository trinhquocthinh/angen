import type { ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { prerender } from 'react-dom/static';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { SeasonalTetLoginDecor } from './SeasonalTetLoginDecor';
import { SeasonalTetLoginDecorContent } from './SeasonalTetLoginDecorContent';

async function renderLazy(node: ReactNode): Promise<string> {
  const { prelude } = await prerender(node);
  return new Response(prelude).text();
}

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('Trang trí Tết Mẫu 4 (Ngọc Bích Pháo Hoa) cho màn Login SeasonalTetLoginDecor', () => {
  it('không render khi ngoài mùa Tết hoặc trong mùa Noel', () => {
    expect(renderToStaticMarkup(<SeasonalTetLoginDecor season={null} />)).toBe('');
    expect(renderToStaticMarkup(<SeasonalTetLoginDecor season="noel" />)).toBe('');

    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-20T10:00:00+07:00'));
    vi.stubGlobal('window', { location: { search: '' } });
    expect(renderToStaticMarkup(<SeasonalTetLoginDecor />)).toBe('');
  });

  it('render cố định lớp aria-hidden gồm viền chỉ vàng, tràng pháo và 5 cụm pháo hoa (3 desktop + 2 mobile)', () => {
    const first = renderToStaticMarkup(<SeasonalTetLoginDecorContent />);
    const second = renderToStaticMarkup(<SeasonalTetLoginDecorContent />);

    expect(first).toBe(second);
    expect(first).toContain('aria-hidden="true"');
    expect(first).toContain('seasonal-tet-login-decor');
    expect(first).toContain('seasonal-tet-login-frame');
    expect(first).toContain('seasonal-tet-login-cracker');
    expect(first).toContain('seasonal-tet-login-fw-desktop');
    expect(first).toContain('seasonal-tet-login-fw-mobile');
    expect(first.match(/class="seasonal-tet-fw-burst"/g)).toHaveLength(5);
  });

  it('tự bật trong tháng 1–2 giờ Việt Nam và tuân theo tham số QA ?season=tet|off', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2027-01-20T10:00:00+07:00'));
    vi.stubGlobal('window', { location: { search: '' } });
    expect(await renderLazy(<SeasonalTetLoginDecor />)).toContain('seasonal-tet-login-decor');

    vi.stubGlobal('window', { location: { search: '?season=off' } });
    expect(renderToStaticMarkup(<SeasonalTetLoginDecor />)).toBe('');

    vi.setSystemTime(new Date('2026-07-01T10:00:00+07:00'));
    vi.stubGlobal('window', { location: { search: '?season=tet' } });
    expect(await renderLazy(<SeasonalTetLoginDecor />)).toContain('seasonal-tet-login-decor');
  });
});
