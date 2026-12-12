import { Link } from '@tanstack/react-router';
import { MedicationRequestError } from '@src/features/medications/application/MedicationRequestError';
import type { ProfileSession } from '@src/features/profiles/application/ports';
import { useSelfDoseSlots } from '@src/features/reminders/application/useSelfDoseSlots';
import { createSelfDoseSlotRepository } from '@src/features/reminders/infrastructure/createSelfDoseSlotRepository';
import { DoseSlotSettingsForm } from '@src/features/reminders/presentation/DoseSlotSettingsForm';
import { Button } from '@src/shared/ui/button/Button';
import '@src/shared/styles/reminders.css';

const selfDoseSlots = createSelfDoseSlotRepository();
const NOTIFICATIONS_LINK_CLASS =
  'inline-flex min-h-11 items-center text-caption font-semibold text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus';

const MEMBER_PRIVACY_NOTE = (
  <p className="text-caption text-text-secondary">
    Nhắc thuốc gửi tới tài khoản liên kết · Màn hình khóa không hiện tên người hay tên thuốc
  </p>
);
const MEMBER_NOTIFICATIONS_LINK = (
  <Link to="/notifications" className={NOTIFICATIONS_LINK_CLASS}>
    Cài đặt thông báo →
  </Link>
);

export function AccountMemberReminderPanel({ session }: { session: ProfileSession }) {
  const slots = useSelfDoseSlots(selfDoseSlots, session);
  if (!session.account.healthProfileId) {
    return (
      <p className="rounded-2xl border border-border bg-bg p-4 text-body text-text-secondary">
        Tài khoản chưa liên kết hồ sơ sức khỏe.
      </p>
    );
  }
  const consentBlocked =
    slots.query.error instanceof MedicationRequestError && slots.query.error.code === 'ERR_CONSENT_REQUIRED';
  if (consentBlocked) {
    return (
      <p role="alert" className="rounded-2xl border border-border bg-bg p-4 text-body text-text-secondary">
        Hồ sơ chưa được đồng ý lưu dữ liệu nên chưa chỉnh được giờ nhắc thuốc.
      </p>
    );
  }
  if (slots.query.isPending) {
    return (
      <div className="flex flex-col gap-3">
        <p role="status" className="text-caption text-text-secondary">
          Đang tải khung giờ nhắc…
        </p>
        {MEMBER_PRIVACY_NOTE}
        <div>{MEMBER_NOTIFICATIONS_LINK}</div>
      </div>
    );
  }
  if (slots.query.isError) {
    return (
      <div role="alert" className="reminder-callout reminder-callout-danger flex-col gap-3 text-body">
        <p className="font-medium">{slots.query.error.message}</p>
        <Button variant="secondary" onClick={() => void slots.query.refetch()}>
          Thử lại
        </Button>
      </div>
    );
  }
  return (
    <DoseSlotSettingsForm
      key={`self:${slots.query.data.map((item) => `${item.slot}=${item.time}`).join(',')}`}
      saved={slots.query.data}
      pending={slots.save.isPending}
      serverError={slots.save.error?.message ?? null}
      done={slots.save.isSuccess}
      submitLabel="Lưu giờ nhắc thuốc"
      footerNote={MEMBER_PRIVACY_NOTE}
      footerLink={MEMBER_NOTIFICATIONS_LINK}
      onSubmit={(value) => slots.save.mutate(value)}
    />
  );
}
