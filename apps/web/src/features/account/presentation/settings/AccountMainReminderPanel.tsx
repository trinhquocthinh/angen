import { Link } from '@tanstack/react-router';
import { canManageProfileGuardians } from '@src/features/profiles/application/canManageProfileGuardians';
import type { ProfileListItem, ProfileSession } from '@src/features/profiles/application/ports';
import { useReminderSetting } from '@src/features/reminders/application/useReminderSetting';
import { createDoseSlotRepository } from '@src/features/reminders/infrastructure/createDoseSlotRepository';
import { DoseSlotSettingsForm } from '@src/features/reminders/presentation/DoseSlotSettingsForm';
import { MinorReminderRecipientsNotice } from '@src/features/reminders/presentation/MinorReminderRecipientsNotice';
import { ReminderRecipientsSection } from '@src/features/reminders/presentation/ReminderRecipientsSection';
import { Button } from '@src/shared/ui/button/Button';
import '@src/shared/styles/reminders.css';

const doseSlots = createDoseSlotRepository();
const doseSlotIo = { load: doseSlots.get, store: doseSlots.save };
const NOTIFICATIONS_LINK_CLASS =
  'inline-flex min-h-11 items-center text-caption font-semibold text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus';

export function AccountMainReminderPanel({
  profile,
  session,
}: {
  profile: ProfileListItem;
  session: ProfileSession;
}) {
  const slots = useReminderSetting('dose-slots', doseSlotIo, session, profile);
  const showGuardians = canManageProfileGuardians(profile, session);
  const linkedNote = profile.hasLinkedAccount ? (
    <p className="text-caption text-text-secondary">
      Nhắc thuốc gửi tới tài khoản liên kết · Màn hình khóa không hiện tên người hay tên thuốc
    </p>
  ) : null;
  const notificationsLink = (
    <Link to="/notifications" className={NOTIFICATIONS_LINK_CLASS}>
      Cài đặt thông báo →
    </Link>
  );
  return (
    <div className="flex flex-col gap-5">
      {slots.query.isPending ? (
        <div className="flex flex-col gap-3">
          <p role="status" className="text-caption text-text-secondary">
            Đang tải khung giờ nhắc…
          </p>
          {linkedNote}
          <div>{notificationsLink}</div>
        </div>
      ) : slots.query.isError ? (
        <div role="alert" className="reminder-callout reminder-callout-danger flex-col gap-3 text-body">
          <p className="font-medium">{slots.query.error.message}</p>
          <Button variant="secondary" onClick={() => void slots.query.refetch()}>
            Thử lại
          </Button>
        </div>
      ) : (
        <DoseSlotSettingsForm
          key={`${profile.id}:${slots.query.data.map((item) => `${item.slot}=${item.time}`).join(',')}`}
          saved={slots.query.data}
          pending={slots.save.isPending}
          serverError={slots.save.error?.message ?? null}
          done={slots.save.isSuccess}
          submitLabel="Lưu giờ nhắc thuốc"
          footerNote={linkedNote}
          footerLink={notificationsLink}
          onSubmit={(value) => slots.save.mutate(value)}
        />
      )}
      {showGuardians ? (
        <MinorReminderRecipientsNotice profileId={profile.id} />
      ) : (
        !profile.hasLinkedAccount && <ReminderRecipientsSection profile={profile} session={session} />
      )}
    </div>
  );
}
