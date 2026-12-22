import type { ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { prerender } from 'react-dom/static';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { SeasonalSnowEdge } from './SeasonalSnowEdge';
import { SeasonalSnowEdgeContent } from './SeasonalSnowEdgeContent';
import { SeasonalTetEdgeContent } from './SeasonalTetEdgeContent';

// Chờ phần tải sau (lazy) render xong rồi mới lấy HTML.
async function renderLazy(node: ReactNode): Promise<string> {
  const { prelude } = await prerender(node);
  return new Response(prelude).text();
}

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('Trang trí viền Header và Bottom Tab theo mùa SeasonalSnowEdge', () => {
  it('không render khi tắt hoặc ngoài các mùa lễ hội', () => {
    expect(renderToStaticMarkup(<SeasonalSnowEdge variant="header" active={false} />)).toBe('');
    expect(renderToStaticMarkup(<SeasonalSnowEdge variant="bottom-nav" active={false} />)).toBe('');

    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-07-01T10:00:00+07:00'));
    vi.stubGlobal('window', { location: { search: '' } });
    expect(renderToStaticMarkup(<SeasonalSnowEdge variant="header" />)).toBe('');
    expect(renderToStaticMarkup(<SeasonalSnowEdge variant="bottom-nav" />)).toBe('');
  });

  it('render đúng lớp Noel aria-hidden cho header desktop gồm viền tuyết, nhũ băng góc và 24 bông cố định', () => {
    const first = renderToStaticMarkup(<SeasonalSnowEdgeContent variant="header" />);
    const second = renderToStaticMarkup(<SeasonalSnowEdgeContent variant="header" />);

    expect(first).toBe(second);
    expect(first).toContain('aria-hidden="true"');
    expect(first).toContain('seasonal-snow-edge-header');
    expect(first).toContain('seasonal-desktop-snow-top');
    expect(first).toContain('seasonal-desktop-icicles-left');
    expect(first).toContain('seasonal-desktop-icicles-right');
    expect(first).toContain('seasonal-desktop-glints');
    expect(first).toContain('seasonal-desktop-region-fall');
    expect(first).toContain('seasonal-desktop-settle');
    expect(first.match(/class="seasonal-flake-fall(?:\s+is-settle)?"/g)).toHaveLength(24);
    expect(first.match(/class="seasonal-flake-fall is-settle"/g)).toHaveLength(6);
  });

  it('render đúng lớp Noel aria-hidden cho thanh menu dưới gồm viền tuyết và 14 bông cố định', () => {
    const first = renderToStaticMarkup(<SeasonalSnowEdgeContent variant="bottom-nav" />);
    const second = renderToStaticMarkup(<SeasonalSnowEdgeContent variant="bottom-nav" />);

    expect(first).toBe(second);
    expect(first).toContain('aria-hidden="true"');
    expect(first).toContain('seasonal-snow-edge-bottom-nav');
    expect(first).toContain('seasonal-mobile-snow-bar');
    expect(first).toContain('seasonal-mobile-nav-fall');
    expect(first).toContain('seasonal-mobile-settle');
    expect(first.match(/class="seasonal-flake-fall(?:\s+is-settle)?"/g)).toHaveLength(14);
    expect(first.match(/class="seasonal-flake-fall is-settle"/g)).toHaveLength(4);
  });

  it('render đúng lớp Tết Mẫu 3 aria-hidden cho header desktop gồm cành mai-đào, 2 tràng pháo, 4 pháo hoa và 14 hạt cố định', () => {
    const first = renderToStaticMarkup(<SeasonalTetEdgeContent variant="header" />);
    const second = renderToStaticMarkup(<SeasonalTetEdgeContent variant="header" />);

    expect(first).toBe(second);
    expect(first).toContain('aria-hidden="true"');
    expect(first).toContain('seasonal-tet-edge-header');
    expect(first).toContain('seasonal-tet-desktop-top');
    expect(first).toContain('seasonal-tet-cracker-left');
    expect(first).toContain('seasonal-tet-cracker-right');
    expect(first).toContain('seasonal-tet-desktop-fall');
    expect(first.match(/class="seasonal-tet-drop"/g)).toHaveLength(14);
    expect(first.match(/class="seasonal-tet-fw-burst"/g)).toHaveLength(4);
  });

  it('render đúng lớp Tết Mẫu 3 aria-hidden cho thanh menu dưới gồm nhánh mai-đào, 2 pháo hoa và 8 hạt cố định', () => {
    const first = renderToStaticMarkup(<SeasonalTetEdgeContent variant="bottom-nav" />);
    const second = renderToStaticMarkup(<SeasonalTetEdgeContent variant="bottom-nav" />);

    expect(first).toBe(second);
    expect(first).toContain('aria-hidden="true"');
    expect(first).toContain('seasonal-tet-edge-bottom-nav');
    expect(first).toContain('seasonal-tet-mobile-bar');
    expect(first).toContain('seasonal-tet-mobile-fall');
    expect(first.match(/class="seasonal-tet-drop"/g)).toHaveLength(8);
    expect(first.match(/class="seasonal-tet-fw-burst"/g)).toHaveLength(2);
  });

  it('tự động bật Noel (12) hoặc Tết (tháng 1–2) theo giờ Việt Nam và tuân theo ?season=noel|tet|off', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2026-12-20T10:00:00+07:00'));
    vi.stubGlobal('window', { location: { search: '' } });
    expect(await renderLazy(<SeasonalSnowEdge variant="header" />)).toContain('seasonal-snow-edge-header');

    vi.setSystemTime(new Date('2027-01-18T10:00:00+07:00'));
    expect(await renderLazy(<SeasonalSnowEdge variant="header" />)).toContain('seasonal-tet-edge-header');
    expect(await renderLazy(<SeasonalSnowEdge variant="bottom-nav" />)).toContain(
      'seasonal-tet-edge-bottom-nav',
    );

    vi.stubGlobal('window', { location: { search: '?season=off' } });
    expect(renderToStaticMarkup(<SeasonalSnowEdge variant="header" />)).toBe('');

    vi.setSystemTime(new Date('2026-07-01T10:00:00+07:00'));
    vi.stubGlobal('window', { location: { search: '?season=noel' } });
    expect(await renderLazy(<SeasonalSnowEdge variant="bottom-nav" />)).toContain(
      'seasonal-snow-edge-bottom-nav',
    );

    vi.stubGlobal('window', { location: { search: '?season=tet' } });
    expect(await renderLazy(<SeasonalSnowEdge variant="header" />)).toContain('seasonal-tet-edge-header');
  });
});
