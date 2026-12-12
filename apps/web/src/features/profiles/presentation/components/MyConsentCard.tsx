import type { MyConsentProfile } from '../../application/myConsentPorts';
import { formatWithdrawnAt } from '../../application/formatWithdrawnAt';

// Câu trung tính (người liên kết đọc, không phải người chăm sóc chính); confirmed/withdrawn có nhánh riêng.
const statusText: Record<Exclude<MyConsentProfile['consentStatus'], 'withdrawn' | 'confirmed'>, string> = {
  pending: 'Chưa có đồng thuận lưu thông tin sức khỏe cho hồ sơ này.',
  invited: 'Đang chờ phản hồi lời mời đồng thuận.',
  declined: 'Lời mời đồng thuận đã bị từ chối.',
};

const statusIcon = (status: MyConsentProfile['consentStatus']) =>
  status === 'confirmed'
    ? '/images/profiles/profile-shield-check.svg'
    : status === 'withdrawn' || status === 'declined'
      ? '/images/profiles/profile-consent-alert.svg'
      : '/images/profiles/profile-consent-wait.svg';

const describeConsent = ({ consentStatus, withdrawnAt }: MyConsentProfile) =>
  consentStatus === 'withdrawn'
    ? `Bạn đã rút đồng thuận lúc ${withdrawnAt ? formatWithdrawnAt(withdrawnAt) : ''}.`
    : consentStatus === 'confirmed'
      ? 'Đã đồng ý chia sẻ'
      : statusText[consentStatus];

const WITHDRAW_BTN_CLASS =
  'inline-flex min-h-btn cursor-pointer items-center justify-center rounded-xl border border-border bg-surface px-4 text-button-secondary font-semibold text-accent transition-colors hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus';
const UNLINK_BTN_CLASS =
  'inline-flex min-h-btn cursor-pointer items-center justify-center rounded-xl bg-surface-container px-4 text-button-secondary font-semibold text-text-secondary transition-colors hover:bg-accent-soft hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus';

function MyConsentButtons({
  confirmed,
  onWithdraw,
  onUnlink,
}: {
  confirmed: boolean;
  onWithdraw: () => void;
  onUnlink: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
      {confirmed && (
        <button type="button" className={WITHDRAW_BTN_CLASS} onClick={onWithdraw}>
          Rút đồng thuận
        </button>
      )}
      <button type="button" className={UNLINK_BTN_CLASS} onClick={onUnlink}>
        Gỡ liên kết
      </button>
    </div>
  );
}

// SPEC-036: thẻ đồng thuận gọn dạng Bento của tài khoản liên kết; chỉ trạng thái đã đồng thuận mới có nút rút.
export function MyConsentCard({
  profile,
  onWithdraw,
  onUnlink,
  embedded = false,
}: {
  profile: MyConsentProfile | null;
  onWithdraw: () => void;
  onUnlink: () => void;
  embedded?: boolean;
}) {
  if (!profile) return null;
  const containerClass = embedded
    ? 'flex flex-col justify-between gap-3 border-t border-border pt-4 sm:flex-row sm:items-center'
    : 'profile-my-consent-bar flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center sm:px-5';
  const tileClass = embedded
    ? 'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-soft'
    : 'profile-porcelain-tile h-12 w-12 rounded-2xl';
  return (
    <section className={containerClass} aria-labelledby="my-consent-title">
      <div className="flex min-w-0 items-center gap-3.5">
        <span className={tileClass} aria-hidden="true">
          <img
            src={statusIcon(profile.consentStatus)}
            alt=""
            width={embedded ? 20 : 24}
            height={embedded ? 20 : 24}
          />
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 id="my-consent-title" className="text-body font-semibold text-accent">
              Đồng thuận lưu thông tin sức khỏe
            </h2>
            <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-caption font-semibold text-accent break-words">
              {profile.displayName}
            </span>
          </div>
          <p className="mt-0.5 text-caption text-text-secondary">{describeConsent(profile)}</p>
        </div>
      </div>
      <MyConsentButtons
        confirmed={profile.consentStatus === 'confirmed'}
        onWithdraw={onWithdraw}
        onUnlink={onUnlink}
      />
    </section>
  );
}
