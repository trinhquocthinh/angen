import { useId, useState, type FormEvent, type ReactNode } from 'react';
import type { DoseSlotList } from '@angia/contracts';
import type { DoseSlotTimes } from '../application/ports';
import { AdminIcon } from '@src/features/family/presentation/components/AdminIcon';
import { Button } from '@src/shared/ui/button/Button';
import {
  DEFAULT_DOSE_SLOT_FORM,
  DOSE_SLOTS,
  toDoseSlotForm,
  validateDoseSlotForm,
  type DailySlot,
} from '../application/doseSlotForm';
import { DoseSlotTile } from './DoseSlotTile';
import { ReminderFormFeedback } from './ReminderFormFeedback';

type Props = {
  saved: DoseSlotList;
  pending: boolean;
  /** Lỗi từ API (đã là thông điệp tiếng Việt). */
  serverError: string | null;
  done: boolean;
  submitLabel?: string;
  footerNote?: ReactNode;
  footerLink?: ReactNode;
  onSubmit: (slots: DoseSlotTimes) => void;
};

function DoseSlotHeaderBar({ activeCount, onReset }: { activeCount: number; onReset: () => void }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span className="reminder-pill tabular-nums">{activeCount}/4 buổi</span>
      <button
        type="button"
        onClick={onReset}
        className="min-h-btn cursor-pointer rounded-xl px-3 text-caption font-semibold text-accent transition-colors hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      >
        Đặt mặc định
      </button>
    </div>
  );
}

function DoseSlotFooter({
  footerLink,
  pending,
  submitLabel,
}: {
  footerLink?: ReactNode;
  pending: boolean;
  submitLabel: string;
}) {
  return (
    <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border pt-4">
      {footerLink}
      <Button
        type="submit"
        disabled={pending}
        className="w-full rounded-2xl shadow-stitch-sm sm:w-auto sm:px-6"
      >
        <AdminIcon name="save" size={18} />
        {pending ? 'Đang lưu…' : submitLabel}
      </Button>
    </div>
  );
}

// SPEC-025 & E37-S4-T7: lưới 4 cột desktop phẳng, tự điền sẵn giờ mặc định khi chưa lưu và có nút Đặt mặc định 1 chạm.
export function DoseSlotSettingsForm({
  saved,
  pending,
  serverError,
  done,
  submitLabel = 'Lưu khung giờ',
  footerNote,
  footerLink,
  onSubmit,
}: Props) {
  const idPrefix = useId();
  const [form, setForm] = useState(() => toDoseSlotForm(saved, !done));
  const [invalid, setInvalid] = useState<{ slot: DailySlot; message: string } | null>(null);
  const activeCount = DOSE_SLOTS.filter(({ slot }) => Boolean(form[slot].slice(0, 5))).length;
  const resetDefaults = () => {
    setForm({ ...DEFAULT_DOSE_SLOT_FORM });
    setInvalid(null);
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const result = validateDoseSlotForm(form);
    setInvalid(result.ok ? null : result);
    if (result.ok) onSubmit(result.slots);
  };
  return (
    <form onSubmit={submit} noValidate className="flex min-w-0 flex-col gap-4">
      <DoseSlotHeaderBar activeCount={activeCount} onReset={resetDefaults} />
      {saved.length === 0 && !done && (
        <p className="text-caption text-text-secondary">
          Đang điền sẵn giờ mặc định 07:30 · 12:00 · 17:00 · 20:30 — bấm Lưu để áp dụng.
        </p>
      )}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {DOSE_SLOTS.map(({ slot, label }) => (
          <DoseSlotTile
            key={slot}
            id={`${idPrefix}-${slot}`}
            slot={slot}
            label={label}
            value={form[slot]}
            invalid={invalid?.slot === slot}
            onChange={(value) => setForm({ ...form, [slot]: value })}
          />
        ))}
      </div>
      {footerNote}
      <ReminderFormFeedback
        errorId="dose-slot-error"
        error={invalid?.message ?? serverError}
        done={done}
        successText="Đã lưu khung giờ nhắc."
      />
      <DoseSlotFooter footerLink={footerLink} pending={pending} submitLabel={submitLabel} />
    </form>
  );
}
