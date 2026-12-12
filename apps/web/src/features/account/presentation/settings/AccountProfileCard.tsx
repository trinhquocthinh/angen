import { useState } from 'react';
import type { AccountProfileModel } from '@src/features/account/application/accountProfileModel';
import type { ProfileSession } from '@src/features/profiles/application/ports';
import { createMyConsentRepository } from '@src/features/profiles/infrastructure/createMyConsentRepository';
import { MyConsentSection } from '@src/features/profiles/presentation/components/MyConsentSection';

const consentRepository = createMyConsentRepository();

export function AccountProfileCard({
  profile,
  session,
}: {
  profile: AccountProfileModel;
  session?: ProfileSession;
}) {
  const [withdrawing, setWithdrawing] = useState(false);
  const showConsent = Boolean(session?.family && session.account.healthProfileId);
  const showUnlinkedMember = Boolean(
    session?.family && session.role === 'member' && !session.account.healthProfileId,
  );
  return (
    <section className="account-card account-profile-card" aria-labelledby="account-profile-heading">
      <h2 id="account-profile-heading" className="sr-only">
        Thông tin tài khoản
      </h2>
      <div className="account-profile-row">
        <span className="account-avatar" aria-hidden="true">
          <span className="account-avatar-inner">{profile.initial}</span>
        </span>
        <div className="account-profile-meta">
          <dl className="account-profile-name">
            <dt className="account-profile-label">Tên hiển thị</dt>
            <dd className="account-profile-value">{profile.displayName}</dd>
          </dl>
          <div className="account-profile-tags">
            <dl className="account-profile-chip">
              <dt className="account-chip-label">Nhà</dt>
              <dd className="account-chip-value">{profile.familyName}</dd>
            </dl>
            {profile.roleLabel && (
              <dl className="account-profile-chip account-profile-role">
                <dt className="account-chip-label">Vai trò</dt>
                <dd className="account-chip-value">{profile.roleLabel}</dd>
              </dl>
            )}
          </div>
        </div>
      </div>
      {showConsent && session && (
        <MyConsentSection
          repository={consentRepository}
          session={session}
          open={withdrawing}
          setOpen={setWithdrawing}
          showCard
          embedded
        />
      )}
      {showUnlinkedMember && (
        <p className="border-t border-border pt-4 text-caption text-text-secondary">
          Tài khoản chưa liên kết hồ sơ sức khỏe — chỉ nhận thông báo nhắc thuốc.
        </p>
      )}
    </section>
  );
}
