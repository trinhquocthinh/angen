import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { DoseSlotSettingsForm } from './DoseSlotSettingsForm';

const render = (props: Partial<Parameters<typeof DoseSlotSettingsForm>[0]> = {}) =>
  renderToStaticMarkup(
    <DoseSlotSettingsForm
      saved={[]}
      pending={false}
      serverError={null}
      done={false}
      onSubmit={() => undefined}
      {...props}
    />,
  );

describe('Màn khung giờ buổi (SPEC-025)', () => {
  it('Phương án A — chưa thiết lập: tự điền sẵn 4 mốc mặc định, có nút Đặt mặc định và lưới 4 cột desktop', () => {
    const html = render();
    expect(html).toContain('Đang điền sẵn giờ mặc định 07:30 · 12:00 · 17:00 · 20:30 — bấm Lưu để áp dụng.');
    expect(html).toContain('Đặt mặc định');
    expect(html).toContain('lg:grid-cols-4');
    expect(html.match(/type="time"/g)).toHaveLength(4);
    expect(html).toMatch(/name="morning" value="07:30"/);
    expect(html).toMatch(/name="noon" value="12:00"/);
    expect(html).toMatch(/name="afternoon" value="17:00"/);
    expect(html).toMatch(/name="evening" value="20:30"/);
    for (const label of ['Sáng', 'Trưa', 'Chiều', 'Tối']) expect(html).toContain(label);
  });
  it('TC-067: đã lưu thì điền sẵn giờ đã lưu, không hiện ghi chú điền sẵn mặc định; lưu xong báo thành công', () => {
    const html = render({ saved: [{ slot: 'morning', time: '07:00' }], done: true });
    expect(html).toMatch(/name="morning" value="07:00"/);
    expect(html).not.toContain('Đang điền sẵn giờ mặc định');
    expect(html).toContain('Đã lưu khung giờ nhắc.');
  });
  it('TC-067: vừa xóa trắng cả 4 buổi và bấm Lưu (saved=[], done=true) thì giữ 0/4 buổi, không bật lại giờ mặc định', () => {
    const html = render({ saved: [], done: true });
    expect(html).toContain('0/4 buổi');
    expect(html).toContain('Đã lưu khung giờ nhắc.');
    expect(html).not.toContain('Đang điền sẵn giờ mặc định');
    expect(html).not.toMatch(/value="07:30"/);
  });
  it('TC-068: lỗi từ API hiện trong vùng role=alert', () => {
    expect(render({ serverError: 'Dữ liệu không hợp lệ.' })).toMatch(
      /role="alert"[^>]*>Dữ liệu không hợp lệ\./,
    );
  });
});
