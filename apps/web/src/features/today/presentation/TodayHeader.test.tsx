import type { ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { ConsentRequiredCard } from './ConsentRequiredCard';
import { TodayHeader } from './TodayHeader';

vi.mock('@tanstack/react-router', () => ({
  Link: ({ children, to, className }: { children: ReactNode; to: string; className?: string }) => (
    <a href={to} className={className}>
      {children}
    </a>
  ),
}));

describe('E37-S4-T7 — Tinh gọn TodayHeader & ConsentRequiredCard cho Thành viên', () => {
  it('TodayHeader member đã liên kết hiện nút Hồ sơ của tôi trỏ /me/medications; chưa liên kết thì ẩn', () => {
    const linked = renderToStaticMarkup(<TodayHeader main={false} hasLinkedProfile />);
    expect(linked).toContain('href="/me/medications"');
    expect(linked).toContain('Hồ sơ của tôi');
    expect(linked).not.toContain('Quản lý liên kết hồ sơ');

    const unlinked = renderToStaticMarkup(<TodayHeader main={false} hasLinkedProfile={false} />);
    expect(unlinked).not.toContain('href="/me/medications"');
    expect(unlinked).not.toContain('href="/profiles"');
  });

  it('ConsentRequiredCard member trỏ sang /account thay vì /profiles', () => {
    const member = renderToStaticMarkup(<ConsentRequiredCard main={false} />);
    expect(member).toContain('href="/account"');
    expect(member).toContain('Quản lý liên kết hồ sơ');

    const main = renderToStaticMarkup(<ConsentRequiredCard main />);
    expect(main).toContain('href="/profiles"');
    expect(main).toContain('Hồ sơ gia đình');
  });
});
