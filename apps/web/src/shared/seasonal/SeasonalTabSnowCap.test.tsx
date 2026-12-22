import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { SeasonalTabSnowCap } from './SeasonalTabSnowCap';

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('Điểm nhấn trên tab đang chọn SeasonalTabSnowCap', () => {
  it('không render khi tắt hoặc ngoài các mùa lễ hội', () => {
    expect(renderToStaticMarkup(<SeasonalTabSnowCap active={false} />)).toBe('');
    expect(renderToStaticMarkup(<SeasonalTabSnowCap season={null} />)).toBe('');

    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-07-01T10:00:00+07:00'));
    vi.stubGlobal('window', { location: { search: '' } });
    expect(renderToStaticMarkup(<SeasonalTabSnowCap />)).toBe('');
  });

  it('render lớp mũ tuyết aria-hidden khi bật mùa Noel', () => {
    const html = renderToStaticMarkup(<SeasonalTabSnowCap active />);

    expect(html).toContain('seasonal-tab-snow-cap');
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain('seasonal-tab-drift');
    expect(html).toContain('seasonal-frost-star');
  });

  it('render lớp nhánh hoa mai-đào Mẫu 3 aria-hidden khi bật mùa Tết', () => {
    const html = renderToStaticMarkup(<SeasonalTabSnowCap season="tet" />);

    expect(html).toContain('seasonal-tab-tet-cap');
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain('seasonal-tet-branch');
    expect(html).toContain('seasonal-tet-mai');
    expect(html).toContain('seasonal-tet-dao');
  });
});
